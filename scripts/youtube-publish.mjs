import { waitForYouTubeProcessing } from "./lib/youtube-processing.mjs";
import { createHash } from "node:crypto";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { execFileSync } from "node:child_process";
const [videoArgument, metadataArgument, outputArgument] = process.argv.slice(2);
const required = ["YOUTUBE_CLIENT_ID", "YOUTUBE_CLIENT_SECRET", "YOUTUBE_REFRESH_TOKEN", "YOUTUBE_EXPECTED_CHANNEL_ID", "YOUTUBE_PRIVACY_STATUS", "YOUTUBE_MADE_FOR_KIDS"];
for (const key of required) if (!process.env[key]) throw new Error("Missing required environment variable: " + key);
const privacyStatus = process.env.YOUTUBE_PRIVACY_STATUS;
if (!["private", "unlisted", "public"].includes(privacyStatus)) throw new Error("YOUTUBE_PRIVACY_STATUS must be private, unlisted, or public.");
if (privacyStatus === "public" && process.env.YOUTUBE_PUBLIC_RELEASE_APPROVED !== "true") throw new Error("Public release requires YOUTUBE_PUBLIC_RELEASE_APPROVED=true after human approval.");
if (!["true", "false"].includes(process.env.YOUTUBE_MADE_FOR_KIDS)) throw new Error("YOUTUBE_MADE_FOR_KIDS must be explicitly true or false after audience review.");
if (!videoArgument || !metadataArgument) throw new Error("Usage: node scripts/youtube-publish.mjs <final.mp4> <youtube-metadata.json> [publication-record.json]");
const videoPath = path.resolve(videoArgument);
const metadataPath = path.resolve(metadataArgument);
const outputPath = path.resolve(outputArgument ?? path.join(path.dirname(metadataPath), "youtube-publication.json"));
const video = await readFile(videoPath);
if (!video.length) throw new Error("Video file is empty.");
const metadata = JSON.parse(await readFile(metadataPath, "utf8"));
if (typeof metadata.title !== "string" || !metadata.title.trim() || typeof metadata.description !== "string" || !Array.isArray(metadata.tags)) throw new Error("Invalid YouTube metadata package.");
const probe = JSON.parse(execFileSync("ffprobe", ["-v", "error", "-show_streams", "-show_format", "-of", "json", videoPath], { encoding: "utf8" }));
if (!probe.streams?.some((stream) => stream.codec_type === "video")) throw new Error("Final MP4 has no video stream.");
if (!probe.streams?.some((stream) => stream.codec_type === "audio")) throw new Error("Final MP4 has no audio stream; refusing to upload a silent lesson.");
if (!(Number(probe.format?.duration) > 0)) throw new Error("Final MP4 duration could not be verified.");
const hash = createHash("sha256").update(video).digest("hex");
const tokenResponse = await fetch("https://oauth2.googleapis.com/token", {
  method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" },
  body: new URLSearchParams({ client_id: process.env.YOUTUBE_CLIENT_ID, client_secret: process.env.YOUTUBE_CLIENT_SECRET, refresh_token: process.env.YOUTUBE_REFRESH_TOKEN, grant_type: "refresh_token" })
});
const tokenBody = await tokenResponse.json();
if (!tokenResponse.ok || !tokenBody.access_token) throw new Error("Google OAuth refresh failed: " + (tokenBody.error ?? tokenResponse.status));
const accessToken = tokenBody.access_token;
const api = async (url, init = {}) => {
  const response = await fetch(url, { ...init, headers: { authorization: "Bearer " + accessToken, ...(init.headers ?? {}) } });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error("YouTube API failed (" + response.status + "): " + (body.error?.message ?? "unknown error"));
  return body;
};
const channel = await api("https://www.googleapis.com/youtube/v3/channels?part=snippet&mine=true");
const channelInfo = channel.items?.[0];
if (!channelInfo || channelInfo.id !== process.env.YOUTUBE_EXPECTED_CHANNEL_ID) throw new Error("Authorized YouTube channel does not match YOUTUBE_EXPECTED_CHANNEL_ID; refusing upload.");
const sessionResponse = await fetch("https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status", {
  method: "POST",
  headers: { authorization: "Bearer " + accessToken, "content-type": "application/json; charset=UTF-8", "x-upload-content-type": "video/mp4", "x-upload-content-length": String(video.length) },
  body: JSON.stringify({ snippet: { title: metadata.title.slice(0, 100), description: metadata.description.slice(0, 5000), tags: metadata.tags.slice(0, 30), categoryId: metadata.categoryId ?? "27", defaultLanguage: metadata.language ?? "id" }, status: { privacyStatus, selfDeclaredMadeForKids: process.env.YOUTUBE_MADE_FOR_KIDS === "true" } })
});
if (!sessionResponse.ok) throw new Error("Could not initialize YouTube resumable upload: HTTP " + sessionResponse.status);
const uploadUrl = sessionResponse.headers.get("location");
if (!uploadUrl || !uploadUrl.startsWith("https://www.googleapis.com/")) throw new Error("YouTube returned an invalid upload session URL.");
const uploadResponse = await fetch(uploadUrl, { method: "PUT", headers: { "content-type": "video/mp4", "content-length": String(video.length), "content-range": "bytes 0-" + (video.length - 1) + "/" + video.length }, body: video });
const uploadBody = await uploadResponse.json().catch(() => ({}));
if (!uploadResponse.ok || !uploadBody.id) throw new Error("YouTube video upload did not complete: HTTP " + uploadResponse.status);
const videoId = uploadBody.id;
const processingTimeoutSeconds = Number(process.env.YOUTUBE_PROCESSING_TIMEOUT_SECONDS ?? 900);
const processingPollSeconds = Number(process.env.YOUTUBE_PROCESSING_POLL_SECONDS ?? 15);
if (!Number.isInteger(processingTimeoutSeconds) || processingTimeoutSeconds < 30 || processingTimeoutSeconds > 3600) throw new Error("YOUTUBE_PROCESSING_TIMEOUT_SECONDS must be an integer from 30 to 3600.");
if (!Number.isInteger(processingPollSeconds) || processingPollSeconds < 5 || processingPollSeconds > 60) throw new Error("YOUTUBE_PROCESSING_POLL_SECONDS must be an integer from 5 to 60.");
const processing = await waitForYouTubeProcessing({
  videoId,
  expectedChannelId: channelInfo.id,
  expectedDurationSeconds: Number(probe.format.duration),
  timeoutMs: processingTimeoutSeconds * 1000,
  pollIntervalMs: processingPollSeconds * 1000,
  getVideo: async (id) => {
    const verified = await api("https://www.googleapis.com/youtube/v3/videos?part=id,snippet,status,contentDetails,processingDetails&id=" + encodeURIComponent(id));
    return verified.items?.[0] ?? null;
  }
});
const publishedVideo = processing.video;
const thumbnailPath = path.join(path.dirname(metadataPath), "youtube-thumbnail.png");
try {
  const thumbnail = await readFile(thumbnailPath);
  const thumbResponse = await fetch("https://www.googleapis.com/upload/youtube/v3/thumbnails/set?videoId=" + encodeURIComponent(videoId), { method: "POST", headers: { authorization: "Bearer " + accessToken, "content-type": "image/png", "content-length": String(thumbnail.length) }, body: thumbnail });
  if (!thumbResponse.ok) throw new Error("Thumbnail upload failed: HTTP " + thumbResponse.status);
} catch (error) {
  throw new Error("Video uploaded but thumbnail step failed; publication is incomplete and must be retried/reconciled. " + (error instanceof Error ? error.message : String(error)));
}
let playlistId = null;
if (metadata.playlistTitle) {
  const playlists = await api("https://www.googleapis.com/youtube/v3/playlists?part=snippet&mine=true&maxResults=50");
  const existing = (playlists.items ?? []).find((item) => item.snippet?.title === metadata.playlistTitle);
  if (existing) playlistId = existing.id;
  else {
    const created = await api("https://www.googleapis.com/youtube/v3/playlists?part=snippet,status", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ snippet: { title: metadata.playlistTitle, description: "Seri video pembelajaran CADAS." }, status: { privacyStatus } }) });
    playlistId = created.id;
  }
  if (playlistId) await api("https://www.googleapis.com/youtube/v3/playlistItems?part=snippet", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ snippet: { playlistId, resourceId: { kind: "youtube#video", videoId } } }) });
}
const record = {
  schemaVersion: "1.0.0", status: "published_verified", chapterCode: process.env.CADAS_CHAPTER_CODE ?? null,
  sessionId: process.env.CADAS_SESSION_ID ?? null, videoId, channelId: channelInfo.id,
  title: publishedVideo.snippet?.title ?? metadata.title, privacyStatus: publishedVideo.status?.privacyStatus ?? privacyStatus,
  watchUrl: "https://www.youtube.com/watch?v=" + videoId,
  embedUrl: "https://www.youtube-nocookie.com/embed/" + videoId,
  playlistId, sourceVideoSha256: hash, sourceVideoBytes: video.length,
  processingStatus: processing.processingStatus, uploadStatus: processing.uploadStatus,
  durationSeconds: processing.durationSeconds,
  thumbnailStatus: "uploaded", verifiedAt: new Date().toISOString()
};
await mkdir(path.dirname(outputPath), { recursive: true });
await writeFile(outputPath, JSON.stringify(record, null, 2) + "\n");
process.stdout.write(JSON.stringify({ status: record.status, videoId, watchUrl: record.watchUrl, privacyStatus: record.privacyStatus, playlistId, sourceVideoSha256: hash, outputPath }, null, 2) + "\n");
