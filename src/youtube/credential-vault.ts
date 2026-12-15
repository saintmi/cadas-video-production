import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";

/**
 * Versioned AES-256-GCM envelope for server-side OAuth refresh tokens.
 * The key must be a 32-byte hex value supplied outside the database.
 * The envelope is safe to persist; the key must never be persisted with it.
 */
export function parseYouTubeEncryptionKey(encoded: string): Buffer {
  if (!/^[a-f0-9]{64}$/i.test(encoded)) {
    throw new Error("YouTube token encryption key must be exactly 32 bytes encoded as 64 hexadecimal characters.");
  }
  return Buffer.from(encoded, "hex");
}

export function encryptYouTubeSecret(secret: string, encodedKey: string): string {
  if (!secret || secret.trim() !== secret) throw new Error("A non-empty YouTube secret is required.");
  const key = parseYouTubeEncryptionKey(encodedKey);
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key, iv);
  const ciphertext = Buffer.concat([cipher.update(secret, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return ["v1", iv.toString("base64url"), tag.toString("base64url"), ciphertext.toString("base64url")].join(".");
}

export function decryptYouTubeSecret(envelope: string, encodedKey: string): string {
  const key = parseYouTubeEncryptionKey(encodedKey);
  const parts = envelope.split(".");
  if (parts.length !== 4 || parts[0] !== "v1") throw new Error("Unsupported YouTube credential envelope.");
  const [, ivPart, tagPart, ciphertextPart] = parts;
  const iv = Buffer.from(ivPart, "base64url");
  const tag = Buffer.from(tagPart, "base64url");
  const ciphertext = Buffer.from(ciphertextPart, "base64url");
  if (iv.length !== 12 || tag.length !== 16 || ciphertext.length === 0) throw new Error("Malformed YouTube credential envelope.");
  try {
    const decipher = createDecipheriv("aes-256-gcm", key, iv);
    decipher.setAuthTag(tag);
    return Buffer.concat([decipher.update(ciphertext), decipher.final()]).toString("utf8");
  } catch {
    throw new Error("YouTube credential authentication failed.");
  }
}

/** Backward-compatible, purpose-specific wrappers for stored OAuth refresh tokens. */
export function encryptYouTubeRefreshToken(refreshToken: string, encodedKey: string): string {
  return encryptYouTubeSecret(refreshToken, encodedKey);
}

export function decryptYouTubeRefreshToken(envelope: string, encodedKey: string): string {
  return decryptYouTubeSecret(envelope, encodedKey);
}
