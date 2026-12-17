import { createHash } from "node:crypto";
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve("production/chapters/mathematics/sd");
const builder = path.resolve("scripts/build-g04-student-html.mjs");
const backtest = path.resolve("scripts/backtest-g04-html-session-packages.mjs");
const deliveryMap = path.resolve("production/chapters/mathematics/sd/g04-shared/G04-SESSION-STUDENT-DELIVERY-MAP.md");
const canonicalPlanning = path.resolve("production/curriculum/mathematics/regular/grade-4-9-session-planning.md");
const allChapters = Array.from({ length: 9 }, (_, index) => "G04-M" + String(index + 1).padStart(2, "0"));

function option(name, fallback) {
  const arg = process.argv.find((value) => value.startsWith("--" + name + "="));
  return arg ? arg.slice(name.length + 3) : fallback;
}
const concurrency = Math.max(1, Math.min(6, Number(option("concurrency", "3")) || 3));
const maxAttempts = Math.max(1, Math.min(5, Number(option("max-attempts", "2")) || 2));
const statePath = path.resolve(option("state-file", ".cadas-runtime/g04-html-batch-state.json"));
const requested = process.argv.filter((arg) => arg.startsWith("--chapter=")).map((arg) => arg.slice("--chapter=".length).toUpperCase());
const unknown = requested.filter((code) => !allChapters.includes(code));
if (unknown.length) throw new Error("Unknown G04 chapter(s): " + unknown.join(", "));
const chapters = requested.length ? allChapters.filter((code) => requested.includes(code)) : allChapters;
const expectNoop = process.argv.includes("--expect-noop");
const expectParallel = process.argv.includes("--expect-parallel");
const retryFailed = process.argv.includes("--retry-failed");
const simulateFailureOnce = option("simulate-failure-once", "").toUpperCase();
const expectRetry = process.argv.includes("--expect-retry");
if (simulateFailureOnce && process.env.CI !== "true") throw new Error("--simulate-failure-once is restricted to CI.");

function digest(parts) {
  const hash = createHash("sha256");
  for (const [name, content] of parts) {
    hash.update(name);
    hash.update("\0");
    hash.update(content);
    hash.update("\0");
  }
  return hash.digest("hex");
}

function sourceFingerprint(code) {
  const dir = path.join(root, code.toLowerCase());
  const files = [
    ["chapter.json", path.join(dir, "chapter.json")],
    ["raw-materials.md", path.join(dir, "raw-materials.md")],
    ["thematic-concept.md", path.join(dir, "thematic-concept.md")],
    ["delivery-map.md", deliveryMap],
    ["canonical-planning.md", canonicalPlanning],
    ["builder.mjs", builder],
    ["animated-experience.mjs", path.resolve("scripts/g04-m01-animated-experience.mjs")],
  ];
  const publicationDir = path.join(dir, "outputs/youtube-publications");
  if (fs.existsSync(publicationDir)) {
    for (const name of fs.readdirSync(publicationDir).filter((item) => item.endsWith(".json")).sort()) {
      files.push(["youtube-publications/" + name, path.join(publicationDir, name)]);
    }
  }
  return digest(files.map(([name, file]) => [name, fs.readFileSync(file)]));
}

function expectedOnlineIds(code) {
  const raw = fs.readFileSync(path.join(root, code.toLowerCase(), "raw-materials.md"), "utf8");
  const marker = "## Canonical session map — authoritative 48-session allocation";
  const start = raw.indexOf(marker);
  if (start < 0) throw new Error(code + ": canonical session map missing");
  return raw.slice(start + marker.length).split(/\r?\n/)
    .filter((line) => /^\| M\d{2}-C\d-O[123] \|/.test(line))
    .map((line) => line.split("|")[1].trim());
}

