import { describe, expect, it, vi } from "vitest";
import { uploadResumableYouTubeVideo } from "./youtube-upload.mjs";

const url = "https://www.googleapis.com/upload/youtube/v3/videos?upload_id=opaque-session";

describe("YouTube resumable chunk uploader", () => {
  it("sends multiple bounded chunks and returns the completed video resource", async () => {
    const fetcher = vi.fn()
      .mockResolvedValueOnce(new Response(null, { status: 308, headers: { range: "bytes=0-262143" } }))
      .mockResolvedValueOnce(new Response(JSON.stringify({ id: "video-123" }), { status: 201 }));
    const video = Buffer.alloc(512 * 1024, 1);
    const result = await uploadResumableYouTubeVideo({ uploadUrl: url, video, chunkSize: 256 * 1024, fetcher });
    expect(result.id).toBe("video-123");
    expect(fetcher).toHaveBeenCalledTimes(2);
    expect(fetcher.mock.calls[0][1]?.headers).toMatchObject({ "content-range": "bytes 0-262143/524288" });
    expect(fetcher.mock.calls[1][1]?.headers).toMatchObject({ "content-range": "bytes 262144-524287/524288" });
  });

  it("queries upload status and resumes at the server-acknowledged offset after a network failure", async () => {
    const fetcher = vi.fn()
      .mockRejectedValueOnce(new Error("network interrupted"))
      .mockResolvedValueOnce(new Response(null, { status: 308, headers: { range: "bytes=0-262143" } }))
      .mockResolvedValueOnce(new Response(JSON.stringify({ id: "video-resumed" }), { status: 201 }));
    const result = await uploadResumableYouTubeVideo({ uploadUrl: url, video: Buffer.alloc(512 * 1024, 1), chunkSize: 256 * 1024, fetcher });
    expect(result.id).toBe("video-resumed");
    expect(fetcher).toHaveBeenCalledTimes(3);
    expect(fetcher.mock.calls[1][1]?.headers).toMatchObject({ "content-range": "bytes */524288" });
    expect(fetcher.mock.calls[2][1]?.headers).toMatchObject({ "content-range": "bytes 262144-524287/524288" });
  });

  it("reconciles a persisted session before resuming at the acknowledged offset", async () => {
    const fetcher = vi.fn()
      .mockResolvedValueOnce(new Response(null, { status: 308, headers: { range: "bytes=0-262143" } }))
      .mockResolvedValueOnce(new Response(JSON.stringify({ id: "video-persisted" }), { status: 201 }));
    const acknowledged = [];
    const result = await uploadResumableYouTubeVideo({
      uploadUrl: url,
      video: Buffer.alloc(512 * 1024, 1),
      chunkSize: 256 * 1024,
      initialOffset: 0,
      reconcileBeforeUpload: true,
      fetcher,
      onAcknowledged: async (offset) => acknowledged.push(offset)
    });
    expect(result.id).toBe("video-persisted");
    expect(fetcher.mock.calls[0][1]?.headers).toMatchObject({ "content-range": "bytes */524288" });
    expect(fetcher.mock.calls[1][1]?.headers).toMatchObject({ "content-range": "bytes 262144-524287/524288" });
    expect(acknowledged).toEqual([262144, 524288]);
  });

  it("returns an already-completed upload when the final response was lost", async () => {
    const fetcher = vi.fn().mockResolvedValueOnce(new Response(JSON.stringify({ id: "video-already-complete" }), { status: 200 }));
    const result = await uploadResumableYouTubeVideo({
      uploadUrl: url,
      video: Buffer.alloc(512 * 1024, 1),
      chunkSize: 256 * 1024,
      reconcileBeforeUpload: true,
      fetcher
    });
    expect(result.id).toBe("video-already-complete");
    expect(fetcher).toHaveBeenCalledTimes(1);
  });

  it("rejects non-Google upload URLs and invalid chunk settings", async () => {
    await expect(uploadResumableYouTubeVideo({ uploadUrl: "https://attacker.example/upload", video: Buffer.from("x") })).rejects.toThrow(/Google API host/);
    await expect(uploadResumableYouTubeVideo({ uploadUrl: url, video: Buffer.from("x"), chunkSize: 1 })).rejects.toThrow(/configuration/);
  });

  it("fails closed when YouTube cannot reconcile a lost upload session", async () => {
    const fetcher = vi.fn()
      .mockRejectedValueOnce(new Error("network interrupted"))
      .mockResolvedValueOnce(new Response(null, { status: 404 }));
    await expect(uploadResumableYouTubeVideo({ uploadUrl: url, video: Buffer.alloc(512 * 1024, 1), chunkSize: 256 * 1024, fetcher })).rejects.toThrow(/could not be reconciled/);
  });
});
