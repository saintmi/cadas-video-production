import { describe, expect, it, vi } from "vitest";
import { encryptYouTubeRefreshToken } from "../youtube/credential-vault.js";
import { getYouTubeAuthorizedSession } from "./youtube-token-provider.js";

const ownerId = "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa";
const key = "a".repeat(64);
const config = { oauth: { clientId: "client-id", clientSecret: "client-secret" }, encryptionKey: key, expectedChannelId: "UC2og7gtOGHFXm7rpSGpljLQ" };

describe("RLS-scoped YouTube token provider", () => {
  it("decrypts only the owner-scoped stored token, refreshes it and verifies the channel", async () => {
    const envelope = encryptYouTubeRefreshToken("refresh-secret", key);
    const query = vi.fn().mockResolvedValue({ rows: [{ channel_id: config.expectedChannelId, refresh_token_envelope: envelope }], rowCount: 1 });
    const client = { query } as never;
    const fetcher = vi.fn<typeof fetch>()
      .mockResolvedValueOnce(new Response(JSON.stringify({ access_token: "access-secret", expires_in: 3600, token_type: "Bearer" }), { status: 200 }))
      .mockResolvedValueOnce(new Response(JSON.stringify({ items: [{ id: config.expectedChannelId, snippet: { title: "MathMastery RPG" } }] }), { status: 200 }))
      .mockResolvedValueOnce(new Response(JSON.stringify({ access_token: "access-refreshed", expires_in: 3600, token_type: "Bearer" }), { status: 200 }));
    const result = await getYouTubeAuthorizedSession(client, ownerId, config, fetcher);
    expect(result).toMatchObject({ accessToken: "access-secret", channel: { id: config.expectedChannelId, title: "MathMastery RPG" } });
    expect(typeof result.refreshAccessToken).toBe("function");
    expect(query).toHaveBeenCalledWith(expect.stringContaining("owner_user_id=$1"), [ownerId]);
    expect(JSON.stringify(result)).not.toContain("refresh-secret");
    await expect(result.refreshAccessToken()).resolves.toBe("access-refreshed");
  });

  it("fails closed when no active connection exists", async () => {
    const client = { query: vi.fn().mockResolvedValue({ rows: [], rowCount: 0 }) } as never;
    await expect(getYouTubeAuthorizedSession(client, ownerId, config, vi.fn())).rejects.toThrow(/no active YouTube connection/);
  });

  it("rejects a stored connection for a different channel before refreshing", async () => {
    const client = { query: vi.fn().mockResolvedValue({ rows: [{ channel_id: "UC0000000000000000000000", refresh_token_envelope: encryptYouTubeRefreshToken("refresh-secret", key) }], rowCount: 1 }) } as never;
    const fetcher = vi.fn<typeof fetch>();
    await expect(getYouTubeAuthorizedSession(client, ownerId, config, fetcher)).rejects.toThrow(/does not match/);
    expect(fetcher).not.toHaveBeenCalled();
  });

  it("rejects a Google refresh that resolves to a different channel", async () => {
    const client = { query: vi.fn().mockResolvedValue({ rows: [{ channel_id: config.expectedChannelId, refresh_token_envelope: encryptYouTubeRefreshToken("refresh-secret", key) }], rowCount: 1 }) } as never;
    const fetcher = vi.fn<typeof fetch>()
      .mockResolvedValueOnce(new Response(JSON.stringify({ access_token: "access-secret", expires_in: 3600, token_type: "Bearer" }), { status: 200 }))
      .mockResolvedValueOnce(new Response(JSON.stringify({ items: [{ id: "UC0000000000000000000000" }] }), { status: 200 }));
    await expect(getYouTubeAuthorizedSession(client, ownerId, config, fetcher)).rejects.toThrow(/unexpected YouTube channel/);
  });
});
