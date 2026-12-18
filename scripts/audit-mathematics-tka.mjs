import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const PLAN = "production/curriculum/mathematics/regular/grade-4-9-session-planning.md";
const SECTIONS = [
  { prefix: "T6M", heading: "## 5. Chapter Session Planning — TKA Matematika Kelas 6 SD", root: "production/chapters/mathematics/tka-sd", expectedCount: 6 },
  { prefix: "T9M", heading: "## 9. Chapter Session Planning — TKA Matematika Kelas 9 SMP", root: "production/chapters/mathematics/tka-smp", expectedCount: 10 },
];

function sectionText(markdown, heading) {
  const start = markdown.indexOf(heading);
  if (start < 0) throw new Error("Canonical TKA section missing: " + heading);
  const next = markdown.indexOf("\n## ", start + heading.length);
  return markdown.slice(start, next < 0 ? markdown.length : next);
}

export function parseTkaPlan(markdown) {
  const domains = [];
  const seen = new Set();
  for (const section of SECTIONS) {
    const body = sectionText(markdown, section.heading);
    for (const line of body.split(/\r?\n/)) {
      if (!line.startsWith("|")) continue;
      const cells = line.split("|").slice(1, -1).map((cell) => cell.trim());
      const code = cells[0];
      if (!new RegExp("^" + section.prefix + "-\\d{2}$").test(code ?? "")) continue;
      const cycles = Number(cells[2]);
      const sessions = Number(cells[3]);
      if (!Number.isInteger(cycles) || cycles < 1 || sessions !== cycles * 4) {
        throw new Error("Invalid canonical TKA allocation: " + code);
      }
      if (seen.has(code)) throw new Error("Duplicate canonical TKA code: " + code);
      seen.add(code);
      domains.push({ code, title: cells[1], cycles, sessions, online: cycles * 3, manual: cycles, root: section.root });
    }
    const actual = domains.filter((item) => item.code.startsWith(section.prefix + "-")).length;
    if (actual !== section.expectedCount) {
      throw new Error(section.prefix + ": expected " + section.expectedCount + " domains, found " + actual);
    }
  }
  const totals = domains.reduce((sum, item) => ({
    domains: sum.domains + 1,
    cycles: sum.cycles + item.cycles,
    sessions: sum.sessions + item.sessions,
    online: sum.online + item.online,
    manual: sum.manual + item.manual,
  }), { domains: 0, cycles: 0, sessions: 0, online: 0, manual: 0 });
  return { domains, totals };
}

const numeric = (value) => {
  if (typeof value === "number") return value;
  const match = String(value ?? "").match(/(?:ALLOCATED_)?(\d+)/);
  return match ? Number(match[1]) : null;
};

export function reconcileTka(plan, repositoryRoot = process.cwd()) {
  const missing = [];
  const allocationGaps = [];
  const titleMismatches = [];
  const malformed = [];
  const checked = [];
  for (const domain of plan.domains) {
    const dir = path.join(repositoryRoot, domain.root, domain.code.toLowerCase());
    const manifestPath = path.join(dir, "chapter.json");
    if (!fs.existsSync(manifestPath)) {
      missing.push({ code: domain.code, reason: "CHAPTER_JSON_MISSING" });
      continue;
    }
    let manifest;
    try { manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8")); }
    catch (error) { malformed.push({ code: domain.code, error: String(error) }); continue; }
    if (String(manifest.chapterCode ?? "").toUpperCase() !== domain.code) {
      malformed.push({ code: domain.code, error: "CHAPTER_CODE_MISMATCH" });
    }
    if (String(manifest.canonicalTitle ?? "").trim() !== domain.title) {
      titleMismatches.push({ code: domain.code, planned: domain.title, dossier: manifest.canonicalTitle ?? null });
    }
    const missingDocs = ["references.md", "raw-materials.md", "thematic-concept.md", "README.md"]
      .filter((name) => !fs.existsSync(path.join(dir, name)));
    if (missingDocs.length) missing.push({ code: domain.code, reason: "DOSSIER_DOCUMENTS_MISSING", files: missingDocs });
    const architecture = manifest.sessionArchitecture ?? {};
    const design = manifest.designDecisions ?? {};
    const actual = {
      cycles: numeric(architecture.cycles ?? design.sessionCycleCount),
      online: numeric(architecture.onlineSessions ?? design.onlineSessionCount),
      manual: numeric(architecture.manualSessions ?? design.manualSessionCount),
      total: numeric(architecture.totalSessions),
    };
    const expected = { cycles: domain.cycles, online: domain.online, manual: domain.manual, total: domain.sessions };
    if (Object.keys(expected).some((key) => actual[key] !== expected[key])) {
      allocationGaps.push({ code: domain.code, expected, actual });
    }
    checked.push({ code: domain.code, productionStatus: manifest.productionStatus ?? "MISSING", allocation: actual });
  }
  return {
    schemaVersion: "1.0.0",
    check: "mathematics-tka-curriculum-reconciliation",
    canonicalPlan: PLAN,
    scope: "TKA Matematika SD Kelas 6 (T6M) dan SMP Kelas 9 (T9M)",
    status: missing.length || allocationGaps.length || titleMismatches.length || malformed.length ? "RECONCILIATION_REQUIRED" : "RECONCILED",
    plan: plan.totals,
    inventory: { checked: checked.length, missing, allocationGaps, titleMismatches, malformed },
    dossiers: checked,
    note: "PASS membuktikan mapping, metadata alokasi dan keberadaan dokumen; tidak membuktikan isi akademik, audit, approval, HTML atau media telah selesai.",
  };
}

function main() {
  const plan = parseTkaPlan(fs.readFileSync(PLAN, "utf8"));
  const report = reconcileTka(plan);
  const json = JSON.stringify(report, null, 2);
  const args = process.argv.slice(2);
  const output = args.indexOf("--output");
  if (output >= 0 && args[output + 1]) {
    fs.mkdirSync(path.dirname(path.resolve(args[output + 1])), { recursive: true });
    fs.writeFileSync(path.resolve(args[output + 1]), json + "\n");
  }
  process.stdout.write(json + "\n");
  if (args.includes("--strict") && report.status !== "RECONCILED") process.exitCode = 1;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
