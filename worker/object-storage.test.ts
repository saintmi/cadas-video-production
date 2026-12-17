import { afterEach, describe, expect, it, vi } from "vitest";
import { S3ObjectStorage } from "./object-storage.js";

const storage = () => new S3ObjectStorage({
  endpoint: "https://objects.example.test",
  bucket: "private-artifacts",
  region: "us-east-1",
  accessKey: "test-access-key",
  secretKey: "test-secret-key"
});

afterEach(() => vi.unstubAllGlobals());

describe("S3ObjectStorage.deleteObject", () => {
  it("sends a signed DELETE for an object in the configured bucket", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 204 }));
    vi.stubGlobal("fetch", fetchMock);

    await storage().deleteObject("s3://private-artifacts/ai-authoring/G04-M01/O1/draft.json");

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0] as [URL, RequestInit];
    expect(url.pathname).toContain("/private-artifacts/ai-authoring/G04-M01/O1/draft.json");
    expect(init.method).toBe("DELETE");
    expect((init.headers as Record<string, string>).authorization).toContain("AWS4-HMAC-SHA256");
  });

  it("treats a missing object as an idempotent successful cleanup", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(null, { status: 404 })));
    await expect(storage().deleteObject("s3://private-artifacts/absent.json")).resolves.toBeUndefined();
  });

  it("rejects object URIs outside the configured bucket before making a request", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    await expect(storage().deleteObject("s3://another-bucket/private.json")).rejects.toThrow(/configured private s3:\/\/ bucket/);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("surfaces storage failures so cleanup gaps can be monitored", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(null, { status: 503 })));
    await expect(storage().deleteObject("s3://private-artifacts/private.json")).rejects.toThrow(/DELETE failed with HTTP 503/);
  });
});
