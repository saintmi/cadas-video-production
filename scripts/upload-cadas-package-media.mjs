#!/usr/bin/env node
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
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
const baseUrl = process.env.CADAS_APP_BASE_URL?.trim().replace(/\\/+$/, "");
const token = process.env.CADAS_PACKAGE_MEDIA_INGEST_TOKEN;
if (!baseUrl || !token) {
  process.stderr.write("CADAS_APP_BASE_URL and CADAS_PACKAGE_MEDIA_INGEST_TOKEN are required.\n");
  process.exit(2);
}
const appUrl = new URL(baseUrl);
if (appUrl.protocol !== "https:") {
  process.stderr.write("CADAS_APP_BASE_URL must use HTTPS.\n");
  process.exit(2);
}
const fileInfo = await stat(filePath);
const maxBytes = 250 * 1024 * 1024;
if (!fileInfo.isFile() || fileInfo.size < 12 || fileInfo.size > maxBytes) {
  process.stderr.write("MP4 file must be non-empty and no larger than 250 MiB.\n");
  process.exit(2);
}
if (!basename(filePath).toLowerCase().endsWith(".mp4")) {
  process.stderr.write("Only .mp4 files are accepted.\n");
  process.exit(2);
}

const hash = createHash("sha256");
for await (const chunk of createReadStream(filePath)) hash.update(chunk);
const sha256 = hash.digest("hex");
const endpoint = new URL("/api/packages/media-ingest", appUrl);
const requestHeaders = { authorization: `Bearer ${token}`, "content-type": "application/json" };
async function appRequest(action) {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: requestHeaders,
    body: JSON.stringify({ action, packageCode, version, sha256, sizeBytes: fileInfo.size }),
    signal: AbortSignal.timeout(60_000),
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(`CADAS media ${action} failed (${response.status}): ${body.error ?? "unknown_error"}`);
  }
  return body;
}

const authorization = await appRequest("authorize");
if (typeof authorization.uploadUrl !== "string" || typeof authorization.pathname !== "string") {
  throw new Error("CADAS media authorization returned an invalid upload grant.");
}
const uploadUrl = new URL(authorization.uploadUrl);
if (uploadUrl.protocol !== "https:" || !(uploadUrl.hostname === "blob.vercel-storage.com" || uploadUrl.hostname.endsWith(".blob.vercel-storage.com"))) {
  throw new Error("CADAS media authorization returned an unexpected upload host.");
}
const uploadResponse = await fetch(uploadUrl, {
  method: "PUT",
  headers: { "content-type": "video/mp4" },
  body: createReadStream(filePath),
  duplex: "half",
  signal: AbortSignal.timeout(30 * 60_000),
});
if (!uploadResponse.ok) {
  throw new Error(`Direct Blob upload failed (${uploadResponse.status}).`);
}
const receipt = await appRequest("finalize");
if (receipt.mediaSha256 !== sha256 || receipt.sizeBytes !== fileInfo.size ||
    receipt.pathname !== authorization.pathname || typeof receipt.mediaUri !== "string") {
  throw new Error("CADAS media finalization returned an invalid checksum-bound receipt.");
}
process.stdout.write(JSON.stringify({
  file: basename(filePath),
  packageCode,
  version,
  mediaUri: receipt.mediaUri,
  mediaSha256: receipt.mediaSha256,
  sizeBytes: receipt.sizeBytes,
  contentType: receipt.contentType,
  storagePath: receipt.pathname,
}, null, 2) + "\n");
