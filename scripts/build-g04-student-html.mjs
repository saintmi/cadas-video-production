import fs from "node:fs";
import path from "node:path";

const root = path.resolve("production/chapters/mathematics/sd");
const chapterCodes = Array.from({ length: 9 }, (_, index) => `G04-M${String(index + 1).padStart(2, "0")}`);
const escapeHtml = (value) => String(value).replace(/[&<>"]/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;",
}[char]));
const extractSection = (content, startPattern, endPattern) => {
  const lines = content.split("\n");
  const start = lines.findIndex((line) => startPattern.test(line));
  if (start < 0) return "";
  const end = lines.findIndex((line, index) => index > start && endPattern.test(line));
  return lines.slice(start + 1, end < 0 ? lines.length : end).join("\n").trim();
};
const parseDeliveryMap = (content) => new Map(content.split("\n")
  .filter((line) => /^\| M\d{2}-C\d-O[123] \|/.test(line))
  .map((line) => {
    const cells = line.split("|").slice(1, -1).map((cell) => cell.trim());
    return [cells[0], { videoId: cells[2], guidedId: cells[3], independentId: cells[4], independentPrompt: cells[5], transferId: cells[6], transferPrompt: cells[7], hints: cells[8], workload: cells[9] }];
  }));
const parseSessionRows = (content) => {
  const marker = "## Canonical session map — authoritative 48-session allocation";
  const start = content.indexOf(marker);
  if (start < 0) return [];
  const section = content.slice(start + marker.length);
  return section.split("\n")
    .filter((line) => /^\| M\d{2}-C\d-(?:O[123]|MANUAL) \|/.test(line))
    .map((line) => line.split("|").slice(1, -1).map((cell) => cell.trim()));
};
const studentTitleFrom = (theme, fallback) =>
  theme.match(/^\*\*Judul siswa:\*\*\s+\*\*(.+?)\*\*/m)?.[1]?.trim() ?? fallback;

