import type { PoolClient } from "pg";
import { decryptYouTubeRefreshToken } from "../youtube/credential-vault.js";
import { getAuthorizedYouTubeChannel, refreshGoogleAccessToken, type GoogleOAuthConfig } from "../youtube/google-api.js";

export type YouTubeTokenProviderConfig = {
  oauth: Pick<GoogleOAuthConfig, "clientId" | "clientSecret">;
  encryptionKey: string;
  expectedChannelId: string;
};

export type YouTubeAuthorizedSession = {
  accessToken: string;
  channel: { id: string; title: string | null };
  refreshAccessToken: () => Promise<string>;
};

/**
 * Resolve a short-lived YouTube access token from the owner's encrypted,
 * RLS-protected connection row. The caller MUST supply a PoolClient already
 * running inside the signed CADAS actor transaction; this helper never opens
 * a privileged connection or returns the refresh token.
 */
export async function getYouTubeAuthorizedSession(
  client: Pick<PoolClient, "query">,
  ownerUserId: string,
  config: YouTubeTokenProviderConfig,
  fetcher: typeof fetch = fetch
): Promise<YouTubeAuthorizedSession> {
  if (!ownerUserId) throw new Error("An authenticated YouTube connection owner is required.");
  const result = await client.query<{ channel_id: string; refresh_token_envelope: string | null }>(
    "SELECT channel_id,refresh_token_envelope FROM cadas_video.youtube_connections WHERE owner_user_id=$1 AND disconnected_at IS NULL",
    [ownerUserId]
  );
  const connection = result.rows[0];
  if (!connection?.refresh_token_envelope) throw new Error("The authenticated operator has no active YouTube connection.");
  if (connection.channel_id !== config.expectedChannelId) throw new Error("The stored YouTube connection does not match the configured channel.");
  const refreshToken = decryptYouTubeRefreshToken(connection.refresh_token_envelope, config.encryptionKey);
  const tokens = await refreshGoogleAccessToken(config.oauth, refreshToken, fetcher);
  if (!tokens.access_token) throw new Error("Google did not return a usable YouTube access token.");
  const channel = await getAuthorizedYouTubeChannel(tokens.access_token, fetcher);
  if (channel.id !== config.expectedChannelId || channel.id !== connection.channel_id) {
    throw new Error("The refreshed Google authorization resolved to an unexpected YouTube channel.");
  }
  const refreshAccessToken = async () => {
    const refreshed = await refreshGoogleAccessToken(config.oauth, refreshToken, fetcher);
    if (!refreshed.access_token) throw new Error("Google did not return a refreshed YouTube access token.");
    return refreshed.access_token;
  };
  return { accessToken: tokens.access_token, channel: { id: channel.id, title: channel.snippet?.title ?? null }, refreshAccessToken };
}
