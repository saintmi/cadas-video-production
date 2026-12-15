import { createHash } from "node:crypto";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { generateGeminiJson } from "./lib/gemini-client.mjs";

const chapterCode = process.argv[2];
if (!/^G04-M0[1-9]$/.test(chapterCode ?? "")) throw new Error("Usage: node scripts/g04-gemini-source-audit.mjs G04-M01..G04-M09");
if (!process.env.GEMINI_API_KEY) throw new Error("GEMINI_API_KEY is not configured. Configure it as a server-side secret; never put it in Git or student HTML.");
const model = process.env.GEMINI_MODEL_ID ?? "gemini-3.8-flash";
const base = path.join("production/chapters/mathematics/sd", chapterCode.toLowerCase());
const files = {
  metadata: path.join(base, "chapter.json"),
  chapterReadme: path.join(base, "README.md"),
  rawMaterials: path.join(base, "raw-materials.md"),
  thematicConcept: path.join(base, "thematic-concept.md"),
  references: path.join(base, "references.md"),
  studentDeliveryMap: path.join("production/chapters/mathematics/sd/g04-shared/G04-SESSION-STUDENT-DELIVERY-MAP.md"),
  sessionArchitecture: path.join("production/chapters/mathematics/sd/g04-shared/G04-SESSION-ARCHITECTURE.md")
};
const promptPath = "prompts/ai/g04-source-audit-v1.md";
const [metadataText, chapterReadme, rawMaterials, thematicConcept, references, studentDeliveryMap, sessionArchitecture, systemInstruction] = await Promise.all([
  readFile(files.metadata, "utf8"),
  readFile(files.chapterReadme, "utf8"),
  readFile(files.rawMaterials, "utf8"),
  readFile(files.thematicConcept, "utf8"),
  readFile(files.references, "utf8"),
  readFile(files.studentDeliveryMap, "utf8"),
  readFile(files.sessionArchitecture, "utf8"),
  readFile(promptPath, "utf8")
]);
const sha256 = (value) => createHash("sha256").update(value).digest("hex");
const prompt = [
  "AUDIT TARGET: " + chapterCode,
  "CHAPTER METADATA (JSON):\n" + metadataText,
  "CHAPTER README (Markdown):\n" + chapterReadme,
  "RAW MATERIALS AND TEACHER-SIDE ANSWER/RUBRIC EVIDENCE (Markdown):\n" + rawMaterials,
  "THEMATIC CONCEPT (Markdown):\n" + thematicConcept,
  "REFERENCES AND SOURCE POINTERS (Markdown):\n" + references,
  "CANONICAL STUDENT-SAFE DELIVERY MAP (Markdown):\n" + studentDeliveryMap,
  "CANONICAL G04 SESSION ARCHITECTURE (Markdown):\n" + sessionArchitecture,
  "Important: official PDF page contents are not attached unless directly quoted in the supplied files. Do not infer that a URL/page range was inspected. The student-safe map is not a teacher answer key; use the teacher-side raw-materials evidence table for answer validation and verify the two remain separated."
].join("\n\n---\n\n");
if (prompt.length > 900_000) throw new Error("G04 audit input exceeds the safe prompt limit; split by chapter section before retrying.");
const result = await generateGeminiJson({
  apiKey: process.env.GEMINI_API_KEY,
  model,
  systemInstruction,
  prompt,
  timeoutMs: 180_000
});
const audit = result.data;
if (audit?.schemaVersion !== "1.0.0" || audit?.chapterCode !== chapterCode || !["PASS", "HOLD"].includes(audit?.overallDisposition) || !Array.isArray(audit?.findings) || !Array.isArray(audit?.sourceCoverage) || !Array.isArray(audit?.mustRemainBlocked)) {
  throw new Error("Gemini audit response does not satisfy the G04 source-audit schema; no report was saved.");
}
const sourceContentIncluded = /##\s+Official source excerpts|SOURCE_EXCERPT_BEGIN/i.test(references);
if (!sourceContentIncluded && audit.overallDisposition === "PASS") {
  audit.overallDisposition = "HOLD";
  audit.findings.push({
    id: "SYSTEM-SOURCE-001",
    severity: "P1",
    category: "SOURCE",
    file: files.references,
    location: "Source evidence coverage",
    claimOrIssue: "The dossier contains official source pointers/page ranges but no attached official source-page excerpts for independent verification.",
    evidence: "The audit input contains references and page ranges only.",
    recommendation: "Attach/verify the exact official source pages and complete a qualified human page-level review before academic approval.",
    disposition: "HOLD",
    confidence: 1
  });
  audit.mustRemainBlocked.push("Official source-page inspection and qualified academic approval.");
}
const manifest = {
  schemaVersion: "1.0.0",
  taskId: "g04-source-audit-v1",
  chapterCode,
  model: result.model,
  promptSha256: sha256(systemInstruction),
  inputSha256: {
    metadata: sha256(metadataText),
    chapterReadme: sha256(chapterReadme),
    rawMaterials: sha256(rawMaterials),
    thematicConcept: sha256(thematicConcept),
    references: sha256(references),
    studentDeliveryMap: sha256(studentDeliveryMap),
    sessionArchitecture: sha256(sessionArchitecture)
  },
  generatedAt: new Date().toISOString(),
  responseId: result.responseId,
  finishReason: result.finishReason,
  usage: result.usage,
  audit
};
const outputDir = path.join(base, "outputs/qa");
const outputPath = path.join(outputDir, "gemini-source-audit-v1.json");
await mkdir(outputDir, { recursive: true });
await writeFile(outputPath, JSON.stringify(manifest, null, 2) + "\n");
process.stdout.write(JSON.stringify({ status: "audit_report_saved", chapterCode, model, disposition: audit.overallDisposition, findings: audit.findings.length, outputPath }, null, 2) + "\n");
