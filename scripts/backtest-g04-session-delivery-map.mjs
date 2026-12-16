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
const m01O1Cells = m01O1.split("|").slice(1, -1).map((cell) => cell.trim());
const m01O2Cells = m01O2.split("|").slice(1, -1).map((cell) => cell.trim());
const m01O3Cells = m01O3.split("|").slice(1, -1).map((cell) => cell.trim());
const rawM01 = fs.readFileSync(path.join(root, "g04-m01/raw-materials.md"), "utf8");
const rawMapSection = rawM01.split("## Canonical session map — authoritative 48-session allocation")[1] ?? "";
const rawM01Rows = rawMapSection.split("\n").filter((line) => /^\| M01-C1-O[123] \|/.test(line));
const rawM01ById = new Map(rawM01Rows.map((line) => [line.split("|")[1].trim(), line.split("|").slice(1, -1).map((cell) => cell.trim())]));
const rawO1 = rawM01ById.get("M01-C1-O1") ?? [];
const rawO2 = rawM01ById.get("M01-C1-O2") ?? [];
const rawO3 = rawM01ById.get("M01-C1-O3") ?? [];
if (!rawO1[4]?.startsWith("H-G04-M01-C1-O1: Tuliskan cara membaca 6.004") || /G04-M01-D01/.test(rawO1[4] ?? "")) failures.push("M01-O1: raw guided task must retain its source ID and a complete learner prompt");
if (!m01O1Cells[8]?.includes("6.004") || !m01O1Cells[8]?.includes("dua nol") || !m01O1Cells[8]?.includes("ratusan") || !m01O1Cells[8]?.includes("puluhan")) failures.push("M01-O1: hints/feedback must address the two internal zeros in 6.004");
if (m01O1Cells[8]?.includes("10.000") || m01O1Cells[8]?.includes("puluh ribuan")) failures.push("M01-O1: boundary 10.000 hints must not replace the 6.004 reading task");
if (!rawO2[4]?.startsWith("H-G04-M01-C1-O2: Tentukan nilai tempat dan nilai digit angka 5 pada 4.052") || /G04-M01-D02|G04-M01-T04/.test(rawO2[4] ?? "")) failures.push("M01-O2: raw guided task must retain its source ID and a complete learner prompt");
if (!m01O2Cells[8]?.includes("puluh ribuan") || !m01O2Cells[8]?.includes("10.000") || !m01O2Cells[8]?.includes("lima posisi")) failures.push("M01-O2: place-value/decomposition feedback must retain the 10.000 boundary");
if (!rawO3[4]?.startsWith("H-G04-M01-C1-O3: Sebuah gudang mencatat 3.860 paket") || /G04-M01-T0[13]/.test(rawO3[4] ?? "")) failures.push("M01-O3: raw guided task must retain its source ID and a fresh learner-facing example");
if (!m01O3Cells[8]?.includes("3.860") || !m01O3Cells[8]?.includes("3.800") || !m01O3Cells[8]?.includes("3.900") || !m01O3Cells[8]?.includes("Jarak ke 3.800 = 60") || !m01O3Cells[8]?.includes("ke 3.900 = 40")) failures.push("M01-O3: guided hints/feedback must solve 3.860 using adjacent hundreds 3.800 and 3.900");
if (/3\.480|3\.500|3\.400/.test(m01O3Cells[8] ?? "")) failures.push("M01-O3: guided feedback must not leak the 3.480 transfer answer");
if (!rawO3[5]?.includes("Jarak ke 3.800 = 60") || !rawO3[5]?.includes("ke 3.900 = 40")) failures.push("M01-O3: raw-materials hint ladder must match the student-safe delivery map");
if (m01O3.includes("3.500 daripada 5.000") || m01O3.includes("ke 5.000 = 140")) failures.push("M01-O3: invalid nearest-hundred comparator remains");
if (!m01O3Cells[10]?.includes("aplikasi estimasi kontekstual CADAS")
    || !m01O3Cells[10]?.includes("bukan kompetensi mastery inti")
    || !m01O3Cells[10]?.includes("jangan jadikan syarat lulus")) {
  failures.push("M01-O3: contextual nearest-hundred transfer must be explicitly marked non-core/non-mastery for teachers");
}

const generator = fs.readFileSync(path.resolve("scripts/build-g04-student-html.mjs"), "utf8");
if (!generator.includes("const studentTaskPrompt = htmlTask.replace") || !generator.includes("<h3>Latihan terbimbing</h3><p>${escapeHtml(studentTaskPrompt)}</p>")) failures.push("student HTML generator must strip internal guided-task IDs from visible learner prompts");
if (!generator.includes("G04-SESSION-STUDENT-DELIVERY-MAP.md")) failures.push("student HTML generator must read canonical delivery map");
if (generator.includes("G04-SESSION-DELIVERY-MAP.md")) failures.push("generator references retired delivery source");
if (content.includes("G04-SESSION-DELIVERY-MAP.md")) failures.push("canonical map references retired delivery source");
if (failures.length) { console.error("G04 canonical session delivery-map backtest FAILED:"); for (const failure of failures) console.error(`- ${failure}`); process.exit(1); }
console.log("G04 canonical session delivery-map backtest PASS: 36 online + 12 manual; prompts, IDs, hints, 60-minute manual timing and follow-up synchronized.");
