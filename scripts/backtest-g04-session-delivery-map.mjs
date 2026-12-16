import fs from "node:fs";
import path from "node:path";

const root = path.resolve("production/chapters/mathematics/sd");
const mapPath = path.resolve(root, "g04-shared/G04-SESSION-STUDENT-DELIVERY-MAP.md");
const content = fs.readFileSync(mapPath, "utf8");
const online = content.split("\n").filter((line) => /^\| M\d{2}-C\d-O[123] \|/.test(line));
const manual = content.split("\n").filter((line) => /^\| M\d{2}-C\d-MANUAL \|/.test(line));
const failures = [];
const sessionIds = [];
const taskIds = new Set();

if (online.length !== 36) failures.push(`expected 36 online delivery rows, found ${online.length}`);
if (manual.length !== 12) failures.push(`expected 12 manual delivery rows, found ${manual.length}`);

for (const line of online) {
  const cells = line.split("|").slice(1, -1).map((cell) => cell.trim());
  const [sessionId, prereq, videoId, guidedId, independentId, independentPrompt, transferId, transferPrompt, hints, workload, followup, evidence] = cells;
  sessionIds.push(sessionId);
  if (cells.length !== 12) failures.push(`${sessionId}: expected 12 columns, found ${cells.length}`);
  for (const [name, value] of Object.entries({ prereq, videoId, guidedId, independentId, independentPrompt, transferId, transferPrompt, hints, workload, followup, evidence })) if (!value) failures.push(`${sessionId}: missing ${name}`);
  if (!/^V-G04-M\d{2}-C\d-O[123]$/.test(videoId ?? "")) failures.push(`${sessionId}: invalid video ID ${videoId}`);
  if (!/^H-G04-M\d{2}-C\d-O[123]$/.test(guidedId ?? "")) failures.push(`${sessionId}: invalid guided HTML ID ${guidedId}`);
  if (!independentId?.endsWith("-IP01")) failures.push(`${sessionId}: invalid independent item ID`);
  if (!transferId?.endsWith("-TR01")) failures.push(`${sessionId}: invalid transfer item ID`);
  if (independentPrompt === transferPrompt) failures.push(`${sessionId}: independent and transfer prompts are identical`);
  if (!/H1:/.test(hints ?? "") || !/H2:/.test(hints ?? "") || !/H3:/.test(hints ?? "") || !/Feedback:/.test(hints ?? "")) failures.push(`${sessionId}: hint ladder incomplete`);
  if (!/(20|25) min/.test(workload ?? "")) failures.push(`${sessionId}: online workload estimate must be 20 or 25 min`);
  for (const id of [videoId, guidedId, independentId, transferId]) { if (taskIds.has(id)) failures.push(`${sessionId}: duplicate delivery ID ${id}`); taskIds.add(id); }
  const chapter = `g04-${sessionId.slice(0, 3).toLowerCase()}`;
  const raw = fs.readFileSync(path.join(root, chapter, "raw-materials.md"), "utf8");
  const theme = fs.readFileSync(path.join(root, chapter, "thematic-concept.md"), "utf8");
  if (!raw.includes(videoId) || !theme.includes(videoId)) failures.push(`${sessionId}: video ID not synchronized in raw/theme`);
  if (!raw.includes(guidedId) || !theme.includes(guidedId)) failures.push(`${sessionId}: guided HTML ID not synchronized in raw/theme`);
  if (!raw.includes("G04-SESSION-STUDENT-DELIVERY-MAP.md") || !theme.includes("G04-SESSION-STUDENT-DELIVERY-MAP.md")) failures.push(`${sessionId}: raw/theme must link to canonical delivery map`);
}
for (const line of manual) {
  const cells = line.split("|").slice(1, -1).map((cell) => cell.trim());
  const [sessionId, evidenceSource, diagnostic, intervention, recheck, workload, followup] = cells;
  sessionIds.push(sessionId);
  if (cells.length !== 7) failures.push(`${sessionId}: expected 7 columns, found ${cells.length}`);
  for (const [name, value] of Object.entries({ evidenceSource, diagnostic, intervention, recheck, workload, followup })) if (!value) failures.push(`${sessionId}: missing ${name}`);
  if (!/60 min/.test(workload ?? "") || !/student warm-up\/evidence check 5/.test(workload ?? "") || !/teacher instruction\/demo 10/.test(workload ?? "") || !/student practice 30/.test(workload ?? "") || !/feedback\/discussion 10/.test(workload ?? "") || !/transfer recheck 5/.test(workload ?? "")) failures.push(`${sessionId}: manual workload must be 5+10+30+10+5 minutes`);
}
if (new Set(sessionIds).size !== 48) failures.push(`expected 48 unique session IDs, found ${new Set(sessionIds).size}`);
const m01O1 = online.find((line) => line.startsWith("| M01-C1-O1 |")) ?? "";
const m01O2 = online.find((line) => line.startsWith("| M01-C1-O2 |")) ?? "";
const m01O3 = online.find((line) => line.startsWith("| M01-C1-O3 |")) ?? "";
if (!m01O1.includes("puluh ribuan") || !m01O1.includes("10.000") || !m01O1.includes("lima posisi")) failures.push("M01-O1: student-safe hint/transfer must explicitly teach the fifth puluh-ribuan position for 10.000");
if (!m01O2.includes("puluh ribuan") || !m01O2.includes("10.000")) failures.push("M01-O2: place-value/decomposition feedback must retain the 10.000 boundary");
if (!m01O3.includes("4.800") || !m01O3.includes("4.900") || !m01O3.includes("jarak 60") || !m01O3.includes("jarak 40")) failures.push("M01-O3: nearest-hundred hint must compare 4.800 and 4.900 with distances 60 and 40");
if (m01O3.includes("4.900 daripada 5.000") || m01O3.includes("ke 5.000 = 140")) failures.push("M01-O3: obsolete nearest-hundred comparator 5.000 remains");

