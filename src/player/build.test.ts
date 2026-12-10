import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { buildPlayerPackage } from "./build.js";

const roots: string[] = [];
async function fixture() {
  const root = await mkdtemp(path.join(os.tmpdir(), "cadas-player-test-"));
  roots.push(root);
  const videoPath = path.join(root, "source.mp4");
  await writeFile(videoPath, Buffer.from("synthetic-video"));
  const manifest = {
    schemaVersion: "1.0.0",
    projectId: "G07-M04",
    videoId: "G07-M04-VIDEO-1",
    title: "Bentuk Aljabar",
    learnerLevel: "SMP Kelas 7",
    aspectRatio: "16:9",
    width: 1920,
    height: 1080,
    sourceRevision: "source-v1",
    scriptRevision: "script-v1",
    targetDurationMs: 10000,
    assets: [{ id: "private-audio", kind: "audio", uri: "s3://private-bucket/secret.wav" }],
    academicChecks: [{ id: "claim-secret", claim: "Private academic claim", sourceReference: "private#1", category: "checkpoint", decision: "verified", verificationMethod: "human", evidence: "private reviewer evidence", reviewerId: "reviewer-secret" }],
    scenes: [{
      id: "scene-1", title: "Checkpoint", learningObjective: "Memahami variabel", startMs: 0, endMs: 10000,
      narrationText: "", expectedWordsPerMinute: 125, pauseMs: 0, canvaPage: 1,
      requiredVisualTerms: [], academicCheckIds: ["claim-secret"],
      checkpoint: { id: "cp-1", prompt: "Apa arti variabel?", atMs: 5000, maxResponseChars: 300, answerMustRemainHidden: true, forbiddenAnswerTerms: ["secret-answer"] }
    }]
  };
  return { root, videoPath, manifest };
}
afterEach(async () => { await Promise.all(roots.splice(0).map((root) => rm(root, { recursive: true, force: true }))); });

describe("standalone student player package", () => {
  it("packages the MP4 and only public checkpoint prompts, never internal academic evidence", async () => {
    const f = await fixture();
    const outputDir = path.join(f.root, "package");
    const result = await buildPlayerPackage({ manifest: f.manifest, videoPath: f.videoPath, outputDir, parentOrigin: "https://lescadas.site" });
    const lesson = JSON.parse(await readFile(path.join(outputDir, "lesson.json"), "utf8")) as Record<string, unknown>;
    const html = await readFile(path.join(outputDir, "index.html"), "utf8");
    const js = await readFile(path.join(outputDir, "player.js"), "utf8");
    const playerData = await readFile(path.join(outputDir, "player-data.js"), "utf8");
    expect(result.checkpointCount).toBe(1);
    expect(lesson.videoFileName).toBe("lesson.mp4");
    expect(lesson.checkpoints).toEqual([{ id: "cp-1", prompt: "Apa arti variabel?", atMs: 5000, maxResponseChars: 300 }]);
    expect(JSON.stringify(lesson)).not.toContain("secret-answer");
    expect(JSON.stringify(lesson)).not.toContain("private-bucket");
    expect(JSON.stringify(lesson)).not.toContain("reviewer-secret");
    expect(html).toContain("lesson-video");
    expect(playerData).toContain("window.CADAS_LESSON");
    expect(js).toContain("localStorage");
    expect(js).toContain("postMessage");
    expect(js).not.toContain("correctAnswer");
  });

  it("rejects a checkpoint outside its scene and an exposed answer flag", async () => {
    const f = await fixture();
    const invalid = structuredClone(f.manifest) as typeof f.manifest;
    invalid.scenes[0].checkpoint.atMs = 15000;
    await expect(buildPlayerPackage({ manifest: invalid, videoPath: f.videoPath, outputDir: path.join(f.root, "bad-time") })).rejects.toThrow("within its scene");
    const exposed = structuredClone(f.manifest) as typeof f.manifest;
    exposed.scenes[0].checkpoint.answerMustRemainHidden = false;
    await expect(buildPlayerPackage({ manifest: exposed, videoPath: f.videoPath, outputDir: path.join(f.root, "bad-answer") })).rejects.toThrow("exposed checkpoint answers");
  });

  it("requires a valid parent origin and rejects empty video files", async () => {
    const f = await fixture();
    await expect(buildPlayerPackage({ manifest: f.manifest, videoPath: f.videoPath, outputDir: path.join(f.root, "bad-origin"), parentOrigin: "javascript:alert(1)" })).rejects.toThrow("HTTP(S)");
    const empty = path.join(f.root, "empty.mp4");
    await writeFile(empty, "");
    await expect(buildPlayerPackage({ manifest: f.manifest, videoPath: empty, outputDir: path.join(f.root, "empty") })).rejects.toThrow("non-empty");
  });
});
