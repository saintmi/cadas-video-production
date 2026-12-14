import { Pool } from "pg";
import { createApiServer } from "./api.js";
import { createOidcAuthenticator } from "./auth.js";

const required = ["DATABASE_URL","OIDC_ISSUER","OIDC_AUDIENCE","OIDC_JWKS_URL","API_CONTEXT_SECRET"] as const;
for (const key of required) if (!process.env[key]) throw new Error("Missing required server configuration: " + key);
if (!/^(?:[a-f0-9]{2}){32,}$/i.test(process.env.API_CONTEXT_SECRET!)) throw new Error("API_CONTEXT_SECRET must be at least 32 bytes encoded as hex.");
const pool = new Pool({ connectionString: process.env.DATABASE_URL, max: Number(process.env.DATABASE_POOL_MAX ?? 10), ssl: process.env.DATABASE_SSL === "require" ? { rejectUnauthorized: true } : undefined });
const authenticate = createOidcAuthenticator({
  issuer: process.env.OIDC_ISSUER!,
  audience: process.env.OIDC_AUDIENCE!,
  jwksUrl: process.env.OIDC_JWKS_URL!
});
const bootstrapAdmins = new Set((process.env.PLATFORM_ADMIN_IDENTITIES ?? "").split(",").map((value) => value.trim()).filter(Boolean));
const server = createApiServer({ pool, authenticate, bootstrapAdmins, contextSecret: process.env.API_CONTEXT_SECRET, queueEnabled: process.env.RENDER_QUEUE_ENABLED === "true" });
const port = Number(process.env.API_PORT ?? 8787);
server.listen(port, "0.0.0.0", () => process.stdout.write("CADAS Video API listening on " + port + "\n"));
const shutdown = () => { server.close(() => { void pool.end().then(() => process.exit(0)); }); };
process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
