import assert from "node:assert/strict";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const root = process.cwd();
process.env.CADAS_ALLOW_PRIVATE_YOUTUBE_PUBLICATION = "true";
const chapterDir = path.join(root, "production/chapters/mathematics/sd/g04-m01");
const publicationDir = path.join(chapterDir, "outputs/youtube-publications");
const htmlPath = path.join(chapterDir, "outputs/student-html/index.html");
if (existsSync(publicationDir)) throw new Error("Refusing to overwrite existing YouTube publication records in a test.");
const fixtures = [
  ["M01-C1-O1", "aaaaaaaaaaa"],
  ["M01-C1-O2", "bbbbbbbbbbb"],
  ["M01-C1-O3", "ccccccccccc"]
];
try {
  mkdirSync(publicationDir, { recursive: true });
  for (const [sessionId, videoId] of fixtures) {
    writeFileSync(path.join(publicationDir, sessionId + ".json"), JSON.stringify({
      status: "published_verified", sessionId, videoId, title: "CADAS synthetic YouTube test", channelId: "UC2og7gtOGHFXm7rpSGpljLQ", privacyStatus: "private", thumbnailStatus: "uploaded", thumbnailUrls: ["https://i.ytimg.com/vi/" + videoId + "/hqdefault.jpg"], verifiedAt: "2026-12-15T00:00:00.000Z", processingStatus: "succeeded", uploadStatus: "processed", durationSeconds: 330, sourceVideoSha256: "a".repeat(64),
      watchUrl: "https://www.youtube.com/watch?v=" + videoId,
      embedUrl: "https://www.youtube-nocookie.com/embed/" + videoId
    }, null, 2) + "\n");
  }
  const build = spawnSync(process.execPath, ["scripts/build-g04-student-html.mjs"], { cwd: root, encoding: "utf8" });
  assert.equal(build.status, 0, build.stderr || build.stdout);
  const html = readFileSync(htmlPath, "utf8");
  for (const [sessionId, videoId] of fixtures) {
    const start = html.indexOf('data-session="' + sessionId + '"');
    assert.notEqual(start, -1, "session card exists: " + sessionId);
    const end = html.indexOf("</article>", start);
    const card = html.slice(start, end);
    assert.ok(card.includes("https://www.youtube-nocookie.com/embed/" + videoId), "correct embed URL: " + sessionId);
    assert.ok(card.includes("https://www.youtube.com/watch?v=" + videoId), "correct direct watch URL: " + sessionId);
    assert.ok(card.includes("lesson-youtube"), "iframe is rendered: " + sessionId);
    assert.ok(!card.includes("lesson-video"), "published card must not retain local video slot: " + sessionId);
  }
  const exactRecordPath = path.join(publicationDir, "M01-C1-O1.json");
  const exactRecord = readFileSync(exactRecordPath, "utf8");
  const privateWithoutOverride = spawnSync(process.execPath, ["scripts/build-g04-student-html.mjs"], { cwd: root, encoding: "utf8", env: { ...process.env, CADAS_ALLOW_PRIVATE_YOUTUBE_PUBLICATION: "false" } });
  assert.notEqual(privateWithoutOverride.status, 0, "normal student HTML builds must reject private YouTube videos");
  assert.match(privateWithoutOverride.stderr + privateWithoutOverride.stdout, /private YouTube videos cannot be bound/);
  const mismatchedRecord = JSON.parse(exactRecord);
  mismatchedRecord.sessionId = "M01-C1-O2";
  writeFileSync(exactRecordPath, JSON.stringify(mismatchedRecord, null, 2) + "\n");
  const mismatchBuild = spawnSync(process.execPath, ["scripts/build-g04-student-html.mjs"], { cwd: root, encoding: "utf8" });
  assert.notEqual(mismatchBuild.status, 0, "HTML build must reject a publication record assigned to another session");
  assert.match(mismatchBuild.stderr + mismatchBuild.stdout, /invalid or unverified YouTube publication record/);
  writeFileSync(exactRecordPath, exactRecord);
  const invalidChannel = JSON.parse(exactRecord);
  invalidChannel.channelId = "not-a-channel";
  writeFileSync(exactRecordPath, JSON.stringify(invalidChannel, null, 2) + "\n");
  const channelBuild = spawnSync(process.execPath, ["scripts/build-g04-student-html.mjs"], { cwd: root, encoding: "utf8" });
  assert.notEqual(channelBuild.status, 0, "HTML build must reject an invalid YouTube channel binding");
  writeFileSync(exactRecordPath, exactRecord);
  const invalidPrivacy = JSON.parse(exactRecord);
  invalidPrivacy.privacyStatus = "unknown";
  writeFileSync(exactRecordPath, JSON.stringify(invalidPrivacy, null, 2) + "\n");
  const privacyBuild = spawnSync(process.execPath, ["scripts/build-g04-student-html.mjs"], { cwd: root, encoding: "utf8" });
  assert.notEqual(privacyBuild.status, 0, "HTML build must reject an unknown YouTube privacy status");
  writeFileSync(exactRecordPath, exactRecord);
  const restoredBuild = spawnSync(process.execPath, ["scripts/build-g04-student-html.mjs"], { cwd: root, encoding: "utf8" });
  assert.equal(restoredBuild.status, 0, restoredBuild.stderr || restoredBuild.stdout);
  process.stdout.write("G04 YouTube HTML integration fixture self-test PASS (3 synthetic records with completed-processing contract; no real publication records verified)\n");
} finally {
  rmSync(publicationDir, { recursive: true, force: true });
}
const rebuild = spawnSync(process.execPath, ["scripts/build-g04-student-html.mjs"], { cwd: root, encoding: "utf8" });
if (rebuild.status !== 0) throw new Error("Could not restore non-published HTML preview: " + (rebuild.stderr || rebuild.stdout));
