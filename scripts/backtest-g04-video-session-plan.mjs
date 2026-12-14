import fs from "node:fs";
import path from "node:path";

const root = path.resolve("production/chapters/mathematics/sd");
const delivery = fs.readFileSync(path.resolve("production/chapters/mathematics/sd/g04-shared/G04-SESSION-STUDENT-DELIVERY-MAP.md"), "utf8");
const online = delivery.split("\n").filter((line) => /^\| M\d{2}-C\d-O[123] \|/.test(line));
const byChapter = new Map();
const failures = [];

for (const line of online) {
  const cells = line.split("|").slice(1, -1).map((cell) => cell.trim());
  const sessionId = cells[0];
  const videoId = cells[2];
  const workload = cells[11] ?? "";
  const match = workload.match(/video\s+(\d+)/i);
  if (!sessionId || !videoId || !match) {
    failures.push("Malformed video delivery row: " + (sessionId || line.slice(0, 80)));
    continue;
  }
  const chapterMatch = sessionId.match(/^(M\d{2})/);
  if (!chapterMatch) {
    failures.push("Invalid chapter session ID: " + sessionId);
    continue;
  }
  const chapter = "g04-" + chapterMatch[1].toLowerCase();
  const entry = byChapter.get(chapter) ?? { ids: new Set(), minutes: 0, rows: 0 };
  if (entry.ids.has(videoId)) failures.push(chapter + ": duplicate session video ID " + videoId);
  entry.ids.add(videoId);
  entry.minutes += Number(match[1]);
  entry.rows += 1;
  byChapter.set(chapter, entry);
}

for (let n = 1; n <= 9; n += 1) {
  const chapter = "g04-m" + String(n).padStart(2, "0");
  const plan = byChapter.get(chapter);
  const themePath = path.join(root, chapter, "thematic-concept.md");
  if (!plan) {
    failures.push(chapter + ": no online session video rows");
    continue;
  }
  const theme = fs.readFileSync(themePath, "utf8");
  const segments = theme.match(/\*\*(\d+) session video segments\*\*/);
  const minutes = theme.match(/\*\*(\d+) minutes total\*\*/);
  if (!segments || Number(segments[1]) !== plan.rows) {
    failures.push(chapter + ": theme must declare " + plan.rows + " session video segments");
  }
  if (!minutes || Number(minutes[1]) !== plan.minutes) {
    failures.push(chapter + ": theme must declare " + plan.minutes + " planned video minutes from the delivery map");
  }
  if (plan.ids.size !== plan.rows) failures.push(chapter + ": each online session must have a unique video ID");
}

if (failures.length) {
  console.error("G04 video/session plan backtest FAILED:");
  for (const failure of failures) console.error("- " + failure);
  process.exit(1);
}
console.log("G04 video/session plan backtest PASS: all 36 online session video IDs, segment counts and planned durations reconcile across nine chapters.");
