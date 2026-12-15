import { waitForYouTubeProcessing } from "./lib/youtube-processing.mjs";
import { uploadResumableYouTubeVideo } from "./lib/youtube-upload.mjs";
import { createHash, createHmac } from "node:crypto";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { Pool } from "pg";
import { getYouTubeAuthorizedSession } from "../dist-server/src/server/youtube-token-provider.js";
import { encryptYouTubeSecret, decryptYouTubeSecret } from "../dist-server/src/youtube/credential-vault.js";

const [videoArgument, metadataArgument, outputArgument] = process.argv.slice(2);
const required = [
  "DATABASE_URL", "API_CONTEXT_SECRET", "OIDC_ISSUER", "GOOGLE_YOUTUBE_OPERATOR_SUBJECT",
  "GOOGLE_YOUTUBE_CLIENT_ID", "GOOGLE_YOUTUBE_CLIENT_SECRET", "GOOGLE_YOUTUBE_TOKEN_ENCRYPTION_KEY",
  "GOOGLE_YOUTUBE_CHANNEL_ID", "YOUTUBE_PRIVACY_STATUS", "YOUTUBE_MADE_FOR_KIDS",
  "CADAS_CHAPTER_CODE", "CADAS_SESSION_ID"
];
for (const key of required) if (!process.env[key]) throw new Error("Missing required environment variable: " + key);
const privacyStatus = process.env.YOUTUBE_PRIVACY_STATUS;
if (!["private", "unlisted", "public"].includes(privacyStatus)) throw new Error("YOUTUBE_PRIVACY_STATUS must be private, unlisted, or public.");
if (privacyStatus !== "private" && process.env.YOUTUBE_NONPRIVATE_RELEASE_APPROVED !== "true") throw new Error("Non-private YouTube release requires explicit human approval.");
if (!["true", "false"].includes(process.env.YOUTUBE_MADE_FOR_KIDS)) throw new Error("YOUTUBE_MADE_FOR_KIDS must be explicitly true or false after audience review.");
if (!/^(?:[a-f0-9]{2}){32,}$/i.test(process.env.API_CONTEXT_SECRET)) throw new Error("API_CONTEXT_SECRET must be at least 32 bytes encoded as hex.");
if (!/^[a-f0-9]{64}$/i.test(process.env.GOOGLE_YOUTUBE_TOKEN_ENCRYPTION_KEY)) throw new Error("GOOGLE_YOUTUBE_TOKEN_ENCRYPTION_KEY must be 32 bytes encoded as hex.");
if (!videoArgument || !metadataArgument) throw new Error("Usage: node scripts/youtube-publish.mjs <final.mp4> <youtube-metadata.json> [publication-record.json]");

const chapterCode = process.env.CADAS_CHAPTER_CODE.trim();
const sessionId = process.env.CADAS_SESSION_ID.trim();
if (chapterCode.length < 2 || chapterCode.length > 80 || sessionId.length < 2 || sessionId.length > 160) throw new Error("CADAS_CHAPTER_CODE or CADAS_SESSION_ID has an invalid length.");
const videoPath = path.resolve(videoArgument);
const metadataPath = path.resolve(metadataArgument);
const outputPath = path.resolve(outputArgument ?? path.join(path.dirname(metadataPath), "..", "youtube-publications", sessionId + ".json"));
const video = await readFile(videoPath);
if (!video.length) throw new Error("Video file is empty.");
const metadata = JSON.parse(await readFile(metadataPath, "utf8"));
if (typeof metadata.title !== "string" || !metadata.title.trim() || typeof metadata.description !== "string" || !Array.isArray(metadata.tags)) throw new Error("Invalid YouTube metadata package.");
const probe = JSON.parse(execFileSync("ffprobe", ["-v", "error", "-show_streams", "-show_format", "-of", "json", videoPath], { encoding: "utf8" }));
if (!probe.streams?.some((stream) => stream.codec_type === "video")) throw new Error("Final MP4 has no video stream.");
if (!probe.streams?.some((stream) => stream.codec_type === "audio")) throw new Error("Final MP4 has no audio stream; refusing to upload a silent lesson.");
const expectedDurationSeconds = Number(probe.format?.duration);
if (!(expectedDurationSeconds > 0)) throw new Error("Final MP4 duration could not be verified.");
const sourceHash = createHash("sha256").update(video).digest("hex");
const expectedChannelId = process.env.GOOGLE_YOUTUBE_CHANNEL_ID;
const encryptionKey = process.env.GOOGLE_YOUTUBE_TOKEN_ENCRYPTION_KEY;
const selfDeclaredMadeForKids = process.env.YOUTUBE_MADE_FOR_KIDS === "true";
const safeMetadata = {
  title: metadata.title.slice(0, 100),
  description: metadata.description.slice(0, 5000),
  tags: metadata.tags.slice(0, 30),
  categoryId: metadata.categoryId ?? "27",
  defaultLanguage: metadata.language ?? "id"
};
const idempotencyKey = createHash("sha256")
  .update([expectedChannelId, sourceHash, chapterCode, sessionId].join("|"))
  .digest("hex");