const m01O1 = online.find((line) => line.startsWith("| M01-C1-O1 |")) ?? "";
const m01O2 = online.find((line) => line.startsWith("| M01-C1-O2 |")) ?? "";
const m01O3 = online.find((line) => line.startsWith("| M01-C1-O3 |")) ?? "";
if (!m01O1.includes("puluh ribuan") || !m01O1.includes("10.000") || !m01O1.includes("lima posisi")) failures.push("M01-O1: student-safe hint/transfer must explicitly teach the fifth puluh-ribuan position for 10.000");
if (!m01O2.includes("puluh ribuan") || !m01O2.includes("10.000")) failures.push("M01-O2: place-value/decomposition feedback must retain the 10.000 boundary");
if (!m01O3.includes("4.800") || !m01O3.includes("4.900") || !m01O3.includes("jarak 60") || !m01O3.includes("jarak 40")) failures.push("M01-O3: nearest-hundred hint must compare 4.800 and 4.900 with distances 60 and 40");
if (m01O3.includes("4.900 daripada 5.000") || m01O3.includes("ke 5.000 = 140")) failures.push("M01-O3: obsolete nearest-hundred comparator 5.000 remains");
const generator = fs.readFileSync(path.resolve("scripts/build-g04-student-html.mjs"), "utf8");
if (!generator.includes("G04-SESSION-STUDENT-DELIVERY-MAP.md")) failures.push("student HTML generator must read canonical delivery map");
if (generator.includes("G04-SESSION-DELIVERY-MAP.md")) failures.push("generator references retired delivery source");
if (content.includes("G04-SESSION-DELIVERY-MAP.md")) failures.push("canonical map references retired delivery source");
if (failures.length) { console.error("G04 canonical session delivery-map backtest FAILED:"); for (const failure of failures) console.error(`- ${failure}`); process.exit(1); }
console.log("G04 canonical session delivery-map backtest PASS: 36 online + 12 manual; prompts, IDs, hints, 60-minute manual timing and follow-up synchronized.");
