import { createServer, type IncomingMessage, type Server, type ServerResponse } from "node:http";
import { createHash, createHmac, randomUUID } from "node:crypto";
import type { Pool, PoolClient } from "pg";
import { z } from "zod";
import { bearerToken, type VerifiedIdentity } from "./auth.js";
import { productionManifestSchema } from "../domain/manifest.js";
import { validateManifest } from "../domain/validator.js";
import { buildGoogleAuthorizationUrl, createBoundOAuthState, exchangeGoogleAuthorizationCode, getAuthorizedYouTubeChannel, revokeGoogleToken, verifyBoundOAuthState, type GoogleOAuthConfig } from "../youtube/google-api.js";
import { decryptYouTubeRefreshToken, encryptYouTubeRefreshToken } from "../youtube/credential-vault.js";

type ApiDependencies = {
  pool: Pool;
  authenticate: (token: string) => Promise<VerifiedIdentity>;
  bootstrapAdmins?: ReadonlySet<string>;
  contextSecret?: string;
  queueEnabled?: boolean;
  youtubeOAuth?: { config: GoogleOAuthConfig; stateSecret: string; encryptionKey: string; expectedChannelId: string };
};
type Actor = { id: string; identity: VerifiedIdentity };
const projectInput = z.object({ code: z.string().trim().min(2).max(40).regex(/^[A-Za-z0-9_-]+$/), title: z.string().trim().min(2).max(160), description: z.string().max(2000).optional() });
const videoInput = z.object({ code: z.string().trim().min(2).max(40).regex(/^[A-Za-z0-9_-]+$/), title: z.string().trim().min(2).max(200), learnerLevel: z.string().trim().min(2).max(100) });
const manifestInput = z.object({ manifest: z.record(z.string(), z.unknown()), revision: z.string().trim().min(1).max(80) });
const validationInput = z.object({ phase: z.literal("pre_render") });
const renderJobInput = z.object({ jobType: z.enum(["scene_preview","sequence_preview","full_render"]), validationRunId: z.string().uuid(), idempotencyKey: z.string().trim().min(8).max(128) });
const approvalInput = z.object({ approvalType: z.enum(["preview","academic","production"]), decision: z.enum(["approved","rejected"]), artifactId: z.string().uuid(), rationale: z.string().trim().max(2000).optional() });
const userProvisionInput = z.object({ issuer: z.string().url(), subject: z.string().trim().min(1).max(255), email: z.string().email().optional(), displayName: z.string().trim().max(160).optional() });
const memberInput = z.object({ userId: z.string().uuid(), role: z.enum(["producer","academic_reviewer","production_reviewer","administrator","consumer"]) });
const MAX_BODY_BYTES = 1_000_000;

