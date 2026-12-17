import fs from "node:fs";
import path from "node:path";

const PLAN_PATH = "production/curriculum/mathematics/regular/grade-4-9-session-planning.md";
const DOSSIER_ROOT = "production/chapters/mathematics";
const GRADE_HEADING = /^##\\s+\\d+\\.\\s+Chapter Session Planning\\s+—\\s+Reguler Kelas (\\d+)\\b/m;
const CODE_PATTERN = /^G(04|05|06R|07|08|09)-M\\d{2}$/;

function cells(line) {
  return line.split("|").slice(1, -1).map((cell) => cell.trim());
}

export function parseCanonicalPlan(markdown) {
  const lines = markdown.split(/\\r?\\n/);
  const chapters = [];
  const gradeSummaries = [];
  const seen = new Set();
  let activeGrade = null;
  let activeRows = [];

  function finishGrade() {
    if (!activeGrade) return;
    const cycles = activeRows.reduce((sum, item) => sum + item.cycles, 0);
    const sessions = activeRows.reduce((sum, item) => sum + item.sessions, 0);
    const invalidAllocations = activeRows.filter((item) => item.sessions !== item.cycles * 4);
    gradeSummaries.push({
      grade: activeGrade,
      chapterCount: activeRows.length,
      cycles,
      totalSessions: sessions,
      onlineSessions: cycles * 3,
      manualSessions: cycles,
      invalidAllocations
    });
    activeGrade = null;
    activeRows = [];
  }

  for (const line of lines) {
    const heading = line.match(GRADE_HEADING);
    if (heading) {
      finishGrade();
      activeGrade = Number(heading[1]);
      continue;
    }
    if (activeGrade !== null && /^##\\s/.test(line)) {
      finishGrade();
      continue;
    }
    if (activeGrade === null || !line.startsWith("|")) continue;
    const row = cells(line);
    const code = row[0];
    if (!CODE_PATTERN.test(code ?? "")) continue;
    const cycles = Number(row[2]);
    const sessions = Number(row[3]);
    if (!Number.isInteger(cycles) || !Number.isInteger(sessions)) {
      throw new Error("Invalid numeric allocation for " + code);
    }
    if (seen.has(code)) throw new Error("Duplicate canonical chapter code: " + code);
    seen.add(code);
    const chapter = { code, grade: activeGrade, title: row[1], cycles, sessions, onlineSessions: cycles * 3, manualSessions: cycles };
    chapters.push(chapter);
    activeRows.push(chapter);
  }
  finishGrade();

  if (gradeSummaries.length !== 6) {
    throw new Error("Expected six Regular grade sections (G04–G09), found " + gradeSummaries.length);
  }
  if (chapters.length === 0) throw new Error("No Regular mathematics chapter rows were parsed.");

  const totals = gradeSummaries.reduce((sum, grade) => ({
    chapters: sum.chapters + grade.chapterCount,
    cycles: sum.cycles + grade.cycles,
    totalSessions: sum.totalSessions + grade.totalSessions,
    onlineSessions: sum.onlineSessions + grade.onlineSessions,
    manualSessions: sum.manualSessions + grade.manualSessions
  }), { chapters: 0, cycles: 0, totalSessions: 0, onlineSessions: 0, manualSessions: 0 });

  return { gradeSummaries, chapters, totals };
}

function normalize(value) {
  return String(value ?? "").normalize("NFKC").toLocaleLowerCase("id-ID").replace(/[^\\p{L}\\p{N}]+/gu, " ").trim();
}

function walkDossiers(dir, found = []) {
  if (!fs.existsSync(dir)) return found;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const full = path.join(dir, entry.name);
    const manifestPath = path.join(full, "chapter.json");
    if (fs.existsSync(manifestPath)) {
      try {
        const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
        if (manifest.subject === "mathematics" && String(manifest.program).toLocaleLowerCase("id-ID") === "reguler") {
          found.push({ directory: full, manifest });
        }
      } catch (error) {
        found.push({ directory: full, parseError: error instanceof Error ? error.message : String(error) });
      }
    } else {
      walkDossiers(full, found);
    }
  }
  return found;
}

