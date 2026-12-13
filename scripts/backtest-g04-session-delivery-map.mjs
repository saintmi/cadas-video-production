import fs from "node:fs";
import path from "node:path";

const deliveryPath = path.resolve("production/chapters/mathematics/sd/g04-shared/G04-SESSION-DELIVERY-MAP.md");
const content = fs.readFileSync(deliveryPath, "utf8");
const online = content.split("\n").filter((line) => /^\| M\d{2}-C\d-O[123] \|/.test(line));
const manual = content.split("\n").filter((line) => /^\| M\d{2}-C\d-MANUAL \|/.test(line));
const failures = [];
const sessionIds = [];
const taskIds = new Set();
const root = path.resolve("production/chapters/mathematics/sd");

if (online.length !== 36) failures.push(`expected 36 online delivery rows, found ${online.length}`);
if (manual.length !== 12) failures.push(`expected 12 manual delivery rows, found ${manual.length}`);

for (const line of online) {
  const cells = line.split("|").slice(1, -1).map((cell) => cell.trim());
  const [sessionId, prereq, videoId, guidedId, independentId, independentPrompt, independentKey, transferId, transferPrompt, transferKey, hints, workload, followup, evidence] = cells;
  sessionIds.push(sessionId);
  if (cells.length !== 14) failures.push(`${sessionId}: expected 14 columns, found ${cells.length}`);
  for (const [name, value] of Object.entries({ prereq, videoId, guidedId, independentId, independentPrompt, independentKey, transferId, transferPrompt, transferKey, hints, workload, followup, evidence })) {
    if (!value) failures.push(`${sessionId}: missing ${name}`);
  }
  if (!/^V-G04-M\d{2}-C\d-O[123]$/.test(videoId ?? "")) failures.push(`${sessionId}: invalid video ID ${videoId}`);
  if (!/^H-G04-M\d{2}-C\d-O[123]$/.test(guidedId ?? "")) failures.push(`${sessionId}: invalid guided HTML ID ${guidedId}`);
  if (!independentId?.endsWith("-IP01")) failures.push(`${sessionId}: independent item ID must end -IP01`);
  if (!transferId?.endsWith("-TR01")) failures.push(`${sessionId}: transfer item ID must end -TR01`);
  if (independentPrompt === transferPrompt) failures.push(`${sessionId}: independent and transfer prompts are identical`);
  if (!/H1:/.test(hints ?? "") || !/H2:/.test(hints ?? "") || !/H3:/.test(hints ?? "") || !/Feedback:/.test(hints ?? "")) failures.push(`${sessionId}: hint ladder must contain H1/H2/H3 and feedback`);
  if (!/(20|25) min/.test(workload ?? "")) failures.push(`${sessionId}: online workload estimate must be 20 or 25 min`);
  for (const id of [videoId, guidedId, independentId, transferId]) {
    if (taskIds.has(id)) failures.push(`${sessionId}: duplicate delivery ID ${id}`);
    taskIds.add(id);
  }
  const chapter = `g04-${sessionId.slice(0, 3).toLowerCase()}`;
  const rawPath = path.join(root, chapter, "raw-materials.md");
  const themePath = path.join(root, chapter, "thematic-concept.md");
  const raw = fs.readFileSync(rawPath, "utf8");
  const theme = fs.readFileSync(themePath, "utf8");
  if (!raw.includes(videoId) || !theme.includes(videoId)) failures.push(`${sessionId}: video ID not synchronized in raw/theme`);
  if (!raw.includes(guidedId) || !theme.includes(guidedId)) failures.push(`${sessionId}: guided HTML ID not synchronized in raw/theme`);
  if (!raw.includes("G04-SESSION-DELIVERY-MAP.md") || !theme.includes("G04-SESSION-DELIVERY-MAP.md")) failures.push(`${sessionId}: raw/theme must link to the canonical delivery map`);
}
for (const line of manual) {
  const cells = line.split("|").slice(1, -1).map((cell) => cell.trim());
  const [sessionId, evidenceSource, diagnostic, intervention, recheck, workload, followup] = cells;
  sessionIds.push(sessionId);
  if (cells.length !== 7) failures.push(`${sessionId}: expected 7 columns, found ${cells.length}`);
  for (const [name, value] of Object.entries({ evidenceSource, diagnostic, intervention, recheck, workload, followup })) {
    if (!value) failures.push(`${sessionId}: missing ${name}`);
  }
  if (!/60 min/.test(workload ?? "")) failures.push(`${sessionId}: manual workload estimate must be 60 min`);
  if (!/teacher mini-lesson\/demo max 15/.test(workload ?? "")) failures.push(`${sessionId}: direct teacher explanation/demo must be capped at 15 min`);
  if (!/student practice 25/.test(workload ?? "") || !/technical discussion\/feedback 10/.test(workload ?? "")) failures.push(`${sessionId}: manual session must reserve time for student practice and technical discussion/feedback`);
}
if (new Set(sessionIds).size !== 48) failures.push(`expected 48 unique session IDs, found ${new Set(sessionIds).size}`);
const studentMap = fs.readFileSync(path.resolve("production/chapters/mathematics/sd/g04-shared/G04-SESSION-STUDENT-DELIVERY-MAP.md"), "utf8");
const studentOnline = studentMap.split("\n").filter((line) => /^\| M\d{2}-C\d-O[123] \|/.test(line));
if (studentOnline.length !== 36) failures.push(`expected 36 student-safe online rows, found ${studentOnline.length}`);
if (/Teacher key/.test(studentMap)) failures.push("student-safe map must not contain teacher-key columns");
const teacherManual = manual;
const studentManual = studentMap.split("\\n").filter((line) => /^\\| M\\d{2}-C\\d-MANUAL \\|/.test(line));
if (studentManual.length !== 12) failures.push(`expected 12 student-safe manual rows, found ${studentManual.length}`);
for (const line of teacherManual) {
  const teacher = line.split("|").slice(1, -1).map((cell) => cell.trim());
  const studentLine = studentManual.find((candidate) => candidate.startsWith(`| ${teacher[0]} |`));
  if (!studentLine) { failures.push(`${teacher[0]}: missing student-safe manual row`); continue; }
  const student = studentLine.split("|").slice(1, -1).map((cell) => cell.trim());
  if (student[5] !== teacher[5]) failures.push(`${teacher[0]}: student/teacher manual workload mismatch`);
}
for (const line of online) {
  const teacher = line.split("|").slice(1, -1).map((cell) => cell.trim());
  const studentLine = studentOnline.find((candidate) => candidate.startsWith(`| ${teacher[0]} |`));
  if (!studentLine) { failures.push(`${teacher[0]}: missing student-safe delivery row`); continue; }
  const student = studentLine.split("|").slice(1, -1).map((cell) => cell.trim());
  const expected = [teacher[0], teacher[1], teacher[2], teacher[3], teacher[4], teacher[5], teacher[7], teacher[8], teacher[10], teacher[11], teacher[12], teacher[13]];
  if (JSON.stringify(student) !== JSON.stringify(expected)) failures.push(`${teacher[0]}: student-safe row differs from teacher master prompts/IDs`);
}
const m09O3 = online.find((line) => line.startsWith("| M09-C1-O3 |"))?.split("|").slice(1, -1).map((cell) => cell.trim());
if (!m09O3?.[5].includes("setiap orang memilih tepat satu stan")) failures.push("M09-C1-O3 must make visitor choices mutually exclusive");
const generator = fs.readFileSync(path.resolve("scripts/build-g04-student-html.mjs"), "utf8");
if (!generator.includes("G04-SESSION-STUDENT-DELIVERY-MAP.md")) failures.push("student HTML generator must read the student-safe delivery map");
if (generator.includes("G04-SESSION-DELIVERY-MAP.md")) failures.push("student HTML generator must not read the teacher/QA master map");

if (failures.length) {
  console.error("G04 session delivery-map backtest FAILED:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}
console.log("G04 session delivery-map backtest PASS: 36 online + 12 manual; guided, independent, transfer, hints, workload and follow-up complete.");
