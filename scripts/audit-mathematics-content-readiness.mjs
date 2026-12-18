import fs from "node:fs";
import path from "node:path";

const ROOTS = [
  "production/chapters/mathematics/sd",
  "production/chapters/mathematics/smp",
  "production/chapters/mathematics/tka-sd",
  "production/chapters/mathematics/tka-smp",
];
const PLAN = "production/curriculum/mathematics/regular/grade-4-9-session-planning.md";
const PLACEHOLDER = /\b(?:PENDING(?:_[A-Z0-9_]+)?|TODO|TBD|PLACEHOLDER)\b|\[ISI[^\]]*\]/i;
const SESSION_ROW = /^\|\s*(?:(?:M\d{2}|T[69]M-\d{2})-C\d-(?:O[123]|MANUAL)|H\d{2}|O\d+(?:\s*\/\s*H\d{2})?)\s*\|/;

function walkChapters(dir, result = []) {
  if (!fs.existsSync(dir)) return result;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const full = path.join(dir, entry.name);
    const manifestPath = path.join(full, "chapter.json");
    if (fs.existsSync(manifestPath)) {
      try {
        const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
        if (String(manifest.subject ?? "").toLowerCase().includes("mat")) {
          result.push({ directory: full, manifest });
        }
      } catch (error) {
        result.push({ directory: full, error: String(error) });
      }
    } else walkChapters(full, result);
  }
  return result;
}

function countAuthoringPlaceholders(markdown) {
  return markdown.split(/\r?\n/).filter((line) =>
    PLACEHOLDER.test(line) && !/(?:academic|owner|review|persetujuan|approval|workload|beban|assessment_policy)/i.test(line)
  ).length;
}
function sessionRows(markdown) {
  return markdown.split(/\r?\n/).filter((line) => SESSION_ROW.test(line)).length;
}
function countFiles(dir, extension) {
  if (!fs.existsSync(dir)) return 0;
  let count = 0;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) count += countFiles(full, extension);
    else if (entry.name.toLowerCase().endsWith(extension)) count += 1;
  }
  return count;
}