export function auditDossiers(plan, dossierRoot = DOSSIER_ROOT) {
  const dossiers = walkDossiers(dossierRoot);
  const byCode = new Map();
  const malformed = [];
  for (const dossier of dossiers) {
    if (dossier.parseError) {
      malformed.push({ directory: dossier.directory, error: dossier.parseError });
      continue;
    }
    const code = dossier.manifest.chapterCode;
    if (byCode.has(code)) malformed.push({ code, error: "Duplicate dossier code", directories: [byCode.get(code).directory, dossier.directory] });
    else byCode.set(code, dossier);
  }

  const missingDossiers = [];
  const titleMismatches = [];
  const missingWorkingFiles = [];
  const incompleteAllocationMetadata = [];
  for (const chapter of plan.chapters) {
    const dossier = byCode.get(chapter.code);
    if (!dossier) {
      missingDossiers.push(chapter.code);
      continue;
    }
    if (normalize(dossier.manifest.canonicalTitle) !== normalize(chapter.title)) {
      titleMismatches.push({ code: chapter.code, planned: chapter.title, dossier: dossier.manifest.canonicalTitle ?? null });
    }
    for (const file of ["references.md", "raw-materials.md", "thematic-concept.md", "README.md"]) {
      if (!fs.existsSync(path.join(dossier.directory, file))) missingWorkingFiles.push({ code: chapter.code, file });
    }
    const design = dossier.manifest.designDecisions ?? {};
    const architecture = dossier.manifest.sessionArchitecture ?? {};
    const online = architecture.onlineSessions ?? design.onlineSessionCount;
    const manual = architecture.manualSessions ?? design.manualSessionCount;
    const cycles = architecture.cycles ?? design.sessionCycleCount;
    const expected = { online: chapter.onlineSessions, manual: chapter.manualSessions, cycles: chapter.cycles };
    const numeric = (value) => {
      if (typeof value === "number") return value;
      const match = String(value ?? "").match(/(?:ALLOCATED_)?(\\d+)/);
      return match ? Number(match[1]) : null;
    };
    const actual = { online: numeric(online), manual: numeric(manual), cycles: numeric(cycles) };
    if (actual.online === null || actual.manual === null || actual.cycles === null) {
      incompleteAllocationMetadata.push({ code: chapter.code, expected, actual, status: "PENDING_OR_MISSING" });
    } else if (actual.online !== expected.online || actual.manual !== expected.manual || actual.cycles !== expected.cycles) {
      incompleteAllocationMetadata.push({ code: chapter.code, expected, actual, status: "MISMATCH" });
    }
  }

  const unexpectedDossiers = [...byCode.keys()].filter((code) => !plan.chapters.some((chapter) => chapter.code === code));
  const status = malformed.length || plan.gradeSummaries.some((grade) => grade.invalidAllocations.length)
    ? "INVALID_CANONICAL_DATA"
    : missingDossiers.length || titleMismatches.length || missingWorkingFiles.length || incompleteAllocationMetadata.length || unexpectedDossiers.length
      ? "RECONCILIATION_REQUIRED"
      : "RECONCILED";

  return {
    schemaVersion: "1.0.0",
    generatedAt: new Date().toISOString(),
    source: PLAN_PATH,
    scope: "Matematika Reguler G04–G09; TKA tidak dihitung dalam baseline Reguler",
    status,
    plan: { grades: plan.gradeSummaries, totals: plan.totals },
    inventory: {
      regularMathematicsDossiers: byCode.size,
      missingDossiers,
      unexpectedDossiers,
      titleMismatches,
      missingWorkingFiles,
      incompleteAllocationMetadata,
      malformed
    },
    interpretation: {
      htmlBaseline: plan.totals.onlineSessions,
      manualSessions: plan.totals.manualSessions,
      totalSessions: plan.totals.totalSessions,
      note: "Jumlah HTML adalah baseline alokasi sesi online, bukan jumlah HTML yang telah dihasilkan atau lulus QA."
    }
  };
}

const args = process.argv.slice(2);
const outputIndex = args.indexOf("--output");
const outputPath = outputIndex >= 0 ? args[outputIndex + 1] : null;
const markdown = fs.readFileSync(PLAN_PATH, "utf8");
const plan = parseCanonicalPlan(markdown);
const report = auditDossiers(plan);
const serialized = JSON.stringify(report, null, 2);

if (outputPath) {
  fs.mkdirSync(path.dirname(path.resolve(outputPath)), { recursive: true });
  fs.writeFileSync(outputPath, serialized + "\\n");
}
process.stdout.write(serialized + "\\n");
