import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { renderG04M01AnimatedExperience } from "./g04-m01-animated-experience.mjs";

const root = path.resolve("production/chapters/mathematics/sd");
const chapterCodes = Array.from({ length: 9 }, (_, index) => `G04-M${String(index + 1).padStart(2, "0")}`);
const requestedChapters = process.argv.slice(2).filter((arg) => arg.startsWith("--chapter=")).map((arg) => arg.slice("--chapter=".length).toUpperCase());
const unknownChapters = requestedChapters.filter((code) => !chapterCodes.includes(code));
if (unknownChapters.length) throw new Error("Unknown G04 chapter code(s): " + unknownChapters.join(", "));
const chaptersToBuild = requestedChapters.length ? chapterCodes.filter((code) => requestedChapters.includes(code)) : chapterCodes;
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
const loadYoutubePublication = (chapterDir, sessionId) => {
  const recordPath = path.join(chapterDir, "outputs/youtube-publications", sessionId + ".json");
  if (!fs.existsSync(recordPath)) return null;
  const record = JSON.parse(fs.readFileSync(recordPath, "utf8"));
  if (record.status !== "published_verified" || record.sessionId !== sessionId || typeof record.videoId !== "string" || !/^[A-Za-z0-9_-]{11}$/.test(record.videoId) || record.watchUrl !== "https://www.youtube.com/watch?v=" + record.videoId || record.embedUrl !== "https://www.youtube-nocookie.com/embed/" + record.videoId || record.processingStatus !== "succeeded" || record.uploadStatus !== "processed" || !(Number(record.durationSeconds) > 0) || !/^[a-f0-9]{64}$/i.test(record.sourceVideoSha256 ?? "")) throw new Error(sessionId + ": invalid or unverified YouTube publication record");
  return record;
};
const loadVideoCheckpoints = (chapterDir, sessionId, videoId) => {
  const configPath = path.join(chapterDir, "outputs/sessions", sessionId, "video-checkpoints-v4c.json");
  const mediaPath = path.join(chapterDir, "outputs/student-html/media", videoId + ".mp4");
  if (!fs.existsSync(mediaPath)) return [];
  if (!fs.existsSync(configPath) && sessionId === "M01-C1-O1") {
    throw new Error(sessionId + ": local O1 MP4 requires its source-bound checkpoint map");
  }
  if (!fs.existsSync(configPath)) return [];
  const config = JSON.parse(fs.readFileSync(configPath, "utf8"));
  const mediaSha256 = createHash("sha256").update(fs.readFileSync(mediaPath)).digest("hex");
  if (config.schemaVersion !== 1 || config.sessionId !== sessionId || config.videoId !== videoId ||
      config.videoSha256 !== mediaSha256 || !Array.isArray(config.checkpoints) || !config.checkpoints.length) {
    throw new Error(sessionId + ": checkpoint map identity or video checksum mismatch");
  }
  return config.checkpoints.map((checkpoint) => {
    if (!/^[A-Za-z0-9._-]{3,100}$/.test(checkpoint.id) ||
        !Number.isFinite(checkpoint.timeMs) || checkpoint.timeMs < 0 ||
        typeof checkpoint.title !== "string" || !checkpoint.title.trim() ||
        typeof checkpoint.prompt !== "string" || !checkpoint.prompt.trim() ||
        typeof checkpoint.instruction !== "string" || !checkpoint.instruction.trim() ||
        !Number.isInteger(checkpoint.minimumAnswerLength) || checkpoint.minimumAnswerLength < 5 || checkpoint.minimumAnswerLength > 500) {
      throw new Error(sessionId + ": invalid checkpoint definition");
    }
    return checkpoint;
  });
};
const studentTitleFrom = (theme, fallback) =>
  theme.match(/^\s*-\s*\*\*Judul siswa:\*\*\s+\*\*(.+?)\*\*/m)?.[1]?.trim() ?? fallback;