function send(response: ServerResponse, status: number, payload: unknown): void {
  response.writeHead(status, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", "x-content-type-options": "nosniff" });
  response.end(JSON.stringify(payload));
}
async function readJson(request: IncomingMessage): Promise<unknown> {
  let body = "";
  for await (const chunk of request) {
    body += chunk.toString();
    if (Buffer.byteLength(body) > MAX_BODY_BYTES) throw new Error("REQUEST_TOO_LARGE");
  }
  if (!body) return {};
  return JSON.parse(body) as unknown;
}
function safeError(error: unknown): { status: number; code: string; message: string } {
  if (error instanceof Error && error.message === "REQUEST_TOO_LARGE") return { status: 413, code: "REQUEST_TOO_LARGE", message: "Request body exceeds 1 MB." };
  if (error instanceof SyntaxError) return { status: 400, code: "INVALID_JSON", message: "Request body must be valid JSON." };
  if (typeof error === "object" && error !== null && "code" in error && (error as { code?: string }).code === "23505") return { status: 409, code: "CONFLICT", message: "The requested resource conflicts with an existing record." };
  return { status: 500, code: "INTERNAL_ERROR", message: "The request could not be completed." };
}
async function actorFor(client: PoolClient, identity: VerifiedIdentity): Promise<Actor | null> {
  const result = await client.query<{ id: string }>(
    "SELECT id FROM cadas_video.users WHERE identity_issuer = $1 AND identity_subject = $2 AND status = 'active'",
    [identity.issuer, identity.subject]
  );
  return result.rows[0] ? { id: result.rows[0].id, identity } : null;
}
function signedContext(identity: VerifiedIdentity, userId: string | null, isPlatformAdmin: boolean, secret: string): { payload: string; signature: string } {
  if (!/^(?:[a-f0-9]{2}){32,}$/i.test(secret)) throw new Error("API_CONTEXT_SECRET must be at least 32 bytes encoded as hex.");
  const payload = JSON.stringify({ issuer: identity.issuer, subject: identity.subject, userId, platformAdmin: isPlatformAdmin });
  const signature = createHmac("sha256", Buffer.from(secret, "hex")).update(payload).digest("hex");
  return { payload, signature };
}
async function setSignedContext(client: PoolClient, identity: VerifiedIdentity, userId: string | null, isPlatformAdmin: boolean, secret: string): Promise<void> {
  const context = signedContext(identity, userId, isPlatformAdmin, secret);
  await client.query("SELECT set_config('app.context_payload', $1, true), set_config('app.context_signature', $2, true)", [context.payload, context.signature]);
}
async function withActor<T>(pool: Pool, identity: VerifiedIdentity, isPlatformAdmin: boolean, contextSecret: string | undefined, operation: (client: PoolClient, actor: Actor) => Promise<T>): Promise<T | null> {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    if (!contextSecret) throw new Error("Signed database identity context is not configured.");
    await setSignedContext(client, identity, null, isPlatformAdmin, contextSecret);
    const actor = await actorFor(client, identity);
    if (!actor) { await client.query("ROLLBACK"); return null; }
    await setSignedContext(client, identity, actor.id, isPlatformAdmin, contextSecret);
    const result = await operation(client, actor);
    await client.query("COMMIT");
    return result;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}
async function requireRole(client: PoolClient, projectId: string, userId: string, roles: string[]): Promise<boolean> {
  const result = await client.query(
    "SELECT 1 FROM cadas_video.project_members WHERE project_id = $1 AND user_id = $2 AND role = ANY($3::text[]) LIMIT 1",
    [projectId, userId, roles]
  );
  return result.rowCount === 1;
}

function canonicalJson(value: unknown): string {
  if (value === null || typeof value !== "object") return JSON.stringify(value) ?? "null";
  if (Array.isArray(value)) return "[" + value.map(canonicalJson).join(",") + "]";
  const record = value as Record<string, unknown>;
  return "{" + Object.keys(record).sort().map((key) => JSON.stringify(key) + ":" + canonicalJson(record[key])).join(",") + "}";
}

function routeMatch(path: string, pattern: RegExp): RegExpMatchArray | null { return path.match(pattern); }

export function createApiServer(deps: ApiDependencies): Server {
  return createServer(async (request, response) => {
    const method = request.method ?? "GET";
    const url = new URL(request.url ?? "/", "http://localhost");
    if (method === "GET" && url.pathname === "/api/health/live") {
      send(response, 200, { status: "live" });
      return;
    }
    if (method === "GET" && url.pathname === "/api/health/ready") {
      try { await deps.pool.query("SELECT 1"); send(response, 200, { status: "ready" }); }
      catch { send(response, 503, { status: "not_ready" }); }
      return;
    }
    // Google redirects here without the CADAS bearer token. The signed state
    // binds the callback to the initiating operator; the nonce is consumed once
    // under a row lock before exchanging the one-time Google authorization code.
    if (method === "GET" && url.pathname === "/api/youtube/oauth/callback") {
      const oauth = deps.youtubeOAuth;
      if (!oauth) { send(response, 503, { error: { code: "YOUTUBE_OAUTH_NOT_CONFIGURED", message: "YouTube OAuth is not configured on this API." } }); return; }
      const googleError = url.searchParams.get("error");
      if (googleError) { send(response, 400, { error: { code: "GOOGLE_OAUTH_DENIED", message: "Google authorization was not completed." } }); return; }
      const code = url.searchParams.get("code");
      const state = url.searchParams.get("state");
      if (!code || !state || code.length > 4096 || state.length > 4096) { send(response, 400, { error: { code: "INVALID_OAUTH_CALLBACK", message: "Authorization code and state are required." } }); return; }
      const bound = verifyBoundOAuthState(state, oauth.stateSecret);
      if (!bound) { send(response, 400, { error: { code: "INVALID_OAUTH_STATE", message: "OAuth state is invalid or expired." } }); return; }
      const identity: VerifiedIdentity = { issuer: bound.identityIssuer, subject: bound.identitySubject };
      const client = await deps.pool.connect();
      try {
        await client.query("BEGIN");
        await setSignedContext(client, identity, null, false, deps.contextSecret ?? "");
        const actor = await actorFor(client, identity);
        if (!actor || actor.id !== bound.actorUserId) {
          await client.query("ROLLBACK");
          send(response, 403, { error: { code: "OAUTH_ACTOR_MISMATCH", message: "The initiating CADAS operator is no longer authorized." } });
          return;
        }
        await setSignedContext(client, identity, actor.id, false, deps.contextSecret ?? "");
        const nonceHash = createHash("sha256").update(bound.nonce).digest("hex");
        const pending = await client.query<{ actor_user_id: string; identity_issuer: string; identity_subject: string; consumed_at: Date | null; expires_at: Date }>(
          "SELECT actor_user_id,identity_issuer,identity_subject,consumed_at,expires_at FROM cadas_video.youtube_oauth_states WHERE nonce_hash=$1 FOR UPDATE",
          [nonceHash]
        );
        const row = pending.rows[0];
        if (!row || row.consumed_at || new Date(row.expires_at).getTime() <= Date.now() || row.actor_user_id !== actor.id || row.identity_issuer !== identity.issuer || row.identity_subject !== identity.subject) {
          await client.query("ROLLBACK");
          send(response, 400, { error: { code: "OAUTH_STATE_REPLAY_OR_EXPIRED", message: "OAuth state has expired, was already used, or does not match the initiating operator." } });
          return;
        }
        await client.query("UPDATE cadas_video.youtube_oauth_states SET consumed_at=now() WHERE nonce_hash=$1 AND consumed_at IS NULL", [nonceHash]);
        const tokens = await exchangeGoogleAuthorizationCode(oauth.config, code);
        if (!tokens.refresh_token) throw new Error("Google did not return a refresh token; reconnect with consent to issue a refresh token.");
        const channel = await getAuthorizedYouTubeChannel(tokens.access_token);
        if (channel.id !== oauth.expectedChannelId) {
          await client.query("ROLLBACK");
          send(response, 403, { error: { code: "YOUTUBE_CHANNEL_MISMATCH", message: "The authorized Google account does not own the configured CADAS YouTube channel." } });
          return;
        }
        const envelope = encryptYouTubeRefreshToken(tokens.refresh_token, oauth.encryptionKey);
        await client.query(
          "INSERT INTO cadas_video.youtube_connections(owner_user_id,channel_id,channel_title,refresh_token_envelope,token_key_version,connected_at,updated_at,disconnected_at) VALUES($1,$2,$3,$4,1,now(),now(),NULL) ON CONFLICT(owner_user_id) DO UPDATE SET channel_id=EXCLUDED.channel_id,channel_title=EXCLUDED.channel_title,refresh_token_envelope=EXCLUDED.refresh_token_envelope,token_key_version=1,connected_at=now(),updated_at=now(),disconnected_at=NULL",
          [actor.id, channel.id, channel.snippet?.title ?? null, envelope]
        );
        await client.query("INSERT INTO cadas_video.audit_events(actor_id,event_type,entity_type,entity_id,details) VALUES($1,'youtube.connected','youtube_channel',$2,$3::jsonb)", [actor.id, channel.id, JSON.stringify({ channelId: channel.id, channelTitle: channel.snippet?.title ?? null })]);
        await client.query("DELETE FROM cadas_video.youtube_oauth_states WHERE expires_at < now()");
        await client.query("COMMIT");
        send(response, 200, { status: "connected", channel: { id: channel.id, title: channel.snippet?.title ?? null } });
      } catch {
        await client.query("ROLLBACK");
        send(response, 500, { error: { code: "YOUTUBE_OAUTH_CALLBACK_FAILED", message: "YouTube authorization could not be completed. Start a new connection and try again." } });
      } finally { client.release(); }
      return;
    }
    const token = bearerToken(request.headers.authorization);
    if (!token) { send(response, 401, { error: { code: "UNAUTHENTICATED", message: "Bearer token required." } }); return; }
    let identity: VerifiedIdentity;
    try { identity = await deps.authenticate(token); }
    catch { send(response, 401, { error: { code: "INVALID_TOKEN", message: "Authentication failed." } }); return; }

    try {
      const identityKey = identity.issuer + "|" + identity.subject;
      const result = await withActor(deps.pool, identity, deps.bootstrapAdmins?.has(identityKey) ?? false, deps.contextSecret, async (client, actor) => {
        if (method === "POST" && url.pathname === "/api/youtube/oauth/start") {
          if (!deps.youtubeOAuth) return { status: 503, body: { error: { code: "YOUTUBE_OAUTH_NOT_CONFIGURED", message: "YouTube OAuth is not configured on this API." } } };
          const oauth = deps.youtubeOAuth;
          const state = createBoundOAuthState(oauth.stateSecret, { userId: actor.id, issuer: actor.identity.issuer, subject: actor.identity.subject });
          const nonce = JSON.parse(Buffer.from(state.split(".")[0], "base64url").toString("utf8")).nonce as string;
          const nonceHash = createHash("sha256").update(nonce).digest("hex");
          await client.query("INSERT INTO cadas_video.youtube_oauth_states(nonce_hash,actor_user_id,identity_issuer,identity_subject,expires_at) VALUES($1,$2,$3,$4,now()+interval '10 minutes')", [nonceHash, actor.id, actor.identity.issuer, actor.identity.subject]);
          await client.query("INSERT INTO cadas_video.audit_events(actor_id,event_type,entity_type,entity_id,details) VALUES($1,'youtube.oauth_started','youtube_channel',$2,$3::jsonb)", [actor.id, oauth.expectedChannelId, JSON.stringify({ channelId: oauth.expectedChannelId })]);
          return { status: 200, body: { authorizationUrl: buildGoogleAuthorizationUrl(oauth.config, state), expiresInSeconds: 600 } };
        }
        if (method === "GET" && url.pathname === "/api/youtube/connection") {
          const connection = await client.query<{ channel_id: string; channel_title: string | null; connected_at: Date; updated_at: Date }>(
            "SELECT channel_id,channel_title,connected_at,updated_at FROM cadas_video.youtube_connections WHERE owner_user_id=$1 AND disconnected_at IS NULL",
            [actor.id]
          );
          return { status: 200, body: { connected: Boolean(connection.rows[0]), channel: connection.rows[0] ? { id: connection.rows[0].channel_id, title: connection.rows[0].channel_title, connectedAt: connection.rows[0].connected_at, updatedAt: connection.rows[0].updated_at } : null } };
        }
        if (method === "DELETE" && url.pathname === "/api/youtube/connection") {
          const existing = await client.query<{ channel_id: string; refresh_token_envelope: string | null }>(
            "SELECT channel_id,refresh_token_envelope FROM cadas_video.youtube_connections WHERE owner_user_id=$1 AND disconnected_at IS NULL FOR UPDATE",
            [actor.id]
          );
          const row = existing.rows[0];
          if (!row) return { status: 200, body: { disconnected: false, googleRevocation: "not_required" } };
          let googleRevocation: "pending" | "failed" | "not_attempted" = "not_attempted";
          let revokeToken: string | null = null;
          if (deps.youtubeOAuth && row.refresh_token_envelope) {
            try {
              revokeToken = decryptYouTubeRefreshToken(row.refresh_token_envelope, deps.youtubeOAuth.encryptionKey);
              googleRevocation = "pending";
            } catch {
              googleRevocation = "failed";
            }
          }
          await client.query(
            "UPDATE cadas_video.youtube_connections SET disconnected_at=now(),updated_at=now(),refresh_token_envelope=NULL WHERE owner_user_id=$1 AND disconnected_at IS NULL",
            [actor.id]
          );
          await client.query("INSERT INTO cadas_video.audit_events(actor_id,event_type,entity_type,entity_id,details) VALUES($1,'youtube.disconnected','youtube_channel',$2,$3::jsonb)", [actor.id, row.channel_id, JSON.stringify({ googleRevocation })]);
          return { status: 200, body: { disconnected: true, googleRevocation }, revokeToken, channelId: row.channel_id };
        }
        if (method === "GET" && url.pathname === "/api/projects") {
          const rows = await client.query("SELECT p.id, p.code, p.title, p.description, p.status, p.created_at FROM cadas_video.projects p JOIN cadas_video.project_members pm ON pm.project_id=p.id WHERE pm.user_id=$1 ORDER BY p.created_at DESC", [actor.id]);
          return { status: 200, body: { items: rows.rows } };
        }
        if (method === "POST" && url.pathname === "/api/projects") {
          const identityKey = actor.identity.issuer + "|" + actor.identity.subject;
          if (!deps.bootstrapAdmins?.has(identityKey)) return { status: 403, body: { error: { code: "FORBIDDEN", message: "Project creation requires a configured platform administrator." } } };
          const parsed = projectInput.safeParse(await readJson(request));
          if (!parsed.success) return { status: 400, body: { error: { code: "VALIDATION_ERROR", details: parsed.error.flatten() } } };
          const projectId = randomUUID();
          await client.query("INSERT INTO cadas_video.projects(id,code,title,description) VALUES($1,$2,$3,$4)", [projectId, parsed.data.code, parsed.data.title, parsed.data.description ?? null]);
          await client.query("INSERT INTO cadas_video.project_members(project_id,user_id,role,granted_by) VALUES($1,$2,'administrator',$2)", [projectId, actor.id]);
          await client.query("INSERT INTO cadas_video.audit_events(actor_id,event_type,entity_type,entity_id,details) VALUES($1,'project.created','project',$2,$3::jsonb)", [actor.id, projectId, JSON.stringify({ code: parsed.data.code })]);
          return { status: 201, body: { id: projectId } };
        }
        if (method === "POST" && url.pathname === "/api/users") {
          const identityKey = actor.identity.issuer + "|" + actor.identity.subject;
          if (!deps.bootstrapAdmins?.has(identityKey)) return { status: 403, body: { error: { code: "FORBIDDEN", message: "User provisioning requires a configured platform administrator." } } };
          const parsed = userProvisionInput.safeParse(await readJson(request));
          if (!parsed.success) return { status: 400, body: { error: { code: "VALIDATION_ERROR", details: parsed.error.flatten() } } };
          if (parsed.data.issuer !== actor.identity.issuer) return { status: 400, body: { error: { code: "UNTRUSTED_ISSUER", message: "Only identities from the configured OIDC issuer can be provisioned." } } };
          const created = await client.query<{ id: string }>(
            "INSERT INTO cadas_video.users(identity_issuer,identity_subject,email,display_name) VALUES($1,$2,$3,$4) ON CONFLICT(identity_issuer,identity_subject) DO UPDATE SET email=COALESCE(EXCLUDED.email,cadas_video.users.email),display_name=COALESCE(EXCLUDED.display_name,cadas_video.users.display_name),status='active' RETURNING id",
            [parsed.data.issuer, parsed.data.subject, parsed.data.email ?? null, parsed.data.displayName ?? null]
          );
          await client.query("INSERT INTO cadas_video.audit_events(actor_id,event_type,entity_type,entity_id,details) VALUES($1,'user.provisioned','user',$2,$3::jsonb)", [actor.id, created.rows[0].id, JSON.stringify({ issuer: parsed.data.issuer, subject: parsed.data.subject })]);
          return { status: 201, body: { id: created.rows[0].id } };
        }

        const membersRoute = routeMatch(url.pathname, /^\/api\/projects\/([0-9a-f-]{36})\/members$/i);
        if (membersRoute && (method === "GET" || method === "POST")) {
          const projectId = membersRoute[1];
          if (!await requireRole(client, projectId, actor.id, ["administrator"])) return { status: 404, body: { error: { code: "NOT_FOUND", message: "Project not found." } } };
          if (method === "GET") {
            const rows = await client.query("SELECT user_id,role,granted_by,created_at FROM cadas_video.project_members WHERE project_id=$1 ORDER BY created_at,user_id,role", [projectId]);
            return { status: 200, body: { items: rows.rows } };
          }
          const parsed = memberInput.safeParse(await readJson(request));
          if (!parsed.success) return { status: 400, body: { error: { code: "VALIDATION_ERROR", details: parsed.error.flatten() } } };
          const inserted = await client.query("INSERT INTO cadas_video.project_members(project_id,user_id,role,granted_by) VALUES($1,$2,$3,$4) ON CONFLICT DO NOTHING", [projectId, parsed.data.userId, parsed.data.role, actor.id]);
          if (inserted.rowCount) {
            await client.query("INSERT INTO cadas_video.audit_events(actor_id,event_type,entity_type,entity_id,details) VALUES($1,'project.member_added','project_member',$2,$3::jsonb)", [actor.id, parsed.data.userId + ":" + parsed.data.role, JSON.stringify({ projectId, userId: parsed.data.userId, role: parsed.data.role })]);
          }
          return { status: inserted.rowCount ? 201 : 200, body: { userId: parsed.data.userId, role: parsed.data.role, alreadyAssigned: !inserted.rowCount } };
        }
        const memberDeleteRoute = routeMatch(url.pathname, /^\/api\/projects\/([0-9a-f-]{36})\/members\/([0-9a-f-]{36})\/(producer|academic_reviewer|production_reviewer|administrator|consumer)$/i);
        if (memberDeleteRoute && method === "DELETE") {
          const [, projectId, userId, role] = memberDeleteRoute;
          if (!await requireRole(client, projectId, actor.id, ["administrator"])) return { status: 404, body: { error: { code: "NOT_FOUND", message: "Project not found." } } };
          const deleted = await client.query("DELETE FROM cadas_video.project_members WHERE project_id=$1 AND user_id=$2 AND role=$3", [projectId, userId, role]);
          if (!deleted.rowCount) return { status: 404, body: { error: { code: "MEMBERSHIP_NOT_FOUND", message: "Project membership not found." } } };
          await client.query("INSERT INTO cadas_video.audit_events(actor_id,event_type,entity_type,entity_id,details) VALUES($1,'project.member_removed','project_member',$2,$3::jsonb)", [actor.id, userId + ":" + role, JSON.stringify({ projectId, userId, role })]);
          return { status: 200, body: { userId, role, removed: true } };
        }

        const projectVideos = routeMatch(url.pathname, /^\/api\/projects\/([0-9a-f-]{36})\/videos$/i);
        if (projectVideos && method === "GET") {
          const projectId = projectVideos[1];
          if (!await requireRole(client, projectId, actor.id, ["producer","administrator","academic_reviewer","production_reviewer","consumer"])) return { status: 404, body: { error: { code: "NOT_FOUND", message: "Project not found." } } };
          const rows = await client.query("SELECT id,code,title,learner_level,lifecycle_status,created_at,updated_at FROM cadas_video.videos WHERE project_id=$1 ORDER BY created_at DESC", [projectId]);
          return { status: 200, body: { items: rows.rows } };
        }
        if (projectVideos && method === "POST") {
          const projectId = projectVideos[1];
          if (!await requireRole(client, projectId, actor.id, ["producer","administrator"])) return { status: 404, body: { error: { code: "NOT_FOUND", message: "Project not found." } } };
          const parsed = videoInput.safeParse(await readJson(request));
          if (!parsed.success) return { status: 400, body: { error: { code: "VALIDATION_ERROR", details: parsed.error.flatten() } } };
          const created = await client.query<{ id: string }>("INSERT INTO cadas_video.videos(project_id,code,title,learner_level) VALUES($1,$2,$3,$4) RETURNING id", [projectId, parsed.data.code, parsed.data.title, parsed.data.learnerLevel]);
          await client.query("INSERT INTO cadas_video.audit_events(video_id,actor_id,event_type,entity_type,entity_id,details) VALUES($1,$2,'video.created','video',$3,$4::jsonb)", [created.rows[0].id, actor.id, created.rows[0].id, JSON.stringify({ projectId, code: parsed.data.code })]);
          return { status: 201, body: { id: created.rows[0].id } };
        }
        const validationRoute = routeMatch(url.pathname, /^\/api\/videos\/([0-9a-f-]{36})\/validations$/i);
        if (validationRoute && (method === "GET" || method === "POST")) {
          const videoId = validationRoute[1];
          const video = await client.query<{ project_id: string; current_manifest_version_id: string | null }>("SELECT project_id,current_manifest_version_id FROM cadas_video.videos WHERE id=$1", [videoId]);
          if (!video.rows[0]) return { status: 404, body: { error: { code: "NOT_FOUND", message: "Video not found." } } };
          const roles = method === "GET" ? ["producer","administrator","academic_reviewer","production_reviewer"] : ["producer","administrator"];
          if (!await requireRole(client, video.rows[0].project_id, actor.id, roles)) return { status: 404, body: { error: { code: "NOT_FOUND", message: "Video not found." } } };
          if (method === "GET") {
            const rows = await client.query("SELECT id,manifest_version_id,phase,validator_version,status,findings,summary,input_sha256,created_at FROM cadas_video.validation_runs WHERE video_id=$1 ORDER BY created_at DESC", [videoId]);
            return { status: 200, body: { items: rows.rows } };
          }
          const body = validationInput.safeParse(await readJson(request));
          if (!body.success) return { status: 400, body: { error: { code: "VALIDATION_ERROR", details: body.error.flatten() } } };
          if (!video.rows[0].current_manifest_version_id) return { status: 409, body: { error: { code: "MANIFEST_REQUIRED", message: "Create a manifest before validation." } } };
          const current = await client.query<{ manifest: unknown; manifest_sha256: string }>("SELECT manifest,manifest_sha256 FROM cadas_video.manifest_versions WHERE id=$1", [video.rows[0].current_manifest_version_id]);
          if (!current.rows[0]) return { status: 409, body: { error: { code: "MANIFEST_MISSING", message: "Current manifest version is unavailable." } } };
          const report = validateManifest(current.rows[0].manifest);
          const status = report.status.toLowerCase();
          const saved = await client.query<{ id: string }>(
            "INSERT INTO cadas_video.validation_runs(video_id,manifest_version_id,phase,validator_version,status,findings,summary,input_sha256) VALUES($1,$2,'pre_render','manifest-validator-v1',$3,$4::jsonb,$5::jsonb,$6) RETURNING id",
            [videoId, video.rows[0].current_manifest_version_id, status, JSON.stringify(report.findings), JSON.stringify(report.summary), current.rows[0].manifest_sha256]
          );
          await client.query("INSERT INTO cadas_video.audit_events(video_id,actor_id,event_type,entity_type,entity_id,details) VALUES($1,$2,'validation.completed','validation_run',$3,$4::jsonb)", [videoId, actor.id, saved.rows[0].id, JSON.stringify({ status: report.status, manifestHash: current.rows[0].manifest_sha256 })]);
          return { status: 201, body: { id: saved.rows[0].id, ...report, manifestHash: current.rows[0].manifest_sha256 } };
        }

        const renderJobsRoute = routeMatch(url.pathname, /^\/api\/videos\/([0-9a-f-]{36})\/render-jobs$/i);
        if (renderJobsRoute && (method === "GET" || method === "POST")) {
          const videoId = renderJobsRoute[1];
          const video = await client.query<{ project_id: string; current_manifest_version_id: string | null }>("SELECT project_id,current_manifest_version_id FROM cadas_video.videos WHERE id=$1", [videoId]);
          if (!video.rows[0]) return { status: 404, body: { error: { code: "NOT_FOUND", message: "Video not found." } } };
          if (!await requireRole(client, video.rows[0].project_id, actor.id, ["producer","administrator"])) return { status: 404, body: { error: { code: "NOT_FOUND", message: "Video not found." } } };
          if (method === "GET") {
            const rows = await client.query("SELECT id,manifest_version_id,job_type,status,idempotency_key,attempt,progress_percent,error,created_at,started_at,finished_at FROM cadas_video.render_jobs WHERE video_id=$1 ORDER BY created_at DESC", [videoId]);
            return { status: 200, body: { items: rows.rows } };
          }
          if (!deps.queueEnabled) return { status: 503, body: { error: { code: "RENDER_QUEUE_DISABLED", message: "Render requests are disabled until an authenticated durable worker and storage adapter are deployed." } } };
          const parsed = renderJobInput.safeParse(await readJson(request));
          if (!parsed.success) return { status: 400, body: { error: { code: "VALIDATION_ERROR", details: parsed.error.flatten() } } };
          if (!video.rows[0].current_manifest_version_id) return { status: 409, body: { error: { code: "MANIFEST_REQUIRED", message: "Create and validate a manifest before rendering." } } };
          const validation = await client.query<{ id: string; status: string; phase: string; manifest_version_id: string }>("SELECT id,status,phase,manifest_version_id FROM cadas_video.validation_runs WHERE id=$1 AND video_id=$2", [parsed.data.validationRunId, videoId]);
          if (!validation.rows[0] || validation.rows[0].status !== "pass" || validation.rows[0].phase !== "pre_render" || validation.rows[0].manifest_version_id !== video.rows[0].current_manifest_version_id) return { status: 409, body: { error: { code: "VALIDATION_GATE_FAILED", message: "A passing pre-render validation for the current manifest is required." } } };
          if (parsed.data.jobType === "full_render") {
            const approval = await client.query("SELECT 1 FROM cadas_video.approvals WHERE video_id=$1 AND manifest_version_id=$2 AND approval_type='preview' AND decision='approved' LIMIT 1", [videoId, video.rows[0].current_manifest_version_id]);
            if (!approval.rowCount) return { status: 409, body: { error: { code: "PREVIEW_APPROVAL_REQUIRED", message: "Full render requires preview approval for the current manifest." } } };
          }
          const created = await client.query<{ id: string }>(
            "INSERT INTO cadas_video.render_jobs(video_id,manifest_version_id,validation_run_id,job_type,idempotency_key) VALUES($1,$2,$3,$4,$5) ON CONFLICT(idempotency_key) DO NOTHING RETURNING id",
            [videoId, video.rows[0].current_manifest_version_id, validation.rows[0].id, parsed.data.jobType, parsed.data.idempotencyKey]
          );
          let jobId = created.rows[0]?.id;
          if (!jobId) {
            const existing = await client.query<{ id: string; video_id: string; manifest_version_id: string; job_type: string }>("SELECT id,video_id,manifest_version_id,job_type FROM cadas_video.render_jobs WHERE idempotency_key=$1", [parsed.data.idempotencyKey]);
            if (!existing.rows[0] || existing.rows[0].video_id !== videoId || existing.rows[0].manifest_version_id !== video.rows[0].current_manifest_version_id || existing.rows[0].job_type !== parsed.data.jobType) return { status: 409, body: { error: { code: "IDEMPOTENCY_KEY_REUSED", message: "Idempotency key is already bound to a different render request." } } };
            jobId = existing.rows[0].id;
          } else {
            await client.query("INSERT INTO cadas_video.outbox_events(event_type,aggregate_type,aggregate_id,payload) VALUES('render_job.requested','render_job',$1,$2::jsonb)", [jobId, JSON.stringify({ renderJobId: jobId, videoId, manifestVersionId: video.rows[0].current_manifest_version_id, jobType: parsed.data.jobType })]);
            await client.query("UPDATE cadas_video.videos SET lifecycle_status=$1,updated_at=now() WHERE id=$2", [parsed.data.jobType === "full_render" ? "render_queued" : "preview_queued", videoId]);
          }
          return { status: created.rows[0] ? 202 : 200, body: { id: jobId, idempotentReplay: !created.rows[0] } };
        }

        const approvalsRoute = routeMatch(url.pathname, /^\/api\/videos\/([0-9a-f-]{36})\/approvals$/i);
        if (approvalsRoute && (method === "GET" || method === "POST")) {
          const videoId = approvalsRoute[1];
          const video = await client.query<{ project_id: string; current_manifest_version_id: string | null; lifecycle_status: string }>("SELECT project_id,current_manifest_version_id,lifecycle_status FROM cadas_video.videos WHERE id=$1", [videoId]);
          if (!video.rows[0]) return { status: 404, body: { error: { code: "NOT_FOUND", message: "Video not found." } } };
          if (!await requireRole(client, video.rows[0].project_id, actor.id, ["producer","administrator","academic_reviewer","production_reviewer"])) return { status: 404, body: { error: { code: "NOT_FOUND", message: "Video not found." } } };
          if (method === "GET") {
            const rows = await client.query("SELECT id,manifest_version_id,artifact_id,approval_type,decision,reviewer_id,rationale,created_at FROM cadas_video.approvals WHERE video_id=$1 ORDER BY created_at DESC", [videoId]);
            return { status: 200, body: { items: rows.rows } };
          }
          const parsed = approvalInput.safeParse(await readJson(request));
          if (!parsed.success) return { status: 400, body: { error: { code: "VALIDATION_ERROR", details: parsed.error.flatten() } } };
          if (!video.rows[0].current_manifest_version_id) return { status: 409, body: { error: { code: "MANIFEST_REQUIRED", message: "A current manifest is required for approval." } } };
          const allowedRoles = parsed.data.approvalType === "academic" ? ["academic_reviewer","administrator"] : ["production_reviewer","administrator"];
          if (!await requireRole(client, video.rows[0].project_id, actor.id, allowedRoles)) return { status: 403, body: { error: { code: "FORBIDDEN", message: "Reviewer role does not permit this approval type." } } };
          const artifact = await client.query<{ kind: string }>("SELECT kind FROM cadas_video.artifacts WHERE id=$1 AND video_id=$2 AND manifest_version_id=$3", [parsed.data.artifactId, videoId, video.rows[0].current_manifest_version_id]);
          const validArtifact = parsed.data.approvalType === "preview" ? ["scene_preview","sequence_preview"].includes(artifact.rows[0]?.kind ?? "") : artifact.rows[0]?.kind === "mp4";
          if (!artifact.rows[0] || !validArtifact) return { status: 409, body: { error: { code: "ARTIFACT_MISMATCH", message: "Approval must reference an artifact of the correct kind for the current manifest." } } };
          const expectedLifecycle = parsed.data.approvalType === "preview" ? "preview_ready" : "awaiting_approval";
          if (video.rows[0].lifecycle_status !== expectedLifecycle) return { status: 409, body: { error: { code: "APPROVAL_GATE_CLOSED", message: "The video lifecycle is not at the required approval gate." } } };
          const inserted = await client.query<{ id: string }>("INSERT INTO cadas_video.approvals(video_id,manifest_version_id,artifact_id,approval_type,decision,reviewer_id,rationale) VALUES($1,$2,$3,$4,$5,$6,$7) RETURNING id", [videoId, video.rows[0].current_manifest_version_id, parsed.data.artifactId, parsed.data.approvalType, parsed.data.decision, actor.id, parsed.data.rationale ?? null]);
          await client.query("INSERT INTO cadas_video.audit_events(video_id,actor_id,event_type,entity_type,entity_id,details) VALUES($1,$2,'approval.recorded','approval',$3,$4::jsonb)", [videoId, actor.id, inserted.rows[0].id, JSON.stringify({ approvalType: parsed.data.approvalType, decision: parsed.data.decision, artifactId: parsed.data.artifactId })]);
          return { status: 201, body: { id: inserted.rows[0].id } };
        }

        const releaseRoute = routeMatch(url.pathname, /^\/api\/videos\/([0-9a-f-]{36})\/releases$/i);
        if (releaseRoute && method === "POST") {
          const videoId = releaseRoute[1];
          const video = await client.query<{ project_id: string; current_manifest_version_id: string | null }>("SELECT project_id,current_manifest_version_id FROM cadas_video.videos WHERE id=$1", [videoId]);
          if (!video.rows[0] || !video.rows[0].current_manifest_version_id) return { status: 404, body: { error: { code: "NOT_FOUND", message: "Video or current manifest not found." } } };
          if (!await requireRole(client, video.rows[0].project_id, actor.id, ["administrator"])) return { status: 403, body: { error: { code: "FORBIDDEN", message: "Release requires a project administrator." } } };
          const evidence = await client.query<{ manifest_sha256: string; artifact_id: string; artifact_sha256: string }>(
            "SELECT mv.manifest_sha256,a.id AS artifact_id,a.sha256 AS artifact_sha256 FROM cadas_video.manifest_versions mv JOIN cadas_video.artifacts a ON a.video_id=mv.video_id AND a.manifest_version_id=mv.id AND a.kind='mp4' WHERE mv.id=$1 AND mv.video_id=$2 ORDER BY a.created_at DESC LIMIT 1",
            [video.rows[0].current_manifest_version_id, videoId]
          );
          if (!evidence.rows[0]) return { status: 409, body: { error: { code: "MP4_REQUIRED", message: "A stored MP4 artifact for the current manifest is required." } } };
          const approvals = await client.query<{ approval_type: string; reviewer_id: string }>("SELECT approval_type,reviewer_id FROM cadas_video.approvals WHERE video_id=$1 AND manifest_version_id=$2 AND artifact_id=$3 AND decision='approved' AND approval_type IN ('academic','production')", [videoId, video.rows[0].current_manifest_version_id, evidence.rows[0].artifact_id]);
          const academic = approvals.rows.find((row) => row.approval_type === "academic");
          const production = approvals.rows.find((row) => row.approval_type === "production");
          if (!academic || !production || academic.reviewer_id === production.reviewer_id) return { status: 409, body: { error: { code: "DUAL_APPROVAL_REQUIRED", message: "Distinct academic and production approvals for the exact MP4 are required." } } };
          const packageManifest = { schemaVersion: "1.0.0", videoId, manifestVersionId: video.rows[0].current_manifest_version_id, manifestSha256: evidence.rows[0].manifest_sha256, artifactId: evidence.rows[0].artifact_id, artifactSha256: evidence.rows[0].artifact_sha256 };
          const created = await client.query<{ id: string }>("INSERT INTO cadas_video.releases(video_id,manifest_version_id,artifact_id,manifest_sha256,artifact_sha256,package_manifest,released_by) VALUES($1,$2,$3,$4,$5,$6::jsonb,$7) RETURNING id", [videoId, video.rows[0].current_manifest_version_id, evidence.rows[0].artifact_id, evidence.rows[0].manifest_sha256, evidence.rows[0].artifact_sha256, JSON.stringify(packageManifest), actor.id]);
          await client.query("UPDATE cadas_video.videos SET lifecycle_status='released',updated_at=now() WHERE id=$1", [videoId]);
          await client.query("INSERT INTO cadas_video.audit_events(video_id,actor_id,event_type,entity_type,entity_id,details) VALUES($1,$2,'video.released','release',$3,$4::jsonb)", [videoId, actor.id, created.rows[0].id, JSON.stringify(packageManifest)]);
          return { status: 201, body: { id: created.rows[0].id, packageManifest } };
        }

        const getRelease = routeMatch(url.pathname, /^\/api\/releases\/([0-9a-f-]{36})$/i);
        if (getRelease && method === "GET") {
          const rows = await client.query<{ id: string; project_id: string }>(
            "SELECT r.id,v.project_id FROM cadas_video.releases r JOIN cadas_video.videos v ON v.id=r.video_id WHERE r.id=$1",
            [getRelease[1]]
          );
          if (!rows.rows[0]) return { status: 404, body: { error: { code: "NOT_FOUND", message: "Release not found." } } };
          if (!await requireRole(client, rows.rows[0].project_id, actor.id, ["producer","administrator","academic_reviewer","production_reviewer","consumer"])) {
            return { status: 404, body: { error: { code: "NOT_FOUND", message: "Release not found." } } };
          }
          const release = await client.query(
            "SELECT id,video_id,manifest_version_id,artifact_id,manifest_sha256,artifact_sha256,package_manifest,status,released_at FROM cadas_video.releases WHERE id=$1",
            [getRelease[1]]
          );
          if (!release.rows[0]) return { status: 404, body: { error: { code: "NOT_FOUND", message: "Release not found." } } };
          return { status: 200, body: { release: release.rows[0] } };
        }

        const manifestRoute = routeMatch(url.pathname, /^\/api\/videos\/([0-9a-f-]{36})\/manifest$/i);
        if (manifestRoute && (method === "GET" || method === "PUT")) {
          const videoId = manifestRoute[1];
          const video = await client.query<{ project_id: string; current_manifest_version_id: string | null }>("SELECT project_id,current_manifest_version_id FROM cadas_video.videos WHERE id=$1" + (method === "PUT" ? " FOR UPDATE" : ""), [videoId]);
          if (!video.rows[0]) return { status: 404, body: { error: { code: "NOT_FOUND", message: "Video not found." } } };
          const roles = method === "GET" ? ["producer","administrator","academic_reviewer","production_reviewer","consumer"] : ["producer","administrator"];
          if (!await requireRole(client, video.rows[0].project_id, actor.id, roles)) return { status: 404, body: { error: { code: "NOT_FOUND", message: "Video not found." } } };
          if (method === "GET") {
            if (!video.rows[0].current_manifest_version_id) return { status: 200, body: { manifest: null } };
            const current = await client.query("SELECT revision,manifest,manifest_sha256,created_at FROM cadas_video.manifest_versions WHERE id=$1", [video.rows[0].current_manifest_version_id]);
            return { status: 200, body: { manifest: current.rows[0] ?? null } };
          }
          const parsed = manifestInput.safeParse(await readJson(request));
          if (!parsed.success) return { status: 400, body: { error: { code: "VALIDATION_ERROR", details: parsed.error.flatten() } } };
          const manifest = productionManifestSchema.safeParse(parsed.data.manifest);
          if (!manifest.success) return { status: 422, body: { error: { code: "MANIFEST_SCHEMA_INVALID", details: manifest.error.flatten() } } };
          if (manifest.data.videoId !== videoId || manifest.data.projectId !== video.rows[0].project_id) return { status: 422, body: { error: { code: "MANIFEST_SCOPE_MISMATCH", message: "Manifest projectId and videoId must match the target resource." } } };
          const { createHash } = await import("node:crypto");
          const canonical = canonicalJson(parsed.data.manifest);
          const hash = createHash("sha256").update(canonical).digest("hex");
          const latest = await client.query<{ revision: number }>("SELECT COALESCE(MAX(revision),0)+1 AS revision FROM cadas_video.manifest_versions WHERE video_id=$1", [videoId]);
          const created = await client.query<{ id: string }>("INSERT INTO cadas_video.manifest_versions(video_id,revision,manifest,manifest_sha256,created_by) VALUES($1,$2,$3::jsonb,$4,$5) RETURNING id", [videoId, latest.rows[0].revision, JSON.stringify(parsed.data.manifest), hash, actor.id]);
          await client.query("UPDATE cadas_video.videos SET current_manifest_version_id=$1,updated_at=now() WHERE id=$2", [created.rows[0].id, videoId]);
          await client.query("INSERT INTO cadas_video.audit_events(video_id,actor_id,event_type,entity_type,entity_id,details) VALUES($1,$2,'manifest.created','manifest_version',$3,$4::jsonb)", [videoId, actor.id, created.rows[0].id, JSON.stringify({ revision: latest.rows[0].revision, hash, sourceRevision: parsed.data.revision })]);
          return { status: 201, body: { id: created.rows[0].id, revision: latest.rows[0].revision, sha256: hash } };
        }
        return { status: 404, body: { error: { code: "NOT_FOUND", message: "Route not found." } } };
      });
      if (result === null) { send(response, 403, { error: { code: "USER_NOT_PROVISIONED", message: "Authenticated identity is not provisioned for this application." } }); return; }
      let responseBody: Record<string, unknown> = result.body;
      if ("revokeToken" in result && typeof result.revokeToken === "string") {
        let googleRevocation: "revoked" | "failed" = "failed";
        try {
          await revokeGoogleToken(result.revokeToken);
          googleRevocation = "revoked";
        } catch {
          googleRevocation = "failed";
        }
        responseBody = { ...result.body, googleRevocation };
        try {
          await withActor(deps.pool, identity, deps.bootstrapAdmins?.has(identityKey) ?? false, deps.contextSecret, async (client, actor) => {
            const channelId = "channelId" in result && typeof result.channelId === "string" ? result.channelId : "connected-channel";
            await client.query("INSERT INTO cadas_video.audit_events(actor_id,event_type,entity_type,entity_id,details) VALUES($1,'youtube.revocation_result','youtube_channel',$2,$3::jsonb)", [actor.id, channelId, JSON.stringify({ googleRevocation })]);
            return true;
          });
        } catch {
          // Local disconnect is already committed; revocation status remains in the HTTP response.
        }
      }
      send(response, result.status, responseBody);
    } catch (error) {
      const safe = safeError(error);
      send(response, safe.status, { error: { code: safe.code, message: safe.message } });
    }
  });
}
