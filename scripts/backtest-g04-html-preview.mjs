import fs from "node:fs";
import path from "node:path";

const root = path.resolve("production/chapters/mathematics/sd");
const studentMap = fs.readFileSync(path.resolve("docs/G04-SESSION-STUDENT-DELIVERY-MAP.md"), "utf8");
const safeRows = studentMap.split("\n").filter((line) => /^\\| M\\d{2}-C\\d-O[123] \\|/.test(line));
const failures = [];
let totalOnline = 0;

for (let index = 1; index <= 9; index += 1) {
  const code = `G04-M${String(index).padStart(2, "0")}`;
  const dir = path.join(root, code.toLowerCase());
  const htmlPath = path.join(dir, "outputs/student-html/index.html");
  const raw = fs.readFileSync(path.join(dir, "raw-materials.md"), "utf8");
  const theme = fs.readFileSync(path.join(dir, "thematic-concept.md"), "utf8");
  const html = fs.readFileSync(htmlPath, "utf8");
  const marker = "## Canonical session map — authoritative 48-session allocation";
  const start = raw.indexOf(marker);
  if (start < 0) { failures.push(`${code}: missing canonical raw session map`); continue; }
  const rows = raw.slice(start + marker.length).split("\n").filter((line) => /^\\| M\\d{2}-C\\d-(?:O[123]|MANUAL) \\|/.test(line));
  const online = rows.filter((line) => line.split("|")[2]?.trim().startsWith("Online"));
  const manual = rows.filter((line) => line.split("|")[2]?.trim().startsWith("Manual"));
  totalOnline += online.length;
  if (online.length !== (index === 2 || index === 3 || index === 5 ? 6 : 3)) failures.push(`${code}: expected online count does not match canonical architecture; found ${online.length}`);
  if (manual.length !== (index === 2 || index === 3 || index === 5 ? 2 : 1)) failures.push(`${code}: manual count does not match canonical architecture; found ${manual.length}`);

  const title = theme.match(/^\\*\\*Judul siswa:\\*\\*\\s+\\*\\*(.+?)\\*\\*/m)?.[1]?.trim();
  if (!html.includes("DRAFT PREVIEW — NOT FOR STUDENT RELEASE")) failures.push(`${code}: missing draft/release hold banner`);
  if (title && !html.includes(title)) failures.push(`${code}: student title not derived from thematic concept`);
  for (const feature of ["<video", "lesson-video", "localStorage", "postMessage", "hint-button", "submit-response", "reset-session", "preview=1", "data-field=\\"guided\\"", "data-field=\\"independent\\"", "data-field=\\"transfer\\""]) {
    if (!html.includes(feature)) failures.push(`${code}: integrated player missing ${feature}`);
  }
  if (!html.includes("Aset video final belum tersedia")) failures.push(`${code}: missing honest video-asset status`);
  if (!html.includes("Kunci jawaban guru tidak dibaca atau dipublikasikan")) failures.push(`${code}: missing teacher-key separation notice`);
  if (html.includes("MANUAL") || html.includes("Teacher Clinic")) failures.push(`${code}: manual teacher clinic leaked into student HTML`);

  for (const line of online) {
    const cells = line.split("|").slice(1, -1).map((cell) => cell.trim());
    const [sessionId, , , videoPlan, htmlTask] = cells;
    const safeLine = safeRows.find((candidate) => candidate.startsWith(`| ${sessionId} |`));
    if (!safeLine) { failures.push(`${code}: student-safe map missing ${sessionId}`); continue; }
    const safe = safeLine.split("|").slice(1, -1).map((cell) => cell.trim());
    const videoId = safe[2];
    const guidedId = safe[3];
    if (!videoPlan.includes(videoId) || !htmlTask.includes(guidedId)) failures.push(`${sessionId}: raw video/task IDs mismatch student-safe map`);
    for (const value of [sessionId, videoId, guidedId, safe[4], safe[5], safe[6], safe[7], safe[8]]) {
      if (value && !html.includes(value)) failures.push(`${sessionId}: HTML missing source-derived field ${value.slice(0, 80)}`);
    }
    if (!html.includes(`./media/${videoId}.mp4`)) failures.push(`${sessionId}: missing embedded video source slot`);
  }
  for (const line of manual) {
    const sessionId = line.split("|")[1]?.trim();
    if (html.includes(sessionId)) failures.push(`${code}: manual session ${sessionId} must not appear in student HTML`);
  }
  if (!html.includes("Progres dimuat") || !html.includes("Reset hanya progres sesi")) failures.push(`${code}: learner-specific save/resume/reset contract missing`);
}
if (totalOnline !== 36) failures.push(`expected 36 online sessions in integrated HTML, found ${totalOnline}`);
if (safeRows.length !== 36) failures.push(`expected 36 student-safe map rows, found ${safeRows.length}`);

if (failures.length) {
  console.error("G04 integrated HTML backtest FAILED:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}
console.log("G04 integrated HTML backtest PASS: 9 chapter players, 36 embedded video slots, guided/independent/transfer responses, staged hints, local save/resume, active-learner session reset, and teacher-key separation.");
console.log("RELEASE HOLD: MP4 assets, measured audio/captions, visual QA, external audit, and human academic approval remain separate gates.");
