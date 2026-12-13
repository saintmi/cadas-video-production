export function parseYouTubeDurationSeconds(value) {
  if (typeof value !== "string") throw new Error("YouTube duration is missing.");
  const match = value.match(/^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+(?:\.\d+)?)S)?$/);
  if (!match || !match.slice(1).some(Boolean)) throw new Error("Invalid YouTube ISO-8601 duration: " + value);
  return Number(match[1] ?? 0) * 3600 + Number(match[2] ?? 0) * 60 + Number(match[3] ?? 0);
}

export async function waitForYouTubeProcessing({
  getVideo,
  videoId,
  expectedChannelId,
  expectedDurationSeconds,
  timeoutMs = 900_000,
  pollIntervalMs = 15_000,
  toleranceSeconds = 2,
  sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms)),
  now = () => Date.now()
}) {
  if (typeof getVideo !== "function") throw new Error("getVideo callback is required.");
  if (!/^[A-Za-z0-9_-]{11}$/.test(videoId ?? "")) throw new Error("Invalid YouTube video ID.");
  if (!expectedChannelId) throw new Error("Expected YouTube channel ID is required.");
  if (!(expectedDurationSeconds > 0)) throw new Error("Expected local video duration must be positive.");
  if (!(timeoutMs > 0) || !(pollIntervalMs > 0)) throw new Error("YouTube processing timeout and poll interval must be positive.");
  const deadline = now() + timeoutMs;
  let lastState = "not_seen";
  while (now() <= deadline) {
    const video = await getVideo(videoId);
    if (video) {
      if (video.id !== videoId) throw new Error("YouTube processing lookup returned a different video ID.");
      if (video.snippet?.channelId !== expectedChannelId) throw new Error("Processed video does not belong to the expected YouTube channel.");
      const processing = video.processingDetails?.processingStatus ?? "unknown";
      const upload = video.status?.uploadStatus ?? "unknown";
      lastState = processing + "/" + upload;
      if (["failed", "terminated"].includes(processing) || ["failed", "rejected", "deleted"].includes(upload)) {
        throw new Error("YouTube rejected or failed to process video " + videoId + " (" + lastState + ").");
      }
      if (processing === "succeeded" && upload === "processed") {
        const durationSeconds = parseYouTubeDurationSeconds(video.contentDetails?.duration);
        if (Math.abs(durationSeconds - expectedDurationSeconds) > toleranceSeconds) {
          throw new Error("YouTube processed duration (" + durationSeconds + "s) differs from local MP4 (" + expectedDurationSeconds + "s) by more than " + toleranceSeconds + "s.");
        }
        return { video, durationSeconds, processingStatus: processing, uploadStatus: upload };
      }
    }
    if (now() >= deadline) break;
    await sleep(Math.min(pollIntervalMs, Math.max(0, deadline - now())));
  }
  throw new Error("Timed out waiting for YouTube processing/playability for " + videoId + "; last state: " + lastState + ".");
}
