import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { auditRenderedMedia } from "../src/domain/post-render-audit.js";
import { auditMediaFile } from "./audit.js";

type AuditJob = { filePath: string; expectedWidth: number; expectedHeight: number; expectedDurationMs: number };
async function main() {
  const jobPath = process.argv[2];
  if (!jobPath) throw new Error("Usage: node audit-cli.js <audit-job.json>");
  const job = JSON.parse(await readFile(jobPath, "utf8")) as AuditJob;
  const evidence = await auditMediaFile(job.filePath);
  const bytes = await readFile(evidence.filePath);
  const sha256 = createHash("sha256").update(bytes).digest("hex");
  const report = auditRenderedMedia({
    expectedWidth: job.expectedWidth,
    expectedHeight: job.expectedHeight,
    expectedDurationMs: job.expectedDurationMs,
    probe: evidence.probe,
    fullDecodeSucceeded: evidence.fullDecodeSucceeded,
    blackFrameCount: evidence.blackFrameCount,
    frozenFrameCount: evidence.frozenFrameCount,
    audioPeakDbfs: evidence.audioPeakDbfs,
    audioSilenceRatio: evidence.audioSilenceRatio
  });
  process.stdout.write(JSON.stringify({ sha256, evidence: { ...evidence, sha256 }, report }, null, 2) + "\n");
  if (report.status !== "PASS") process.exitCode = 2;
}
main().catch((error: unknown) => {
  process.stderr.write((error instanceof Error ? error.message : String(error)) + "\n");
  process.exitCode = 1;
});
