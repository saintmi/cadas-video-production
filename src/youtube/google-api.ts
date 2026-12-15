import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

export const YOUTUBE_SCOPES = [
  "https://www.googleapis.com/auth/youtube.upload",
  "https://www.googleapis.com/auth/youtube.readonly"
] as const;

export type GoogleOAuthConfig = { clientId: string; clientSecret: string; redirectUri: string };
export type GoogleTokenResponse = { access_token: string; expires_in: number; refresh_token?: string; scope?: string; token_type: string };

export function createOAuthState(secret: string, now = Date.now()): string {
  if (Buffer.byteLength(secret) < 32) throw new Error("OAuth state secret must contain at least 32 bytes.");
  const payload = Buffer.from(JSON.stringify({ nonce: randomBytes(24).toString("base64url"), issuedAt: now })).toString("base64url");
  return payload + "." + createHmac("sha256", secret).update(payload).digest("base64url");
}

export function verifyOAuthState(state: string, secret: string, now = Date.now(), maxAgeMs = 600_000): boolean {
  if (Buffer.byteLength(secret) < 32 || !Number.isFinite(now) || maxAgeMs <= 0) return false;
  const parts = state.split(".");
  if (parts.length !== 2 || !parts[0] || !parts[1]) return false;
  const expected = createHmac("sha256", secret).update(parts[0]).digest();
  const actual = Buffer.from(parts[1], "base64url");
  if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) return false;
  try {
    const payload = JSON.parse(Buffer.from(parts[0], "base64url").toString("utf8")) as { issuedAt?: number; nonce?: string };
    return typeof payload.issuedAt === "number" && typeof payload.nonce === "string" && payload.nonce.length >= 16 && payload.issuedAt <= now && now - payload.issuedAt <= maxAgeMs;
  } catch { return false; }
}

export function buildGoogleAuthorizationUrl(config: GoogleOAuthConfig, state: string): string {
  const url = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  url.search = new URLSearchParams({ client_id: config.clientId, redirect_uri: config.redirectUri, response_type: "code", scope: YOUTUBE_SCOPES.join(" "), access_type: "offline", prompt: "consent", include_granted_scopes: "true", state }).toString();
  return url.toString();
}

async function readGoogleJson<T>(response: Response): Promise<T> {
  const body = await response.json() as T & { error?: string };
  if (!response.ok) throw new Error("Google API request failed (" + response.status + "): " + (body.error ?? "unknown_error"));
  return body;
}

export async function exchangeGoogleAuthorizationCode(config: GoogleOAuthConfig, code: string, fetcher: typeof fetch = fetch): Promise<GoogleTokenResponse> {
  const response = await fetcher("https://oauth2.googleapis.com/token", { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ code, client_id: config.clientId, client_secret: config.clientSecret, redirect_uri: config.redirectUri, grant_type: "authorization_code" }) });
  return readGoogleJson<GoogleTokenResponse>(response);
}

/** Revokes a Google OAuth token. The caller must still erase local credentials if revocation fails. */
export async function revokeGoogleToken(token: string, fetcher: typeof fetch = fetch): Promise<void> {
  if (!token) throw new Error("A Google OAuth token is required for revocation.");
  const response = await fetcher("https://oauth2.googleapis.com/revoke", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ token })
  });
  if (!response.ok) throw new Error("Google token revocation failed (" + response.status + ").");
}

