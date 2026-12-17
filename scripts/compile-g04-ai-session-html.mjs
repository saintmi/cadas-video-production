import { createHash } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { validateSessionDraft } from "./lib/session-draft-contract.mjs";

const sha256 = (value) => createHash("sha256").update(value).digest("hex");
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);

function renderSegment(segment, index) {
  return '<article class="segment"><div class="segment-index">Bagian ' + (index + 1) + ' · ' + escapeHtml(segment.durationMinutes) + ' menit</div>' +
    '<h3>' + escapeHtml(segment.type.replaceAll("_", " ")) + '</h3>' +
    '<p class="narration">' + escapeHtml(segment.narration) + '</p>' +
    '<div class="student-text">' + escapeHtml(segment.studentText) + '</div>' +
    '<p class="visual-description"><strong>Bayangkan / perhatikan:</strong> ' + escapeHtml(segment.visualDescription) + '</p></article>';
}

function renderPracticeItem(item, group, index) {
  const hints = item.hintLadder.map((hint, hintIndex) =>
    '<li><button type="button" class="hint-button" data-hint="' + hintIndex + '" aria-expanded="false">Buka petunjuk ' + (hintIndex + 1) + '</button><p class="hint" hidden>' + escapeHtml(hint) + '</p></li>'
  ).join("");
  return '<article class="practice-item" data-item-id="' + escapeHtml(item.itemId) + '">' +
    '<div class="item-meta">' + escapeHtml(group) + ' · Soal ' + (index + 1) + '</div>' +
    '<h4>' + escapeHtml(item.prompt) + '</h4>' +
    '<label>Jawaban dan cara berpikir<textarea class="answer" rows="3" maxlength="3000" data-answer="' + escapeHtml(item.itemId) + '"></textarea></label>' +
    '<details><summary>Lihat petunjuk bertahap</summary><ol class="hints">' + hints + '</ol></details>' +
    '<button type="button" class="save-answer">Simpan jawaban</button>' +
    '<p class="feedback" hidden>' + escapeHtml(item.feedback) + '</p></article>';
}

