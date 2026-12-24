import { createHash, randomUUID } from "node:crypto";
import { mkdtemp, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { S3ObjectStorage } from "../dist-worker/worker/object-storage.js";

function ensure(condition, message) {
  if (!condition) throw new Error(message);
}

function configFromEnvironment() {
  const endpoint = process.env.OBJECT_STORAGE_ENDPOINT;
  const bucket = process.env.OBJECT_STORAGE_BUCKET;
  const region = process.env.OBJECT_STORAGE_REGION || "us-east-1";
  const accessKey = process.env.OBJECT_STORAGE_ACCESS_KEY;
  const secretKey = process.env.OBJECT_STORAGE_SECRET_KEY;
  if (!endpoint || !bucket || !accessKey || !secretKey) {
    throw new Error("Object-storage acceptance configuration is incomplete.");
  }
  return { endpoint, bucket, region, accessKey, secretKey };
}

function expectDenied(label, operation) {
  return operation().then(
    () => { throw new Error(label + " was unexpectedly accepted."); },
    (error) => {
      if (!/HTTP (401|403)\\b/.test(String(error?.message))) {
        throw new Error(label + " did not fail with an authorization response: " + String(error?.message));
      }
    }
  );
}

async function main() {
  const config = configFromEnvironment();
  const storage = new S3ObjectStorage(config);
  const tempRoot = await mkdtemp(path.join(os.tmpdir(), "cadas-sigv4-"));
  const prefix = "sigv4-acceptance/" + randomUUID();
  const validKey = prefix + "/valid.txt";
  const wrongKey = prefix + "/wrong-key.txt";
  const staleKey = prefix + "/stale-date.txt";
  const payload = Buffer.from("CADAS SigV4 infrastructure acceptance " + randomUUID(), "utf8");
  const expectedHash = createHash("sha256").update(payload).digest("hex");
  const checks = [];

  try {
    const uploaded = await storage.uploadBytes(payload, validKey, "text/plain");
    ensure(uploaded.sha256 === expectedHash, "Valid signed upload returned an unexpected SHA-256.");
    const downloadedPath = path.join(tempRoot, "roundtrip.txt");
    const downloaded = await storage.download(uploaded.uri, downloadedPath, expectedHash);
    ensure(downloaded.sha256 === expectedHash && downloaded.byteSize === payload.byteLength, "Signed download checksum/size mismatch.");
    checks.push({ name: "valid_sigv4_upload_download_sha256", status: "PASS" });

    const wrongSecretStorage = new S3ObjectStorage({ ...config, secretKey: config.secretKey + "-incorrect" });
    await expectDenied("Wrong SigV4 signing key", () => wrongSecretStorage.uploadBytes(payload, wrongKey, "text/plain"));
    checks.push({ name: "wrong_signing_key_rejected", status: "PASS" });

    const staleClock = () => new Date(Date.now() - 20 * 60 * 1000);
    const staleStorage = new S3ObjectStorage(config, staleClock);
    await expectDenied("Stale SigV4 timestamp (20 minutes old)", () => staleStorage.uploadBytes(payload, staleKey, "text/plain"));
    checks.push({ name: "stale_sigv4_timestamp_rejected", status: "PASS" });

    const unauthenticatedUrl = new URL(config.endpoint);
    const basePath = unauthenticatedUrl.pathname.replace(/\\/+$/, "");
    const encodedKey = validKey.split("/").map((part) =>
      encodeURIComponent(part).replace(/[!'()*]/g, (character) =>
        "%" + character.charCodeAt(0).toString(16).toUpperCase()
      )
    ).join("/");
    unauthenticatedUrl.pathname = basePath + "/" + encodeURIComponent(config.bucket) + "/" + encodedKey;
    const unauthenticated = await fetch(unauthenticatedUrl, { method: "GET", signal: AbortSignal.timeout(30_000) });
    ensure(unauthenticated.status === 401 || unauthenticated.status === 403,
      "Unauthenticated private-object read must return 401 or 403; received HTTP " + unauthenticated.status + ".");
    checks.push({ name: "unauthenticated_private_read_rejected", status: "PASS" });

    console.log(JSON.stringify({ status: "PASS", checks }, null, 2));
  } finally {
    for (const key of [validKey, wrongKey, staleKey]) {
      try { await storage.deleteObject(storage.uriForKey(key)); } catch { /* best-effort cleanup; the CI bucket is ephemeral */ }
    }
    await rm(tempRoot, { recursive: true, force: true });
  }
}

main().catch((error) => {
  console.error(JSON.stringify({ status: "FAIL", error: String(error?.message || error) }));
  process.exitCode = 1;
});
