import { createHash } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { compileStudentHtmlContract } from "./build-student-html-contract.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const contractPath = path.resolve(here, "../production/chapters/mathematics/sd/g05-m01/student-html-contract.json");
const contract = JSON.parse(fs.readFileSync(contractPath, "utf8"));
const expectedIds = ["M01-C1-O1", "M01-C1-O2", "M01-C1-O3"];
const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "cadas-g05-m01-draft-"));
const hash = (value) => createHash("sha256").update(value).digest("hex");

try {
  const manifest = compileStudentHtmlContract(contract, scratch);
  const actualIds = manifest.sessions.map((entry) => entry.sessionId);
  if (manifest.chapterCode !== "G05-M01" || manifest.count !== 3 ||
      JSON.stringify(actualIds) !== JSON.stringify(expectedIds)) {
    throw new Error("G05-M01 draft artifact changed the canonical three-session inventory");
  }
  for (const entry of manifest.sessions) {
    const filePath = path.join(scratch, entry.file);
    if (!fs.existsSync(filePath)) throw new Error(entry.sessionId + ": generated HTML is missing");
    const html = fs.readFileSync(filePath, "utf8");
    if (hash(html) !== entry.contentSha256) throw new Error(entry.sessionId + ": generated HTML SHA-256 mismatch");
    if (!html.includes(entry.sessionId)) throw new Error(entry.sessionId + ": session identity missing from HTML");
    if (/(?:jawaban acuan|kunci guru|rubrik guru|validator guru)/i.test(html)) {
      throw new Error(entry.sessionId + ": teacher-only content marker found in student HTML");
    }
  }
  process.stdout.write(JSON.stringify({
    status: "PASS_G05_M01_DRAFT_ARTIFACT",
    academicStatus: "DRAFT_AKADEMIK_REVIEW_REQUIRED",
    chapterCode: manifest.chapterCode,
    sessionCount: manifest.count,
    sessionIds: actualIds,
    manifestSha256: manifest.sourceSha256,
    htmlSha256: manifest.sessions.map(({ sessionId, contentSha256 }) => ({ sessionId, contentSha256 })),
  }, null, 2) + "\n");
} finally {
  fs.rmSync(scratch, { recursive: true, force: true });
}
