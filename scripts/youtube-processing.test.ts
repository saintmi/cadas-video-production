import { describe, expect, it } from "vitest";
import { parseYouTubeDurationSeconds, waitForYouTubeProcessing } from "./lib/youtube-processing.mjs";

const readyVideo = {
  id: "abcdefghijk",
  snippet: { channelId: "channel-123" },
  status: { uploadStatus: "processed", privacyStatus: "private" },
  processingDetails: { processingStatus: "succeeded" },
  contentDetails: { duration: "PT5M30S" }
};

describe("YouTube processing verification", () => {
  it("parses YouTube ISO-8601 durations", () => {
    expect(parseYouTubeDurationSeconds("PT5M30S")).toBe(330);
    expect(parseYouTubeDurationSeconds("PT1H2M3.5S")).toBe(3723.5);
    expect(() => parseYouTubeDurationSeconds("5m30s")).toThrow();
  });

  it("waits until processing and upload status are both complete", async () => {
    let calls = 0;
    let clock = 0;
    const result = await waitForYouTubeProcessing({
      videoId: "abcdefghijk",
      expectedChannelId: "channel-123",
      expectedDurationSeconds: 330,
      timeoutMs: 100,
      pollIntervalMs: 10,
      now: () => clock,
      sleep: async (ms) => { clock += ms; },
      getVideo: async () => {
        calls += 1;
        return calls === 1
          ? { ...readyVideo, status: { uploadStatus: "uploaded" }, processingDetails: { processingStatus: "processing" } }
          : readyVideo;
      }
    });
    expect(calls).toBe(2);
    expect(result.processingStatus).toBe("succeeded");
    expect(result.uploadStatus).toBe("processed");
    expect(result.durationSeconds).toBe(330);
  });

  it("rejects processing failures", async () => {
    await expect(waitForYouTubeProcessing({
      videoId: "abcdefghijk",
      expectedChannelId: "channel-123",
      expectedDurationSeconds: 330,
      getVideo: async () => ({
        ...readyVideo,
        status: { uploadStatus: "rejected" },
        processingDetails: { processingStatus: "failed" }
      })
    })).rejects.toThrow(/failed to process/);
  });

  it("rejects channel and duration mismatches", async () => {
    await expect(waitForYouTubeProcessing({
      videoId: "abcdefghijk",
      expectedChannelId: "other-channel",
      expectedDurationSeconds: 330,
      getVideo: async () => readyVideo
    })).rejects.toThrow(/expected YouTube channel/);
    await expect(waitForYouTubeProcessing({
      videoId: "abcdefghijk",
      expectedChannelId: "channel-123",
      expectedDurationSeconds: 340,
      getVideo: async () => readyVideo
    })).rejects.toThrow(/differs from local MP4/);
  });

  it("fails closed when processing never completes", async () => {
    let clock = 0;
    await expect(waitForYouTubeProcessing({
      videoId: "abcdefghijk",
      expectedChannelId: "channel-123",
      expectedDurationSeconds: 330,
      timeoutMs: 20,
      pollIntervalMs: 10,
      now: () => clock,
      sleep: async (ms) => { clock += ms; },
      getVideo: async () => ({ ...readyVideo, status: { uploadStatus: "uploaded" }, processingDetails: { processingStatus: "processing" } })
    })).rejects.toThrow(/Timed out waiting/);
  });
});
