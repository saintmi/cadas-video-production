import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { compileStudentHtmlContract } from "./build-student-html-contract.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const inputPath = path.resolve(here, "../production/chapters/mathematics/sd/g05-m01/student-html-contract.json");
const outputDir = process.argv[2] ?? path.resolve(here, "../output/drafts/g05-m01");
const contract = JSON.parse(fs.readFileSync(inputPath, "utf8"));
if (contract.chapterCode !== "G05-M01" || contract.sessions.length !== 3) {
  throw new Error("G05-M01 draft adapter must preserve the three mapped online sessions");
}
const manifest = compileStudentHtmlContract(contract, outputDir);
const report = {
  status: "DRAFT_PREVIEW",
  academicStatus: "DRAFT_AKADEMIK_REVIEW_REQUIRED",
  chapterCode: manifest.chapterCode,
  sourceRevision: manifest.sourceRevision,
  sessionCount: manifest.count,
  sessionIds: manifest.sessions.map((session) => session.sessionId),
  outputDir,
  manifestSha256: manifest.sourceSha256,
  htmlSha256: manifest.sessions.map(({ sessionId, contentSha256 }) => ({ sessionId, contentSha256 })),
};
process.stdout.write(JSON.stringify(report, null, 2) + "\n");
