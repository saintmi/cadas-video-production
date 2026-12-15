import { afterEach, describe, expect, it, vi } from "vitest";
import type { Pool } from "pg";
import { bearerToken } from "./auth.js";
import { createApiServer } from "./api.js";
import { createBoundOAuthState } from "../youtube/google-api.js";

describe("OIDC bearer parsing", () => {
  it("accepts a single bearer token and rejects malformed authorization", () => {
    expect(bearerToken("Bearer abc.def.ghi")).toBe("abc.def.ghi");
    expect(bearerToken("bearer token")).toBe("token");
    expect(bearerToken("Basic abc")).toBeNull();
    expect(bearerToken(undefined)).toBeNull();
    expect(bearerToken("Bearer a b")).toBeNull();
  });
});

describe("control-plane HTTP boundary", () => {
  let server: ReturnType<typeof createApiServer> | undefined;
  afterEach(async () => {
    if (server?.listening) await new Promise<void>((resolve, reject) => server?.close((error) => error ? reject(error) : resolve()));
    server = undefined;
  });

  async function listen(pool: Pool, authenticate: (token: string) => Promise<{ issuer: string; subject: string }>, contextSecret?: string, queueEnabled = false, youtubeOAuth?: { config: { clientId: string; clientSecret: string; redirectUri: string }; stateSecret: string; encryptionKey: string; expectedChannelId: string }) {
    server = createApiServer({ pool, authenticate, contextSecret, queueEnabled, youtubeOAuth });
    await new Promise<void>((resolve) => server?.listen(0, "127.0.0.1", resolve));
    const address = server.address();
    if (!address || typeof address === "string") throw new Error("Test server did not bind a TCP port.");
    return "http://127.0.0.1:" + address.port;
  }

  it("keeps readiness public but does not expose application data without a token", async () => {
    const query = vi.fn().mockResolvedValue({ rows: [], rowCount: 0 });
    const pool = { query, connect: vi.fn() } as unknown as Pool;
    const base = await listen(pool, vi.fn());
    const ready = await fetch(base + "/api/health/ready");
    expect(ready.status).toBe(200);
    expect(await ready.json()).toEqual({ status: "ready" });
    const projects = await fetch(base + "/api/projects");
    expect(projects.status).toBe(401);
    expect(query).toHaveBeenCalledTimes(1);
  });

  it("rejects invalid bearer tokens without opening a database transaction", async () => {
    const connect = vi.fn();
    const pool = { query: vi.fn(), connect } as unknown as Pool;
    const base = await listen(pool, async () => { throw new Error("invalid token"); });
    const response = await fetch(base + "/api/projects", { headers: { authorization: "Bearer invalid" } });
    expect(response.status).toBe(401);
    expect(await response.json()).toMatchObject({ error: { code: "INVALID_TOKEN" } });
    expect(connect).not.toHaveBeenCalled();
  });

  it("keeps render enqueue disabled unless a verified worker is explicitly enabled", async () => {
    const clientQuery = vi.fn(async (sql: string) => {
      if (sql.startsWith("SELECT id FROM cadas_video.users")) return { rows: [{ id: "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa" }], rowCount: 1 };
      if (sql.startsWith("SELECT project_id,current_manifest_version_id FROM cadas_video.videos")) return { rows: [{ project_id: "cccccccc-cccc-4ccc-8ccc-cccccccccccc", current_manifest_version_id: "dddddddd-dddd-4ddd-8ddd-dddddddddddd" }], rowCount: 1 };
      if (sql.startsWith("SELECT 1 FROM cadas_video.project_members")) return { rows: [{ ok: 1 }], rowCount: 1 };
      return { rows: [], rowCount: 0 };
    });
    const client = { query: clientQuery, release: vi.fn() };
    const pool = { query: vi.fn(), connect: vi.fn().mockResolvedValue(client) } as unknown as Pool;
    const base = await listen(pool, async () => ({ issuer: "https://issuer.example", subject: "producer" }), "ab".repeat(32));
    const response = await fetch(base + "/api/videos/dddddddd-dddd-4ddd-8ddd-dddddddddddd/render-jobs", {
      method: "POST",
      headers: { authorization: "Bearer valid", "content-type": "application/json" },
      body: JSON.stringify({ jobType: "full_render", validationRunId: "eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee", idempotencyKey: "disabled-queue-test" })
    });
    expect(response.status).toBe(503);
    expect(await response.json()).toMatchObject({ error: { code: "RENDER_QUEUE_DISABLED" } });
    expect(clientQuery.mock.calls.some(([sql]) => sql.includes("INSERT INTO cadas_video.render_jobs"))).toBe(false);
    expect(client.release).toHaveBeenCalledTimes(1);
  });

  it("does not disclose a release to an authenticated user outside its project", async () => {
    const query = vi.fn(async () => ({ rows: [], rowCount: 0 }));
    const clientQuery = vi.fn(async (sql: string) => {
      if (sql.startsWith("SELECT id FROM cadas_video.users")) return { rows: [{ id: "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa" }], rowCount: 1 };
      if (sql.startsWith("SELECT r.id,v.project_id FROM cadas_video.releases")) return { rows: [{ id: "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb", project_id: "cccccccc-cccc-4ccc-8ccc-cccccccccccc" }], rowCount: 1 };
      if (sql.startsWith("SELECT 1 FROM cadas_video.project_members")) return { rows: [], rowCount: 0 };
      return { rows: [], rowCount: 0 };
    });
    const client = { query: clientQuery, release: vi.fn() };
    const pool = { query, connect: vi.fn().mockResolvedValue(client) } as unknown as Pool;
    const base = await listen(pool, async () => ({ issuer: "https://issuer.example", subject: "outsider" }), "ab".repeat(32));
    const response = await fetch(base + "/api/releases/bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb", { headers: { authorization: "Bearer valid" } });
    expect(response.status).toBe(404);
    expect(await response.json()).toMatchObject({ error: { code: "NOT_FOUND" } });
    expect(clientQuery).toHaveBeenCalledWith(
      expect.stringContaining("SELECT 1 FROM cadas_video.project_members"),
      ["cccccccc-cccc-4ccc-8ccc-cccccccccccc", "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa", ["producer","administrator","academic_reviewer","production_reviewer","consumer"]]
    );
    expect(clientQuery.mock.calls.some(([sql]) => sql.startsWith("SELECT id,video_id,manifest_version_id"))).toBe(false);
    expect(client.release).toHaveBeenCalledTimes(1);
  });
});


