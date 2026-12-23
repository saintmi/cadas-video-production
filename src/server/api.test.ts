import { afterEach, describe, expect, it, vi } from "vitest";
import type { Pool } from "pg";
import { bearerToken } from "./auth.js";
import { createApiServer } from "./api.js";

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

  async function listen(pool: Pool, authenticate: (token: string) => Promise<{ issuer: string; subject: string }>, contextSecret?: string, queueEnabled = false, aiAuthoringQueueEnabled = false, bootstrapAdmins?: ReadonlySet<string>) {
    server = createApiServer({ pool, authenticate, contextSecret, queueEnabled, aiAuthoringQueueEnabled, bootstrapAdmins });
    await new Promise<void>((resolve) => server?.listen(0, "127.0.0.1", resolve));
    const address = server.address();
    if (!address || typeof address === "string") throw new Error("Test server did not bind a TCP port.");
    return "http://127.0.0.1:" + address.port;
  }

  it("issues a Preview-only session token only to the exact protected Preview origin", async () => {
    const pool = { query: vi.fn(), connect: vi.fn() } as unknown as Pool;
    server = createApiServer({
      pool,
      authenticate: vi.fn(),
      previewSession: {
        token: "preview-test-token",
        identity: { issuer: "https://cadas-video-preview.invalid", subject: "owner-preview-e2e" },
        allowedOrigin: "https://cadas-video-preview.example"
      }
    });
    await new Promise<void>((resolve) => server?.listen(0, "127.0.0.1", resolve));
    const address = server.address();
    if (!address || typeof address === "string") throw new Error("Test server did not bind a TCP port.");
    const base = "http://127.0.0.1:" + address.port;
    const denied = await fetch(base + "/api/preview/session", { method: "POST", headers: { origin: "https://attacker.example" } });
    expect(denied.status).toBe(403);
    const allowed = await fetch(base + "/api/preview/session", { method: "POST", headers: { origin: "https://cadas-video-preview.example" } });
    expect(allowed.status).toBe(200);
    expect(await allowed.json()).toMatchObject({ token: "preview-test-token", previewOnly: true });
    expect(pool.connect).not.toHaveBeenCalled();
  });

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

  it("restricts Gemini pricing policy registration to configured platform administrators", async () => {
    const clientQuery = vi.fn(async (sql: string) => {
      if (sql.startsWith("SELECT id FROM cadas_video.users")) return { rows: [{ id: "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa" }], rowCount: 1 };
      return { rows: [], rowCount: 0 };
    });
    const client = { query: clientQuery, release: vi.fn() };
    const pool = { query: vi.fn(), connect: vi.fn().mockResolvedValue(client) } as unknown as Pool;
    const base = await listen(pool, async () => ({ issuer: "https://issuer.example", subject: "ordinary-user" }), "ab".repeat(32));
    const response = await fetch(base + "/api/ai/authoring-pricing-policies", {
      method: "POST", headers: { authorization: "Bearer valid", "content-type": "application/json" },
      body: JSON.stringify({ id:"gemini-pricing-v1",provider:"google_gemini",modelId:"gemini-3.8-flash",inputUsdPerMillionTokens:1,outputUsdPerMillionTokens:2,effectiveFrom:"2026-12-17T00:00:00Z" })
    });
    expect(response.status).toBe(403);
    expect(clientQuery.mock.calls.some(([sql]) => sql.includes("register_ai_authoring_pricing_policy"))).toBe(false);
  });

  it("registers immutable Gemini pricing only with a configured platform-admin identity", async () => {
    const clientQuery = vi.fn(async (sql: string) => {
      if (sql.startsWith("SELECT id FROM cadas_video.users")) return { rows: [{ id: "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa" }], rowCount: 1 };
      if (sql.includes("register_ai_authoring_pricing_policy")) return { rows: [{ id:"gemini-pricing-v1",model_id:"gemini-3.8-flash",effective_from:"2026-12-17T00:00:00.000Z",effective_to:null }], rowCount: 1 };
      return { rows: [], rowCount: 0 };
    });
    const client = { query: clientQuery, release: vi.fn() };
    const pool = { query: vi.fn(), connect: vi.fn().mockResolvedValue(client) } as unknown as Pool;
    const admins = new Set(["https://issuer.example|platform-admin"]);
    const base = await listen(pool, async () => ({ issuer: "https://issuer.example", subject: "platform-admin" }), "ab".repeat(32), false, false, admins);
    const response = await fetch(base + "/api/ai/authoring-pricing-policies", {
      method: "POST", headers: { authorization: "Bearer valid", "content-type": "application/json" },
      body: JSON.stringify({ id:"gemini-pricing-v1",provider:"google_gemini",modelId:"gemini-3.8-flash",inputUsdPerMillionTokens:1,outputUsdPerMillionTokens:2,effectiveFrom:"2026-12-17T00:00:00Z" })
    });
    expect(response.status).toBe(201);
    expect(await response.json()).toMatchObject({ policy:{id:"gemini-pricing-v1",model_id:"gemini-3.8-flash"} });
    expect(clientQuery.mock.calls.some(([sql]) => sql.includes("register_ai_authoring_pricing_policy"))).toBe(true);
  });

  it("keeps AI authoring enqueue disabled by default", async () => {
    const clientQuery = vi.fn(async (sql: string) => {
      if (sql.startsWith("SELECT id FROM cadas_video.users")) return { rows: [{ id: "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa" }], rowCount: 1 };
      if (sql.startsWith("SELECT 1 FROM cadas_video.project_members")) return { rows: [{ ok: 1 }], rowCount: 1 };
      return { rows: [], rowCount: 0 };
    });
    const client = { query: clientQuery, release: vi.fn() };
    const pool = { query: vi.fn(), connect: vi.fn().mockResolvedValue(client) } as unknown as Pool;
    const base = await listen(pool, async () => ({ issuer: "https://issuer.example", subject: "producer" }), "ab".repeat(32));
    const response = await fetch(base + "/api/projects/cccccccc-cccc-4ccc-8ccc-cccccccccccc/ai-authoring-jobs", {
      method: "POST", headers: { authorization: "Bearer valid", "content-type": "application/json" },
      body: JSON.stringify({ chapterCode:"G04-M01",sessionId:"M01-C1-O1",sourceFingerprint:"a".repeat(64),promptSha256:"b".repeat(64),provider:"google_gemini",modelId:"gemini-3.8-flash",pricingPolicyId:"approved-gemini-v1",idempotencyKey:"ai-authoring-disabled-001",budgetLimitUsd:0.25 })
    });
    expect(response.status).toBe(503);
    expect(await response.json()).toMatchObject({ error: { code: "AI_AUTHORING_QUEUE_DISABLED" } });
    expect(clientQuery.mock.calls.some(([sql]) => sql.includes("enqueue_ai_authoring_job"))).toBe(false);
  });

  it("enqueues only a validated G04-M01 O1 job when the dedicated feature flag is enabled", async () => {
    const jobId = "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb";
    const clientQuery = vi.fn(async (sql: string, params?: unknown[]) => {
      void params;
      if (sql.startsWith("SELECT id FROM cadas_video.users")) return { rows: [{ id: "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa" }], rowCount: 1 };
      if (sql.startsWith("SELECT 1 FROM cadas_video.project_members")) return { rows: [{ ok: 1 }], rowCount: 1 };
      if (sql.includes("enqueue_ai_authoring_job")) return { rows: [{ id: jobId, status: "queued" }], rowCount: 1 };
      return { rows: [], rowCount: 0 };
    });
    const client = { query: clientQuery, release: vi.fn() };
    const pool = { query: vi.fn(), connect: vi.fn().mockResolvedValue(client) } as unknown as Pool;
    const base = await listen(pool, async () => ({ issuer: "https://issuer.example", subject: "producer" }), "ab".repeat(32), false, true);
    const response = await fetch(base + "/api/projects/cccccccc-cccc-4ccc-8ccc-cccccccccccc/ai-authoring-jobs", {
      method: "POST", headers: { authorization: "Bearer valid", "content-type": "application/json" },
      body: JSON.stringify({ chapterCode:"G04-M01",sessionId:"M01-C1-O1",sourceFingerprint:"a".repeat(64),promptSha256:"b".repeat(64),provider:"google_gemini",modelId:"gemini-3.8-flash",pricingPolicyId:"approved-gemini-v1",idempotencyKey:"ai-authoring-enabled-001",budgetLimitUsd:0.25 })
    });
    expect(response.status).toBe(202);
    expect(await response.json()).toMatchObject({ id: jobId, status: "queued" });
    const enqueueCall = clientQuery.mock.calls.find(([sql]) => sql.includes("enqueue_ai_authoring_job"));
    expect(enqueueCall?.[1]?.[1]).toBe("G04-M01");
    expect(enqueueCall?.[1]?.[2]).toBe("M01-C1-O1");
  });

  it("rejects non-pilot AI sessions before calling the database enqueue function", async () => {
    const clientQuery = vi.fn(async (sql: string) => {
      if (sql.startsWith("SELECT id FROM cadas_video.users")) return { rows: [{ id: "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa" }], rowCount: 1 };
      if (sql.startsWith("SELECT 1 FROM cadas_video.project_members")) return { rows: [{ ok: 1 }], rowCount: 1 };
      return { rows: [], rowCount: 0 };
    });
    const client = { query: clientQuery, release: vi.fn() };
    const pool = { query: vi.fn(), connect: vi.fn().mockResolvedValue(client) } as unknown as Pool;
    const base = await listen(pool, async () => ({ issuer: "https://issuer.example", subject: "producer" }), "ab".repeat(32), false, true);
    const response = await fetch(base + "/api/projects/cccccccc-cccc-4ccc-8ccc-cccccccccccc/ai-authoring-jobs", {
      method: "POST", headers: { authorization: "Bearer valid", "content-type": "application/json" },
      body: JSON.stringify({ chapterCode:"G05-M01",sessionId:"M01-C1-O1",sourceFingerprint:"a".repeat(64),promptSha256:"b".repeat(64),provider:"google_gemini",modelId:"gemini-3.8-flash",pricingPolicyId:"approved-gemini-v1",idempotencyKey:"ai-authoring-invalid-001",budgetLimitUsd:0.25 })
    });
    expect(response.status).toBe(400);
    expect(clientQuery.mock.calls.some(([sql]) => sql.includes("enqueue_ai_authoring_job"))).toBe(false);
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
