import { describe, expect, it } from "vitest";
import { decryptYouTubeRefreshToken, encryptYouTubeRefreshToken, parseYouTubeEncryptionKey } from "./credential-vault.js";

const key = "a".repeat(64);

describe("YouTube refresh-token vault", () => {
  it("encrypts and decrypts without embedding the plaintext token", () => {
    const token = "refresh-token-that-must-remain-secret";
    const envelope = encryptYouTubeRefreshToken(token, key);
    expect(envelope).not.toContain(token);
    expect(envelope.split(".")).toHaveLength(4);
    expect(decryptYouTubeRefreshToken(envelope, key)).toBe(token);
  });

  it("uses a fresh nonce for each encryption", () => {
    const first = encryptYouTubeRefreshToken("same-token", key);
    const second = encryptYouTubeRefreshToken("same-token", key);
    expect(first).not.toBe(second);
    expect(first.split(".")[1]).not.toBe(second.split(".")[1]);
  });

  it("rejects malformed keys, envelopes, tampering and wrong keys", () => {
    expect(() => parseYouTubeEncryptionKey("short")).toThrow(/64 hexadecimal/);
    expect(() => decryptYouTubeRefreshToken("v2.a.b.c", key)).toThrow(/Unsupported/);
    const envelope = encryptYouTubeRefreshToken("secret", key);
    expect(() => decryptYouTubeRefreshToken(envelope, "b".repeat(64))).toThrow(/authentication failed/);
    const parts = envelope.split(".");
    parts[3] = (parts[3] === "YQ" ? "Yg" : "YQ");
    expect(() => decryptYouTubeRefreshToken(parts.join("."), key)).toThrow(/authentication failed/);
  });

  it("rejects empty refresh tokens", () => {
    expect(() => encryptYouTubeRefreshToken("", key)).toThrow(/non-empty/);
  });
});
