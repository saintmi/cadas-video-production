import fs from "node:fs";
import path from "node:path";

const root = path.resolve("production/chapters/mathematics/sd");
const failures = [];
let totalSessions = 0;
for (let index = 1; index <= 9; index += 1) {
  const code = `G04-M${String(index).padStart(2, "0")}`;
  const dir = path.join(root, code.toLowerCase());
  const htmlPath = path.join(dir, "outputs/student-html/index.html");
  const raw = fs.readFileSync(path.join(dir, "raw-materials.md"), "utf8");
  const theme = fs.readFileSync(path.join(dir, "thematic-concept.md"), "utf8");
  const html = fs.readFileSync(htmlPath, "utf8");
  const rows = raw.split("\n").filter((line) => /^\| M\d{2}-C\d-(?:O[123]|MANUAL) \|/.test(line));
  totalSessions += rows.length;
  const title = theme.match(/^\*\*Judul siswa:\*\*\s+\*\*(.+?)\*\*/m)?.[1]?.trim();
  if (!html.includes("DRAFT PREVIEW — NOT FOR STUDENT RELEASE")) failures.push(`${code}: missing draft/release hold banner`);
  if (title && !html.includes(title)) failures.push(`${code}: student title not derived from thematic concept`);
  if (!html.includes("Aset video final belum tersedia")) failures.push(`${code}: missing honest video-asset status`);
  const delivery = fs.readFileSync(path.resolve("docs/G04-SESSION-DELIVERY-MAP.md"), "utf8").split("\\n").filter((line) => /^\\| M\\d{2}-C\\d-O[123] \\|/.test(line));
  for (const line of rows) {
    const cells = line.split("|").slice(1, -1).map((cell) => cell.trim());
    if (!html.includes(cells[0])) failures.push(`${code}: preview missing session ${cells[0]}`);
    if (cells[1].startsWith("Online")) {
      const videoId = cells[3].match(/V-G04-[A-Z0-9-]+/)?.[0];
      const htmlId = cells[4].match(/H-G04-[A-Z0-9-]+/)?.[0];
      if (videoId && !html.includes(videoId)) failures.push(`${code}: preview missing planned video ID ${videoId}`);
      if (htmlId && !html.includes(htmlId)) failures.push(`${code}: preview missing planned HTML task ID ${htmlId}`);
    }
  }
  for (const line of delivery.filter((row) => row.startsWith(`| M${String(index).padStart(2, "0")}-`))) {
    const cells = line.split("|").slice(1, -1).map((cell) => cell.trim());
    for (const indexToCheck of [4, 5, 7, 8]) if (!html.includes(cells[indexToCheck])) failures.push(`${code}: preview missing independent/transfer field ${cells[indexToCheck]}`);
    for (const keyIndex of [6, 9]) if (cells[keyIndex] && html.includes(cells[keyIndex])) failures.push(`${code}: teacher key leaked into student preview`);
  }
}
if (totalSessions !== 48) failures.push(`expected 48 planned sessions in preview, found ${totalSessions}`);
if (failures.length) {
  console.error("G04 HTML preview backtest FAILED:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}
console.log("G04 HTML preview backtest PASS: 9 chapters, 48 session rows, latest theme titles, video/task IDs, and release hold banner.");
