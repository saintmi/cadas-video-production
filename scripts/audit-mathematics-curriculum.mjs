import fs from "node:fs";
import path from "node:path";

const PLAN = "production/curriculum/mathematics/regular/grade-4-9-session-planning.md";
const ROOT = "production/chapters/mathematics";
const HEADING = /^##\s+\d+\.\s+Chapter Session Planning\s+—\s+Reguler Kelas (\d+)\b/m;
const CODE = /^G(04|05|06R|07|08|09R?)-M\d{2}$/;

export function parsePlan(markdown) {
  const chapters = [];
  const grades = [];
  const seen = new Set();
  let grade = null;
  let rows = [];
  const finish = () => {
    if (grade === null) return;
    const cycles = rows.reduce((n, row) => n + row.cycles, 0);
    const sessions = rows.reduce((n, row) => n + row.sessions, 0);
    grades.push({ grade, chapters: rows.length, cycles, sessions, online: cycles * 3, manual: cycles,
      invalidAllocations: rows.filter((row) => row.sessions !== row.cycles * 4) });
    grade = null;
    rows = [];
  };
  for (const line of markdown.split(/\r?\n/)) {
    const heading = line.match(HEADING);
    if (heading) { finish(); grade = Number(heading[1]); continue; }
    if (grade !== null && /^##\s/.test(line)) { finish(); continue; }
    if (grade === null || !line.startsWith("|")) continue;
    const cells = line.split("|").slice(1, -1).map((cell) => cell.trim());
    const code = cells[0];
    if (!CODE.test(code ?? "")) continue;
    const cycles = Number(cells[2]);
    const sessions = Number(cells[3]);
    if (!Number.isInteger(cycles) || !Number.isInteger(sessions)) throw new Error("Invalid allocation: " + code);
    if (seen.has(code)) throw new Error("Duplicate canonical chapter code: " + code);
    seen.add(code);
    const row = { code, grade, title: cells[1], cycles, sessions, online: cycles * 3, manual: cycles };
    chapters.push(row);
    rows.push(row);
  }
  finish();
  if (grades.length !== 6) throw new Error("Expected six Regular grade sections G04–G09; found " + grades.length);
  const totals = grades.reduce((sum, item) => ({
    chapters: sum.chapters + item.chapters, cycles: sum.cycles + item.cycles,
    sessions: sum.sessions + item.sessions, online: sum.online + item.online, manual: sum.manual + item.manual
  }), { chapters: 0, cycles: 0, sessions: 0, online: 0, manual: 0 });
  return { grades, chapters, totals };
}

function walk(dir, found = []) {
  if (!fs.existsSync(dir)) return found;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const full = path.join(dir, entry.name);
    const manifestPath = path.join(full, "chapter.json");
    if (!fs.existsSync(manifestPath)) { walk(full, found); continue; }
    try {
      const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
      if (["mathematics", "matematika"].includes(String(manifest.subject).toLowerCase()) && String(manifest.program).toLowerCase() === "reguler") found.push({ directory: full, manifest });
    } catch (error) { found.push({ directory: full, error: String(error) }); }
  }
  return found;
}
const norm = (value) => String(value ?? "").normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
const number = (value) => {
  if (typeof value === "number") return value;
  const match = String(value ?? "").match(/(?:ALLOCATED_)?(\d+)/);
  return match ? Number(match[1]) : null;
};

export function reconcile(plan, root = ROOT) {
  const dossiers = walk(root);
  const index = new Map();
  const malformed = [];
  for (const item of dossiers) {
    if (item.error) { malformed.push(item); continue; }
    const code = item.manifest.chapterCode;
    if (index.has(code)) malformed.push({ code, error: "Duplicate dossier code" });
    else index.set(code, item);
  }
  const missing = [], titleMismatches = [], missingFiles = [], allocationGaps = [];
  for (const chapter of plan.chapters) {
    const item = index.get(chapter.code);
    if (!item) { missing.push(chapter.code); continue; }
    if (norm(item.manifest.canonicalTitle) !== norm(chapter.title)) titleMismatches.push({ code: chapter.code, planned: chapter.title, dossier: item.manifest.canonicalTitle ?? null });
    for (const file of ["references.md", "raw-materials.md", "thematic-concept.md", "README.md"]) {
      if (!fs.existsSync(path.join(item.directory, file))) missingFiles.push({ code: chapter.code, file });
    }
    const design = item.manifest.designDecisions ?? {};
    const architecture = item.manifest.sessionArchitecture ?? {};
    const actual = {
      cycles: number(architecture.cycles ?? design.sessionCycleCount),
      online: number(architecture.onlineSessions ?? design.onlineSessionCount),
      manual: number(architecture.manualSessions ?? design.manualSessionCount)
    };
    const expected = { cycles: chapter.cycles, online: chapter.online, manual: chapter.manual };
    if (Object.values(actual).some((v) => v === null) || Object.keys(expected).some((key) => actual[key] !== expected[key])) {
      allocationGaps.push({ code: chapter.code, expected, actual, status: Object.values(actual).some((v) => v === null) ? "PENDING_OR_MISSING" : "MISMATCH" });
    }
  }
  const planned = new Set(plan.chapters.map((item) => item.code));
  const unexpected = [...index.keys()].filter((code) => !planned.has(code));
  const invalid = malformed.length || plan.grades.some((item) => item.invalidAllocations.length);
  return {
    schemaVersion: "1.0.0", generatedAt: new Date().toISOString(), source: PLAN,
    scope: "Matematika Reguler G04–G09; jalur TKA dikecualikan dari hitungan",
    status: invalid ? "INVALID_CANONICAL_DATA" : missing.length || titleMismatches.length || missingFiles.length || allocationGaps.length || unexpected.length ? "RECONCILIATION_REQUIRED" : "RECONCILED",
    plan: { grades: plan.grades, totals: plan.totals },
    inventory: { dossierCount: index.size, missing, unexpected, titleMismatches, missingFiles, allocationGaps, malformed },
    meaning: { htmlBaseline: plan.totals.online, manualSessions: plan.totals.manual, totalSessions: plan.totals.sessions,
      note: "Baseline HTML bukan jumlah file yang sudah dihasilkan atau lulus QA." }
  };
}

const args = process.argv.slice(2);
const output = args.indexOf("--output");
const plan = parsePlan(fs.readFileSync(PLAN, "utf8"));
const report = reconcile(plan);
const json = JSON.stringify(report, null, 2);
if (output >= 0 && args[output + 1]) {
  fs.mkdirSync(path.dirname(path.resolve(args[output + 1])), { recursive: true });
  fs.writeFileSync(args[output + 1], json + "\n");
}
process.stdout.write(json + "\n");