async function withYouTubeOwnerContext(run) {
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    max: 1,
    ssl: process.env.DATABASE_SSL === "require" ? { rejectUnauthorized: true } : undefined
  });
  const client = await pool.connect();
  try {
    const setContext = async (userId) => {
      const payload = JSON.stringify({
        issuer: process.env.OIDC_ISSUER,
        subject: process.env.GOOGLE_YOUTUBE_OPERATOR_SUBJECT,
        userId,
        platformAdmin: false
      });
      const signature = createHmac("sha256", Buffer.from(process.env.API_CONTEXT_SECRET, "hex")).update(payload).digest("hex");
      await client.query("SELECT set_config('app.context_payload',$1,false),set_config('app.context_signature',$2,false)", [payload, signature]);
    };
    await setContext(null);
    const actor = await client.query(
      "SELECT id FROM cadas_video.users WHERE identity_issuer=$1 AND identity_subject=$2 AND status='active'",
      [process.env.OIDC_ISSUER, process.env.GOOGLE_YOUTUBE_OPERATOR_SUBJECT]
    );
    if (!actor.rows[0]) throw new Error("The configured YouTube operator is not an active CADAS user.");
    await setContext(actor.rows[0].id);
    const authorizedSession = await getYouTubeAuthorizedSession(client, actor.rows[0].id, {
      oauth: { clientId: process.env.GOOGLE_YOUTUBE_CLIENT_ID, clientSecret: process.env.GOOGLE_YOUTUBE_CLIENT_SECRET },
      encryptionKey,
      expectedChannelId
    });
    return await run({ client, ownerUserId: actor.rows[0].id, accessToken: authorizedSession.accessToken, channel: authorizedSession.channel });
  } finally {
    client.release();
    await pool.end();
  }
}

function publicationRecord(row) {
  return {
    schemaVersion: "1.0.0",
    status: "published_verified",
    publicationId: row.id,
    uploadJobId: row.upload_job_id,
    idempotencyKey: row.idempotency_key,
    chapterCode: row.chapter_code,
    sessionId: row.session_id,
    videoId: row.video_id,
    channelId: row.channel_id,
    title: row.title,
    privacyStatus: row.privacy_status,
    watchUrl: row.watch_url,
    embedUrl: row.embed_url,
    sourceVideoSha256: row.source_video_sha256.trim(),
    processingStatus: row.processing_status,
    uploadStatus: "processed",
    durationSeconds: Number(row.duration_seconds),
    thumbnailStatus: row.thumbnail_status,
    thumbnailUrls: row.verification_evidence?.thumbnailUrls ?? [],
    verifiedAt: new Date(row.verified_at).toISOString()
  };
}

