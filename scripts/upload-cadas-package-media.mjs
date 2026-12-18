#!/usr/bin/env node
import { readFile, stat } from "node:fs/promises";
import { createHash } from "node:crypto";
import { basename } from "node:path";

const [filePath, packageCode, version] = process.argv.slice(2);
if (!filePath || !packageCode || !version) {
  process.stderr.write("Usage: node scripts/upload-cadas-package-media.mjs <mp4-file> <package-code> <version>\n");
  process.exit(2);
}
if (!/^[A-Za-z0-9_-]{3,80}$/.test(packageCode) || !/^[A-Za-z0-9._-]{1,32}$/.test(version)) {
  process.stderr.write("Invalid package code or version.\n");
  process.exit(2);
}
const baseUrl = process.env.CADAS_APP_BASE_URL?.trim().replace(/\/+$/, "");
const token = process.env.CADAS_PACKAGE_MEDIA_INGEST_TOKEN;
if (!baseUrl || !token) {
  process.stderr.write("CADAS_APP_BASE_URL and CADAS_PACKAGE_MEDIA_INGEST_TOKEN are required.\n");
  process.exit(2);
}
const url = new URL(baseUrl);
if (url.protocol !== "https:") {
  process.stderr.write("CADAS_APP_BASE_URL must use HTTPS.\n");
  process.exit(2);
}
const fileInfo = await stat(filePath);
const maxBytes = 250 * 1024 * 1024;
if (!fileInfo.isFile() || fileInfo.size <= 0 || fileInfo.size > maxBytes) {
  process.stderr.write("MP4 file must be non-empty and no larger than 250 MiB.\n");
  process.exit(2);
}
if (!basename(filePath).toLowerCase().endsWith(".mp4")) {
  process.stderr.write("Only .mp4 files are accepted.\n");
  process.exit(2);
}
const bytes = await readFile(filePath);
const sha256 = createHash("sha256").update(bytes).digest("hex");
const endpoint = new URL("/api/packages/media-ingest", url);
const response = await fetch(endpoint, {
  method: "POST",
  headers: {
    authorization: `Bearer ${token}`,
    "content-type": "video/mp4",
    "content-length": String(bytes.byteLength),
    "x-cadas-package-code": packageCode,
    "x-cadas-package-version": version,
    "x-cadas-content-sha256": sha256,
  },
  body: bytes,
  signal: AbortSignal.timeout(300_000),
});
const responseBody = await response.json().catch(() => ({}));
if (!response.ok) {
  process.stderr.write(`CADAS media ingest failed (${response.status}): ${responseBody.error ?? "unknown_error"}\n`);
  process.exit(1);
}
if (responseBody.mediaSha256 !== sha256 || typeof responseBody.mediaUri !== "string") {
  process.stderr.write("CADAS media ingest returned an invalid receipt.\n");
  process.exit(1);
}
process.stdout.write(JSON.stringify({
  file: basename(filePath),
  packageCode,
  version,
  mediaUri: responseBody.mediaUri,
  mediaSha256: responseBody.mediaSha256,
  sizeBytes: responseBody.sizeBytes,
  contentType: responseBody.contentType,
}, null, 2) + "\n");