const extractStudentSubsection = (content, heading) => {
  const start = content.indexOf(heading);
  if (start < 0) throw new Error("Required student lesson subsection missing: " + heading);
  const bodyStart = content.indexOf("\n", start) + 1;
  const nextHeading = content.indexOf("\n### ", bodyStart);
  return content.slice(start, nextHeading < 0 ? content.length : nextHeading).trim();
};
const sessionLearningTextFor = (code, sessionId, learningText) => {
  const focusBySession = {
    "G04-M01": {
      "M01-C1-O1": ["### A. Membaca dan menulis bilangan"],
      "M01-C1-O2": ["### B. Nilai tempat", "### D. Komposisi dan dekomposisi"],
      "M01-C1-O3": ["### C. Membandingkan dan mengurutkan", "### E. Estimasi dan kewajaran"],
    },
    "G04-M02": {
      "M02-C1-O1": ["### Makna operasi"],
      "M02-C1-O2": ["### Strategi nilai tempat dan algoritma"],
      "M02-C1-O3": ["### Strategi nilai tempat dan algoritma", "### Strategi mental dan estimasi"],
      "M02-C2-O1": ["### Strategi mental dan estimasi"],
      "M02-C2-O2": ["### Strategi mental dan estimasi"],
      "M02-C2-O3": ["### Soal cerita"],
    },
    "G04-M03": {
      "M03-C1-O1": ["### Perkalian sebagai kelompok dan array"],
      "M03-C1-O2": ["### Perkalian sebagai kelompok dan array"],
      "M03-C1-O3": ["### Perkalian sebagai kelompok dan array"],
      "M03-C2-O1": ["### Pembagian partitif dan quotitif"],
      "M03-C2-O2": ["### Hubungan kali-bagi", "### Sisa"],
      "M03-C2-O3": ["### Sisa"],
    },
    "G04-M04": {
      "M04-C1-O1": ["### Faktor sebagai pembagi tanpa sisa"],
      "M04-C1-O2": ["### Kelipatan sebagai hasil kelompok berulang"],
      "M04-C1-O3": ["### Pola gambar dan bilangan", "### Nilai yang belum diketahui dalam kalimat matematika"],
    },
    "G04-M05": {
      "M05-C1-O1": ["### Pecahan sebagai bagian dari satu keseluruhan"],
      "M05-C1-O2": ["### Membandingkan pecahan berpenyebut sama"],
      "M05-C1-O3": ["### Pecahan senilai"],
      "M05-C2-O1": ["### Hubungan pecahan, desimal, dan persen"],
      "M05-C2-O2": ["### Hubungan pecahan, desimal, dan persen"],
      "M05-C2-O3": ["### Hubungan pecahan, desimal, dan persen"],
    },
    "G04-M06": {
      "M06-C1-O1": ["### Panjang"],
      "M06-C1-O2": ["### Massa", "### Estimasi"],
      "M06-C1-O3": ["### Luas dan volume melalui satuan"],
    },
    "G04-M07": {
      "M07-C1-O1": ["### Bangun datar berdasarkan sifat"],
      "M07-C1-O2": ["### Komposisi dan dekomposisi"],
      "M07-C1-O3": ["### Pengenalan bangun ruang"],
    },
    "G04-M08": {
      "M08-C1-O1": ["### Membaca tabel"],
      "M08-C1-O2": ["### Diagram gambar dan piktogram"],
      "M08-C1-O3": ["### Diagram batang skala satu satuan", "### Interpretasi yang bertanggung jawab"],
    },
    "G04-M09": {
      "M09-C1-O1": ["__ALL__"], "M09-C1-O2": ["__ALL__"], "M09-C1-O3": ["__ALL__"],
    },
  };
  const headings = focusBySession[code]?.[sessionId];
  if (!headings) throw new Error(code + "/" + sessionId + ": no session-specific learning focus is defined");
  if (headings.includes("__ALL__")) return learningText;
  return headings.map((heading) => extractStudentSubsection(learningText, heading)).join("\n\n");
};

