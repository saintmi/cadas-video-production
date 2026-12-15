import { describe, expect, it, vi } from "vitest";
import { uploadResumableYouTubeVideo } from "./youtube-upload.mjs";

const url = "https://www.googleapis.com/upload/youtube/v3/videos?upload_id=opaque-session";

describe("YouTube resumable chunk uploader", () => {
  it("sends multiple bounded chunks and returns the completed video resource", async () => {
    const fetcher = vi.fn<typeof fetch>()
      .mockResolvedValueOnce(new Response(null, { status: 308, headers: { range: "bytes=0-3" } }))
      .mockResolvedValueOnce(new Response(JSON.stringify({ id: "video-123" }), { status: 201 }));
    const video = Buffer.from("abcdefgh");
    const result = await uploadResumableYouTubeVideo({ uploadUrl: url, video, chunkSize: 4, fetcher });
    expect(result.id).toBe("video-123");
    expect(fetcher).toHaveBeenCalledTimes(2);
    expect(fetcher.mock.calls[0][1]?.headers).toMatchObject({ "content-range": "bytes 0-3/8" });
    expect(fetcher.mock.calls[1][1]?.headers).toMatchObject({ "content-range": "bytes 4-7/8" });
  });

  it("queries upload status and resumes at the server-acknowledged offset after a network failure", async () => {
    const fetcher = vi.fn<typeof fetch>()
      .mockRejectedValueOnce(new Error("network interrupted"))
      .mockResolvedValueOnce(new Response(null, { status: 308, headers: { range: "bytes=0-3" } }))
      .mockResolvedValueOnce(new Response(JSON.stringify({ id: "video-resumed" }), { status: 201 }));
    const result = await uploadResumableYouTubeVideo({ uploadUrl: url, video: Buffer.from("abcdefgh"), chunkSize: 4, fetcher });
    expect(result.id).toBe("video-resumed");
    expect(fetcher).toHaveBeenCalledTimes(3);
    expect(fetcher.mock.calls[1][1]?.headers).toMatchObject({ "content-range": "bytes */8" });
    expect(fetcher.mock.calls[2][1]?.headers).toMatchObject({ "content-range": "bytes 4-7/8" });
  });

  it("rejects non-Google upload URLs and invalid chunk settings", async () => {
    await expect(uploadResumableYouTubeVideo({ uploadUrl: "https://attacker.example/upload", video: Buffer.from("x") })).rejects.toThrow(/Google API host/);
    await expect(uploadResumableYouTubeVideo({ uploadUrl: url, video: Buffer.from("x"), chunkSize: 1 })).rejects.toThrow(/configuration/);
  });

  it("fails closed when YouTube cannot reconcile a lost upload session", async () => {
    const fetcher = vi.fn<typeof fetch>()
      .mockRejectedValueOnce(new Error("network interrupted"))
      .mockResolvedValueOnce(new Response(null, { status: 404 }));
    await expect(uploadResumableYouTubeVideo({ uploadUrl: url, video: Buffer.from("abcdefgh"), chunkSize: 4, fetcher })).rejects.toThrow(/could not be reconciled/);
  });
});