describe("YouTube OAuth HTTP callback", () => {
  const realFetch = globalThis.fetch;
  let server: ReturnType<typeof createApiServer> | undefined;
  afterEach(async () => {
    vi.unstubAllGlobals();
    if (server?.listening) await new Promise<void>((resolve, reject) => server?.close((error) => error ? reject(error) : resolve()));
    server = undefined;
  });

  const actor = { id: "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa", issuer: "https://issuer.example", subject: "youtube-owner" };
  const oauth = {
    config: { clientId: "client-id", clientSecret: "client-secret", redirectUri: "https://cadas.example/api/youtube/oauth/callback" },
    stateSecret: "a".repeat(32),
    encryptionKey: "07".repeat(32),
    expectedChannelId: "UC2og7gtOGHFXm7rpSGpljLQ"
  };

  async function listenCallback(clientQuery: (sql: string, params?: unknown[]) => Promise<{ rows: unknown[]; rowCount: number }>) {
    const client = { query: clientQuery, release: vi.fn() };
    const pool = { query: vi.fn(), connect: vi.fn().mockResolvedValue(client) } as unknown as Pool;
    server = createApiServer({ pool, authenticate: vi.fn(), contextSecret: "ab".repeat(32), youtubeOAuth: oauth });
    await new Promise<void>((resolve) => server?.listen(0, "127.0.0.1", resolve));
    const address = server.address();
    if (!address || typeof address === "string") throw new Error("Test server did not bind a TCP port.");
    return { base: "http://127.0.0.1:" + address.port, client };
  }

  it("rejects malformed and expired callback state before opening a database connection", async () => {
    const connect = vi.fn();
    const pool = { query: vi.fn(), connect } as unknown as Pool;
    server = createApiServer({ pool, authenticate: vi.fn(), contextSecret: "ab".repeat(32), youtubeOAuth: oauth });
    await new Promise<void>((resolve) => server?.listen(0, "127.0.0.1", resolve));
    const address = server.address();
    if (!address || typeof address === "string") throw new Error("Test server did not bind a TCP port.");
    const base = "http://127.0.0.1:" + address.port;
    const response = await realFetch(base + "/api/youtube/oauth/callback?code=code&state=invalid");
    expect(response.status).toBe(400);
    expect(await response.json()).toMatchObject({ error: { code: "INVALID_OAUTH_STATE" } });
    expect(connect).not.toHaveBeenCalled();
  });

  it("completes callback only for the expected channel and stores an encrypted refresh token", async () => {
    const state = createBoundOAuthState(oauth.stateSecret, { userId: actor.id, issuer: actor.issuer, subject: actor.subject });
    const nonce = JSON.parse(Buffer.from(state.split(".")[0], "base64url").toString("utf8")).nonce;
    let insertedEnvelope: unknown;
    const clientQuery = vi.fn(async (sql: string, params?: unknown[]) => {
      if (sql.startsWith("INSERT INTO cadas_video.youtube_connections")) insertedEnvelope = params?.[3];
      if (sql.startsWith("SELECT id FROM cadas_video.users")) return { rows: [{ id: actor.id }], rowCount: 1 };
      if (sql.startsWith("SELECT actor_user_id,identity_issuer,identity_subject,consumed_at,expires_at")) return { rows: [{ actor_user_id: actor.id, identity_issuer: actor.issuer, identity_subject: actor.subject, consumed_at: null, expires_at: new Date(Date.now() + 60_000) }], rowCount: 1 };
      return { rows: [], rowCount: 1 };
    });
    const { base } = await listenCallback(clientQuery);
    const fetcher = vi.fn<typeof fetch>()
      .mockResolvedValueOnce(new Response(JSON.stringify({ access_token: "access-secret", refresh_token: "refresh-secret", expires_in: 3600, token_type: "Bearer" }), { status: 200 }))
      .mockResolvedValueOnce(new Response(JSON.stringify({ items: [{ id: oauth.expectedChannelId, snippet: { title: "MathMastery RPG" } }] }), { status: 200 }));
    vi.stubGlobal("fetch", fetcher);
    const response = await realFetch(base + "/api/youtube/oauth/callback?code=one-time-code&state=" + encodeURIComponent(state));
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body).toMatchObject({ status: "connected", channel: { id: oauth.expectedChannelId, title: "MathMastery RPG" } });
    expect(JSON.stringify(body)).not.toContain("refresh-secret");
    expect(insertedEnvelope).toBeDefined();
    expect(String(insertedEnvelope)).not.toContain("refresh-secret");
    expect(String(insertedEnvelope).startsWith("v1.")).toBe(true);
    expect(clientQuery.mock.calls.some(([sql]) => sql.startsWith("UPDATE cadas_video.youtube_oauth_states SET consumed_at"))).toBe(true);
    expect(nonce).toBeTruthy();
  });

  it("rejects a callback initiated by a different or deactivated CADAS operator", async () => {
    const state = createBoundOAuthState(oauth.stateSecret, { userId: actor.id, issuer: actor.issuer, subject: actor.subject });
    const clientQuery = vi.fn(async (sql: string) => {
      if (sql.startsWith("SELECT id FROM cadas_video.users")) return { rows: [{ id: "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb" }], rowCount: 1 };
      return { rows: [], rowCount: 0 };
    });
    const { base } = await listenCallback(clientQuery);
    const response = await realFetch(base + "/api/youtube/oauth/callback?code=one-time-code&state=" + encodeURIComponent(state));
    expect(response.status).toBe(403);
    expect(await response.json()).toMatchObject({ error: { code: "OAUTH_ACTOR_MISMATCH" } });
    expect(clientQuery.mock.calls.some(([sql]) => sql.includes("youtube_connections"))).toBe(false);
  });

  it("starts OAuth only for an active authenticated CADAS operator and persists a hashed nonce", async () => {
    let persistedNonceHash: unknown;
    const clientQuery = vi.fn(async (sql: string, params?: unknown[]) => {
      if (sql.startsWith("INSERT INTO cadas_video.youtube_oauth_states")) persistedNonceHash = params?.[0];
      if (sql.startsWith("SELECT id FROM cadas_video.users")) return { rows: [{ id: actor.id }], rowCount: 1 };
      return { rows: [], rowCount: 1 };
    });
    const client = { query: clientQuery, release: vi.fn() };
    const pool = { query: vi.fn(), connect: vi.fn().mockResolvedValue(client) } as unknown as Pool;
    server = createApiServer({
      pool,
      authenticate: vi.fn().mockResolvedValue({ issuer: actor.issuer, subject: actor.subject }),
      contextSecret: "ab".repeat(32),
      youtubeOAuth: oauth
    });
    await new Promise<void>((resolve) => server?.listen(0, "127.0.0.1", resolve));
    const address = server.address();
    if (!address || typeof address === "string") throw new Error("Test server did not bind a TCP port.");
    const response = await realFetch("http://127.0.0.1:" + address.port + "/api/youtube/oauth/start", {
      method: "POST",
      headers: { authorization: "Bearer operator-token" }
    });
    expect(response.status).toBe(200);
    const body = await response.json();
    const authorizationUrl = new URL(body.authorizationUrl);
    expect(authorizationUrl.origin).toBe("https://accounts.google.com");
    expect(authorizationUrl.searchParams.get("client_id")).toBe(oauth.config.clientId);
    expect(authorizationUrl.searchParams.get("scope")).toContain("youtube.upload");
    expect(authorizationUrl.searchParams.get("state")).toBeTruthy();
    expect(persistedNonceHash).toBeDefined();
    expect(String(persistedNonceHash)).toMatch(/^[a-f0-9]{64}$/);
    expect(JSON.stringify(body)).not.toContain(oauth.config.clientSecret);
  });

  it("rejects replayed OAuth nonce before exchanging the Google code", async () => {
    const state = createBoundOAuthState(oauth.stateSecret, { userId: actor.id, issuer: actor.issuer, subject: actor.subject });
    const clientQuery = vi.fn(async (sql: string) => {
      if (sql.startsWith("SELECT id FROM cadas_video.users")) return { rows: [{ id: actor.id }], rowCount: 1 };
      if (sql.startsWith("SELECT actor_user_id,identity_issuer,identity_subject,consumed_at,expires_at")) return { rows: [{ actor_user_id: actor.id, identity_issuer: actor.issuer, identity_subject: actor.subject, consumed_at: new Date(), expires_at: new Date(Date.now() + 60_000) }], rowCount: 1 };
      return { rows: [], rowCount: 0 };
    });
    const { base } = await listenCallback(clientQuery);
    const fetcher = vi.fn<typeof fetch>();
    vi.stubGlobal("fetch", fetcher);
    const response = await realFetch(base + "/api/youtube/oauth/callback?code=replayed-code&state=" + encodeURIComponent(state));
    expect(response.status).toBe(400);
    expect(await response.json()).toMatchObject({ error: { code: "OAUTH_STATE_REPLAY_OR_EXPIRED" } });
    expect(fetcher).not.toHaveBeenCalled();
  });


  it("refuses to store a refresh token when Google authorizes a different YouTube channel", async () => {
    const state = createBoundOAuthState(oauth.stateSecret, { userId: actor.id, issuer: actor.issuer, subject: actor.subject });
    const clientQuery = vi.fn(async (sql: string) => {
      if (sql.startsWith("SELECT id FROM cadas_video.users")) return { rows: [{ id: actor.id }], rowCount: 1 };
      if (sql.startsWith("SELECT actor_user_id,identity_issuer,identity_subject,consumed_at,expires_at")) return { rows: [{ actor_user_id: actor.id, identity_issuer: actor.issuer, identity_subject: actor.subject, consumed_at: null, expires_at: new Date(Date.now() + 60_000) }], rowCount: 1 };
      return { rows: [], rowCount: 1 };
    });
    const { base } = await listenCallback(clientQuery);
    const fetcher = vi.fn<typeof fetch>()
      .mockResolvedValueOnce(new Response(JSON.stringify({ access_token: "access-secret", refresh_token: "refresh-secret", expires_in: 3600, token_type: "Bearer" }), { status: 200 }))
      .mockResolvedValueOnce(new Response(JSON.stringify({ items: [{ id: "UC0000000000000000000000", snippet: { title: "Wrong channel" } }] }), { status: 200 }));
    vi.stubGlobal("fetch", fetcher);
    const response = await realFetch(base + "/api/youtube/oauth/callback?code=wrong-channel-code&state=" + encodeURIComponent(state));
    expect(response.status).toBe(403);
    expect(await response.json()).toMatchObject({ error: { code: "YOUTUBE_CHANNEL_MISMATCH" } });
    expect(clientQuery.mock.calls.some(([sql]) => sql.startsWith("INSERT INTO cadas_video.youtube_connections"))).toBe(false);
  });


  it("returns a safe denial response without opening a DB connection", async () => {
    const connect = vi.fn();
    const pool = { query: vi.fn(), connect } as unknown as Pool;
    server = createApiServer({ pool, authenticate: vi.fn(), contextSecret: "ab".repeat(32), youtubeOAuth: oauth });
    await new Promise<void>((resolve) => server?.listen(0, "127.0.0.1", resolve));
    const address = server.address();
    if (!address || typeof address === "string") throw new Error("Test server did not bind a TCP port.");
    const response = await realFetch("http://127.0.0.1:" + address.port + "/api/youtube/oauth/callback?error=access_denied");
    expect(response.status).toBe(400);
    expect(await response.json()).toMatchObject({ error: { code: "GOOGLE_OAUTH_DENIED" } });
    expect(connect).not.toHaveBeenCalled();
  });

  it("fails closed when Google does not return a refresh token", async () => {
    const state = createBoundOAuthState(oauth.stateSecret, { userId: actor.id, issuer: actor.issuer, subject: actor.subject });
    const clientQuery = vi.fn(async (sql: string) => {
      if (sql.startsWith("SELECT id FROM cadas_video.users")) return { rows: [{ id: actor.id }], rowCount: 1 };
      if (sql.startsWith("SELECT actor_user_id,identity_issuer,identity_subject,consumed_at,expires_at")) return { rows: [{ actor_user_id: actor.id, identity_issuer: actor.issuer, identity_subject: actor.subject, consumed_at: null, expires_at: new Date(Date.now() + 60_000) }], rowCount: 1 };
      return { rows: [], rowCount: 1 };
    });
    const { base } = await listenCallback(clientQuery);
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(new Response(JSON.stringify({ access_token: "access-only", expires_in: 3600, token_type: "Bearer" }), { status: 200 }));
    vi.stubGlobal("fetch", fetcher);
    const response = await realFetch(base + "/api/youtube/oauth/callback?code=no-refresh-token&state=" + encodeURIComponent(state));
    expect(response.status).toBe(500);
    expect(await response.json()).toMatchObject({ error: { code: "YOUTUBE_OAUTH_CALLBACK_FAILED" } });
    expect(clientQuery.mock.calls.some(([sql]) => sql.startsWith("INSERT INTO cadas_video.youtube_connections"))).toBe(false);
    expect(clientQuery.mock.calls.some(([sql]) => sql === "ROLLBACK")).toBe(true);
  });

  it("does not persist a connection when Google rejects the authorization-code exchange", async () => {
    const state = createBoundOAuthState(oauth.stateSecret, { userId: actor.id, issuer: actor.issuer, subject: actor.subject });
    const clientQuery = vi.fn(async (sql: string) => {
      if (sql.startsWith("SELECT id FROM cadas_video.users")) return { rows: [{ id: actor.id }], rowCount: 1 };
      if (sql.startsWith("SELECT actor_user_id,identity_issuer,identity_subject,consumed_at,expires_at")) return { rows: [{ actor_user_id: actor.id, identity_issuer: actor.issuer, identity_subject: actor.subject, consumed_at: null, expires_at: new Date(Date.now() + 60_000) }], rowCount: 1 };
      return { rows: [], rowCount: 1 };
    });
    const { base } = await listenCallback(clientQuery);
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(new Response(JSON.stringify({ error: "invalid_grant" }), { status: 400 }));
    vi.stubGlobal("fetch", fetcher);
    const response = await realFetch(base + "/api/youtube/oauth/callback?code=expired-code&state=" + encodeURIComponent(state));
    expect(response.status).toBe(500);
    expect(await response.json()).toMatchObject({ error: { code: "YOUTUBE_OAUTH_CALLBACK_FAILED" } });
    expect(clientQuery.mock.calls.some(([sql]) => sql.startsWith("INSERT INTO cadas_video.youtube_connections"))).toBe(false);
    expect(clientQuery.mock.calls.some(([sql]) => sql === "ROLLBACK")).toBe(true);
  });

});


