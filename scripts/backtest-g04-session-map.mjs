import fs from "node:fs";
import path from "node:path";

const root = path.resolve("production/chapters/mathematics/sd");
const expected = {
  "g04-m01": 4, "g04-m02": 8, "g04-m03": 8,
  "g04-m04": 4, "g04-m05": 8, "g04-m06": 4,
  "g04-m07": 4, "g04-m08": 4, "g04-m09": 4,
};
const failures = [];
const summary = [];
const parseRows = (content) => {
  const marker = "## Canonical session map — authoritative 48-session allocation";
  const start = content.indexOf(marker);
  if (start < 0) return null;
  const tail = content.slice(start + marker.length);
  const nextHeading = tail.search(/^## (?!Canonical session map)/m);
  const section = nextHeading >= 0 ? tail.slice(0, nextHeading) : tail;
  return section.split("\n")
    .filter((line) => /^\| M\d{2}-C\d-(?:O[123]|MANUAL) \|/.test(line))
    .map((line) => line.split("|").slice(1, -1).map((cell) => cell.trim()));
};

for (const [chapter, count] of Object.entries(expected)) {
  const dir = path.join(root, chapter);
  const rawPath = path.join(dir, "raw-materials.md");
  const themePath = path.join(dir, "thematic-concept.md");
  const metadataPath = path.join(dir, "chapter.json");
  if (!fs.existsSync(rawPath) || !fs.existsSync(themePath) || !fs.existsSync(metadataPath)) {
    failures.push(`${chapter}: missing raw-materials.md, thematic-concept.md or chapter.json`);
    continue;
  }
  const raw = parseRows(fs.readFileSync(rawPath, "utf8"));
  const theme = parseRows(fs.readFileSync(themePath, "utf8"));
  const metadata = JSON.parse(fs.readFileSync(metadataPath, "utf8"));
  const cycles = count / 4;
  const allocation = metadata.sessionArchitecture ?? {};
  if (allocation.cycles !== cycles || allocation.onlineSessions !== cycles * 3 || allocation.manualSessions !== cycles || allocation.totalSessions !== count) {
    failures.push(`${chapter}: chapter.json sessionArchitecture does not match ${count} sessions (${cycles} cycles)`);
  }
  if (metadata.designDecisions?.onlineSessionCount !== `ALLOCATED_${cycles * 3}` || metadata.designDecisions?.manualSessionCount !== `ALLOCATED_${cycles}`) {
    failures.push(`${chapter}: chapter.json designDecisions session counts are stale`);
  }
  const approvalReady = metadata.academicReview?.status === "APPROVED"
    && metadata.externalAudit?.status === "PASS"
    && metadata.ownerReview?.status === "APPROVED";
  if (metadata.productionStatus === "APPROVED_FOR_FINAL_PRODUCTION" && !approvalReady) {
    failures.push(`${chapter}: final production status is set without academic, external and owner approval`);
  }
  if (!raw || !theme) {
    failures.push(`${chapter}: canonical session map missing from raw/theme`);
    continue;
  }
  if (raw.length !== count) failures.push(`${chapter}: raw has ${raw.length} sessions; expected ${count}`);
  if (theme.length !== count) failures.push(`${chapter}: theme has ${theme.length} sessions; expected ${count}`);
  if (JSON.stringify(raw) !== JSON.stringify(theme)) {
    failures.push(`${chapter}: raw/theme session rows differ`);
  }
  const ids = raw.map((row) => row[0]);
  if (new Set(ids).size !== ids.length) failures.push(`${chapter}: duplicate session IDs`);
  for (const row of raw) {
    if (row.length !== 7) {
      failures.push(`${chapter} ${row[0] ?? "unknown"}: expected 7 table fields, found ${row.length}`);
      continue;
    }
    const [, type, , video, html] = row;
    if (type.startsWith("Online")) {
      if (!/V-G04-/.test(video)) failures.push(`${chapter} ${row[0]}: online session missing planned video ID`);
      if (!/H-G04-/.test(html)) failures.push(`${chapter} ${row[0]}: online session missing distinct HTML task ID`);
      if (video.includes("H-G04-") || html.includes("V-G04-")) failures.push(`${chapter} ${row[0]}: video/HTML IDs crossed`);
    } else if (type.startsWith("Manual")) {
      if (!/Tidak ada video wajib/i.test(video)) failures.push(`${chapter} ${row[0]}: manual session must not require a video`);
    } else {
      failures.push(`${chapter} ${row[0]}: unknown session type "${type}"`);
    }
  }
  summary.push({ chapter, expected: count, raw: raw.length, theme: theme.length, cycles, online: raw.filter((r) => r[1]?.startsWith("Online")).length, manual: raw.filter((r) => r[1]?.startsWith("Manual")).length });
}

const totals = summary.reduce((acc, row) => ({
  sessions: acc.sessions + row.raw,
  online: acc.online + row.online,
  manual: acc.manual + row.manual,
}), { sessions: 0, online: 0, manual: 0 });
if (summary.length !== 9) failures.push(`expected 9 G04 chapters, found ${summary.length}`);
if (totals.sessions !== 48 || totals.online !== 36 || totals.manual !== 12) {
  failures.push(`G04 totals are ${totals.sessions} sessions (${totals.online} online, ${totals.manual} manual); expected 48 (36 online, 12 manual)`);
}

if (failures.length) {
  console.error("G04 session-map backtest FAILED:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}
console.log("G04 session-map backtest PASS: 9 chapters; 48 sessions; 36 online; 12 manual; raw/theme rows identical.");
console.log("NOTE: activity-level minutes and learner workload are a separate gate and must be validated before academic PASS.");