function outputSnapshot(code) {
  const dir = path.join(root, code.toLowerCase(), "outputs/student-html");
  const indexPath = path.join(dir, "session-index.json");
  if (!fs.existsSync(indexPath)) throw new Error(code + ": session-index.json missing");
  const index = JSON.parse(fs.readFileSync(indexPath, "utf8"));
  const expected = expectedOnlineIds(code).sort();
  const indexed = (index.sessions ?? []).map((item) => item.sessionId).sort();
  if (index.count !== expected.length || JSON.stringify(indexed) !== JSON.stringify(expected)) {
    throw new Error(code + ": session index differs from canonical online session IDs");
  }
  const sessionDir = path.join(dir, "sessions");
  const actualFiles = fs.existsSync(sessionDir) ? fs.readdirSync(sessionDir).filter((name) => name.endsWith(".html")).sort() : [];
  const expectedFiles = expected.map((id) => id + ".html");
  if (JSON.stringify(actualFiles) !== JSON.stringify(expectedFiles)) {
    throw new Error(code + ": standalone HTML inventory differs from canonical online session IDs");
  }
  const previewPath = path.join(dir, "index.html");
  if (!fs.existsSync(previewPath)) throw new Error(code + ": chapter preview index.html missing");
  const parts = [["index.html", fs.readFileSync(previewPath)], ["session-index.json", fs.readFileSync(indexPath)]];
  for (const id of expected) {
    const file = path.join(sessionDir, id + ".html");
    const html = fs.readFileSync(file, "utf8");
    const cardCount = [...html.matchAll(/<article class="session" data-session="([^"]+)"/g)].length;
    if (cardCount !== 1 || !html.includes('data-session="' + id + '"')) {
      throw new Error(code + "/" + id + ": expected exactly one matching session card");
    }
    parts.push([id + ".html", html]);
  }
  return { count: expected.length, hash: digest(parts) };
}

function loadState() {
  if (!fs.existsSync(statePath)) return { schemaVersion: 1, jobs: {} };
  const parsed = JSON.parse(fs.readFileSync(statePath, "utf8"));
  if (parsed.schemaVersion !== 1 || !parsed.jobs || typeof parsed.jobs !== "object") {
    throw new Error("Invalid batch state file: " + statePath);
  }
  return parsed;
}

const state = loadState();
function saveState() {
  state.updatedAt = new Date().toISOString();
  fs.mkdirSync(path.dirname(statePath), { recursive: true });
  const temp = statePath + ".tmp-" + process.pid;
  fs.writeFileSync(temp, JSON.stringify(state, null, 2) + "\n");
  fs.renameSync(temp, statePath);
}

function runBuilder(code) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [builder, "--chapter=" + code], { cwd: process.cwd(), stdio: "inherit" });
    child.once("error", reject);
    child.once("exit", (status, signal) => {
      if (status === 0) resolve();
      else reject(new Error("chapter builder exited with status " + status + (signal ? " signal " + signal : "")));
    });
  });
}

const queue = [];
let skipped = 0;
for (const code of chapters) {
  const fingerprint = sourceFingerprint(code);
  const prior = state.jobs[code] ?? { attempts: 0 };
  if (prior.status === "succeeded" && prior.sourceFingerprint === fingerprint) {
    try {
      const snapshot = outputSnapshot(code);
      if (snapshot.hash === prior.outputHash) {
        skipped += 1;
        state.jobs[code] = { ...prior, status: "succeeded", outputCount: snapshot.count, skippedAt: new Date().toISOString() };
        continue;
      }
    } catch {
      // Missing or altered outputs invalidate the prior success and trigger rebuild.
    }
  }
  let attempts = prior.sourceFingerprint === fingerprint ? Number(prior.attempts ?? 0) : 0;
  if (prior.status === "succeeded") attempts = 0;
  if (prior.status === "failed" && attempts >= maxAttempts && retryFailed) attempts = 0;
  state.jobs[code] = {
    chapterCode: code,
    status: "pending",
    attempts,
    maxAttempts,
    sourceFingerprint: fingerprint,
    outputHash: null,
    outputCount: 0,
    lastError: null,
  };
  queue.push(code);
}
saveState();

