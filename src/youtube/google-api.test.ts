import { describe, expect, it, vi } from "vitest";
import { beginResumableYouTubeUpload, buildGoogleAuthorizationUrl, createBoundOAuthState, createOAuthState, exchangeGoogleAuthorizationCode, getAuthorizedYouTubeChannel, refreshGoogleAccessToken, revokeGoogleToken, verifyBoundOAuthState, verifyOAuthState, YOUTUBE_SCOPES } from "./google-api.js";

const config = { clientId: "client-id", clientSecret: "client-secret", redirectUri: "https://cadas.example/api/youtube/oauth/callback" };

describe("Google YouTube OAuth adapter", () => {
  it("signs OAuth state and rejects tampering, wrong secrets and expiry", () => {
    const now = 1_800_000_000_000;
    const state = createOAuthState("a".repeat(32), now);
    expect(verifyOAuthState(state, "a".repeat(32), now + 1000)).toBe(true);
    expect(verifyOAuthState(state + "x", "a".repeat(32), now + 1000)).toBe(false);
    expect(verifyOAuthState(state, "b".repeat(32), now + 1000)).toBe(false);
    expect(verifyOAuthState(state, "a".repeat(32), now + 700_000)).toBe(false);
    expect(() => createOAuthState("short", now)).toThrow(/at least 32 bytes/);
  });
  it("requests offline access with the minimum upload, channel-read and analytics scopes", () => {
    const state = createOAuthState("a".repeat(32));
    const url = new URL(buildGoogleAuthorizationUrl(config, state));
    expect(url.searchParams.get("access_type")).toBe("offline");
    expect(url.searchParams.get("prompt")).toBe("consent");
    expect(url.searchParams.get("scope")?.split(" ")).toEqual([...YOUTUBE_SCOPES]);
  });
  it("exchanges a one-time authorization code using the exact redirect URI", async () => {
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(new Response(JSON.stringify({ access_token: "access", refresh_token: "refresh", expires_in: 3600, token_type: "Bearer" }), { status: 200 }));
    const result = await exchangeGoogleAuthorizationCode(config, "one-time-code", fetcher);
    expect(result.refresh_token).toBe("refresh");
    expect(new URLSearchParams(String(fetcher.mock.calls[0][1]?.body)).get("redirect_uri")).toBe(config.redirectUri);
  });
  it("revokes a Google OAuth token", async () => {
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(new Response(null, { status: 200 }));
    await expect(revokeGoogleToken("refresh-secret", fetcher)).resolves.toBeUndefined();
    expect(fetcher).toHaveBeenCalledWith("https://oauth2.googleapis.com/revoke", expect.objectContaining({ method: "POST" }));
  });
  it("reports Google revocation failures", async () => {
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(new Response(null, { status: 503 }));
    await expect(revokeGoogleToken("refresh-secret", fetcher)).rejects.toThrow(/revocation failed/);
  });
  it("refreshes an access token through Google OAuth", async () => {
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(new Response(JSON.stringify({ access_token: "new-access", expires_in: 3600, token_type: "Bearer" }), { status: 200 }));
    const result = await refreshGoogleAccessToken(config, "refresh-secret", fetcher);
    expect(result.access_token).toBe("new-access");
    expect(String(fetcher.mock.calls[0][1]?.body)).toContain("refresh_token=refresh-secret");
  });
  it("reads the channel identity from channels.list(mine=true)", async () => {
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(new Response(JSON.stringify({ items: [{ id: "UC123", snippet: { title: "MathMastery RPG" }, statistics: { subscriberCount: "3000" } }] }), { status: 200 }));
    const channel = await getAuthorizedYouTubeChannel("access", fetcher);
    expect(channel.id).toBe("UC123");
    expect(channel.snippet?.title).toBe("MathMastery RPG");
    expect(String(fetcher.mock.calls[0][0])).toContain("mine=true");
  });
  it("opens resumable upload as private by default when requested", async () => {
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(new Response(null, { status: 200, headers: { location: "https://www.googleapis.com/upload/youtube/session/abc" } }));
    const url = await beginResumableYouTubeUpload("access", { snippet: { title: "Draft lesson", description: "Draft", categoryId: "27" }, status: { privacyStatus: "private", selfDeclaredMadeForKids: true } }, 1024, fetcher);
    expect(url).toContain("/session/");
    expect(String(fetcher.mock.calls[0][1]?.body)).toContain('"privacyStatus":"private"');
  });
  it("rejects invalid upload lengths and non-HTTPS upload session URLs", async () => {
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(new Response(null, { status: 200, headers: { location: "http://bad.test/upload" } }));
    await expect(beginResumableYouTubeUpload("access", { snippet: { title: "Draft", description: "", categoryId: "27" }, status: { privacyStatus: "private" } }, 0, fetcher)).rejects.toThrow(/positive safe integer/);
    await expect(beginResumableYouTubeUpload("access", { snippet: { title: "Draft", description: "", categoryId: "27" }, status: { privacyStatus: "private" } }, 10, fetcher)).rejects.toThrow(/valid resumable upload URL/);
  });
});

describe("operator-bound OAuth state", () => {
  const actor = {
    userId: "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
    issuer: "https://identity.example/",
    subject: "operator-subject"
  };

  it("returns signed state bound to the initiating operator", () => {
    const now = 1_800_000_000_000;
    const state = createBoundOAuthState("a".repeat(32), actor, now);
    expect(verifyBoundOAuthState(state, "a".repeat(32), now + 1000)).toMatchObject({
      actorUserId: actor.userId,
      identityIssuer: actor.issuer,
      identitySubject: actor.subject,
      issuedAt: now
    });
  });

  it("rejects tampering, wrong secret, expiry and malformed actor binding", () => {
    const now = 1_800_000_000_000;
    const state = createBoundOAuthState("a".repeat(32), actor, now);
    expect(verifyBoundOAuthState(state + "x", "a".repeat(32), now)).toBeNull();
    expect(verifyBoundOAuthState(state, "b".repeat(32), now)).toBeNull();
    expect(verifyBoundOAuthState(state, "a".repeat(32), now + 700_000)).toBeNull();
    expect(() => createBoundOAuthState("a".repeat(32), { ...actor, userId: "not-a-uuid" }, now)).toThrow(/valid initiating operator/);
  });
});
