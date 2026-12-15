import { afterEach, describe, expect, it, vi } from "vitest";
import type { Pool } from "pg";
import { createApiServer } from "./api.js";
import { createDegradedApiServer } from "./health.js";

describe("degraded health-only API server", () => {
  let server: ReturnType<typeof createDegradedApiServer> | undefined;
  afterEach(async () => {
    if (server?.listening) await new Promise<void>((resolve, reject) => server?.close((error) => error ? reject(error) : resolve()));
    server = undefined;
  });

  async function listenDegraded(missing: readonly string[]) {
    server = createDegradedApiServer(missing);
    await new Promise<void>((resolve) => server?.listen(0, "127.0.0.1", resolve));
    const address = server.address();
    if (!address || typeof address === "string") throw new Error("Test server did not bind a TCP port.");
    return "http://127.0.0.1:" + address.port;
  }

  it("reports liveness without any dependency", async () => {
    const base = await listenDegraded(["DATABASE_URL", "OIDC_ISSUER"]);
    const live = await fetch(base + "/api/health/live");
    expect(live.status).toBe(200);
    expect(await live.json()).toEqual({ status: "live", mode: "degraded" });
  });

  it("reports not_ready with missing key names only and refuses every other route", async () => {
    const base = await listenDegraded(["DATABASE_URL", "OIDC_ISSUER", "API_CONTEXT_SECRET"]);
    const ready = await fetch(base + "/api/health/ready");
    expect(ready.status).toBe(503);
    expect(await ready.json()).toEqual({ status: "not_ready", reason: "missing_configuration", missing: ["DATABASE_URL", "OIDC_ISSUER", "API_CONTEXT_SECRET"] });
    const projects = await fetch(base + "/api/projects");
    expect(projects.status).toBe(503);
    expect(await projects.json()).toMatchObject({ error: { code: "SERVICE_NOT_CONFIGURED" } });
    const root = await fetch(base + "/");
    expect(root.status).toBe(503);
  });
});

describe("configured API server health endpoints", () => {
  let server: ReturnType<typeof createApiServer> | undefined;
  afterEach(async () => {
    if (server?.listening) await new Promise<void>((resolve, reject) => server?.close((error) => error ? reject(error) : resolve()));
    server = undefined;
  });

  it("exposes public liveness without touching the database", async () => {
    const query = vi.fn();
    const pool = { query, connect: vi.fn() } as unknown as Pool;
    server = createApiServer({ pool, authenticate: vi.fn(), contextSecret: "ab".repeat(32), queueEnabled: false });
    await new Promise<void>((resolve) => server?.listen(0, "127.0.0.1", resolve));
    const address = server.address();
    if (!address || typeof address === "string") throw new Error("Test server did not bind a TCP port.");
    const base = "http://127.0.0.1:" + address.port;
    const live = await fetch(base + "/api/health/live");
    expect(live.status).toBe(200);
    expect(await live.json()).toEqual({ status: "live" });
    const ready = await fetch(base + "/api/health/ready");
    expect(ready.status).toBe(200);
    expect(query).toHaveBeenCalledTimes(1);
  });
});
