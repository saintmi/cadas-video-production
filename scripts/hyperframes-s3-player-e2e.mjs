import { createHash } from "node:crypto";
import { createServer } from "node:http";
import { spawn } from "node:child_process";
import { createReadStream } from "node:fs";
import { mkdir, mkdtemp, readFile, rm, stat, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { chromium } from "playwright";
import { S3ObjectStorage } from "../dist-worker/worker/object-storage.js";
import { auditMediaFile } from "../dist-worker/worker/audit.js";
import { auditRenderedMedia } from "../dist-worker/src/domain/post-render-audit.js";
import { buildPlayerPackage } from "../dist-player/src/player/build.js";

function ensure(condition, message) {
  if (!condition) throw new Error(message);
}
async function hashFile(filePath) {
  const hash = createHash("sha256");
  await new Promise((resolve, reject) => {
    const stream = createReadStream(filePath);
    stream.on("data", chunk => hash.update(chunk));
    stream.once("error", reject);
    stream.once("end", resolve);
  });
  return hash.digest("hex");
}
async function run(binary, args) {
  await new Promise((resolve, reject) => {
    const child = spawn(binary, args, { stdio: "inherit", shell: false });
    child.once("error", reject);
    child.once("exit", code => code === 0 ? resolve() : reject(new Error(binary + " exited with code " + code)));
  });
}
function hashJson(value) {
  return createHash("sha256").update(JSON.stringify(value)).digest("hex");
}

async function main() {
  const sourceVideo = process.env.HYPERFRAMES_ARTIFACT_PATH || "/tmp/cadas-hyperframes-smoke/hyperframes-smoke.mp4";
  const info = await stat(sourceVideo);
  ensure(info.isFile() && info.size > 0, "HyperFrames source artifact is missing or empty.");
  const work = await mkdtemp(path.join(os.tmpdir(), "cadas-hf-s3-player-"));
  const packageDir = path.join(work, "player-package");
  const downloadedVideo = path.join(work, "roundtrip.webm");
  const downloadedQa = path.join(work, "qa-roundtrip.json");
  const bucket = process.env.OBJECT_STORAGE_BUCKET;
  const storage = new S3ObjectStorage({
    endpoint: process.env.OBJECT_STORAGE_ENDPOINT,
    bucket,
    region: process.env.OBJECT_STORAGE_REGION || "us-east-1",
    accessKey: process.env.OBJECT_STORAGE_ACCESS_KEY,
    secretKey: process.env.OBJECT_STORAGE_SECRET_KEY
  });
  let browser;
  let server;
  try {
    const media = await auditMediaFile(sourceVideo);
    const sourceQa = auditRenderedMedia({
      expectedWidth: 1920,
      expectedHeight: 1080,
      expectedDurationMs: 6000,
      probe: media.probe,
      fullDecodeSucceeded: media.fullDecodeSucceeded,
      blackFrameCount: media.blackFrameCount,
      frozenFrameCount: media.frozenFrameCount,
      audioPeakDbfs: media.audioPeakDbfs,
      audioSilenceRatio: media.audioSilenceRatio
    });
    ensure(media.sha256, "HyperFrames post-render audit did not produce an artifact SHA-256.");
    ensure(sourceQa.status === "PASS", "HyperFrames post-render QA failed: " + JSON.stringify(sourceQa.findings));

    // The source renderer emits MP4, while the student Chromium runtime requires a codec it can decode.
    // Preserve the original MP4 and create a separately audited WebM delivery artifact for the Player.
    const playerVideo = path.join(work, "lesson.webm");
    await run("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", "-i", sourceVideo, "-c:v", "libvpx", "-deadline", "realtime", "-cpu-used", "8", "-b:v", "4M", "-c:a", "libopus", "-b:a", "128k", playerVideo]);
    const playerMedia = await auditMediaFile(playerVideo);
    const playerQa = auditRenderedMedia({
      expectedWidth: 1920,
      expectedHeight: 1080,
      expectedDurationMs: 6000,
      probe: playerMedia.probe,
      fullDecodeSucceeded: playerMedia.fullDecodeSucceeded,
      blackFrameCount: playerMedia.blackFrameCount,
      frozenFrameCount: playerMedia.frozenFrameCount,
      audioPeakDbfs: playerMedia.audioPeakDbfs,
      audioSilenceRatio: playerMedia.audioSilenceRatio
    });
    ensure(playerMedia.sha256, "Student delivery transcode did not produce an artifact SHA-256.");
    ensure(playerQa.status === "PASS", "Student delivery WebM QA failed: " + JSON.stringify(playerQa.findings));

    await storage.createBucket();
    const prefix = "hyperframes-player-e2e/" + (process.env.GITHUB_RUN_ID || "local");
    const sourceUpload = await storage.uploadFile(sourceVideo, prefix + "/source-render.mp4", "video/mp4");
    const playerUpload = await storage.uploadFile(playerVideo, prefix + "/lesson.webm", "video/webm");
    ensure(sourceUpload.sha256 === media.sha256, "S3 source-render checksum differs from the audited HyperFrames artifact.");
    ensure(playerUpload.sha256 === playerMedia.sha256, "S3 Player artifact checksum differs from the audited WebM.");
    ensure(sourceUpload.byteSize === info.size, "S3 source-render byte size differs from the HyperFrames artifact.");

    const manifest = {
      schemaVersion: "1.0.0",
      projectId: "CADAS-HYPERFRAMES-E2E",
      videoId: "CADAS-HYPERFRAMES-S3-PLAYER-E2E",
      title: "CADAS HyperFrames to Student Player E2E",
      learnerLevel: "SD Kelas 4",
      aspectRatio: "16:9",
      width: 1920,
      height: 1080,
      sourceRevision: process.env.GITHUB_SHA || "local",
      scriptRevision: "hyperframes-s3-player-e2e-v1",
      targetDurationMs: 6000,
      scenes: [
        { id: "scene-title", title: "Pembuka", learningObjective: "Mengenali materi.", startMs: 0, endMs: 2000, narrationText: "Belajar bersama CADAS.", expectedWordsPerMinute: 125, pauseMs: 0, canvaPage: 1, requiredVisualTerms: [], academicCheckIds: ["ci-check"] },
        { id: "scene-place-value", title: "Nilai tempat", learningObjective: "Memahami nilai tempat.", startMs: 2000, endMs: 5000, narrationText: "Mari memahami nilai tempat.", expectedWordsPerMinute: 125, pauseMs: 0, canvaPage: 2, requiredVisualTerms: [], academicCheckIds: ["ci-check"], checkpoint: { id: "checkpoint-place-value", prompt: "Apa yang kamu pelajari dari contoh ini?", atMs: 3000, maxResponseChars: 300, answerMustRemainHidden: true, forbiddenAnswerTerms: [] } },
        { id: "scene-recap", title: "Penutup", learningObjective: "Mengulang inti materi.", startMs: 5000, endMs: 6000, narrationText: "Sampai jumpa.", expectedWordsPerMinute: 125, pauseMs: 0, canvaPage: 3, requiredVisualTerms: [], academicCheckIds: ["ci-check"] }
      ],
      academicChecks: [{ id: "ci-check", claim: "Fixture integrasi pipeline CI.", sourceReference: "CI integration fixture", category: "concept", decision: "verified", verificationMethod: "deterministic", evidence: "Deterministic pipeline acceptance fixture." }],
      assets: [
        { id: "source-render-mp4", kind: "video", uri: sourceUpload.uri, sha256: sourceUpload.sha256, durationMs: 6000, width: 1920, height: 1080 },
        { id: "student-player-webm", kind: "video", uri: playerUpload.uri, sha256: playerUpload.sha256, durationMs: 6000, width: 1920, height: 1080 }
      ]
    };
    const manifestHash = hashJson(manifest);
    const sourceRenderHash = sourceUpload.sha256;
    const artifactHash = playerUpload.sha256;
    const qaEnvelope = {
      schemaVersion: 1,
      status: "PASS",
      manifestHash,
      sourceRender: { uri: sourceUpload.uri, sha256: sourceRenderHash, media, qa: sourceQa },
      playerArtifact: { uri: playerUpload.uri, sha256: artifactHash, byteSize: playerUpload.byteSize, media: playerMedia, qa: playerQa }
    };
    const qaBytes = Buffer.from(JSON.stringify(qaEnvelope, null, 2) + "\n");
    const qaUpload = await storage.uploadBytes(qaBytes, prefix + "/qa-" + manifestHash + ".json", "application/json");

    await storage.download(playerUpload.uri, downloadedVideo, artifactHash);
    await storage.download(qaUpload.uri, downloadedQa, qaUpload.sha256);
    ensure(await hashFile(downloadedVideo) === artifactHash, "Downloaded Player artifact does not match the manifest artifact hash.");
    const roundTripQa = JSON.parse(await readFile(downloadedQa, "utf8"));
    ensure(roundTripQa.manifestHash === manifestHash && roundTripQa.playerArtifact.sha256 === artifactHash && roundTripQa.sourceRender.sha256 === sourceRenderHash, "QA evidence lost source-render, manifest, or Player-artifact identity during S3 round-trip.");

    let wrongHashRejected = false;
    try {
      await storage.download(playerUpload.uri, path.join(work, "must-not-exist.webm"), "0".repeat(64));
    } catch (error) {
      wrongHashRejected = String(error?.message || error).includes("checksum mismatch");
    }
    ensure(wrongHashRejected, "S3 download accepted an artifact with a mismatched expected checksum.");

    await mkdir(packageDir, { recursive: true });
    const allowed = new Set(["parent.html", "index.html", "player.js", "player-data.js", "player.css", "lesson.json", "player-config.json", "lesson.mp4", "lesson.webm"]);
    server = createServer(async (request, response) => {
      const pathname = new URL(request.url || "/", "http://127.0.0.1").pathname;
      const name = pathname === "/" ? "parent.html" : path.basename(pathname);
      if (!allowed.has(name)) { response.writeHead(404).end(); return; }
      const filePath = path.join(packageDir, name);
      const fileInfo = await stat(filePath);
      const types = { html: "text/html", js: "text/javascript", css: "text/css", json: "application/json", mp4: "video/mp4", webm: "video/webm" };
      const headers = { "content-type": types[name.split(".").pop()] || "application/octet-stream", "accept-ranges": "bytes" };
      const range = request.headers.range;
      if (range) {
        const match = /^bytes=(\d*)-(\d*)$/.exec(range);
        if (!match) { response.writeHead(416, { "content-range": "bytes */" + fileInfo.size }).end(); return; }
        const start = match[1] ? Number(match[1]) : 0;
        const end = match[2] ? Math.min(Number(match[2]), fileInfo.size - 1) : fileInfo.size - 1;
        if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start > end || start >= fileInfo.size) {
          response.writeHead(416, { "content-range": "bytes */" + fileInfo.size }).end();
          return;
        }
        response.writeHead(206, { ...headers, "content-length": String(end - start + 1), "content-range": "bytes " + start + "-" + end + "/" + fileInfo.size });
        createReadStream(filePath, { start, end }).pipe(response);
        return;
      }
      response.writeHead(200, { ...headers, "content-length": String(fileInfo.size) });
      createReadStream(filePath).pipe(response);
    });
    await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
    const address = server.address();
    ensure(address && typeof address !== "string", "Player test server failed to bind.");
    const origin = "http://127.0.0.1:" + address.port;

    const player = await buildPlayerPackage({ manifest, videoPath: downloadedVideo, outputDir: packageDir, parentOrigin: origin });
    ensure(player.videoSha256 === artifactHash, "Player package video hash does not match the S3 artifact hash.");
    ensure(player.checkpointCount === 1, "Player package did not preserve the manifest checkpoint.");
    const publicLesson = JSON.parse(await readFile(path.join(packageDir, "lesson.json"), "utf8"));
    publicLesson.sourceManifestHash = manifestHash;
    publicLesson.sourceArtifactUri = playerUpload.uri;
    publicLesson.sourceRenderSha256 = sourceRenderHash;
    publicLesson.qaReportSha256 = qaUpload.sha256;
    await writeFile(path.join(packageDir, "lesson.json"), JSON.stringify(publicLesson, null, 2) + "\n");
    const playerConfig = JSON.parse(await readFile(path.join(packageDir, "player-config.json"), "utf8"));
    await writeFile(path.join(packageDir, "player-data.js"), "window.CADAS_LESSON = " + JSON.stringify(publicLesson) + ";\nwindow.CADAS_PLAYER_CONFIG = " + JSON.stringify(playerConfig) + ";\n");
    ensure(publicLesson.sourceRenderSha256 === sourceRenderHash, "Player package lost the original HyperFrames render hash.");
    ensure(publicLesson.sourceManifestHash === manifestHash, "Player package lost the source manifest identity.");
    ensure(publicLesson.videoSha256 === artifactHash, "Public player manifest does not bind the exact S3 artifact.");
    ensure(publicLesson.qaReportSha256 === qaUpload.sha256, "Player package lost the exact QA evidence hash.");
    ensure(await hashFile(path.join(packageDir, publicLesson.videoFileName)) === artifactHash, "Player package copied a different video artifact.");

    const parentHtml = `<!doctype html><meta charset="utf-8"><script>window.cadasMessages=[];window.addEventListener("message",e=>{if(e.origin===location.origin)window.cadasMessages.push(e.data)});</script><iframe id="player" src="/index.html" style="width:100%;height:900px"></iframe>`;
    await writeFile(path.join(packageDir, "parent.html"), parentHtml);
    browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
    const page = await browser.newPage();
    await page.goto(origin, { waitUntil: "load" });
    const frame = page.frameLocator("#player");
    await frame.locator("#lesson-title").waitFor({ state: "visible" });
    await frame.locator("#lesson-video").evaluate(video => new Promise((resolve, reject) => {
      if (video.readyState >= 1) return resolve();
      const timer = setTimeout(() => reject(new Error("Player video metadata did not load.")), 30000);
      video.addEventListener("loadedmetadata", () => { clearTimeout(timer); resolve(); }, { once: true });
      video.addEventListener("error", () => { clearTimeout(timer); reject(new Error("Browser could not load the audited Student Player WebM artifact; mediaErrorCode=" + (video.error?.code ?? "none") + "; mediaErrorMessage=" + (video.error?.message ?? "none") + "; canPlayType=" + video.canPlayType('video/webm; codecs=vp8,opus'))); }, { once: true });
      video.load();
    }));
    await frame.locator("#student-name").fill("CI Student");
    await frame.locator("#student-class").fill("4A");
    await frame.locator("#start-button").click();
    await frame.locator("#player-panel").waitFor({ state: "visible" });
    await frame.locator("#lesson-video").evaluate(video => {
      video.pause();
      video.currentTime = 3.2;
      video.dispatchEvent(new Event("timeupdate"));
    });
    await frame.locator("#checkpoint-panel").waitFor({ state: "visible" });
    await frame.locator("#checkpoint-answer").fill("Saya memahami contoh nilai tempat.");
    await frame.locator("#submit-answer").click();
    const stored = await frame.locator("body").evaluate(() => Object.keys(localStorage).filter(key => key.startsWith("cadas-video-progress:")).map(key => JSON.parse(localStorage.getItem(key))));
    ensure(stored.length === 1 && Boolean(stored[0].answers["checkpoint-place-value"]), "Player did not persist the checkpoint answer locally.");
    // postMessage delivery is asynchronous across the iframe boundary. Wait for the
    // parent to observe the answer event instead of sampling the message queue
    // immediately after the click (which can race the browser message task).
    await page.waitForFunction(() => window.cadasMessages.some(item =>
      item && item.type === "CADAS_VIDEO_CHECKPOINT_ANSWER" &&
      item.payload && item.payload.checkpointId === "checkpoint-place-value"
    ), { timeout: 5000 });
    const messages = await page.evaluate(() => window.cadasMessages.map(item => item.type));
    ensure(messages.includes("CADAS_VIDEO_STARTED"), "Parent bridge did not receive the player start event.");
    ensure(messages.includes("CADAS_VIDEO_CHECKPOINT_REQUIRED"), "Parent bridge did not receive the checkpoint-required event.");
    const answerMessage = await page.evaluate(() => window.cadasMessages.find(item =>
      item && item.type === "CADAS_VIDEO_CHECKPOINT_ANSWER"
    ));
    ensure(answerMessage?.payload?.checkpointId === "checkpoint-place-value", "Parent bridge checkpoint-answer event had an unexpected checkpoint identity.");
    ensure(answerMessage?.payload?.answer === "Saya memahami contoh nilai tempat.", "Parent bridge checkpoint-answer event did not preserve the submitted answer.");

    console.log(JSON.stringify({
      status: "PASS",
      pipeline: ["HyperFrames MP4", "source MP4 FFprobe/full-decode + CADAS QA", "VP8/Opus WebM delivery transcode", "delivery WebM FFprobe/full-decode + CADAS QA", "S3 SigV4 upload of source + Player artifacts + QA evidence", "S3 checksum-verified download", "student Player package with source manifest/render hashes", "Chromium checkpoint + local progress + parent bridge"],
      manifestHash,
      sourceRenderHash,
      artifactHash,
      qaHash: qaUpload.sha256,
      playerHash: player.videoSha256,
      checkpointCount: player.checkpointCount,
      browserMessages: messages
    }, null, 2));
  } finally {
    if (browser) await browser.close();
    if (server) await new Promise(resolve => server.close(resolve));
    await rm(work, { recursive: true, force: true });
  }
}

main().catch(error => {
  console.error(JSON.stringify({ status: "FAIL", error: String(error?.stack || error) }));
  process.exitCode = 1;
});
