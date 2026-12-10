import { createRemoteJWKSet, jwtVerify } from "jose";

export type VerifiedIdentity = { issuer: string; subject: string };

export function bearerToken(header: string | undefined): string | null {
  if (!header) return null;
  const match = /^Bearer\s+([^\s]+)$/i.exec(header);
  return match?.[1] ?? null;
}

export function createOidcAuthenticator(config: { issuer: string; audience: string; jwksUrl: string }) {
  const jwks = createRemoteJWKSet(new URL(config.jwksUrl));
  return async (token: string): Promise<VerifiedIdentity> => {
    const verified = await jwtVerify(token, jwks, { issuer: config.issuer, audience: config.audience });
    if (typeof verified.payload.sub !== "string" || !verified.payload.sub) throw new Error("Token subject is missing.");
    if (typeof verified.payload.iss !== "string") throw new Error("Token issuer is missing.");
    return { issuer: verified.payload.iss, subject: verified.payload.sub };
  };
}
