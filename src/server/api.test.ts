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

  async function listen(pool: Pool, authenticate: (token: string) => Promise<{ issuer: string; subject: string }>) {
    server = createApiServer({ pool, authenticate });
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
});