for (const code of chapterCodes) {
  const slug = code.toLowerCase();
  const chapterDir = path.join(root, slug);
  const metadata = JSON.parse(fs.readFileSync(path.join(chapterDir, "chapter.json"), "utf8"));
  const raw = fs.readFileSync(path.join(chapterDir, "raw-materials.md"), "utf8");
  const theme = fs.readFileSync(path.join(chapterDir, "thematic-concept.md"), "utf8");
  const deliveryText = fs.readFileSync(path.resolve("docs/G04-SESSION-STUDENT-DELIVERY-MAP.md"), "utf8");
  const deliveryBySession = parseDeliveryMap(deliveryText);
  const studentTitle = studentTitleFrom(theme, metadata.thematicTitleProposal ?? metadata.canonicalTitle);
  const academicTitle = metadata.canonicalTitle;
  const scope = extractSection(raw, /^## 1\./, /^## 2\./);
  const learningText = extractSection(raw, /^## 2\./, /^## 3\./);
  const rows = parseSessionRows(raw);
  if (!rows.length) throw new Error(`${code}: canonical session map missing; refusing to build preview`);
  const onlineRows = rows.filter((row) => row[1]?.startsWith("Online"));
  const manualRows = rows.filter((row) => row[1]?.startsWith("Manual"));
  const status = metadata.productionStatus ?? "UNKNOWN";
  const releaseApproved = status === "APPROVED_FOR_FINAL_PRODUCTION"
    && metadata.academicReview?.status === "APPROVED"
    && metadata.externalAudit?.status === "PASS";
  const bannerText = releaseApproved
    ? "RELEASE APPROVAL RECORDED — FINAL MEDIA ASSET QA STILL REQUIRED"
    : "DRAFT PREVIEW — NOT FOR STUDENT RELEASE";
  const sessionCards = rows.map((row) => {
    const [sessionId, type, objective, videoPlan, htmlTask, hintFeedback, evidence] = row;
    const isOnline = type.startsWith("Online");
    const delivery = deliveryBySession.get(sessionId);
    if (isOnline && (!delivery || !videoPlan.includes(delivery.videoId) || !htmlTask.includes(delivery.guidedId))) {
      throw new Error(`${code}/${sessionId}: delivery map video/guided IDs do not match raw-materials`);
    }
    return `<article class="session">
      <div class="session-head"><span class="session-id">${escapeHtml(sessionId)}</span><span class="session-type">${escapeHtml(type)}</span></div>
      <p><strong>Tujuan:</strong> ${escapeHtml(objective)}</p>
      ${isOnline ? `<div class="stage"><strong>Video terencana</strong><p>${escapeHtml(videoPlan)}</p><p class="muted">Aset video final belum tersedia. Ini hanya rencana demonstrasi, bukan video yang dapat diputar.</p></div>
      <div class="stage"><strong>Latihan HTML terbimbing</strong><p>${escapeHtml(htmlTask)}</p></div>
      <div class="stage"><strong>Latihan mandiri — ${escapeHtml(delivery.independentId)}</strong><p>${escapeHtml(delivery.independentPrompt)}</p></div>
      <div class="stage"><strong>Transfer — ${escapeHtml(delivery.transferId)}</strong><p>${escapeHtml(delivery.transferPrompt)}</p></div>
      <details class="stage"><summary>Hint bertahap dan feedback</summary><p>${escapeHtml(delivery.hints)}</p><p class="muted">Estimasi sesi: ${escapeHtml(delivery.workload)}</p></details>` : `<div class="stage"><strong>Teacher Clinic</strong><p>${escapeHtml(htmlTask)}</p><p><strong>Catatan guru:</strong> ${escapeHtml(hintFeedback)}</p></div>`}
      <p class="evidence"><strong>Bukti belajar:</strong> ${escapeHtml(evidence)}</p>
    </article>`;
  }).join("\n");
  const htmlPath = path.join(chapterDir, "outputs/student-html/index.html");
  fs.mkdirSync(path.dirname(htmlPath), { recursive: true });
  const html = `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light"><title>${escapeHtml(studentTitle)} | CADAS Preview</title>
<style>
:root{font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:#172333;background:#f4f7fa}
*{box-sizing:border-box}body{margin:0;padding:20px}.wrap{max-width:1040px;margin:auto}
header{display:flex;justify-content:space-between;gap:12px;align-items:center;border-bottom:1px solid #d6e0e8;padding:12px 0}
.brand{font-weight:850;letter-spacing:.12em;color:#17547c;font-size:13px}
h1{font-size:clamp(25px,4vw,38px);line-height:1.15;margin:12px 0}
h2{font-size:21px;margin-top:0}.panel{background:white;border:1px solid #dce4eb;border-radius:16px;padding:20px;margin:18px 0}
.hold{background:#fff1dc;border:1px solid #e7bd79;color:#704400;border-radius:12px;padding:14px;font-weight:800}
.muted{color:#5d6e7e}.material{white-space:pre-wrap;overflow-wrap:anywhere;font:inherit;line-height:1.65;margin:0}
.session{background:white;border:1px solid #dce4eb;border-radius:14px;padding:18px;margin:14px 0}
.session-head{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}
.session-id{font-weight:800;color:#17547c}.session-type{color:#526577}
.stage{background:#f5f8fa;border-radius:10px;padding:12px;margin:10px 0}
.evidence{font-size:14px;color:#43576a}.meta{font-size:14px;color:#526577}
</style></head>
<body><div class="wrap">
<header><span class="brand">CADAS · MATEMATIKA REGULER</span><span class="meta">${escapeHtml(code)} · Kelas 4 SD</span></header>
<main>
<div class="hold">${escapeHtml(bannerText)}</div>
<h1>${escapeHtml(studentTitle)}</h1>
<p class="meta"><strong>Judul akademik:</strong> ${escapeHtml(academicTitle)}</p>
<p class="meta"><strong>Status metadata:</strong> ${escapeHtml(status)} · <strong>Siklus:</strong> ${metadata.sessionArchitecture?.cycles ?? "PENDING"} · <strong>Sesi online:</strong> ${onlineRows.length} · <strong>Manual:</strong> ${manualRows.length}</p>
<section class="panel"><h2>Batas dan kompetensi</h2><pre class="material">${escapeHtml(scope || "Belum tersedia.")}</pre></section>
<section class="panel"><h2>Materi inti — preview</h2><pre class="material">${escapeHtml(learningText || "Bagian materi inti belum ditemukan.")}</pre></section>
<section class="panel"><h2>Rencana alur video → latihan langsung</h2>
<p class="muted">Tampilan ini dibuat dari raw materials dan thematic concept terbaru untuk audit sinkronisasi. Belum merupakan player final: belum ada aset video final, interaksi hint/feedback yang dapat dipicu jawaban siswa, mesin penilaian, penyimpanan jawaban/progress siswa, atau release approval. Preview hanya menampilkan prompt; teacher keys tidak dimasukkan.</p>
<p class="meta">${onlineRows.length} sesi online · ${manualRows.length} sesi manual</p>
${sessionCards}
</section>
</main></div></body></html>`;
  fs.writeFileSync(htmlPath, html, "utf8");
  console.log(`Built DRAFT preview ${htmlPath} (${rows.length} planned sessions)`);
}