await withYouTubeOwnerContext(async ({ client, ownerUserId, accessToken, channel: authorizedChannel }) => {
  const api = async (url, init = {}) => {
    const response = await fetch(url, { ...init, headers: { authorization: "Bearer " + accessToken, ...(init.headers ?? {}) } });
    const body = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error("YouTube API failed (" + response.status + "): " + (body.error?.message ?? "unknown error"));
    return body;
  };

  const channelResponse = await api("https://www.googleapis.com/youtube/v3/channels?part=snippet&mine=true");
  const channelInfo = channelResponse.items?.[0];
  if (!channelInfo || channelInfo.id !== expectedChannelId || authorizedChannel.id !== expectedChannelId) {
    throw new Error("Authorized YouTube channel does not match the configured CADAS channel; refusing upload.");
  }

  const inserted = await client.query(
    "INSERT INTO cadas_video.youtube_upload_jobs(owner_user_id,channel_id,chapter_code,session_id,source_video_sha256,source_video_bytes,idempotency_key,metadata,privacy_status) VALUES($1,$2,$3,$4,$5,$6,$7,$8::jsonb,$9) ON CONFLICT(idempotency_key) DO NOTHING RETURNING id,status,video_id,upload_session_envelope,acknowledged_bytes",
    [ownerUserId, expectedChannelId, chapterCode, sessionId, sourceHash, video.length, idempotencyKey, JSON.stringify(safeMetadata), privacyStatus]
  );
  let job = inserted.rows[0];
  if (!job) {
    const existing = await client.query(
      "SELECT id,status,video_id,upload_session_envelope,acknowledged_bytes,source_video_sha256,source_video_bytes,channel_id,chapter_code,session_id,privacy_status FROM cadas_video.youtube_upload_jobs WHERE idempotency_key=$1",
      [idempotencyKey]
    );
    job = existing.rows[0];
  }
  if (!job || job.source_video_sha256 && job.source_video_sha256.trim() !== sourceHash ||
      job.source_video_bytes && Number(job.source_video_bytes) !== video.length ||
      job.channel_id && job.channel_id !== expectedChannelId ||
      job.chapter_code && job.chapter_code !== chapterCode ||
      job.session_id && job.session_id !== sessionId ||
      job.privacy_status && job.privacy_status !== privacyStatus) {
    throw new Error("YouTube idempotency key is already bound to different source or lesson metadata.");
  }

  if (job.status === "verified") {
    const existingPublication = await client.query(
      "SELECT p.id,p.upload_job_id,j.idempotency_key,p.chapter_code,p.session_id,p.title,p.video_id,p.channel_id,p.privacy_status,p.watch_url,p.embed_url,p.source_video_sha256,p.processing_status,p.duration_seconds,p.thumbnail_status,p.verification_evidence,p.verified_at FROM cadas_video.youtube_publications p JOIN cadas_video.youtube_upload_jobs j ON j.id=p.upload_job_id WHERE p.upload_job_id=$1",
      [job.id]
    );
    if (!existingPublication.rows[0]) throw new Error("Verified upload job has no immutable publication record; refusing to upload again.");
    const record = publicationRecord(existingPublication.rows[0]);
    await mkdir(path.dirname(outputPath), { recursive: true });
    await writeFile(outputPath, JSON.stringify(record, null, 2) + "\n");
    process.stdout.write(JSON.stringify({ status: record.status, videoId: record.videoId, watchUrl: record.watchUrl, privacyStatus: record.privacyStatus, sourceVideoSha256: sourceHash, outputPath, idempotentReplay: true }, null, 2) + "\n");
    return;
  }

  let videoId = job.video_id ?? null;
  if (!videoId) {
    let uploadUrl;
    if (job.upload_session_envelope) {
      uploadUrl = decryptYouTubeSecret(job.upload_session_envelope, encryptionKey);
    } else {
      if (Number(job.acknowledged_bytes ?? 0) > 0) throw new Error("Upload progress exists but the encrypted resumable session is missing; manual reconciliation is required.");
      const sessionResponse = await fetch("https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status", {
        method: "POST",
        headers: {
          authorization: "Bearer " + accessToken,
          "content-type": "application/json; charset=UTF-8",
          "x-upload-content-type": "video/mp4",
          "x-upload-content-length": String(video.length)
        },
        body: JSON.stringify({
          snippet: safeMetadata,
          status: { privacyStatus, selfDeclaredMadeForKids }
        })
      });
      if (!sessionResponse.ok) throw new Error("Could not initialize YouTube resumable upload: HTTP " + sessionResponse.status);
      uploadUrl = sessionResponse.headers.get("location");
      if (!uploadUrl || !uploadUrl.startsWith("https://www.googleapis.com/")) throw new Error("YouTube returned an invalid resumable upload URL.");
      const sessionEnvelope = encryptYouTubeSecret(uploadUrl, encryptionKey);
      await client.query(
        "UPDATE cadas_video.youtube_upload_jobs SET upload_session_envelope=$2,status='uploading',updated_at=now() WHERE id=$1",
        [job.id, sessionEnvelope]
      );
    }

    const uploadBody = await uploadResumableYouTubeVideo({
      uploadUrl,
      video,
      fetcher: fetch,
      initialOffset: Number(job.acknowledged_bytes ?? 0),
      reconcileBeforeUpload: Boolean(job.upload_session_envelope),
      onAcknowledged: async (offset) => {
        await client.query(
          "UPDATE cadas_video.youtube_upload_jobs SET acknowledged_bytes=$2,status='uploading',updated_at=now() WHERE id=$1",
          [job.id, offset]
        );
      }
    });
    videoId = uploadBody.id;
    if (!/^[A-Za-z0-9_-]{11}$/.test(videoId ?? "")) throw new Error("YouTube returned an invalid video ID.");
    await client.query(
      "UPDATE cadas_video.youtube_upload_jobs SET video_id=$2,status='uploaded',acknowledged_bytes=source_video_bytes,upload_session_envelope=NULL,updated_at=now() WHERE id=$1",
      [job.id, videoId]
    );
  }

  await client.query("UPDATE cadas_video.youtube_upload_jobs SET status='processing',updated_at=now() WHERE id=$1 AND status <> 'verified'", [job.id]);
  const processingTimeoutSeconds = Number(process.env.YOUTUBE_PROCESSING_TIMEOUT_SECONDS ?? 900);
  const processingPollSeconds = Number(process.env.YOUTUBE_PROCESSING_POLL_SECONDS ?? 15);
  if (!Number.isInteger(processingTimeoutSeconds) || processingTimeoutSeconds < 30 || processingTimeoutSeconds > 3600) throw new Error("YOUTUBE_PROCESSING_TIMEOUT_SECONDS must be an integer from 30 to 3600.");
  if (!Number.isInteger(processingPollSeconds) || processingPollSeconds < 5 || processingPollSeconds > 60) throw new Error("YOUTUBE_PROCESSING_POLL_SECONDS must be an integer from 5 to 60.");
  const processing = await waitForYouTubeProcessing({
    videoId,
    expectedChannelId,
    expectedDurationSeconds,
    timeoutMs: processingTimeoutSeconds * 1000,
    pollIntervalMs: processingPollSeconds * 1000,
    getVideo: async (id) => {
      const verified = await api("https://www.googleapis.com/youtube/v3/videos?part=id,snippet,status,contentDetails,processingDetails&id=" + encodeURIComponent(id));
      return verified.items?.[0] ?? null;
    }
  });
  const publishedVideo = processing.video;
  const actualPrivacy = publishedVideo.status?.privacyStatus;
  if (actualPrivacy !== privacyStatus) throw new Error("YouTube privacy status differs from the approved upload request.");
  if (publishedVideo.snippet?.title !== safeMetadata.title || publishedVideo.snippet?.description !== safeMetadata.description || publishedVideo.snippet?.categoryId !== safeMetadata.categoryId || publishedVideo.status?.selfDeclaredMadeForKids !== selfDeclaredMadeForKids) throw new Error("YouTube processed metadata differs from the approved metadata package.");
  const actualTags = publishedVideo.snippet?.tags ?? [];
  if (JSON.stringify(actualTags) !== JSON.stringify(safeMetadata.tags)) throw new Error("YouTube processed tags differ from the approved metadata package.");

  const thumbnailPath = path.join(path.dirname(metadataPath), "youtube-thumbnail.png");
  const thumbnail = await readFile(thumbnailPath);
  const thumbResponse = await fetch("https://www.googleapis.com/upload/youtube/v3/thumbnails/set?videoId=" + encodeURIComponent(videoId), {
    method: "POST",
    headers: { authorization: "Bearer " + accessToken, "content-type": "image/png", "content-length": String(thumbnail.length) },
    body: thumbnail
  });
  const thumbBody = await thumbResponse.json().catch(() => ({}));
  const thumbnailResource = thumbBody.items?.[0] ?? thumbBody;
  const thumbnailUrls = Object.values(thumbnailResource).filter((item) => item && typeof item.url === "string").map((item) => item.url);
  if (!thumbResponse.ok || thumbnailUrls.length === 0) throw new Error("Video uploaded but YouTube did not confirm a usable thumbnail resource (HTTP " + thumbResponse.status + "); rerun to reconcile without duplicate upload.");

  let playlistId = null;
  if (metadata.playlistTitle) {
    const playlists = await api("https://www.googleapis.com/youtube/v3/playlists?part=snippet&mine=true&maxResults=50");
    const existing = (playlists.items ?? []).find((item) => item.snippet?.title === metadata.playlistTitle);
    if (existing) playlistId = existing.id;
    else {
      const created = await api("https://www.googleapis.com/youtube/v3/playlists?part=snippet,status", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ snippet: { title: metadata.playlistTitle, description: "Seri video pembelajaran CADAS." }, status: { privacyStatus } })
      });
      playlistId = created.id;
    }
    if (playlistId) await api("https://www.googleapis.com/youtube/v3/playlistItems?part=snippet", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ snippet: { playlistId, resourceId: { kind: "youtube#video", videoId } } })
    });
  }

  const recordEvidence = {
    sourceVideoSha256: sourceHash,
    sourceVideoBytes: video.length,
    channelId: expectedChannelId,
    videoId,
    privacyStatus: actualPrivacy,
    processingStatus: processing.processingStatus,
    uploadStatus: processing.uploadStatus,
    durationSeconds: processing.durationSeconds,
    thumbnailStatus: "uploaded",
    thumbnailUrls,
    verifiedAt: new Date().toISOString()
  };
  await client.query("BEGIN");
  try {
    await client.query(
      "UPDATE cadas_video.youtube_upload_jobs SET status='verified',verified_at=now(),updated_at=now() WHERE id=$1 AND video_id=$2",
      [job.id, videoId]
    );
    await client.query(
      "INSERT INTO cadas_video.youtube_publications(upload_job_id,owner_user_id,channel_id,chapter_code,session_id,title,source_video_sha256,video_id,watch_url,embed_url,privacy_status,processing_status,duration_seconds,thumbnail_status,verification_evidence,verified_at) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,'succeeded',$12,'uploaded',$13::jsonb,now()) ON CONFLICT(upload_job_id) DO NOTHING",
      [job.id, ownerUserId, expectedChannelId, chapterCode, sessionId, publishedVideo.snippet?.title ?? safeMetadata.title, sourceHash, videoId, "https://www.youtube.com/watch?v=" + videoId, "https://www.youtube-nocookie.com/embed/" + videoId, actualPrivacy, processing.durationSeconds, JSON.stringify(recordEvidence)]
    );
    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  }

  const saved = await client.query(
    "SELECT p.id,p.upload_job_id,j.idempotency_key,p.chapter_code,p.session_id,p.title,p.video_id,p.channel_id,p.privacy_status,p.watch_url,p.embed_url,p.source_video_sha256,p.processing_status,p.duration_seconds,p.thumbnail_status,p.verification_evidence,p.verified_at FROM cadas_video.youtube_publications p JOIN cadas_video.youtube_upload_jobs j ON j.id=p.upload_job_id WHERE p.upload_job_id=$1",
    [job.id]
  );
  if (!saved.rows[0]) throw new Error("YouTube publication record was not persisted.");
  const record = publicationRecord(saved.rows[0]);
  record.playlistId = playlistId;
  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, JSON.stringify(record, null, 2) + "\n");
  process.stdout.write(JSON.stringify({ status: record.status, videoId, watchUrl: record.watchUrl, privacyStatus: record.privacyStatus, playlistId, sourceVideoSha256: sourceHash, outputPath, idempotencyKey }, null, 2) + "\n");
});