for (const code of chaptersToBuild) {
  const slug = code.toLowerCase();
  const chapterDir = path.join(root, slug);
  const metadata = JSON.parse(fs.readFileSync(path.join(chapterDir, "chapter.json"), "utf8"));
  const raw = fs.readFileSync(path.join(chapterDir, "raw-materials.md"), "utf8");
  const theme = fs.readFileSync(path.join(chapterDir, "thematic-concept.md"), "utf8");
  const deliveryText = fs.readFileSync(path.resolve("production/chapters/mathematics/sd/g04-shared/G04-SESSION-STUDENT-DELIVERY-MAP.md"), "utf8");
  const deliveryBySession = parseDeliveryMap(deliveryText);
  const studentTitle = studentTitleFrom(theme, metadata.thematicTitleProposal ?? metadata.canonicalTitle);
  const premise = theme.match(/^- \*\*Premis:\*\*\s*(.+)$/m)?.[1]?.trim() ?? "";
  const learningPromise = theme.match(/^- \*\*Janji belajar:\*\*\s*(.+)$/m)?.[1]?.trim() ?? "";
  const academicTitle = metadata.canonicalTitle;
  const scope = extractSection(raw, /^## 1\./, /^## 2\./);
  const studentScope = code === "G04-M01" ? "" : scope;
  const learningSection = extractSection(raw, /^## 2\./, /^## 3\./);
  // Teacher Test prompts, worked answer examples and regression keys are QA-only.
  // Fail closed: if the boundary marker is absent or renamed, do not emit student HTML.
  if (!scope || !learningSection) throw new Error(`${code}: required student learning sections could not be extracted; refusing to build incomplete HTML`);
  // Every chapter must declare the same explicit teacher-only boundary.
  // Never publish an entire learning section when the boundary is absent/ambiguous.
  const teacherOnlyMarker = code === "G04-M01"
    ? "**Item terbuka untuk Teacher Test"
    : "**Keamanan materi guru:**";
  const teacherOnlyStart = learningSection.indexOf(teacherOnlyMarker);
  if (teacherOnlyStart < 0 || learningSection.indexOf(teacherOnlyMarker, teacherOnlyStart + teacherOnlyMarker.length) >= 0) {
    throw new Error(`${code}: protected teacher-only boundary missing or ambiguous; refusing to build HTML`);
  }
  // The M01 regression-answer block is QA-only even though it appears before the
  // teacher-test boundary. Never serialize it into the learner preview.
  const qaOnlyMarker = code === "G04-M01"
    ? "**Contoh kerja tambahan untuk latihan dan regresi aritmetika**"
    : null;
  const qaOnlyStart = qaOnlyMarker ? learningSection.indexOf(qaOnlyMarker) : -1;
  if (code === "G04-M01" && (qaOnlyStart < 0
      || learningSection.indexOf(qaOnlyMarker, qaOnlyStart + qaOnlyMarker.length) >= 0
      || qaOnlyStart < teacherOnlyStart)) {
    throw new Error(`${code}: QA-only regression block missing, duplicated or outside the protected source boundary; refusing to build HTML`);
  }
  const studentSectionEnd = qaOnlyStart >= 0 ? Math.min(qaOnlyStart, teacherOnlyStart) : teacherOnlyStart;
  let learningText = learningSection.slice(0, studentSectionEnd).trim();
  if (!learningText || /(?:kunci dan rubrik hanya untuk area privat guru)/i.test(learningText)) {
    throw new Error(`${code}: teacher-only material detected before the student boundary; refusing to build HTML`);
  }
  if (code === "G04-M01") {
    if (!learningText.includes("### A. Membaca dan menulis bilangan") || !learningText.includes("### E. Estimasi dan kewajaran")) {
      throw new Error(`${code}: student material extraction is incomplete; refusing to build HTML`);
    }
    // Replace the curriculum-authoring caveat with an age-appropriate explanation.
    // The full CADAS-authored/enrichment boundary remains in teacher/source QA,
    // not in the student-facing lesson copy.
    const estimateHeading = "### E. Estimasi dan kewajaran";
    const estimateIndex = learningText.indexOf(estimateHeading);
    const estimateBodyStart = learningText.indexOf("\n", estimateIndex) + 1;
    if (estimateIndex < 0 || estimateBodyStart <= estimateIndex) {
      throw new Error(`${code}: student estimation section could not be safely extracted`);
    }
    learningText = learningText.slice(0, estimateBodyStart)
      + "Estimasi membantu kita memperkirakan banyak benda saat jumlah tepat belum diketahui. Pilih dua bilangan patokan yang berdekatan, lalu bandingkan jarak bilangan awal ke setiap patokan. Jelaskan alasanmu dan periksa apakah perkiraan itu masuk akal untuk situasinya.";
  }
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
  const animatedExperience = code === "G04-M01" ? renderG04M01AnimatedExperience() : "";
  const sessionCardEntries = onlineRows.map((row) => {
    const [sessionId, type, objective, videoPlan, htmlTask, , evidence] = row;
    const delivery = deliveryBySession.get(sessionId);
    if (!delivery || !videoPlan.includes(delivery.videoId) || !htmlTask.includes(delivery.guidedId)) {
      throw new Error(`${code}/${sessionId}: delivery map video/guided IDs do not match raw-materials`);
    }
    const videoDescription = videoPlan.replace(/^V-[^:]+:\s*/, "");
    const publication = loadYoutubePublication(chapterDir, sessionId);
    const videoCheckpoints = publication ? [] : loadVideoCheckpoints(chapterDir, sessionId, delivery.videoId);
    const checkpointMarkup = videoCheckpoints.map((checkpoint) =>
      '<div class="video-checkpoint" data-checkpoint-id="' + escapeHtml(checkpoint.id) +
      '" data-checkpoint-time="' + (checkpoint.timeMs / 1000).toFixed(3) +
      '" data-min-answer-length="' + checkpoint.minimumAnswerLength + '" role="dialog" aria-modal="true" aria-label="Checkpoint video" hidden>' +
      '<div class="video-checkpoint-card"><div class="checkpoint-kicker">JEDA WAJIB · CHECKPOINT</div><h4>' + escapeHtml(checkpoint.title) +
      '</h4><p>' + escapeHtml(checkpoint.prompt) + '</p><p>' + escapeHtml(checkpoint.instruction) +
      '</p><label>Jawaban dan alasanmu<textarea class="checkpoint-answer" data-field="checkpoint-' + escapeHtml(checkpoint.id) +
      '" rows="3" maxlength="1200"></textarea></label><button type="button" class="checkpoint-submit">Kirim jawaban & lanjutkan video</button>' +
      '<p class="video-checkpoint-status" role="status"></p></div></div>'
    ).join("");
    const videoMarkup = publication
      ? '<iframe class="lesson-youtube" src="' + escapeHtml(publication.embedUrl) + '" title="Video pembelajaran ' + escapeHtml(sessionId) + '" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe><p class="youtube-direct-link"><a href="' + escapeHtml(publication.watchUrl) + '" target="_blank" rel="noopener noreferrer">Tonton video ' + escapeHtml(sessionId) + ' langsung di YouTube</a></p><p class="video-status" role="status">Video YouTube tersedia.</p>'
      : '<div class="video-player-shell"><video class="lesson-video" controls playsinline preload="metadata" aria-label="Video pembelajaran ' + escapeHtml(sessionId) + '"><source src="./media/' + escapeHtml(delivery.videoId) + '.mp4" type="video/mp4">Browser tidak mendukung video.</video>' + checkpointMarkup + '</div><p class="video-status" role="status">Aset video final belum tersedia. Video YouTube final belum terbit/terverifikasi. Gunakan scene animasi dan materi interaktif di halaman ini; slot video lokal aktif setelah aset final tersedia.</p>';
    const studentTaskPrompt = htmlTask.replace(/^H-G04-M\d{2}-C\d-O[123]:\s*/, "").trim();
    if (!studentTaskPrompt || /^(?:H-G04-M\d{2}-C\d-O[123]:|G04-M01-(?:D\d{2}|T\d{2}))/i.test(studentTaskPrompt)) {
      throw new Error(`${code}/${sessionId}: guided task prompt contains an internal authoring ID or is empty`);
    }
    const hintParts = [...delivery.hints.matchAll(/H([123]):\s*(.*?)(?=\s*H[123]:|\s*Feedback:|$)/g)];
    const feedback = delivery.hints.split("Feedback:")[1]?.trim() ?? "Periksa kembali alasan dan satuan jawabanmu.";
    const hintMarkup = hintParts.map((match, index) => `<button type="button" class="hint-button" data-hint-index="${index}">Petunjuk ${index + 1}</button><p class="hint-text" data-hint-text="${index}" hidden>${escapeHtml(match[2].trim())}</p>`).join("");
    return { sessionId, html: `<article class="session" data-session="${escapeHtml(sessionId)}">
      <div class="session-head"><span class="session-id">${escapeHtml(sessionId)}</span><span class="session-type">${escapeHtml(type)}</span></div>
      <p><strong>Tujuan belajar:</strong> ${escapeHtml(objective)}</p>
      <section class="stage video-stage"><h3>Video pembelajaran · ${escapeHtml(delivery.videoId)}</h3><p class="video-note">${escapeHtml(videoDescription)}</p>
        ${videoMarkup}
        <button type="button" class="preview-unlock" hidden>Buka aktivitas preview untuk QA (tanpa video)</button>
      </section>
      <section class="activities" hidden>
        <div class="stage"><h3>Latihan terbimbing</h3><p>${escapeHtml(studentTaskPrompt)}</p>
          <label>Jawaban dan langkah berpikirmu<textarea class="response" data-field="guided" rows="3" maxlength="1200"></textarea></label>
          <div class="hint-controls">${hintMarkup}</div><p class="feedback" hidden>${escapeHtml(feedback)}</p>
        </div>
        <div class="stage"><h3>Latihan mandiri · ${escapeHtml(delivery.independentId)}</h3><p>${escapeHtml(delivery.independentPrompt)}</p>
          <label>Jawaban dan cara kerja<textarea class="response" data-field="independent" rows="3" maxlength="1200"></textarea></label>
        </div>
        <div class="stage"><h3>Tantangan transfer · ${escapeHtml(delivery.transferId)}</h3><p>${escapeHtml(delivery.transferPrompt)}</p>
          <label>Jawaban, alasan, dan satuan bila diperlukan<textarea class="response" data-field="transfer" rows="3" maxlength="1200"></textarea></label>
        </div>
        <div class="session-actions"><button type="button" class="submit-response">Simpan respons sesi</button><button type="button" class="reset-session secondary">Reset sesi siswa ini</button></div>
        <p class="evidence"><strong>Bukti belajar:</strong> ${escapeHtml(evidence)}</p>
        <p class="meta">Estimasi belajar: ${escapeHtml(delivery.workload)}. Ini estimasi rencana, bukan hasil uji waktu siswa.</p>
      </section>
    </article>` };
  });
  const sessionCards = sessionCardEntries.map((entry) => entry.html).join("\n");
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
.identity-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}.identity-grid label{margin:0}.identity-grid input{width:100%}.lesson-video,.lesson-youtube{display:block;width:100%;aspect-ratio:16/9;max-height:62vh;background:#101820;border:0;border-radius:12px;margin:12px 0}.video-player-shell{position:relative}.video-checkpoint{position:absolute;inset:12px;z-index:5;display:grid;place-items:center;padding:clamp(10px,3vw,24px);background:rgba(7,20,34,.92);border-radius:12px}.video-checkpoint[hidden]{display:none!important}.video-checkpoint-card{width:min(100%,680px);max-height:100%;overflow:auto;background:#fff;color:#172b40;border-radius:14px;padding:clamp(14px,3vw,22px);box-shadow:0 20px 48px #0008}.checkpoint-kicker{font-size:12px;font-weight:900;letter-spacing:.1em;color:#9b5a00}.video-checkpoint-card h4{font-size:clamp(18px,3vw,24px);margin:8px 0}.video-checkpoint-card p{line-height:1.55}.video-checkpoint-card label{display:block;font-weight:750}.video-checkpoint-card textarea{display:block;width:100%;margin:8px 0;padding:10px;border:1px solid #aebdca;border-radius:9px;font:inherit;min-height:84px}.video-checkpoint-card button{background:#175b91;color:#fff;border:0;border-radius:9px;padding:10px 14px;font:inherit;font-weight:800}.video-checkpoint-status{min-height:20px;color:#7a4b00;font-size:13px}.youtube-direct-link{font-weight:750;margin:8px 0}.youtube-direct-link a{color:#145b8d;text-decoration:underline;text-underline-offset:3px}.video-stage{background:#eef4f8}.video-status{font-size:14px;color:#7a4b00}.activities{border-top:2px solid #dce5ed;margin-top:16px;padding-top:10px}.activities[hidden],.session[hidden]{display:none!important}.response{width:100%;min-height:84px;padding:11px;border:1px solid #aebdca;border-radius:9px;font:inherit;resize:vertical}.stage h3{font-size:17px;margin:0 0 8px}.hint-controls{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}.hint-button,.preview-unlock{background:#e4edf5;color:#193c59;border:1px solid #c7d7e5}.hint-text{padding:10px;background:#fff8e8;border-left:3px solid #d5a447;border-radius:6px}.feedback{padding:12px;background:#eaf5ef;border-left:3px solid #32845c;border-radius:6px}.session-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:14px}.session-actions .secondary{background:#e8edf2;color:#243446}button:focus-visible,input:focus-visible,textarea:focus-visible,select:focus-visible,video:focus-visible{outline:3px solid #e3a52d;outline-offset:2px}
</style>
<style>
body{background:radial-gradient(ellipse at 12% 0%,#e2effa 0,transparent 34%),linear-gradient(180deg,#f5f8fc 0%,#edf3f8 100%);color:#172b40;padding:clamp(14px,3vw,34px)}
.wrap{max-width:1160px}
header{padding:14px 4px 18px;border-bottom:1px solid #cbd9e6}
.brand{color:#145b8d;font-size:12px;letter-spacing:.16em}
h1{font-size:clamp(30px,5vw,48px);font-weight:950;letter-spacing:-.045em;color:#142f4c;margin:24px 0 18px;max-width:900px}
h2{font-size:clamp(20px,2.4vw,25px);font-weight:850;letter-spacing:-.025em;color:#193a59}
.panel{padding:clamp(18px,3vw,28px);border:1px solid #d7e2ec;border-radius:20px;box-shadow:0 12px 30px #1c426014}
.hold{display:flex;align-items:center;gap:10px;padding:13px 16px;border-radius:14px;background:linear-gradient(100deg,#fff1d6,#fff8e9);border:1px solid #edcf95;box-shadow:0 5px 14px #7c571014;font-size:13px;letter-spacing:.02em}
.material{font-size:15px;line-height:1.8;color:#344d65;white-space:pre-wrap}
.muted{font-size:15px;line-height:1.65;color:#536b82}
.meta{font-size:13px;line-height:1.6;color:#61768a}
.session{position:relative;padding:clamp(16px,2.5vw,24px);border:1px solid #d6e2ec;border-radius:20px;box-shadow:0 10px 24px #183d5c0d}
.session-head{align-items:center;margin-bottom:10px}
.session-id{font-size:14px;color:#155b8b;letter-spacing:.02em}
.session-type{font-size:12px;font-weight:750;padding:5px 9px;border-radius:999px;background:#eaf2f8;color:#45627c}
.stage{padding:16px;border-radius:15px;background:#f3f7fa;border:1px solid #e1eaf1}
.video-stage{background:linear-gradient(145deg,#f0f6fb,#e8f1f8);border-color:#dce7f0}
.lesson-video{max-height:60vh;border-radius:14px;box-shadow:0 8px 22px #0b1c2a25}
.lesson-video[hidden]{display:none!important}
.video-status{padding:9px 11px;border-radius:9px;background:#fff5e6;border:1px solid #f0d8ad;font-size:13px}
.response{background:#fff;border:1px solid #bdcbd8;border-radius:12px;line-height:1.5}
button{border-radius:11px;font-weight:800;transition:transform .16s ease,box-shadow .16s ease,background .16s ease}
button:hover{transform:translateY(-1px);box-shadow:0 5px 14px #173d5a20}
button:active{transform:translateY(0)}
#start-learning{background:linear-gradient(100deg,#17679b,#214b78);color:#fff;padding:12px 18px}
.session-actions button,.hint-button{padding:10px 14px}
@media(max-width:640px){body{padding:12px}.panel{border-radius:16px}.session{border-radius:16px}.material{font-size:14px}}
@media(prefers-reduced-motion:reduce){button{transition:none}button:hover{transform:none}}
</style></head>
<body><div class="wrap">
<header><span class="brand">CADAS · MATEMATIKA REGULER</span><span class="meta">${escapeHtml(code)} · Kelas 4 SD</span></header>
<main>
<div class="hold">${escapeHtml(bannerText)}</div>
<h1>${escapeHtml(studentTitle)}</h1>
<section class="panel"><h2>Misi pembelajaran</h2><p>${escapeHtml(premise)}</p><p><strong>Yang akan kamu kuasai:</strong> ${escapeHtml(learningPromise)}</p></section>
${animatedExperience}
<p class="meta"><strong>Judul akademik:</strong> ${escapeHtml(academicTitle)}</p>

${studentScope ? '<section class="panel"><h2>Batas dan kompetensi</h2><pre class="material">' + escapeHtml(studentScope) + '</pre></section>' : ""}
<section class="panel"><h2>Materi inti — preview</h2><pre class="material">${escapeHtml(learningText || "Bagian materi inti belum ditemukan.")}</pre></section>
<section class="panel"><h2>Rencana alur video → latihan langsung</h2>
<p class="muted">Player HTML terpadu: video sesi, latihan terbimbing, latihan mandiri, transfer, hint bertahap, feedback, dan penyimpanan progres lokal berada dalam satu pengalaman belajar. Slot video mengikuti Video ID kanonis. File MP4 final masih harus diproduksi dan ditempatkan pada folder media. .</p>
<p class="meta">${onlineRows.length} sesi online · ${manualRows.length} sesi manual</p>
<section class="panel"><h2>Identitas siswa</h2><div class="identity-grid"><label>Nama<input id="student-name" maxlength="100" autocomplete="name" required></label><label>Kelas<input id="student-class" maxlength="60" required></label></div><p class="hint">Progres tersimpan di perangkat ini berdasarkan nama, kelas, bab, dan sesi. Gunakan nama dan kelas yang sama untuk melanjutkan.</p><button id="start-learning" type="button">Mulai / lanjutkan belajar</button><p id="learner-status" class="meta" role="status"></p></section>
<section id="lesson-content" class="panel" hidden><h2>Sesi pembelajaran online</h2><p class="meta">Setiap video langsung diikuti latihan terbimbing, latihan mandiri, dan tantangan transfer. Sesi manual dilakukan bersama guru dan tidak ditampilkan sebagai video siswa.</p>
${sessionCards}
</section>
<script>
(() => {
  const chapter = document.querySelector("body").innerText.match(/G04-M\\d{2}/)?.[0] || "G04";
  const previewMode = new URLSearchParams(location.search).get("preview") === "1";
  const cards = [...document.querySelectorAll(".session[data-session]")];
  const nameInput = document.getElementById("student-name");
  const classInput = document.getElementById("student-class");
  const status = document.getElementById("learner-status");
  const content = document.getElementById("lesson-content");
  let learner = null;
  const parentOrigin = (() => { try { return document.referrer ? new URL(document.referrer).origin : ""; } catch { return ""; } })();
  const notify = (type, payload) => { if (parentOrigin && window.parent !== window) window.parent.postMessage({ type, payload }, parentOrigin); };
  const keyFor = (card) => "cadas-g04-progress:" + chapter + ":" + card.dataset.session + ":" + encodeURIComponent(learner.name) + ":" + encodeURIComponent(learner.className);
  const read = (card) => { try { return JSON.parse(localStorage.getItem(keyFor(card)) || "null") || {}; } catch { return {}; } };
  const save = (card, extra = {}) => {
    if (!learner) return;
    const video = card.querySelector(".lesson-video");
    const state = { answers: {}, hints: Number(card.dataset.hints || 0), videoTime: video?.currentTime || 0, videoCompleted: card.dataset.videoCompleted === "true", completedCheckpoints: JSON.parse(card.dataset.completedCheckpoints || "[]"), updatedAt: new Date().toISOString(), ...extra };
    card.querySelectorAll("textarea[data-field]").forEach((field) => { state.answers[field.dataset.field] = field.value; });
    try { localStorage.setItem(keyFor(card), JSON.stringify(state)); } catch { status.textContent = "Penyimpanan lokal tidak tersedia pada perangkat ini."; }
    notify("CADAS_VIDEO_PROGRESS", { chapter, sessionId: card.dataset.session, videoCompleted: state.videoCompleted, answeredFields: Object.keys(state.answers).filter((field) => state.answers[field].trim()).length });
  };
  const unlock = (card, completed) => { card.querySelector(".activities").hidden = false; if (completed) { card.dataset.videoCompleted = "true"; save(card); } };
  const restore = (card) => {
    const state = read(card);
    card.querySelectorAll("textarea[data-field]").forEach((field) => { field.value = state.answers?.[field.dataset.field] || ""; });
    card.dataset.hints = String(state.hints || 0); card.dataset.videoCompleted = String(Boolean(state.videoCompleted)); card.dataset.completedCheckpoints = JSON.stringify(Array.isArray(state.completedCheckpoints) ? state.completedCheckpoints : []);
    card.querySelectorAll(".video-checkpoint").forEach((overlay) => { if (JSON.parse(card.dataset.completedCheckpoints).includes(overlay.dataset.checkpointId)) overlay.hidden = true; });
    card.querySelectorAll(".hint-text").forEach((hint, index) => { hint.hidden = index >= Number(card.dataset.hints); });
    card.querySelectorAll(".hint-button").forEach((button, index) => { button.disabled = index < Number(card.dataset.hints); });
    if (state.videoCompleted) unlock(card, false);
    if (state.submitted) card.querySelector(".feedback").hidden = false;
    const video = card.querySelector(".lesson-video");
    if (video && state.videoTime > 0) video.addEventListener("loadedmetadata", () => { video.currentTime = Math.min(state.videoTime, video.duration || state.videoTime); }, { once: true });
  };
  document.getElementById("start-learning").addEventListener("click", () => {
    const name = nameInput.value.trim(); const className = classInput.value.trim();
    if (!name || !className) { status.textContent = "Nama dan kelas wajib diisi."; return; }
    learner = { name, className }; content.hidden = false;
    cards.forEach((card) => { restore(card); card.querySelector(".lesson-video")?.load(); }); status.textContent = "Progres dimuat untuk " + name + " · " + className + ".";
    notify("CADAS_VIDEO_STARTED", { chapter, learnerClass: className });
  });
  cards.forEach((card) => {
    const video = card.querySelector(".lesson-video"); const videoStatus = card.querySelector(".video-status");
    const preview = card.querySelector(".preview-unlock");
    if (previewMode) preview.hidden = false;
    if (video) {
      const showMissingMedia = () => { video.hidden = true; preview.hidden = false; preview.textContent = "Video belum tersedia — lanjutkan dengan materi interaktif"; videoStatus.textContent = "MP4 belum tersedia: " + video.querySelector("source").getAttribute("src") + ". Siswa dapat mempelajari materi interaktif sebagai fallback; sesi video final tetap berstatus belum selesai."; };
      video.addEventListener("error", showMissingMedia);
      video.addEventListener("loadedmetadata", () => { video.hidden = false; videoStatus.textContent = "Video siap diputar."; });
      window.setTimeout(() => { if (video.readyState === 0) showMissingMedia(); }, 1500);
      video.addEventListener("ended", () => { unlock(card, true); videoStatus.textContent = "Video selesai. Lanjutkan latihan dan tantangan transfer."; notify("CADAS_VIDEO_COMPLETED", { chapter, sessionId: card.dataset.session, videoCompleted: true }); });
      video.addEventListener("timeupdate", () => { if (learner && Math.floor(video.currentTime) > 0 && Math.floor(video.currentTime) % 5 === 0 && card.dataset.lastSavedSecond !== String(Math.floor(video.currentTime))) { card.dataset.lastSavedSecond = String(Math.floor(video.currentTime)); save(card); } });
      const checkpointOverlays = [...card.querySelectorAll(".video-checkpoint")];
      const completedCheckpointIds = () => { try { return JSON.parse(card.dataset.completedCheckpoints || "[]"); } catch { return []; } };
      const checkVideoCheckpoint = () => {
        for (const overlay of checkpointOverlays) {
          const checkpointId = overlay.dataset.checkpointId;
          if (completedCheckpointIds().includes(checkpointId)) continue;
          const checkpointTime = Number(overlay.dataset.checkpointTime);
          if (!Number.isFinite(checkpointTime) || video.currentTime + 0.05 < checkpointTime) continue;
          if (card.dataset.activeCheckpointId === checkpointId) return;
          card.dataset.activeCheckpointId = checkpointId;
          video.pause();
          overlay.hidden = false;
          videoStatus.textContent = "Video dijeda pada checkpoint. Jawab pertanyaan untuk melanjutkan.";
          notify("CADAS_VIDEO_CHECKPOINT_REQUIRED", { chapter, sessionId: card.dataset.session, checkpointId, videoTimeMs: Math.round(video.currentTime * 1000) });
          overlay.querySelector(".checkpoint-answer")?.focus();
          return;
        }
      };
      video.addEventListener("timeupdate", checkVideoCheckpoint);
      video.addEventListener("seeked", checkVideoCheckpoint);
      checkpointOverlays.forEach((overlay) => {
        overlay.querySelector(".checkpoint-submit")?.addEventListener("click", () => {
          const answerField = overlay.querySelector(".checkpoint-answer");
          const answer = answerField?.value.trim() ?? "";
          const minimum = Number(overlay.dataset.minAnswerLength || 10);
          const checkpointStatus = overlay.querySelector(".video-checkpoint-status");
          if (answer.length < minimum) {
            checkpointStatus.textContent = "Jawaban perlu lebih lengkap. Jelaskan cara membaca bilangan dan fungsi angka nol.";
            answerField?.focus();
            return;
          }
          const checkpointId = overlay.dataset.checkpointId;
          const completed = completedCheckpointIds();
          if (!completed.includes(checkpointId)) completed.push(checkpointId);
          card.dataset.completedCheckpoints = JSON.stringify(completed);
          card.dataset.activeCheckpointId = "";
          overlay.hidden = true;
          save(card, { completedCheckpoints: completed });
          notify("CADAS_VIDEO_CHECKPOINT_ANSWER", { chapter, sessionId: card.dataset.session, checkpointId, answer, videoTimeMs: Math.round(video.currentTime * 1000) });
          videoStatus.textContent = "Jawaban checkpoint tersimpan. Video dilanjutkan.";
          video.play().catch(() => { videoStatus.textContent = "Checkpoint selesai. Tekan putar untuk melanjutkan video."; });
        });
      });
    } else {
      preview.hidden = false;
      preview.textContent = "Saya sudah menonton video, mulai latihan";
      videoStatus.textContent = "Video diputar melalui YouTube. Progres tontonan tidak dilacak oleh HTML; tekan tombol setelah selesai untuk membuka latihan.";
    }
    preview.addEventListener("click", () => { unlock(card, false); if (videoStatus) videoStatus.textContent = video ? "Mode QA preview aktif; video belum dianggap selesai." : "Latihan dibuka. Progres tontonan YouTube tidak dilacak oleh HTML."; });
    card.querySelectorAll(".hint-button").forEach((button) => button.addEventListener("click", () => {
      const index = Number(button.dataset.hintIndex); if (index !== Number(card.dataset.hints || 0)) return;
      card.querySelector('[data-hint-text="' + index + '"]').hidden = false; button.disabled = true; card.dataset.hints = String(index + 1); save(card);
    }));
    card.querySelector(".submit-response").addEventListener("click", () => {
      if (!learner) { status.textContent = "Mulai belajar dengan mengisi nama dan kelas terlebih dahulu."; return; }
      const guidedResponse = card.querySelector('[data-field="guided"]').value.trim();
      if (!guidedResponse) {
        status.textContent = "Isi jawaban latihan terbimbing sebelum membuka umpan balik.";
        card.querySelector('[data-field="guided"]').focus();
        return;
      }
      card.querySelector(".feedback").hidden = false; save(card, { submitted: true });
      const responses = Object.fromEntries([...card.querySelectorAll("textarea[data-field]")].map((field) => [field.dataset.field, field.value]));
      notify("CADAS_VIDEO_CHECKPOINT_ANSWER", { chapter, sessionId: card.dataset.session, responses });
      status.textContent = "Respons " + card.dataset.session + " tersimpan. Preview ini tidak memberikan skor otomatis; penguasaan perlu dinilai dari bukti jawaban."; 
    });
    card.querySelector(".reset-session").addEventListener("click", () => {
      if (!learner || !confirm("Reset hanya progres sesi " + card.dataset.session + " untuk siswa aktif?")) return;
      try { localStorage.removeItem(keyFor(card)); } catch {}
      card.querySelectorAll("textarea[data-field]").forEach((field) => { field.value = ""; });
      card.querySelectorAll(".hint-text").forEach((hint) => { hint.hidden = true; });
      card.querySelectorAll(".hint-button").forEach((button) => { button.disabled = false; });
      card.querySelector(".feedback").hidden = true; card.querySelector(".activities").hidden = true;
      card.dataset.hints = "0"; card.dataset.videoCompleted = "false"; card.dataset.completedCheckpoints = "[]"; card.dataset.activeCheckpointId = ""; card.querySelectorAll(".video-checkpoint").forEach((overlay) => { overlay.hidden = true; overlay.querySelector(".video-checkpoint-status").textContent = ""; }); if (video) { video.pause(); video.currentTime = 0; }
      if (videoStatus) videoStatus.textContent = "Progres sesi ini telah direset untuk siswa aktif.";
    });
    card.querySelectorAll("textarea[data-field]").forEach((field) => field.addEventListener("input", () => save(card)));
  });
})();
</script>
</section>
</main></div></body></html>`;
  fs.writeFileSync(htmlPath, html, "utf8");

  // The chapter preview above remains useful for whole-chapter review. The
  // delivery contract is one independently addressable HTML artifact per
  // online session, so also emit one file for every canonical O1/O2/O3 row.
  const sessionOutputDir = path.join(chapterDir, "outputs/student-html/sessions");
  fs.mkdirSync(sessionOutputDir, { recursive: true });
  for (const entry of fs.readdirSync(sessionOutputDir, { withFileTypes: true })) {
    if (entry.isFile() && entry.name.endsWith(".html")) fs.unlinkSync(path.join(sessionOutputDir, entry.name));
  }
  const sessionIndex = [];
  for (const entry of sessionCardEntries) {
    let sessionHtml = html
      .replace(sessionCards, entry.html)
      .replace(`<title>${escapeHtml(studentTitle)} | CADAS Preview</title>`,
        `<title>${escapeHtml(studentTitle)} — ${entry.sessionId} | CADAS</title>`)
      .replace('<meta name="color-scheme" content="light">',
        '<meta name="color-scheme" content="light"><meta name="cadas-session-id" content="' + escapeHtml(entry.sessionId) + '">')
      .replace(`<p class="meta">${onlineRows.length} sesi online · ${manualRows.length} sesi manual</p>`,
        `<p class="meta">Sesi online ${entry.sessionId} · satu pengalaman belajar terpadu.</p>`)
      .replaceAll('src="./media/', 'src="../media/');
    if (entry.sessionId !== onlineRows[0]?.[0] && animatedExperience) {
      sessionHtml = sessionHtml.replace(animatedExperience, "");
    }
    const focusedLearningText = sessionLearningTextFor(code, entry.sessionId, learningText);
    const fullMaterial = '<pre class="material">' + escapeHtml(learningText || "Bagian materi inti belum ditemukan.") + '</pre>';
    const focusedMaterial = '<pre class="material">' + escapeHtml(focusedLearningText) + '</pre>';
    if (!sessionHtml.includes(fullMaterial)) {
      throw new Error(code + "/" + entry.sessionId + ": complete material panel not found for safe session-specific replacement");
    }
    sessionHtml = sessionHtml.replace(fullMaterial, focusedMaterial);
    const fileName = entry.sessionId + ".html";
    fs.writeFileSync(path.join(sessionOutputDir, fileName), sessionHtml, "utf8");
    sessionIndex.push({ chapterCode: code, sessionId: entry.sessionId, path: "sessions/" + fileName });
  }
  fs.writeFileSync(path.join(chapterDir, "outputs/student-html/session-index.json"),
    JSON.stringify({ chapterCode: code, count: sessionIndex.length, sessions: sessionIndex }, null, 2) + String.fromCharCode(10));
  console.log(`Built DRAFT chapter preview ${htmlPath} and ${sessionIndex.length} standalone session HTML files`);
}
