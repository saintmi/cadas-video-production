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
  let evidenceInvalidated = false;
  for (const [key, entry] of Object.entries(manifest.artifacts ?? {})) {
    const filePath = path.join(base, session, entry.path);
    const buf = readFileSync(filePath);
    const sha = createHash("sha256").update(buf).digest("hex");
    const bytes = buf.length;
    if (entry.sha256 !== sha || entry.bytes !== bytes) {
      changes.push(`${key}: ${entry.sha256.slice(0, 12)}/${entry.bytes}B -> ${sha.slice(0, 12)}/${bytes}B`);
      evidenceInvalidated = true;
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
      evidenceInvalidated = true;
      entry.sha256 = sha;
    }
  }
  if (manifest.sourceCommitAtAudit !== HEAD) {
    changes.push(`sourceCommitAtAudit: ${manifest.sourceCommitAtAudit?.slice(0, 12)} -> ${HEAD.slice(0, 12)}`);
    manifest.sourceCommitAtAudit = HEAD;
  }
  const qa = manifest.qa ?? {};
  if (evidenceInvalidated) {
    qa.deterministicBacktest = {
      command: "node scripts/backtest-g04-m01-narration.mjs",
      result: "PENDING — source or artifact hashes changed; rerun deterministic backtests and exact-head CI before recording PASS."
    };
    changes.push("QA evidence invalidated: deterministic backtest reset to PENDING");
  }
  manifest.qa = qa;
  manifest.generatedAt = new Date().toISOString();
  writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n");
  console.log(`${session}: ${changes.length ? changes.join("; ") : "already up to date"}`);
}
