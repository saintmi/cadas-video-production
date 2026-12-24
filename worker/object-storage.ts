import { createHash, createHmac } from "node:crypto";
import { createReadStream } from "node:fs";
import { mkdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { Readable } from "node:stream";

export type S3Config = {
  endpoint: string;
  bucket: string;
  region: string;
  accessKey: string;
  secretKey: string;
};

export function parseObjectUri(uri: string, expectedBucket: string): string {
  const match = uri.match(/^s3:\/\/([^/]+)\/(.+)$/);
  if (!match || match[1] !== expectedBucket) throw new Error("Asset URI must use the configured private s3:// bucket.");
  let key: string;
  try { key = decodeURIComponent(match[2]); }
  catch { throw new Error("Object key encoding is invalid."); }
  validateObjectKey(key);
  return key;
}

function sha256(value: string | Buffer): string {
  return createHash("sha256").update(value).digest("hex");
}
function hmac(key: Buffer | string, value: string): Buffer {
  return createHmac("sha256", key).update(value).digest();
}
function signingKey(secret: string, date: string, region: string): Buffer {
  return hmac(hmac(hmac(hmac("AWS4" + secret, date), region), "s3"), "aws4_request");
}
function encodedPath(value: string): string {
  return value.split("/").map((part) =>
    encodeURIComponent(part).replace(/[!'()*]/g, (character) =>
      "%" + character.charCodeAt(0).toString(16).toUpperCase()
    )
  ).join("/");
}
function validateObjectKey(key: string): void {
  if (!key || key.split("/").some((part) => !part || part === "." || part === "..") || key.includes("\0")) {
    throw new Error("Object key is invalid.");
  }
}
async function fileHash(filePath: string): Promise<string> {
  const hash = createHash("sha256");
  await new Promise<void>((resolve, reject) => {
    const stream = createReadStream(filePath);
    stream.on("data", (chunk) => hash.update(chunk));
    stream.once("error", reject);
    stream.once("end", resolve);
  });
  return hash.digest("hex");
}

export class S3ObjectStorage {
  private readonly endpoint: URL;
  constructor(private readonly config: S3Config, private readonly now: () => Date = () => new Date()) {
    this.endpoint = new URL(config.endpoint);
    if (this.endpoint.protocol !== "https:" && this.endpoint.hostname !== "localhost" && this.endpoint.hostname !== "127.0.0.1") {
      throw new Error("Object storage endpoint must use HTTPS outside localhost.");
    }
    if (this.endpoint.search || this.endpoint.hash || this.endpoint.username || this.endpoint.password) {
      throw new Error("Object storage endpoint must not include query, fragment, or embedded credentials.");
    }
    if (!config.bucket || !config.region || !config.accessKey || !config.secretKey) {
      throw new Error("Object storage bucket, region and credentials are required.");
    }
  }

  private signedRequest(method: "GET" | "PUT" | "DELETE", key: string, payloadHash: string, contentType?: string): { url: URL; headers: Record<string, string> } {
    const url = new URL(this.endpoint);
    const basePath = url.pathname.replace(/\/+$/, "");
    url.pathname = basePath + "/" + encodedPath(this.config.bucket) + (key ? "/" + encodedPath(key) : "");
    const now = this.now();
    const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, "");
    const date = amzDate.slice(0, 8);
    const host = url.host;
    const headers: Record<string, string> = {
      host,
      "x-amz-content-sha256": payloadHash,
      "x-amz-date": amzDate
    };
    if (contentType) headers["content-type"] = contentType;
    const signedHeaders = Object.keys(headers).sort().join(";");
    const canonicalHeaders = Object.keys(headers).sort().map((name) => name + ":" + headers[name].trim() + "\n").join("");
    const canonicalRequest = [method, url.pathname, "", canonicalHeaders, signedHeaders, payloadHash].join("\n");
    const scope = date + "/" + this.config.region + "/s3/aws4_request";
    const stringToSign = ["AWS4-HMAC-SHA256", amzDate, scope, sha256(canonicalRequest)].join("\n");
    const signature = createHmac("sha256", signingKey(this.config.secretKey, date, this.config.region)).update(stringToSign).digest("hex");
    const authorization = "AWS4-HMAC-SHA256 Credential=" + this.config.accessKey + "/" + scope + ", SignedHeaders=" + signedHeaders + ", Signature=" + signature;
    const requestHeaders: Record<string, string> = { ...headers, authorization };
    delete requestHeaders["host"];
    return { url, headers: requestHeaders };
  }

  async createBucket(): Promise<void> {
    const request = this.signedRequest("PUT", "", sha256(""));
    const response = await fetch(request.url, { method: "PUT", headers: request.headers, signal: AbortSignal.timeout(30_000) });
    if (response.status === 409) {
      const body = await response.text();
      if (!body.includes("<Code>BucketAlreadyOwnedByYou</Code>")) {
        throw new Error("Object storage bucket creation failed with HTTP 409.");
      }
      return;
    }
    if (!response.ok) throw new Error("Object storage bucket creation failed with HTTP " + response.status + ".");
  }

  async download(uri: string, destination: string, expectedSha256: string): Promise<{ sha256: string; byteSize: number }> {
    const key = parseObjectUri(uri, this.config.bucket);
    const request = this.signedRequest("GET", key, sha256(""));
    const response = await fetch(request.url, { method: "GET", headers: request.headers, signal: AbortSignal.timeout(120_000) });
    if (!response.ok) throw new Error("Object storage GET failed with HTTP " + response.status + ".");
    const bytes = Buffer.from(await response.arrayBuffer());
    const digest = sha256(bytes);
    if (digest !== expectedSha256.toLowerCase()) throw new Error("Source asset checksum mismatch: " + key);
    await mkdir(path.dirname(destination), { recursive: true });
    await writeFile(destination, bytes, { flag: "wx" });
    return { sha256: digest, byteSize: bytes.byteLength };
  }

  uriForKey(key: string): string {
    validateObjectKey(key);
    return "s3://" + this.config.bucket + "/" + encodedPath(key);
  }

  async deleteObject(uri: string): Promise<void> {
    const key = parseObjectUri(uri, this.config.bucket);
    const request = this.signedRequest("DELETE", key, sha256(""));
    const response = await fetch(request.url, {
      method: "DELETE",
      headers: request.headers,
      signal: AbortSignal.timeout(30_000)
    });
    // Deletion is idempotent: a missing object is already in the desired state.
    if (!response.ok && response.status !== 404) {
      throw new Error("Object storage DELETE failed with HTTP " + response.status + ".");
    }
  }

  async uploadBytes(bytes: Uint8Array, key: string, contentType: string): Promise<{ uri: string; sha256: string; byteSize: number }> {
    this.uriForKey(key);
    const payload = Buffer.from(bytes);
    if (payload.byteLength <= 0) throw new Error("Artifact must be a non-empty byte buffer.");
    if (!contentType.trim()) throw new Error("Artifact content type is required.");
    const digest = sha256(payload);
    const request = this.signedRequest("PUT", key, digest, contentType);
    const response = await fetch(request.url, {
      method: "PUT",
      headers: { ...request.headers, "content-length": String(payload.byteLength) },
      body: payload as unknown as BodyInit,
      signal: AbortSignal.timeout(120_000)
    });
    if (!response.ok) throw new Error("Object storage PUT failed with HTTP " + response.status + ".");
    return { uri: this.uriForKey(key), sha256: digest, byteSize: payload.byteLength };
  }

  async uploadFile(source: string, key: string, contentType: string): Promise<{ uri: string; sha256: string; byteSize: number }> {
    const uri = this.uriForKey(key);
    if (!contentType.trim()) throw new Error("Artifact content type is required.");
    const info = await stat(source);
    if (!info.isFile() || info.size <= 0) throw new Error("Artifact must be a non-empty regular file.");
    const digest = await fileHash(source);
    const request = this.signedRequest("PUT", key, digest, contentType);
    const stream = Readable.toWeb(createReadStream(source));
    const response = await fetch(request.url, {
      method: "PUT",
      headers: { ...request.headers, "content-length": String(info.size) },
      body: stream as unknown as BodyInit,
      duplex: "half",
      signal: AbortSignal.timeout(30 * 60_000)
    } as RequestInit & { duplex: "half" });
    if (!response.ok) throw new Error("Object storage PUT failed with HTTP " + response.status + ".");
    return { uri, sha256: digest, byteSize: info.size };
  }
}
