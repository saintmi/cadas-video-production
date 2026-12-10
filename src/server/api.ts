import { createServer, type IncomingMessage, type Server, type ServerResponse } from "node:http";
import type { Pool, PoolClient } from "pg";
import { z } from "zod";
import { bearerToken, type VerifiedIdentity } from "./auth.js";

type ApiDependencies = {
  pool: Pool;
  authenticate: (token: string) => Promise<VerifiedIdentity>;
  bootstrapAdmins?: ReadonlySet<string>;
};
type Actor = { id: string; identity: VerifiedIdentity };
const projectInput = z.object({ code: z.string().trim().min(2).max(40).regex(/^[A-Za-z0-9_-]+$/), title: z.string().trim().min(2).max(160), description: z.string().max(2000).optional() });
const videoInput = z.object({ code: z.string().trim().min(2).max(40).regex(/^[A-Za-z0-9_-]+$/), title: z.string().trim().min(2).max(200), learnerLevel: z.string().trim().min(2).max(100) });
const manifestInput = z.object({ manifest: z.record(z.string(), z.unknown()), revision: z.string().trim().min(1).max(80) });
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
  return { status: 500, code: "INTERNAL_ERROR", message: "The request could not be completed." };
}
async function actorFor(client: PoolClient, identity: VerifiedIdentity): Promise<Actor | null> {
  const result = await client.query<{ id: string }>(
    "SELECT id FROM cadas_video.users WHERE identity_issuer = $1 AND identity_subject = $2 AND status = 'active'",
    [identity.issuer, identity.subject]
  );
  return result.rows[0] ? { id: result.rows[0].id, identity } : null;
}
async function withActor<T>(pool: Pool, identity: VerifiedIdentity, isPlatformAdmin: boolean, operation: (client: PoolClient, actor: Actor) => Promise<T>): Promise<T | null> {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query("SELECT set_config('app.identity_issuer', $1, true), set_config('app.identity_subject', $2, true)", [identity.issuer, identity.subject]);
    const actor = await actorFor(client, identity);
    if (!actor) { await client.query("ROLLBACK"); return null; }
    await client.query("SELECT set_config('app.user_id', $1, true)", [actor.id]);
    await client.query("SELECT set_config('app.platform_admin', $1, true)", [isPlatformAdmin ? "true" : "false"]);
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
    if (method === "GET" && url.pathname === "/api/health/ready") {
      try { await deps.pool.query("SELECT 1"); send(response, 200, { status: "ready" }); }
      catch { send(response, 503, { status: "not_ready" }); }
      return;
    }
    const token = bearerToken(request.headers.authorization);
    if (!token) { send(response, 401, { error: { code: "UNAUTHENTICATED", message: "Bearer token required." } }); return; }
    let identity: VerifiedIdentity;
    try { identity = await deps.authenticate(token); }
    catch { send(response, 401, { error: { code: "INVALID_TOKEN", message: "Authentication failed." } }); return; }

    try {
      const identityKey = identity.issuer + "|" + identity.subject;
      const result = await withActor(deps.pool, identity, deps.bootstrapAdmins?.has(identityKey) ?? false, async (client, actor) => {
        if (method === "GET" && url.pathname === "/api/projects") {
          const rows = await client.query("SELECT p.id, p.code, p.title, p.description, p.status, p.created_at FROM cadas_video.projects p JOIN cadas_video.project_members pm ON pm.project_id=p.id WHERE pm.user_id=$1 ORDER BY p.created_at DESC", [actor.id]);
          return { status: 200, body: { items: rows.rows } };
        }
        if (method === "POST" && url.pathname === "/api/projects") {
          const identityKey = actor.identity.issuer + "|" + actor.identity.subject;
          if (!deps.bootstrapAdmins?.has(identityKey)) return { status: 403, body: { error: { code: "FORBIDDEN", message: "Project creation requires a configured platform administrator." } } };
          const parsed = projectInput.safeParse(await readJson(request));
          if (!parsed.success) return { status: 400, body: { error: { code: "VALIDATION_ERROR", details: parsed.error.flatten() } } };
          const created = await client.query<{ id: string }>("INSERT INTO cadas_video.projects(code,title,description) VALUES($1,$2,$3) RETURNING id", [parsed.data.code, parsed.data.title, parsed.data.description ?? null]);
          await client.query("INSERT INTO cadas_video.project_members(project_id,user_id,role,granted_by) VALUES($1,$2,'administrator',$2)", [created.rows[0].id, actor.id]);
          await client.query("INSERT INTO cadas_video.audit_events(actor_id,event_type,entity_type,entity_id,details) VALUES($1,'project.created','project',$2,$3::jsonb)", [actor.id, created.rows[0].id, JSON.stringify({ code: parsed.data.code })]);
          return { status: 201, body: { id: created.rows[0].id } };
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
          await client.query("INSERT INTO cadas_video.audit_events(video_id,actor_id,event_type,entity_type,entity_id,details) VALUES($1,$2,'video.created','video',$1,$3::jsonb)", [created.rows[0].id, actor.id, JSON.stringify({ projectId, code: parsed.data.code })]);
          return { status: 201, body: { id: created.rows[0].id } };
        }
        const manifestRoute = routeMatch(url.pathname, /^\/api\/videos\/([0-9a-f-]{36})\/manifest$/i);
        if (manifestRoute && (method === "GET" || method === "PUT")) {
          const videoId = manifestRoute[1];
          const video = await client.query<{ project_id: string; current_manifest_version_id: string | null }>("SELECT project_id,current_manifest_version_id FROM cadas_video.videos WHERE id=$1", [videoId]);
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
      send(response, result.status, result.body);
    } catch (error) {
      const safe = safeError(error);
      send(response, safe.status, { error: { code: safe.code, message: safe.message } });
    }
  });
}
