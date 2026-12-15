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
  const youtubeClientId = process.env.GOOGLE_YOUTUBE_CLIENT_ID;
  const youtubeClientSecret = process.env.GOOGLE_YOUTUBE_CLIENT_SECRET;
  const youtubeRedirectUri = process.env.GOOGLE_YOUTUBE_REDIRECT_URI;
  const youtubeStateSecret = process.env.GOOGLE_YOUTUBE_OAUTH_STATE_SECRET;
  const youtubeEncryptionKey = process.env.GOOGLE_YOUTUBE_TOKEN_ENCRYPTION_KEY;
  const youtubeChannelId = process.env.GOOGLE_YOUTUBE_CHANNEL_ID;
  const youtubeConfigured = [youtubeClientId, youtubeClientSecret, youtubeRedirectUri, youtubeStateSecret, youtubeEncryptionKey, youtubeChannelId].every((value) => Boolean(value?.trim()));
  if (youtubeConfigured && (!youtubeRedirectUri!.startsWith("https://") || !/^UC[A-Za-z0-9_-]{22}$/.test(youtubeChannelId!))) {
    throw new Error("Google YouTube redirect URI must use HTTPS and channel ID must be a valid YouTube channel ID.");
  }
  const youtubeOAuth = youtubeConfigured ? {
    config: { clientId: youtubeClientId!, clientSecret: youtubeClientSecret!, redirectUri: youtubeRedirectUri! },
    stateSecret: youtubeStateSecret!,
    encryptionKey: youtubeEncryptionKey!,
    expectedChannelId: youtubeChannelId!
  } : undefined;
  const server = createApiServer({ pool, authenticate, bootstrapAdmins, contextSecret: process.env.API_CONTEXT_SECRET, queueEnabled: process.env.RENDER_QUEUE_ENABLED === "true", youtubeOAuth });
  server.listen(port, "0.0.0.0", () => process.stdout.write("CADAS Video API listening on " + port + "\n"));
  const shutdown = () => { server.close(() => { void pool.end().then(() => process.exit(0)); }); };
  process.on("SIGTERM", shutdown);
  process.on("SIGINT", shutdown);
}