let active = 0;
let maxActive = 0;
let built = 0;
const startedAt = Date.now();

async function worker() {
  while (queue.length) {
    const code = queue.shift();
    if (!code) return;
    const job = state.jobs[code];
    if (job.attempts >= maxAttempts) {
      job.status = "failed";
      job.lastError = job.lastError ?? "Maximum attempts already exhausted; rerun with --retry-failed.";
      saveState();
      continue;
    }
    job.status = "running";
    job.attempts += 1;
    job.startedAt = new Date().toISOString();
    job.lastError = null;
    active += 1;
    maxActive = Math.max(maxActive, active);
    saveState();
    try {
      if (simulateFailureOnce === code && !job.simulatedFailure) {
        job.simulatedFailure = true;
        saveState();
        throw new Error("CI-only injected transient chapter failure for retry-path verification.");
      }
      await runBuilder(code);
      const snapshot = outputSnapshot(code);
      job.status = "succeeded";
      job.outputCount = snapshot.count;
      job.outputHash = snapshot.hash;
      job.finishedAt = new Date().toISOString();
      job.elapsedMs = Date.parse(job.finishedAt) - Date.parse(job.startedAt);
      job.deterministicBuildCostUsd = 0;
      built += 1;
      saveState();
    } catch (error) {
      job.lastError = error instanceof Error ? error.message : String(error);
      job.failedAt = new Date().toISOString();
      if (job.attempts < maxAttempts) {
        job.status = "pending";
        saveState();
        queue.push(code);
      } else {
        job.status = "failed";
        saveState();
      }
    } finally {
      active -= 1;
    }
  }
}

await Promise.all(Array.from({ length: Math.min(concurrency, queue.length || 1) }, () => worker()));
const failed = chapters.filter((code) => state.jobs[code]?.status !== "succeeded");
const allChaptersReady = allChapters.every((code) => state.jobs[code]?.status === "succeeded");
if (!failed.length && allChaptersReady) {
  await new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [backtest], { cwd: process.cwd(), stdio: "inherit" });
    child.once("error", reject);
    child.once("exit", (status) => status === 0 ? resolve() : reject(new Error("global G04 session HTML backtest failed with status " + status)));
  });
}
const report = {
  schemaVersion: "1.0.0",
  status: failed.length ? "PARTIAL_FAILURE" : "PASS",
  scope: chapters,
  concurrency,
  maxObservedConcurrency: maxActive,
  maxAttempts,
  built,
  skipped,
  failed,
  retryCount: chapters.reduce((sum, code) => sum + Math.max(0, Number(state.jobs[code]?.attempts ?? 0) - 1), 0),
  elapsedMs: Date.now() - startedAt,
  stateFile: statePath,
  note: "Filesystem state resumes on the same persistent workspace. This is the G04 HTML build-stage orchestrator, not yet the distributed PostgreSQL content-generation queue or the AI raw-material authoring pipeline."
};
process.stdout.write(JSON.stringify(report, null, 2) + "\n");
if (expectParallel && chapters.length > 1 && maxActive < 2) {
  console.error("Parallelism assertion failed: expected at least two concurrent chapter builds.");
  process.exitCode = 1;
}
if (expectRetry && (!simulateFailureOnce || state.jobs[simulateFailureOnce]?.status !== "succeeded" || state.jobs[simulateFailureOnce]?.attempts < 2 || failed.length)) {
  console.error("Retry assertion failed: injected transient failure did not recover to succeeded.");
  process.exitCode = 1;
}
if (expectNoop && built !== 0) {
  console.error("Idempotency assertion failed: expected zero rebuilt chapters, got " + built);
  process.exitCode = 1;
}
if (failed.length) process.exitCode = 1;
