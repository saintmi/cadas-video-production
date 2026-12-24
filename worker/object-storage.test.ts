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

describe("S3ObjectStorage configuration and key safety", () => {
  it("rejects endpoint query strings, fragments and embedded credentials", () => {
    expect(() => new S3ObjectStorage({
      endpoint: "https://objects.example.test/?tenant=other",
      bucket: "private-artifacts",
      region: "us-east-1",
      accessKey: "test-access-key",
      secretKey: "test-secret-key"
    })).toThrow(/must not include query, fragment, or embedded credentials/);
  });

  it("uses RFC3986 encoding for object-key path segments and rejects NUL", () => {
    const instance = storage();
    expect(instance.uriForKey("symbols/a!b(c)*'d.png")).toBe("s3://private-artifacts/symbols/a%21b%28c%29%2A%27d.png");
    expect(() => instance.uriForKey("unsafe/\0/key")).toThrow("Object key is invalid.");
  });

  it("allows deterministic request timestamps for SigV4 acceptance tests", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    const stale = new Date("2020-01-01T00:00:00.000Z");
    const instance = new S3ObjectStorage({
      endpoint: "https://objects.example.test",
      bucket: "private-artifacts",
      region: "us-east-1",
      accessKey: "test-access-key",
      secretKey: "test-secret-key"
    }, () => stale);
    await instance.uploadBytes(new Uint8Array([1]), "clock-test.bin", "application/octet-stream");
    const [, init] = fetchMock.mock.calls[0] as [URL, RequestInit];
    expect((init.headers as Record<string, string>)["x-amz-date"]).toBe("20200101T000000Z");
  });
});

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

describe("S3ObjectStorage.uploadBytes", () => {
  it("uploads immutable bytes with a SHA-256 signed request", async () => {
    const bytes = new Uint8Array([1, 2, 3, 4]);
    const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    const result = await storage().uploadBytes(bytes, "canva/design/page-1.png", "image/png");
    expect(result.uri).toBe("s3://private-artifacts/canva/design/page-1.png");
    expect(result.sha256).toMatch(/^[a-f0-9]{64}$/);
    expect(result.byteSize).toBe(4);
    const [url, init] = fetchMock.mock.calls[0] as [URL, RequestInit];
    expect(url.pathname).toContain("/private-artifacts/canva/design/page-1.png");
    expect(init.method).toBe("PUT");
    expect((init.headers as Record<string, string>).authorization).toContain("AWS4-HMAC-SHA256");
  });

  it("rejects empty payloads and unsafe keys before network access", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    await expect(storage().uploadBytes(new Uint8Array(), "canva/empty.png", "image/png")).rejects.toThrow("non-empty");
    await expect(storage().uploadBytes(new Uint8Array([1]), "../escape.png", "image/png")).rejects.toThrow("Object key is invalid");
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
