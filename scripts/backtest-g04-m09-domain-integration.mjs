import fs from "node:fs";
import path from "node:path";

const file = path.resolve("production/chapters/mathematics/sd/g04-m09/raw-materials.md");
const content = fs.readFileSync(file, "utf8");
const lines = content.split("\n");
const header = lines.findIndex((line) => line.startsWith("| ID | Stimulus dan pertanyaan |"));
if (header < 0 || !lines[header].includes("Kompetensi terdahulu")) {
  console.error("G04-M09 domain integration backtest FAILED: missing prior-competency column.");
  process.exit(1);
}
const rows = lines.slice(header + 2).filter((line) => /^\| G04-M09-Q0[1-8] \|/.test(line));
const expected = Array.from({ length: 8 }, (_, index) => `G04-M09-Q0${index + 1}`);
const failures = [];
const ids = rows.map((line) => line.split("|")[1].trim());
if (rows.length !== 8) failures.push(`expected 8 integrated items, found ${rows.length}`);
for (const id of expected) {
  if (ids.filter((item) => item === id).length !== 1) failures.push(`${id} must appear exactly once`);
}
for (const line of rows) {
  const cells = line.split("|").slice(1, -1).map((cell) => cell.trim());
  if (cells.length !== 5) {
    failures.push(`${cells[0]} expected 5 table columns, found ${cells.length}`);
    continue;
  }
  const priorChapters = [...new Set(cells[4].match(/M0[1-8]/g) ?? [])];
  if (priorChapters.length < 2) failures.push(`${cells[0]} must cite at least two previously taught chapters`);
  if (cells[4].includes("M09")) failures.push(`${cells[0]} cannot cite M09 as its own prerequisite`);
}
const q04 = rows.find((line) => line.startsWith("| G04-M09-Q04 |"));
if (!q04?.includes("setiap siswa memilih tepat satu olahraga")) failures.push("Q04 must state that each student selects exactly one sport to make category counts disjoint");
if (!content.includes("masing-masing memilih tepat satu olahraga")) failures.push("M09 video example must state mutually exclusive survey choices");
if (!content.includes("memilih tepat satu stan")) failures.push("M09 HTML fraction/data transfer must state mutually exclusive stall choices");
if (failures.length) {
  console.error("G04-M09 domain integration backtest FAILED:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}
console.log("G04-M09 domain integration backtest PASS: 8 items; each maps to at least two prior chapters.");