describe("YouTube connection HTTP lifecycle", () => {
  const realFetch = globalThis.fetch;
  let server: ReturnType<typeof createApiServer> | undefined;
  afterEach(async () => {
    vi.unstubAllGlobals();
    if (server?.listening) await new Promise<void>((resolve, reject) => server?.close((error) => error ? reject(error) : resolve()));
    server = undefined;
  });
  const actor = { id: "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa", issuer: "https://issuer.example", subject: "youtube-owner" };
  const oauth = {
    config: { clientId: "client-id", clientSecret: "client-secret", redirectUri: "https://cadas.example/api/youtube/oauth/callback" },
    stateSecret: "a".repeat(32),
    encryptionKey: "07".repeat(32),
    expectedChannelId: "UC2og7gtOGHFXm7rpSGpljLQ"
  };
  async function listenConnection(clientQuery: (sql: string, params?: unknown[]) => Promise<{ rows: unknown[]; rowCount: number }>) {
    const client = { query: clientQuery, release: vi.fn() };
    const pool = { query: vi.fn(), connect: vi.fn().mockResolvedValue(client) } as unknown as Pool;
    server = createApiServer({ pool, authenticate: vi.fn().mockResolvedValue({ issuer: actor.issuer, subject: actor.subject }), contextSecret: "ab".repeat(32), youtubeOAuth: oauth });
    await new Promise<void>((resolve) => server?.listen(0, "127.0.0.1", resolve));
    const address = server.address();
    if (!address || typeof address === "string") throw new Error("Test server did not bind a TCP port.");
    return { base: "http://127.0.0.1:" + address.port, client };
  }

  it("returns owner-scoped connection metadata without exposing encrypted credentials", async () => {
    const clientQuery = vi.fn(async (sql: string) => {
      if (sql.startsWith("SELECT id FROM cadas_video.users")) return { rows: [{ id: actor.id }], rowCount: 1 };
      if (sql.startsWith("SELECT channel_id,channel_title,connected_at,updated_at")) return { rows: [{ channel_id: oauth.expectedChannelId, channel_title: "MathMastery RPG", connected_at: new Date("2026-12-01T00:00:00Z"), updated_at: new Date("2026-12-02T00:00:00Z") }], rowCount: 1 };
      return { rows: [], rowCount: 0 };
    });
    const { base } = await listenConnection(clientQuery);
    const response = await realFetch(base + "/api/youtube/connection", { headers: { authorization: "Bearer valid" } });
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body).toMatchObject({ connected: true, channel: { id: oauth.expectedChannelId, title: "MathMastery RPG" } });
    expect(JSON.stringify(body)).not.toContain("refresh_token");
    expect(clientQuery.mock.calls.some(([sql]) => sql.includes("refresh_token_envelope"))).toBe(false);
  });

  it("commits local credential removal before calling Google's revocation endpoint", async () => {
    const envelope = (await import("../youtube/credential-vault.js")).encryptYouTubeRefreshToken("refresh-secret", oauth.encryptionKey);
    let localCommit = false;
    const clientQuery = vi.fn(async (sql: string) => {
      if (sql.startsWith("SELECT id FROM cadas_video.users")) return { rows: [{ id: actor.id }], rowCount: 1 };
      if (sql.startsWith("SELECT channel_id,refresh_token_envelope")) return { rows: [{ channel_id: oauth.expectedChannelId, refresh_token_envelope: envelope }], rowCount: 1 };
      if (sql === "COMMIT") localCommit = true;
      return { rows: [], rowCount: 1 };
    });
    const { base } = await listenConnection(clientQuery);
    const fetcher = vi.fn(async (input: RequestInfo | URL) => {
      expect(String(input)).toContain("oauth2.googleapis.com/revoke");
      expect(localCommit).toBe(true);
      return new Response("", { status: 200 });
    });
    vi.stubGlobal("fetch", fetcher);
    const response = await realFetch(base + "/api/youtube/connection", { method: "DELETE", headers: { authorization: "Bearer valid" } });
    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({ disconnected: true, googleRevocation: "revoked" });
    expect(clientQuery.mock.calls.some(([sql]) => sql.startsWith("UPDATE cadas_video.youtube_connections SET disconnected_at=now()") )).toBe(true);
    expect(clientQuery.mock.calls.some(([sql]) => sql.startsWith("INSERT INTO cadas_video.audit_events") && sql.includes("youtube.revocation_result"))).toBe(true);
    expect(fetcher).toHaveBeenCalledTimes(1);
  });

  it("keeps the local connection disconnected when Google's revocation endpoint fails", async () => {
    const envelope = (await import("../youtube/credential-vault.js")).encryptYouTubeRefreshToken("refresh-secret", oauth.encryptionKey);
    const clientQuery = vi.fn(async (sql: string) => {
      if (sql.startsWith("SELECT id FROM cadas_video.users")) return { rows: [{ id: actor.id }], rowCount: 1 };
      if (sql.startsWith("SELECT channel_id,refresh_token_envelope")) return { rows: [{ channel_id: oauth.expectedChannelId, refresh_token_envelope: envelope }], rowCount: 1 };
      return { rows: [], rowCount: 1 };
    });
    const { base } = await listenConnection(clientQuery);
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(new Response("revocation unavailable", { status: 503 }));
    vi.stubGlobal("fetch", fetcher);
    const response = await realFetch(base + "/api/youtube/connection", { method: "DELETE", headers: { authorization: "Bearer valid" } });
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body).toMatchObject({ disconnected: true, googleRevocation: "failed" });
    expect(clientQuery.mock.calls.some(([sql]) => sql.startsWith("UPDATE cadas_video.youtube_connections SET disconnected_at=now()") )).toBe(true);
    expect(JSON.stringify(body)).not.toContain("refresh-secret");
  });
});
