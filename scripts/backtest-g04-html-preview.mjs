import fs from "node:fs";
import path from "node:path";

const root = path.resolve("production/chapters/mathematics/sd");
const studentMap = fs.readFileSync(path.resolve("production/chapters/mathematics/sd/g04-shared/G04-SESSION-STUDENT-DELIVERY-MAP.md"), "utf8");
const safeRows = studentMap.split("\n").filter((line) => /^\| M\d{2}-C\d-O[123] \|/.test(line));
const failures = [];
let totalOnline = 0;
const generatorSource = fs.readFileSync(path.resolve("scripts/build-g04-student-html.mjs"), "utf8");
const generatorUsesStudentMapOnly = () =>
  generatorSource.includes("G04-SESSION-STUDENT-DELIVERY-MAP.md")
  && !generatorSource.includes("G04-SESSION-DELIVERY-MAP.md");

for (let index = 1; index <= 9; index += 1) {
  const code = "G04-M" + String(index).padStart(2, "0");
  const dir = path.join(root, code.toLowerCase());
  const htmlPath = path.join(dir, "outputs/student-html/index.html");
  const raw = fs.readFileSync(path.join(dir, "raw-materials.md"), "utf8");
  const theme = fs.readFileSync(path.join(dir, "thematic-concept.md"), "utf8");
  const html = fs.readFileSync(htmlPath, "utf8");
  if (code === "G04-M01") {
    const forbiddenStudentLeaks = [
      "delapan ribu tujuh puluh", "sembilan ribu lima",
      "7.000 + 300 + 4", "7.900, karena digit puluhan",
      "Rak buku kelas memiliki beberapa tingkat",
      "enam ribu tiga ratus tujuh", "lima ribu tiga ratus delapan",
      "Mapping CADAS menempatkan materi ini",
      "Sumber buku Matematika untuk SD/MI Kelas IV",
      "bagian E–I pada buku",
      "Pembulatan ke puluhan/ratusan terdekat dalam dossier ini",
      "aplikasi kontekstual yang ditulis CADAS",
      "kompetensi pembulatan formal yang dinyatakan tersendiri dalam CP"
    ];
    for (const secret of forbiddenStudentLeaks) {
      if (html.toLocaleLowerCase("id").includes(secret.toLocaleLowerCase("id"))) {
        failures.push("G04-M01: teacher/example answer leaked into student HTML: " + secret);
      }
    }
    // Verify the QA-only source boundary and compare only specific teacher-answer phrases.
    const teacherOnlyMarker = "**Item terbuka untuk Teacher Test";
    const teacherOnlyStart = raw.indexOf(teacherOnlyMarker);
    const sectionThreeMatch = raw.slice(teacherOnlyStart).match(/\n## 3\./);
    const sectionThreeStart = sectionThreeMatch ? teacherOnlyStart + sectionThreeMatch.index : -1;
    if (teacherOnlyStart < 0 || sectionThreeStart < 0) {
      failures.push("G04-M01: teacher-only boundary marker/section end missing; student HTML build must fail closed");
    } else {
      const teacherOnlyBlock = raw.slice(teacherOnlyStart, sectionThreeStart);
      for (const phrase of [
        "Item terbuka untuk Teacher Test",
        "Contoh kerja tambahan untuk latihan dan regresi aritmetika",
        "Membaca 8.070:",
        "Pembulatan 7.940 ke ratusan terdekat: 7.900",
        "Keamanan materi guru",
        "Tidak ada satu angka kunci universal"
      ]) {
        if (html.toLocaleLowerCase("id").includes(phrase.toLocaleLowerCase("id"))) {
          failures.push("G04-M01: teacher-only source text leaked into student HTML: " + phrase);
        }
      }
      const teacherBullets = teacherOnlyBlock.split("\n")
        .filter((line) => /^- /.test(line))
        .map((line) => line.replace(/^- /, "").trim());
      if (teacherBullets.length !== 8) {
        failures.push("G04-M01: expected eight QA teacher regression bullets, found " + teacherBullets.length);
      }
      for (const bullet of teacherBullets) {
        if (html.toLocaleLowerCase("id").includes(bullet.toLocaleLowerCase("id"))) {
          failures.push("G04-M01: complete teacher-only regression bullet leaked into student HTML: " + bullet);
        }
      }
      const answerPhrases = [
        "delapan ribu tujuh puluh",
        "digit 6 berada pada puluhan, sehingga nilainya 60",
        "5.308 < 5.380",
        "sembilan ribu lima",
        "7.000 + 300 + 4",
        "7.940 ke ratusan terdekat: 7.900",
        "tujuh ribu empat puluh",
        "6.307 < 6.370"
      ];
      for (const answer of answerPhrases) {
        if (html.toLocaleLowerCase("id").includes(answer.toLocaleLowerCase("id"))) {
          failures.push("G04-M01: QA teacher answer phrase leaked into student HTML: " + answer);
        }
      }
    }
        const requiredTenThousandBoundary = ["Batas 10.000", "PULUH RIBUAN", "1 × 10.000 + 0 × 1.000 + 0 × 100 + 0 × 10 + 0 × 1", "puluh ribuan"];
    for (const evidence of requiredTenThousandBoundary) {
      if (!html.toLocaleLowerCase("id").includes(evidence.toLocaleLowerCase("id"))) failures.push("G04-M01: inclusive 10,000 student boundary missing: " + evidence);
    }
    if ((html.match(/class="numeria-rack"/g) || []).length < 5) failures.push("G04-M01: interactive place-value scanner must render five positions including puluh ribuan");
    if (/kode empat digit sampai sepuluh ribu/i.test(html)) failures.push("G04-M01: legacy four-digit upper-bound wording remains in student HTML");
    const requiredFreshPrompts = [
      "Tuliskan cara membaca 6.004.",
      "Tuliskan cara membaca 6.080.",
      "Arsip kota mencatat 8.006 dokumen.",
      "Tentukan nilai digit 8 pada 2.083.",
      "Tentukan nilai tempat dan nilai digit angka 5 pada 4.052.",
      "Sebuah gudang mencatat 3.860 paket.",
      "Uraikan 5.040 menurut nilai tempat",
      "Urutkan 2.604, 2.640, dan 2.046",
      "Gudang mencatat 3.480 paket."
    ];
    for (const prompt of requiredFreshPrompts) {
      if (!html.includes(prompt)) failures.push("G04-M01: fresh student prompt missing: " + prompt);
    }
    for (const internalId of ["H-G04-M01-C1-O1:", "H-G04-M01-C1-O2:", "H-G04-M01-C1-O3:", "G04-M01-D01", "G04-M01-D02", "G04-M01-T04"]) {
      if (html.includes(internalId)) failures.push("G04-M01: internal authoring identifier is visible in student HTML: " + internalId);
    }
    if (!html.includes("6.004 dibaca enam ribu empat") || !html.includes("dua nol menjaga posisi ratusan dan puluhan")) failures.push("G04-M01: O1 guided feedback does not match the 6.004 reading task");
    const studentEstimateExplanation = "Estimasi membantu kita memperkirakan banyak benda saat jumlah tepat belum diketahui.";
    if (!html.includes(studentEstimateExplanation)) failures.push("G04-M01: student estimation explanation is missing after editorial source-note filtering");
    for (const internalPhrase of [
      "Mapping CADAS menempatkan materi ini",
      "bukan kutipan, subbab formal Buku Siswa",
      "kompetensi pembulatan formal yang dinyatakan tersendiri dalam CP",
      "Status metadata:"
    ]) {
      if (html.toLocaleLowerCase("id").includes(internalPhrase.toLocaleLowerCase("id"))) {
        failures.push("G04-M01: internal curriculum/editorial text leaked into student HTML: " + internalPhrase);
      }
    }

    if (!html.includes("Angka 5 berada pada posisi puluhan, sehingga nilainya 50")) failures.push("G04-M01: O2 guided feedback must match digit 5 in 4.052");
    if (!html.includes("Jarak ke 3.800 = 60; ke 3.900 = 40") || !html.includes("3.860 dibulatkan menjadi 3.900")) failures.push("G04-M01: O3 guided feedback must solve the fresh 3.860 example");
    if (html.includes("jadi 3.500") || html.includes("jarak 80 ke 3.400 dan jarak 20 ke 3.500")) failures.push("G04-M01: O3 guided feedback leaks the 3.480 transfer answer");
    if (!html.includes('data-position-count="4"') || !html.includes('data-place-position="ten-thousands" hidden') || !html.includes('item.digits.length === 5')) failures.push("G04-M01: scanner must hide the ten-thousands place until 10.000 is selected");
    if (!html.includes('digits:["3","2","8","6"]') || !html.includes('digits:["7","0","0","3"]')) failures.push("G04-M01: four-digit scanner examples must not use a leading zero in the ten-thousands position");
  }
  // Verify the protected boundary for every chapter, not only M01.
  const learningStart = raw.search(/^## 2\./m);
  const nextSectionRelative = learningStart >= 0 ? raw.slice(learningStart + 1).search(/^## 3\./m) : -1;
  const learningSection = learningStart >= 0
    ? raw.slice(learningStart, nextSectionRelative >= 0 ? learningStart + 1 + nextSectionRelative : raw.length)
    : "";
  const protectedMarker = "**Keamanan materi guru:**";
  const protectedIndex = learningSection.indexOf(protectedMarker);
  if (protectedIndex < 0 || learningSection.indexOf(protectedMarker, protectedIndex + protectedMarker.length) >= 0) {
    failures.push(code + ": teacher-only boundary missing or ambiguous in source");
  }
  for (const forbidden of [
    "Keamanan materi guru",
    "kunci dan rubrik hanya untuk area privat guru",
    "Item terbuka untuk Teacher Test",
    "Contoh kerja tambahan untuk latihan dan regresi aritmetika"
  ]) {
    if (html.toLocaleLowerCase("id").includes(forbidden.toLocaleLowerCase("id"))) {
      failures.push(code + ": teacher-only content leaked into student HTML: " + forbidden);
    }
  }
  const marker = "## Canonical session map — authoritative 48-session allocation";
  const start = raw.indexOf(marker);
  if (start < 0) { failures.push(code + ": missing canonical raw session map"); continue; }
  const rows = raw.slice(start + marker.length).split("\n").filter((line) => /^\| M\d{2}-C\d-(?:O[123]|MANUAL) \|/.test(line));
  const online = rows.filter((line) => line.split("|")[2]?.trim().startsWith("Online"));
  const manual = rows.filter((line) => line.split("|")[2]?.trim().startsWith("Manual"));
  totalOnline += online.length;
  const expectedOnline = index === 2 || index === 3 || index === 5 ? 6 : 3;
  const expectedManual = index === 2 || index === 3 || index === 5 ? 2 : 1;
  if (online.length !== expectedOnline) failures.push(code + ": expected " + expectedOnline + " online sessions; found " + online.length);
  if (manual.length !== expectedManual) failures.push(code + ": expected " + expectedManual + " manual sessions; found " + manual.length);

  const title = theme.match(/^\s*-\s*\*\*Judul siswa:\*\*\s+\*\*(.+?)\*\*/m)?.[1]?.trim();
  const premise = theme.match(/^- \*\*Premis:\*\*\s*(.+)$/m)?.[1]?.trim();
  const learningPromise = theme.match(/^- \*\*Janji belajar:\*\*\s*(.+)$/m)?.[1]?.trim();
  if (!html.includes("DRAFT PREVIEW — NOT FOR STUDENT RELEASE")) failures.push(code + ": missing draft/release hold banner");
  if (title && !html.includes(title)) failures.push(code + ": student title not derived from thematic concept");
  if (premise && !html.includes(premise)) failures.push(code + ": thematic premise missing from student HTML");
  if (learningPromise && !html.includes(learningPromise)) failures.push(code + ": thematic learning promise missing from student HTML");
  const features = [
    "<video", "lesson-video", "localStorage", "postMessage", "hint-button",
    "submit-response", "reset-session",
    'new URLSearchParams(location.search).get("preview") === "1"',
    'data-field="guided"', 'data-field="independent"', 'data-field="transfer"',
  ];
  for (const feature of features) if (!html.includes(feature)) failures.push(code + ": integrated player missing " + feature);
  if (!html.includes("Aset video final belum tersedia") || !html.includes("Siswa dapat mempelajari materi interaktif sebagai fallback") || !html.includes("Video belum tersedia — lanjutkan dengan materi interaktif")) failures.push(code + ": missing honest video-asset fallback and student continuation path");
    if (code === "G04-M01") {
    // Privacy must be tested at the data boundary, not by searching for bare
    // answer strings. Short values such as "80" are valid instructional content
    // (M01-O2 feedback explicitly teaches that the digit 8 is worth 80).
    const studentRows = studentMap.split("\n").filter((line) => /^\| M01-C1-O[123] \|/.test(line));
    if (studentRows.length !== 3) failures.push("G04-M01: expected three student-safe delivery rows for privacy fixture, found " + studentRows.length);
    const studentHeader = studentMap.split("\n").find((line) => line.startsWith("| Session ID |")) ?? "";
    if (/Independent answer key|Transfer answer key|Teacher key|Kunci guru/i.test(studentHeader)) {
      failures.push("G04-M01: student-safe map schema contains teacher answer-key columns");
    }
    if (!generatorUsesStudentMapOnly()) {
      failures.push("G04-M01: student HTML builder is not isolated from the teacher master map");
    }
    for (const forbidden of ["data-answer-key", "data-correct-answer", "teacherAnswerKey", "transferAnswerKey", "independentAnswerKey"]) {
      if (html.includes(forbidden)) failures.push("G04-M01: private answer-key field serialized into student HTML: " + forbidden);
    }
    for (const feature of ['data-numeria-scene="G04-M01"', "Aktifkan Scanner Nilai Tempat!", "RIBUAN", "RATUSAN", "PULUHAN", "SATUAN", "7.003", "Tepat! 5.380 lebih besar", "prefers-reduced-motion"]) {
      if (!html.includes(feature)) failures.push(code + ": animated learning scene missing " + feature);
    }
    if (!html.includes('data-compare-choice="5380"') || !html.includes('data-number="7003"')) failures.push(code + ": interactive place-value/compare controls missing");
  } else if (html.includes('data-numeria-scene="G04-M01"')) {
    failures.push(code + ": M01-specific animation leaked into another chapter");
  }
  if (html.includes("Teacher Clinic")) failures.push(code + ": manual teacher clinic leaked into student HTML");

  for (const line of online) {
    const cells = line.split("|").slice(1, -1).map((cell) => cell.trim());
    const sessionId = cells[0];
    const videoPlan = cells[3];
    const htmlTask = cells[4];
    const safeLine = safeRows.find((candidate) => candidate.startsWith("| " + sessionId + " |"));
    if (!safeLine) { failures.push(code + ": student-safe map missing " + sessionId); continue; }
    const safe = safeLine.split("|").slice(1, -1).map((cell) => cell.trim());
    const videoId = safe[2];
    const guidedId = safe[3];
    if (!videoPlan.includes(videoId) || !htmlTask.includes(guidedId)) failures.push(sessionId + ": raw video/task IDs mismatch student-safe map");
    for (const value of [sessionId, videoId, safe[4], safe[5], safe[6], safe[7]]) {
      if (value && !html.includes(value)) failures.push(sessionId + ": HTML missing source-derived field " + value.slice(0, 80));
    }
    if (html.includes(guidedId)) failures.push(sessionId + ": internal guided-task ID must not be visible in learner HTML");
    if (!html.includes("./media/" + videoId + ".mp4")) failures.push(sessionId + ": missing embedded video source slot");
    const hintParts = safe[8].match(/H[123]:\s*(.*?)(?=\s*H[123]:|\s*Feedback:|$)/g) || [];
    for (const hint of hintParts) { const text = hint.replace(/^H[123]:\s*/, "").trim(); if (text && !html.includes(text)) failures.push(sessionId + ": missing staged hint " + text.slice(0, 60)); }
    const feedback = safe[8].split("Feedback:")[1]?.trim();
    if (feedback && !html.includes(feedback)) failures.push(sessionId + ": missing explanatory feedback");
  }
  for (const line of manual) {
    const sessionId = line.split("|")[1]?.trim();
    if (html.includes(sessionId)) failures.push(code + ": manual session " + sessionId + " must not appear in student HTML");
  }
  if (!html.includes("Progres dimuat") || !html.includes("Reset hanya progres sesi")) failures.push(code + ": learner-specific save/resume/reset contract missing");
}
if (totalOnline !== 36) failures.push("expected 36 online sessions in integrated HTML, found " + totalOnline);
if (safeRows.length !== 36) failures.push("expected 36 student-safe map rows, found " + safeRows.length);

// Stronger M01 answer-boundary sentinel: derive private answer material from
// the teacher-only QA block and the draft answer-key table, then scan the entire
// serialized HTML (including hidden nodes, attributes and inline script data).
// Short mathematical tokens are intentionally excluded because they are valid
// instructional content and create false positives (e.g. "50", "<", "3.500").
{
  const rawM01 = fs.readFileSync(path.join(root, "g04-m01/raw-materials.md"), "utf8");
  const htmlM01 = fs.readFileSync(path.join(root, "g04-m01/outputs/student-html/index.html"), "utf8");
  const normalize = (value) => String(value).normalize("NFKC").toLocaleLowerCase("id")
    .replace(/<[^>]*>/g, " ").replace(/&(?:nbsp|amp|lt|gt|quot);/g, " ")
    .replace(/\\s+/g, " ").trim();
  const privateCandidates = [];
  const teacherMarker = "**Item terbuka untuk Teacher Test";
  const teacherStart = rawM01.indexOf(teacherMarker);
  const teacherEnd = teacherStart >= 0 ? rawM01.indexOf("\\n## 3.", teacherStart) : -1;
  if (teacherStart < 0 || teacherEnd < 0) {
    failures.push("G04-M01: answer-boundary sentinel cannot locate the teacher-only source block");
  } else {
    const teacherBlock = rawM01.slice(teacherStart, teacherEnd);
    for (const line of teacherBlock.split("\\n")) {
      const candidate = line.replace(/^\\s*-\\s*/, "").replace(/^\\*\\*|\\*\\*$/g, "").trim();
      if (candidate.length >= 18) privateCandidates.push(candidate);
    }
  }
  const keySectionStart = rawM01.indexOf("## 4. Contoh latihan draft");
  const keySectionEnd = keySectionStart >= 0 ? rawM01.indexOf("\\n## 5.", keySectionStart) : -1;
  if (keySectionStart < 0 || keySectionEnd < 0) {
    failures.push("G04-M01: answer-boundary sentinel cannot locate the draft answer-key table");
  } else {
    const keyRows = rawM01.slice(keySectionStart, keySectionEnd).split("\\n")
      .filter((line) => /^\\| G04-M01-/.test(line));
    for (const line of keyRows) {
      const cells = line.split("|").slice(1, -1).map((cell) => cell.trim());
      const key = cells[3] ?? "";
      if (key.length >= 12) privateCandidates.push(key);
    }
  }
  const htmlNormalized = normalize(htmlM01);
  const approvedGuidedFeedback = [
    "6.004 dibaca enam ribu empat",
    "Angka 5 berada pada posisi puluhan, sehingga nilainya 50",
    "Jarak ke 3.800 = 60; ke 3.900 = 40",
    "3.860 dibulatkan menjadi 3.900"
  ].map(normalize);
  const seen = new Set();
  for (const candidate of privateCandidates) {
    const normalized = normalize(candidate);
    if (normalized.length < 18 || seen.has(normalized)) continue;
    seen.add(normalized);
    if (approvedGuidedFeedback.some((allowed) => allowed && normalized.includes(allowed))) continue;
    if (htmlNormalized.includes(normalized)) {
      failures.push("G04-M01: private teacher answer/key corpus leaked into serialized student HTML: " + candidate.slice(0, 100));
    }
  }
  if (seen.size < 8) failures.push("G04-M01: answer-boundary sentinel extracted too few private answer fixtures (" + seen.size + ")");
}
if (failures.length) {
  console.error("G04 integrated HTML backtest FAILED:");
  for (const failure of failures) console.error("- " + failure);
  process.exit(1);
}
console.log("G04 integrated HTML backtest PASS: 9 chapter players, 36 embedded video slots, guided/independent/transfer responses, staged hints, local save/resume and active-learner session reset.");
console.log("RELEASE HOLD: MP4 assets, measured audio/captions, visual QA, external audit, and human academic approval remain separate gates.");