export function compileStudentHtml({ studentLesson, privateAssessment, chapterCode, sessionId, sourceFingerprint }) {
  const validation = validateSessionDraft({ schemaVersion:"1.0.0", studentLesson, privateAssessment }, { chapterCode, sessionId });
  const practiceCount = ["guided", "independent", "transfer"].reduce((sum, group) => sum + studentLesson.practice[group].length, 0);
  if (studentLesson.chapterCode !== chapterCode || studentLesson.sessionId !== sessionId) {
    throw new Error("Student lesson identity does not match compiler target.");
  }
  const duration = studentLesson.segments.reduce((sum, segment) => sum + segment.durationMinutes, 0);
  const html = `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<meta name="cadas-chapter" content="${escapeHtml(chapterCode)}">
<meta name="cadas-session" content="${escapeHtml(sessionId)}">
<meta name="cadas-source-fingerprint" content="${escapeHtml(sourceFingerprint)}">
<title>${escapeHtml(studentLesson.title)} · CADAS</title>
<style>
:root{font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:#172b40;background:#f2f6fa}
*{box-sizing:border-box}body{margin:0;padding:clamp(12px,3vw,28px)}main{max-width:920px;margin:auto}
header,.panel,.segment,.practice-item{background:#fff;border:1px solid #d7e2ec;border-radius:16px;padding:clamp(14px,2.5vw,22px);margin:14px 0}
.brand{font-size:12px;font-weight:850;letter-spacing:.14em;color:#155b8b}
h1{font-size:clamp(27px,5vw,42px);line-height:1.15;margin:12px 0;color:#163653}
h2{font-size:22px;margin:0 0 12px}h3{font-size:18px;text-transform:capitalize;margin:8px 0}
p{line-height:1.65}.muted,.segment-index,.item-meta{font-size:13px;color:#5b7186}
.identity{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px}
label{display:block;font-weight:700;font-size:14px;margin:10px 0}
input,textarea{display:block;width:100%;margin-top:6px;padding:11px;border:1px solid #b9c9d7;border-radius:10px;font:inherit}
textarea{resize:vertical;min-height:78px}
button{border:0;border-radius:10px;padding:10px 14px;background:#195e91;color:#fff;font:inherit;font-weight:750;cursor:pointer}
button:focus-visible,input:focus-visible,textarea:focus-visible,summary:focus-visible{outline:3px solid #e3a52d;outline-offset:3px}
.segment{border-left:4px solid #8bb6d4}.narration{font-weight:650}.student-text{white-space:pre-wrap;line-height:1.75}
.visual-description{background:#f2f7fb;padding:10px;border-radius:9px;color:#405a70}
.practice-item{background:#f8fafc}.practice-item h4{font-size:17px;line-height:1.5}
.hints{padding-left:22px}.hints li{margin:9px 0}.hint{background:#fff7e6;padding:9px;border-radius:8px}
.feedback{background:#eaf5ef;border-left:3px solid #32845c;padding:10px;border-radius:8px}
.status{min-height:24px;color:#285d43;font-size:14px}.hold{background:#fff4df;border:1px solid #e7c98e;padding:12px;border-radius:10px;font-weight:700}
[hidden]{display:none!important}@media(max-width:560px){h1{font-size:28px}.segment,.practice-item,header,.panel{border-radius:12px}}
</style>
</head>
<body><main>
<header><div class="brand">CADAS · MATEMATIKA REGULER</div><h1>${escapeHtml(studentLesson.title)}</h1>
<p>${escapeHtml(chapterCode)} · ${escapeHtml(sessionId)}</p><div class="hold">KANDIDAT DRAFT AI — BELUM DISETUJUI UNTUK SISWA</div></header>
<section class="panel"><h2>Tujuan belajar</h2><p>${escapeHtml(studentLesson.learningObjective)}</p>
<p class="muted">Prasyarat: ${studentLesson.prerequisites.map(escapeHtml).join(" · ")}</p>
<p class="muted">Estimasi durasi materi: ${duration} menit · ${studentLesson.segments.length} bagian · ${practiceCount} soal.</p></section>
<section class="panel"><h2>Identitas siswa</h2><div class="identity">
<label>Nama<input id="learner-name" maxlength="100" autocomplete="name"></label>
<label>Kelas<input id="learner-class" maxlength="60"></label></div>
<button id="load-progress" type="button">Muat / simpan progres</button><p id="status" class="status" role="status"></p></section>
<section class="panel"><h2>Materi pembelajaran</h2>${studentLesson.segments.map(renderSegment).join("\n")}</section>
<section class="panel"><h2>Latihan dan penerapan</h2>
<h3>Latihan terbimbing</h3>${studentLesson.practice.guided.map((item,index)=>renderPracticeItem(item,"Terbimbing",index)).join("\n")}
<h3>Latihan mandiri</h3>${studentLesson.practice.independent.map((item,index)=>renderPracticeItem(item,"Mandiri",index)).join("\n")}
<h3>Tantangan transfer</h3>${studentLesson.practice.transfer.map((item,index)=>renderPracticeItem(item,"Transfer",index)).join("\n")}</section>
<footer class="muted">Sumber versi: ${escapeHtml(sourceFingerprint)} · Progres tersimpan lokal pada perangkat ini. Kandidat ini belum menjadi paket belajar resmi CADAS.</footer>
</main>
<script>
(() => {
  const session = document.querySelector('meta[name="cadas-session"]').content;
  const name = document.getElementById("learner-name");
  const className = document.getElementById("learner-class");
  const status = document.getElementById("status");
  let learnerKey = "";
  const storageKey = () => "cadas-ai-candidate:" + session + ":" + encodeURIComponent(name.value.trim()) + ":" + encodeURIComponent(className.value.trim());
  document.getElementById("load-progress").addEventListener("click", () => {
    if (!name.value.trim() || !className.value.trim()) { status.textContent = "Nama dan kelas wajib diisi."; return; }
    learnerKey = storageKey();
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(learnerKey) || "{}") || {}; } catch {}
    document.querySelectorAll("textarea[data-answer]").forEach(field => { field.value = saved[field.dataset.answer] || ""; });
    status.textContent = "Progres dimuat. Jawaban tersimpan pada perangkat ini.";
  });
  document.querySelectorAll(".hint-button").forEach(button => button.addEventListener("click", () => {
    const hint = button.nextElementSibling;
    hint.hidden = !hint.hidden;
    button.setAttribute("aria-expanded", String(!hint.hidden));
  }));
  document.querySelectorAll(".save-answer").forEach(button => button.addEventListener("click", () => {
    if (!learnerKey) { status.textContent = "Isi nama dan kelas, lalu muat progres terlebih dahulu."; return; }
    const card = button.closest(".practice-item");
    const field = card.querySelector("textarea[data-answer]");
    if (!field.value.trim()) { status.textContent = "Tuliskan jawaban terlebih dahulu."; field.focus(); return; }
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(learnerKey) || "{}") || {}; } catch {}
    saved[field.dataset.answer] = field.value;
    try { localStorage.setItem(learnerKey, JSON.stringify(saved)); }
    catch { status.textContent = "Penyimpanan lokal tidak tersedia pada perangkat ini."; return; }
    card.querySelector(".feedback").hidden = false;
    status.textContent = "Jawaban tersimpan. Umpan balik tersedia; penilaian penguasaan tetap memerlukan pemeriksaan.";
    const parentOrigin = (() => { try { return document.referrer ? new URL(document.referrer).origin : ""; } catch { return ""; } })();
    if (parentOrigin && window.parent !== window) window.parent.postMessage({ type:"CADAS_AI_DRAFT_PROGRESS", payload:{ chapter:"${escapeHtml(chapterCode)}", sessionId:session, itemId:field.dataset.answer, answered:true } }, parentOrigin);
  }));
})();
</script></body></html>`;
  return { html, practiceCount, segmentCount: studentLesson.segments.length, durationMinutes: duration, validation };
}

