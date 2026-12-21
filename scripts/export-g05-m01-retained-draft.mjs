import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { compileStudentHtmlContract } from "./build-student-html-contract.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const inputPath = path.resolve(here, "../production/chapters/mathematics/sd/g05-m01/student-html-contract.json");
const hash = (value) => createHash("sha256").update(value).digest("hex");
const expectedIds = ["M01-C1-O1", "M01-C1-O2", "M01-C1-O3"];

function parseOutput(args) {
  const match = args.find((arg) => arg.startsWith("--out="));
  if (!match || !match.slice(6)) throw new Error("Usage: node scripts/export-g05-m01-retained-draft.mjs --out=<new-empty-directory>");
  return path.resolve(match.slice(6));
}

const outputDir = parseOutput(process.argv.slice(2));
if (fs.existsSync(outputDir)) {
  const existing = fs.readdirSync(outputDir);
  if (existing.length) throw new Error("Refusing to overwrite non-empty draft export directory: " + outputDir);
} else {
  fs.mkdirSync(outputDir, { recursive: true });
}

const contractBytes = fs.readFileSync(inputPath);
const contract = JSON.parse(contractBytes.toString("utf8"));
const manifest = compileStudentHtmlContract(contract, outputDir);
const actualIds = manifest.sessions.map((entry) => entry.sessionId);
if (manifest.chapterCode !== "G05-M01" || JSON.stringify(actualIds) !== JSON.stringify(expectedIds)) {
  throw new Error("Retained G05-M01 export does not match the canonical three-session inventory");
}
for (const entry of manifest.sessions) {
  const filePath = path.join(outputDir, entry.file);
  const bytes = fs.readFileSync(filePath);
  if (hash(bytes) !== entry.contentSha256) throw new Error(entry.sessionId + ": HTML hash mismatch");
  const html = bytes.toString("utf8");
  if (html.includes("new Set<string>") || html.includes("HTMLTextAreaElement")) {
    throw new Error(entry.sessionId + ": TypeScript annotation leaked into browser HTML");
  }
  for (const match of html.matchAll(/<script([^>]*)>([\\s\\S]*?)<\\/script>/gi)) {
    if (match[1].includes("application/cadas+json")) continue;
    new vm.Script(match[2], { filename: entry.sessionId + ".inline.js" });
  }
  if (!html.includes(entry.sessionId) || /(?:jawaban acuan|kunci guru|rubrik guru|validator guru)/i.test(html)) {
    throw new Error(entry.sessionId + ": student-only content boundary failed");
  }
}
const manifestBytes = fs.readFileSync(path.join(outputDir, "session-index.json"));
const provenance = {
  schemaVersion: "cadas.student-html-provenance.v1",
  academicStatus: "DRAFT_AKADEMIK_REVIEW_REQUIRED",
  chapterCode: "G05-M01",
  sourceRevision: manifest.sourceRevision,
  compilerVersion: manifest.compilerVersion,
  contractPath: "production/chapters/mathematics/sd/g05-m01/student-html-contract.json",
  contractSha256: hash(contractBytes),
  sessionIndexPath: "session-index.json",
  sessionIndexSha256: hash(manifestBytes),
  sessionCount: manifest.count,
  sessions: manifest.sessions.map(({ sessionId, file, contentSha256 }) => ({ sessionId, file, contentSha256 })),
};
fs.writeFileSync(path.join(outputDir, "package-provenance.json"), JSON.stringify(provenance, null, 2) + "\n", { flag: "wx" });
process.stdout.write(JSON.stringify({
  status: "PASS_G05_M01_RETAINED_DRAFT_EXPORT",
  academicStatus: provenance.academicStatus,
  chapterCode: provenance.chapterCode,
  sessionCount: provenance.sessionCount,
  sessionIndexSha256: provenance.sessionIndexSha256,
  contractSha256: provenance.contractSha256,
  sessions: provenance.sessions,
  outputDir,
}, null, 2) + "\n");
