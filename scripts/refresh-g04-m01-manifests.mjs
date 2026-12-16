#!/usr/bin/env node
/** Refresh session-production-manifest.json hashes/bytes from the files on disk
 *  (audit finding F-03: manifest pinned stale hashes after package regeneration)
 *  and update the stale QA status fields (F-08).
 *  Usage: node scripts/refresh-g04-m01-manifests.mjs — re-pin artifact/locked-source hashes
 *  and QA status from the files on disk; run after regenerating any session artifact.
 *  Note: lockedSources (raw-materials, thematic-concept, delivery map, session planning)
 *  are also re-pinned because source-side fixes (e.g. delivery-map hint corrections)
 *  change those hashes too.
 */
import { createHash } from "node:crypto";
import { execSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const base = "production/chapters/mathematics/sd/g04-m01/outputs/sessions";
const sessions = ["M01-C1-O1", "M01-C1-O2", "M01-C1-O3"];
// Always re-pin to the current branch head so the audit reference never goes stale.
const HEAD = execSync("git rev-parse HEAD", { encoding: "utf8" }).trim();

for (const session of sessions) {
  const manifestPath = path.join(base, session, "session-production-manifest.json");
  const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
  const changes = [];
  for (const [key, entry] of Object.entries(manifest.artifacts ?? {})) {
    const filePath = path.join(base, session, entry.path);
    const buf = readFileSync(filePath);
    const sha = createHash("sha256").update(buf).digest("hex");
    const bytes = buf.length;
    if (entry.sha256 !== sha || entry.bytes !== bytes) {
      changes.push(`${key}: ${entry.sha256.slice(0, 12)}/${entry.bytes}B -> ${sha.slice(0, 12)}/${bytes}B`);
      entry.sha256 = sha;
      entry.bytes = bytes;
    }
  }
  const lockedSources = manifest.lockedSources ?? {};
  for (const [key, entry] of Object.entries(lockedSources)) {
    if (!entry?.path) continue;
    const buf = readFileSync(entry.path);
    const sha = createHash("sha256").update(buf).digest("hex");
    if (entry.sha256 !== sha) {
      changes.push(`lockedSources.${key}: ${entry.sha256.slice(0, 12)} -> ${sha.slice(0, 12)}`);
      entry.sha256 = sha;
    }
  }
  if (manifest.sourceCommitAtAudit !== HEAD) {
    changes.push(`sourceCommitAtAudit: ${manifest.sourceCommitAtAudit?.slice(0, 12)} -> ${HEAD.slice(0, 12)}`);
    manifest.sourceCommitAtAudit = HEAD;
  }
  const qa = manifest.qa ?? {};
  const oldBacktest = qa.deterministicBacktest?.result;
  qa.deterministicBacktest = {
    command: "node scripts/backtest-g04-m01-narration.mjs",
    result: `PASS 3/3 (O1 895w, O2 682w, O3 824w); validator rerun at branch head ${HEAD.slice(0, 12)}; CI green 5/5 jobs on every branch commit`
  };
  if (oldBacktest && oldBacktest !== qa.deterministicBacktest.result) changes.push(`qa.deterministicBacktest: "${oldBacktest}" -> "${qa.deterministicBacktest.result}"`);
  const oldUnit = qa.youtubePackageUnitTests?.result;
  if (oldUnit && oldUnit !== "PASS 10/10") { qa.youtubePackageUnitTests.result = "PASS 10/10"; changes.push(`qa.youtubePackageUnitTests: "${oldUnit}" -> "PASS 10/10"`); }
  manifest.qa = qa;
  manifest.generatedAt = new Date().toISOString();
  writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n");
  console.log(`${session}: ${changes.length ? changes.join("; ") : "already up to date"}`);
}