async function main() {
  const draftDir = path.resolve(process.argv[2] ?? "");
  const repoRoot = process.cwd();
  const chapterCode = "G04-M01";
  const chapterRoot = path.resolve("production/chapters/mathematics/sd", chapterCode.toLowerCase());
  const allowedDraftRoot = path.join(chapterRoot, "outputs/ai-drafts") + path.sep;
  if (!draftDir.startsWith(allowedDraftRoot)) throw new Error("Input must be a content-addressed G04-M01 AI draft directory.");
  const manifest = JSON.parse(await fs.readFile(path.join(draftDir, "generation-manifest.json"), "utf8"));
  if (manifest.status !== "DRAFT_TECHNICAL_VALIDATION_ONLY_NOT_ACADEMIC_APPROVED" || manifest.chapterCode !== chapterCode || !/^M\d{2}-C\d-O1$/.test(manifest.sessionId)) {
    throw new Error("Draft manifest is not an eligible G04-M01 O1 technical draft.");
  }
  const studentText = await fs.readFile(path.join(draftDir, "student-lesson.json"), "utf8");
  const studentLesson = JSON.parse(studentText);
  const privateRootValue = process.env.CADAS_PRIVATE_ASSESSMENT_DIR?.trim();
  if (!privateRootValue) throw new Error("CADAS_PRIVATE_ASSESSMENT_DIR is required to verify the private assessment before HTML compilation.");
  const privateCandidate = path.resolve(privateRootValue);
  const privateRoot = await fs.realpath(privateCandidate);
  const relative = path.relative(repoRoot, privateRoot);
  if (relative === "" || (relative !== ".." && !relative.startsWith(".." + path.sep))) throw new Error("Private assessment directory resolves inside repository.");
  if (((await fs.stat(privateRoot)).mode & 0o077) !== 0) throw new Error("Private assessment directory must have mode 0700.");
  const privateName = manifest.artifacts?.privateAssessment?.fileName;
  if (typeof privateName !== "string" || path.basename(privateName) !== privateName || !/^[a-f0-9-]+\.json$/.test(privateName)) throw new Error("Private assessment manifest pointer is invalid.");
  const privatePath = path.join(privateRoot, chapterCode, manifest.sessionId, privateName);
  const privateText = await fs.readFile(privatePath, "utf8");
  if (sha256(privateText) !== manifest.artifacts.privateAssessment.sha256) throw new Error("Private assessment hash mismatch; refusing compilation.");
  const outputFingerprint = sha256(studentText + "\0" + privateText);
  if (outputFingerprint !== manifest.outputFingerprint) throw new Error("Draft output fingerprint mismatch; refusing compilation.");
  const privateAssessment = JSON.parse(privateText);
  const compiled = compileStudentHtml({ studentLesson, privateAssessment, chapterCode, sessionId:manifest.sessionId, sourceFingerprint:manifest.sourceFingerprint });
  const validation = compiled.validation;
  const outputDir = path.join(chapterRoot, "outputs/student-html/ai-candidates", manifest.sessionId);
  await fs.mkdir(outputDir, { recursive:true });
  const htmlPath = path.join(outputDir, manifest.outputFingerprint.slice(0,16) + ".html");
  try {
    await fs.writeFile(htmlPath, compiled.html, { flag:"wx", mode:0o644 });
  } catch (error) {
    if (error.code !== "EEXIST") throw error;
    const existing = await fs.readFile(htmlPath, "utf8");
    if (existing !== compiled.html) throw new Error("Existing HTML candidate differs; refusing overwrite.");
  }
  const htmlSha256 = sha256(compiled.html);
  const candidateManifest = {
    schemaVersion:"1.0.0", status:"HTML_CANDIDATE_NOT_ACADEMICALLY_APPROVED",
    chapterCode, sessionId:manifest.sessionId, sourceFingerprint:manifest.sourceFingerprint,
    outputFingerprint:manifest.outputFingerprint, htmlSha256, htmlFile:path.basename(htmlPath),
    validation, compiledAt:new Date().toISOString(),
    privateAssessmentEmbedded:false, approval:{ academic:"PENDING", owner:"PENDING", externalAudit:"NOT_RUN" }
  };
  const manifestPath = path.join(outputDir, manifest.outputFingerprint.slice(0,16) + ".manifest.json");
  try { await fs.writeFile(manifestPath, JSON.stringify(candidateManifest,null,2)+"\n", {flag:"wx",mode:0o644}); }
  catch (error) {
    if (error.code !== "EEXIST") throw error;
    const existing = JSON.parse(await fs.readFile(manifestPath,"utf8"));
    if (existing.htmlSha256 !== htmlSha256) throw new Error("Existing candidate manifest differs; refusing overwrite.");
  }
  process.stdout.write(JSON.stringify({ status:candidateManifest.status, htmlPath:path.relative(repoRoot,htmlPath), htmlSha256, validation, ...compiled },null,2)+"\n");
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))) {
  main().catch(error => { process.stderr.write(String(error.stack || error)+"\n"); process.exitCode=1; });
}
