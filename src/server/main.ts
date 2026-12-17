import { Pool } from "pg";
import { createApiServer } from "./api.js";
import { createOidcAuthenticator } from "./auth.js";
import { createDegradedApiServer } from "./health.js";

const required = ["DATABASE_URL", "OIDC_ISSUER", "OIDC_AUDIENCE", "OIDC_JWKS_URL", "API_CONTEXT_SECRET"] as const;
const missing = required.filter((key) => {
  const value = process.env[key];
  return !value || value.trim().length === 0;
});
// Vercel Services/container runtimes inject PORT; API_PORT stays the operator override for Docker/local runs.
const port = Number(process.env.PORT ?? process.env.API_PORT ?? 8787);

if (missing.length > 0) {
  // Fail closed, but stay observable: serve only honest health endpoints and refuse every
  // dependency-backed route until the deployment environment is configured by the operator.
  process.stderr.write("CADAS Video API degraded start; missing required server configuration: " + missing.join(", ") + "\n");
  const server = createDegradedApiServer(missing);
  server.listen(port, "0.0.0.0", () => process.stdout.write("CADAS Video API (degraded) listening on " + port + "\n"));
  const shutdown = () => server.close(() => process.exit(0));
  process.on("SIGTERM", shutdown);
  process.on("SIGINT", shutdown);
} else {
  if (!/^(?:[a-f0-9]{2}){32,}$/i.test(process.env.API_CONTEXT_SECRET!)) throw new Error("API_CONTEXT_SECRET must be at least 32 bytes encoded as hex.");
  const pool = new Pool({ connectionString: process.env.DATABASE_URL, max: Number(process.env.DATABASE_POOL_MAX ?? 10), ssl: process.env.DATABASE_SSL === "require" ? { rejectUnauthorized: true } : undefined });
  const authenticate = createOidcAuthenticator({
    issuer: process.env.OIDC_ISSUER!,
    audience: process.env.OIDC_AUDIENCE!,
    jwksUrl: process.env.OIDC_JWKS_URL!
  });
  const bootstrapAdmins = new Set((process.env.PLATFORM_ADMIN_IDENTITIES ?? "").split(",").map((value) => value.trim()).filter(Boolean));
  const server = createApiServer({ pool, authenticate, bootstrapAdmins, contextSecret: process.env.API_CONTEXT_SECRET, queueEnabled: process.env.RENDER_QUEUE_ENABLED === "true", aiAuthoringQueueEnabled: process.env.AI_AUTHORING_QUEUE_ENABLED === "true" });
  server.listen(port, "0.0.0.0", () => process.stdout.write("CADAS Video API listening on " + port + "\n"));
  const shutdown = () => { server.close(() => { void pool.end().then(() => process.exit(0)); }); };
  process.on("SIGTERM", shutdown);
  process.on("SIGINT", shutdown);
}