function countSessionHtml(dir) {
  if (!fs.existsSync(dir)) return 0;
  let count = 0;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) count += countSessionHtml(full);
    else if (entry.name.toLowerCase().endsWith(".html") && /(?:M\d{2}|T[69]M-\d{2})-C\d+-O[123]/i.test(entry.name)) count += 1;
  }
  return count;
}
function readOptional(file) {
  return fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "";
}
function expectedSessions(manifest) {
  const architecture = manifest.sessionArchitecture ?? {};
  return {
    online: Number(architecture.onlineSessions ?? manifest.designDecisions?.onlineSessionCount?.match?.(/\d+/)?.[0] ?? 0),
    manual: Number(architecture.manualSessions ?? manifest.designDecisions?.manualSessionCount?.match?.(/\d+/)?.[0] ?? 0),
    total: Number(architecture.totalSessions ?? 0),
  };
}
function auditChapter(item) {
  if (item.error) return { code: path.basename(item.directory).toUpperCase(), status: "INVALID", error: item.error };
  const { directory, manifest } = item;
  const code = String(manifest.chapterCode ?? path.basename(directory)).toUpperCase();
  const raw = readOptional(path.join(directory, "raw-materials.md"));
  const theme = readOptional(path.join(directory, "thematic-concept.md"));
  const refs = readOptional(path.join(directory, "references.md"));
  const expected = expectedSessions(manifest);
  const rawPlaceholders = countAuthoringPlaceholders(raw);
  const themePlaceholders = countAuthoringPlaceholders(theme);
  const rawRows = sessionRows(raw);
  const themeRows = sessionRows(theme);
  const htmlFiles = countFiles(path.join(directory, "outputs"), ".html");
  const studentHtmlFiles = countFiles(path.join(directory, "outputs", "student-html"), ".html");
  const studentSessionHtmlFiles = countSessionHtml(path.join(directory, "outputs", "student-html"));
  const mp4Files = countFiles(path.join(directory, "outputs"), ".mp4");
  const missingDocs = ["raw-materials.md", "thematic-concept.md", "references.md", "README.md"]
    .filter((name) => !fs.existsSync(path.join(directory, name)));
  const issues = [];
  const reviewGates = [];
  if (missingDocs.length) issues.push("MISSING_DOSSIER_DOCUMENTS");
  if (!raw.trim() || raw.length < 1200) issues.push("RAW_MATERIALS_NOT_DEVELOPED");
  if (!theme.trim() || theme.length < 900) issues.push("THEMATIC_CONCEPT_NOT_DEVELOPED");
  if (rawPlaceholders) issues.push("RAW_MATERIALS_PLACEHOLDERS");
  if (themePlaceholders) issues.push("THEMATIC_CONCEPT_PLACEHOLDERS");
  if (expected.total > 0 && rawRows < expected.total) issues.push("RAW_SESSION_MAP_INCOMPLETE");
  if (expected.total > 0 && themeRows < expected.total) issues.push("THEME_SESSION_MAP_INCOMPLETE");
  if (!/https?:\/\//i.test(refs) && !/sourceOfTruth/i.test(JSON.stringify(manifest.sourceOfTruth ?? {}))) issues.push("SOURCE_TRACEABILITY_INCOMPLETE");
  if (manifest.mathFastMethod?.required && !["APPROVED", "NO_VALID_SHORTCUT_APPROVED"].includes(manifest.mathFastMethod?.status)) reviewGates.push("MATH_FAST_METHOD_APPROVAL_PENDING");
  if (manifest.academicReview?.status !== "APPROVED") reviewGates.push("ACADEMIC_REVIEW_PENDING");
  if (manifest.externalAudit?.status !== "PASS") reviewGates.push("EXTERNAL_AUDIT_PENDING");
  if (manifest.ownerReview?.status !== "APPROVED") reviewGates.push("OWNER_REVIEW_PENDING");
  if (/PENDING_WORKLOAD_VALIDATION/.test(raw + theme)) reviewGates.push("WORKLOAD_VALIDATION_PENDING");
  if (/PENDING_ASSESSMENT_POLICY_REVIEW/.test(raw + theme)) reviewGates.push("ASSESSMENT_POLICY_REVIEW_PENDING");
  const status = issues.length ? "CONTENT_GAP" : "READY_FOR_ACADEMIC_REVIEW";
  return {
    code,
    grade: manifest.grade ?? manifest.level ?? null,
    canonicalTitle: manifest.canonicalTitle ?? null,
    status,
    expected,
    evidence: {
      rawCharacters: raw.length,
      themeCharacters: theme.length,
      rawPlaceholders,
      themePlaceholders,
      rawSessionRows: rawRows,
      themeSessionRows: themeRows,
      htmlFiles,
      studentHtmlFiles,
      studentSessionHtmlFiles,
      mp4Files,
      academicReview: manifest.academicReview?.status ?? "PENDING",
      externalAudit: manifest.externalAudit?.status ?? "PENDING",
      ownerReview: manifest.ownerReview?.status ?? "PENDING",
      productionStatus: manifest.productionStatus ?? "MISSING",
    },
    issues,
    reviewGates,
  };
}

const dossiers = ROOTS.flatMap((root) => walkChapters(root));
const chapters = dossiers.map(auditChapter).sort((a, b) => a.code.localeCompare(b.code));
const summary = {
  total: chapters.length,
  readyForAcademicReview: chapters.filter((item) => item.status === "READY_FOR_ACADEMIC_REVIEW").length,
  contentGaps: chapters.filter((item) => item.status === "CONTENT_GAP").length,
  approvalGatesOpen: chapters.filter((item) => item.reviewGates?.length).length,
  invalid: chapters.filter((item) => item.status === "INVALID").length,
  htmlFiles: chapters.reduce((sum, item) => sum + (item.evidence?.htmlFiles ?? 0), 0),
  studentHtmlFiles: chapters.reduce((sum, item) => sum + (item.evidence?.studentHtmlFiles ?? 0), 0),
  studentSessionHtmlFiles: chapters.reduce((sum, item) => sum + (item.evidence?.studentSessionHtmlFiles ?? 0), 0),
  mp4Files: chapters.reduce((sum, item) => sum + (item.evidence?.mp4Files ?? 0), 0),
};
const byGrade = {};
for (const item of chapters) {
  const grade = (item.code.match(/^G\d{2}R?/)?.[0] ?? item.code.match(/^T[69]M/)?.[0] ?? "OTHER");
  byGrade[grade] ??= { chapters: 0, ready: 0, gaps: 0 };
  byGrade[grade].chapters += 1;
  if (item.status === "READY_FOR_ACADEMIC_REVIEW") byGrade[grade].ready += 1;
  else byGrade[grade].gaps += 1;
}
const report = {
  schemaVersion: "1.0.0",
  check: "mathematics-content-readiness",
  generatedAt: new Date().toISOString(),
  canonicalPlan: PLAN,
  status: summary.invalid ? "INVALID" : summary.contentGaps ? "GAPS_FOUND" : "READY_FOR_ACADEMIC_REVIEW_WITH_APPROVAL_GATES",
  scope: "Matematika Reguler G04-G09 dan TKA Matematika SD Kelas 6 / SMP Kelas 9",
  summary,
  byGrade,
  chapters,
};
const json = JSON.stringify(report, null, 2);
const outputIndex = process.argv.indexOf("--output");
if (outputIndex >= 0 && process.argv[outputIndex + 1]) {
  const output = path.resolve(process.argv[outputIndex + 1]);
  fs.mkdirSync(path.dirname(output), { recursive: true });
  fs.writeFileSync(output, json + "\n");
}
process.stdout.write(json + "\n");
if (process.argv.includes("--strict") && summary.contentGaps + summary.invalid > 0) process.exit(1);
