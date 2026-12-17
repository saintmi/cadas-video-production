import fs from "node:fs";
import path from "node:path";

const ROOT = "production/chapters/mathematics/sd";
const PLAN_PATH = "production/curriculum/mathematics/regular/grade-4-9-session-planning.md";
const EXPECTED_G04_ONLINE_HTML = 36;
const failures = [];
const chapters = [];
let totalExpected = 0;
let totalBuilt = 0;
let totalManualPlanned = 0;
const planText = fs.readFileSync(PLAN_PATH, "utf8");
const planLines = planText.split(/\r?\n/);
const planHeading = planLines.findIndex((line) => /^##\s+\d+\.\s+Chapter Session Planning\s+—\s+Reguler Kelas 4\b/.test(line));
const planEnd = planLines.findIndex((line, index) => index > planHeading && /^##\s/.test(line));
if (planHeading < 0) throw new Error("Canonical G04 Regular planning section not found.");
const planRows = planLines.slice(planHeading + 1, planEnd < 0 ? planLines.length : planEnd)
  .filter((line) => /^\| G04-M\d{2} \|/.test(line))
  .map((line) => line.split("|").slice(1, -1).map((cell) => cell.trim()));
const planByCode = new Map(planRows.map((row) => [row[0], { cycles: Number(row[2]), totalSessions: Number(row[3]) }]));

for (let number = 1; number <= 9; number += 1) {
  const code = "G04-M" + String(number).padStart(2, "0");
  const chapterDir = path.join(ROOT, code.toLowerCase());
  const rawPath = path.join(chapterDir, "raw-materials.md");
  if (!fs.existsSync(rawPath)) {
    failures.push({ code, issue: "raw-materials.md missing" });
    continue;
  }
  const raw = fs.readFileSync(rawPath, "utf8");
  const marker = "## Canonical session map — authoritative 48-session allocation";
  const start = raw.indexOf(marker);
  if (start < 0) {
    failures.push({ code, issue: "canonical session map missing" });
    continue;
  }
  const rows = raw.slice(start + marker.length).split(/\r?\n/)
    .filter((line) => /^\| M\d{2}-C\d-(?:O[123]|MANUAL) \|/.test(line))
    .map((line) => line.split("|").slice(1, -1).map((cell) => cell.trim()));
  const online = rows.filter((row) => row[1]?.startsWith("Online")).map((row) => row[0]);
  const manual = rows.filter((row) => row[1]?.startsWith("Manual"));
  const planned = planByCode.get(code);
  if (!planned || !Number.isInteger(planned.cycles) || planned.totalSessions !== planned.cycles * 4) {
    failures.push({ code, issue: "canonical planning allocation missing or invalid" });
  } else {
    const expectedOnline = planned.cycles * 3;
    if (online.length !== expectedOnline || manual.length !== planned.cycles) {
      failures.push({ code, issue: "raw-material session map differs from canonical grade planning", expectedOnline, actualOnline: online.length, expectedManual: planned.cycles, actualManual: manual.length });
    }
    totalManualPlanned += planned.cycles;
  }
  const outputDir = path.join(chapterDir, "outputs/student-html/sessions");
  const indexPath = path.join(chapterDir, "outputs/student-html/session-index.json");
  totalExpected += online.length;
  const index = fs.existsSync(indexPath) ? JSON.parse(fs.readFileSync(indexPath, "utf8")) : null;
  if (!index) failures.push({ code, issue: "session-index.json missing" });
  else if (index.count !== online.length || JSON.stringify(index.sessions.map((item) => item.sessionId).sort()) !== JSON.stringify([...online].sort())) {
    failures.push({ code, issue: "session index does not match canonical online rows", expected: online, actual: index.sessions?.map((item) => item.sessionId) ?? [] });
  }

  const actualFiles = fs.existsSync(outputDir) ? fs.readdirSync(outputDir).filter((name) => name.endsWith(".html")).sort() : [];
  const expectedFiles = online.map((id) => id + ".html").sort();
  if (JSON.stringify(actualFiles) !== JSON.stringify(expectedFiles)) {
    failures.push({ code, issue: "standalone HTML file inventory mismatch", expectedFiles, actualFiles });
  }

  for (const sessionId of online) {
    const filePath = path.join(outputDir, sessionId + ".html");
    if (!fs.existsSync(filePath)) {
      failures.push({ code, sessionId, issue: "session HTML missing" });
      continue;
    }
    const html = fs.readFileSync(filePath, "utf8");
    const cards = [...html.matchAll(/<article class="session" data-session="([^"]+)"/g)].map((match) => match[1]);
    if (cards.length !== 1 || cards[0] !== sessionId) {
      failures.push({ code, sessionId, issue: "HTML must contain exactly its own one session card", cards });
    }
    if (!html.includes('<meta name="cadas-session-id" content="' + sessionId + '">')) {
      failures.push({ code, sessionId, issue: "session identity meta tag missing" });
    }
    if (!html.includes('data-field="guided"') || !html.includes('data-field="independent"') || !html.includes('data-field="transfer"')) {
      failures.push({ code, sessionId, issue: "required guided/independent/transfer fields missing" });
    }
    if (code === "G04-M01") {
      const expectedSections = {
        "M01-C1-O1": ["A"],
        "M01-C1-O2": ["B", "D"],
        "M01-C1-O3": ["C", "E"],
      }[sessionId];
      const actualSections = [...html.matchAll(/### ([A-E])\\./g)].map((match) => match[1]);
      if (!expectedSections || JSON.stringify(actualSections) !== JSON.stringify(expectedSections)) {
        failures.push({ code, sessionId, issue: "M01 session HTML must contain only its assigned student lesson sections", expectedSections, actualSections });
      }
    }
    totalBuilt += 1;
  }
  chapters.push({ code, onlineSessions: online.length, builtSessionHtml: actualFiles.length });
}

const report = {
  schemaVersion: "1.0.0",
  status: failures.length === 0 && totalExpected === EXPECTED_G04_ONLINE_HTML && totalBuilt === EXPECTED_G04_ONLINE_HTML ? "PASS" : "FAIL",
  expectedOnlineHtml: EXPECTED_G04_ONLINE_HTML,
  totalCanonicalOnlineSessions: totalExpected,
  totalManualSessions: totalManualPlanned,
  canonicalPlanningSource: PLAN_PATH,
  totalStandaloneHtmlFiles: totalBuilt,
  chapters,
  failures
};
process.stdout.write(JSON.stringify(report, null, 2) + "\n");
if (report.status !== "PASS") process.exitCode = 1;
