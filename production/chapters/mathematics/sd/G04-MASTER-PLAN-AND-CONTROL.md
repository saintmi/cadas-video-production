# G04 MASTER PLAN & PRODUCTION CONTROL
## Matematika Reguler SD Kelas 4 — Kota Numeria
**Single operational guide from source audit to 9 chapter-level HTML players containing 36 addressable online sessions**

- Repository: `saintmi/cadas-video-production`
- Scope: G04-M01 through G04-M09 only; Mathematics Regular, SD Grade 4.
- Current control status: `ACTIVE_PLAN / HTML_CANDIDATE_NOT_RELEASED`
- Baseline checked: 2026-12-19.
- Owner decision authority: CADAS owner; academic approval remains a separate evidence-backed gate.
- This guide is the single operational entry point and progress-control surface for G04. It does **not** duplicate or replace chapter academic source files or the canonical session map.

> **Non-negotiable:** Every work session must update this document's Progress Ledger and the affected checklist rows in the same change/PR. Never mark a task complete from intention, generated file presence, CI alone, or a verbal assertion. Completion requires a reproducible evidence pointer.

---


## 0.0 Operational front door — mandatory entry point and control contract

**This file is the only operational entry point for G04.** Every G04 production, audit, correction, regeneration, QA, packaging, and app-handoff task starts here and returns here for status/evidence closure. No second G04 roadmap, master checklist, production tracker, or competing progress ledger may be created.

This rule is deliberately distinct from academic source authority: this master plan controls *where work starts, who/what is authoritative, what order work follows, what is blocked, and what evidence closes a task*. It does not rewrite or duplicate the underlying academic source material. The canonical files named in section 1 remain the sole authorities for their specific domains. If any of them conflicts with this plan, stop the affected work, record a discrepancy here, and resolve it at the correct source before generation.

### Entry protocol — required for every G04 task
1. Open this master plan first; read sections 0, 1, the relevant chapter/session rows, current blockers, and the latest Progress Ledger entry.
2. Read the exact canonical source files listed in section 1 for the affected work. Do not rely on generated HTML, video, old PR descriptions, chat summaries, or historical H01–H03 tables as source authority.
3. Confirm repository, branch, PR, base/head SHA, working tree and current CI. Do not write to main directly; use the repository's approved PR and branch policy.
4. Record the affected IDs (chapter, cycle, session, item, media, HTML and package) before editing.
5. Change the owning canonical source first. Update dependent source records only where their defined responsibility requires it. Never patch generated output to hide a source defect.
6. Rebuild only affected outputs, mark all dependent outputs stale until rebuilt, and run the required chapter plus cross-chapter regression.
7. Update the checklist rows and Progress Ledger in the same PR/change. Every PASS needs a current evidence pointer, commit/run identifier, and the exact scope tested.
8. End with a concise status: completed with evidence, still blocked, or not run. Do not use final, ready, complete, or approved as synonyms for a passing build.

### Authority and change rules
- Curriculum allocation/scope/prerequisites: change the cross-grade session-planning source first; then reconcile G04 architecture, chapter references, raw materials, thematic concept, delivery map and outputs as affected.
- Official reference interpretation / page / curriculum crosswalk: change the chapter references.md; then reconcile academic content and affected downstream assets.
- Mathematical concept, worked example, item, answer, hint, feedback, misconception or boundary: change the chapter raw-materials.md (and restricted teacher/QA source when applicable); then reconcile the student-safe delivery map, theme/video/HTML and tests.
- Story, character, district, visual grammar, mission, scene or learning interaction: change the chapter thematic-concept.md; do not change mathematical conditions there.
- Session IDs, student-safe prompt, hint, feedback, independent/transfer task, workload or teacher follow-up: change the one canonical G04-SESSION-STUDENT-DELIVERY-MAP.md only after verifying the academic source; synchronize relevant raw/theme records.
- Player/runtime contract: change G04-HTML-VIDEO-PLAYER.md and implementation/tests together; this master plan records the approved output contract and its evidence.
- Operational sequence, status, blocker, decision, owner gate or evidence pointer: change this master plan.
- Generated media/HTML/package: derived artifacts only; never authoritative over source files.

### Definition of operationally closed
A checklist row is CLOSED only when (a) the owning source is identified and pinned, (b) all dependent records/outputs are reconciled, (c) the stated test was actually run on the current commit, (d) its result and scope are linked, and (e) no unresolved P0/P1 remains for that scope. File exists, CI green, reviewed once, or generated alone is not closure.

### Known contract discrepancy — must be resolved before candidate-ready
**Documentation decision (2026-12-19):** the canonical production output is **9 chapter-level HTML player containers**, one at `g04-mXX/outputs/student-html/index.html` for each chapter M01–M09. Each container must expose its three online sessions as separately addressable session experiences, yielding **36 addressable online sessions**, not 36 physical HTML files. The 12 manual clinics remain outside student HTML. This resolves the wording conflict between the master plan and the existing player contract at the documentation level. It does **not** yet prove that the current builder implements all 36 session routes/states, that a complete manifest exists, or that the CADAS app ingests the chapter container correctly. Those implementation and app-ingest checks remain P1 / HOLD. Required evidence before candidate-ready: inspect the builder and its tests; verify all nine output paths and all 36 session IDs are reachable; pin the manifest schema and asset paths; inspect the CADAS app ingest unit and backward compatibility; record output hashes and test runs. Do not report 36 physical HTML files.

### Historical material rule
Chapter thematic concepts contain older H01–H03 draft tables and proposal text. Their explicit canonical addenda and the shared session architecture/delivery map supersede those historical drafts. Producers must use the 48-session IDs (36 online + 12 manual), not infer final allocation from H01–H03 labels. If a historical paragraph conflicts with a later explicit canonical addendum, treat the historical paragraph as superseded and record/repair it in a source-cleanup pass; do not copy it into new prompts.

# 0. Mission and definition of done

Deliver **9 complete, student-safe, chapter-level HTML player containers** exposing **36 individually addressable integrated online learning sessions** for G04, derived from the approved source chain, automatically backtested, and packaged with deterministic provenance. Only after the G04 production candidate meets its gates may it be ingested/trialled in `saintmi/cadas-cara-cerdas`. G04 is not considered released merely because its HTML files exist or a CI run passes.

## 0.1 Two distinct finish lines

### Finish line A — Production-complete HTML candidate
All 9 chapter-level HTML player containers exist and expose the 36 online sessions with distinct session identity/state; all 12 manual clinics have teacher-facing delivery evidence/instructions (not a student HTML requirement); source traceability and privacy checks pass; complete automated backtests, HTML player tests, accessibility checks, manifests/hashes/provenance and a reproducible package exist. The production output may be labelled `HTML_CANDIDATE_READY_FOR_APP_TRIAL`, not released.

### Finish line B — Authorized use in CADAS application
The candidate from Finish line A is ingested into the existing CADAS app through the documented, safe ingest path; storage/access/privacy checks pass; teacher and student trial evidence exists; issues are corrected and retested; owner records the decision to authorize use. Deployment/release must follow the existing application release controls. No production deployment, public publication, or automatic Full Release is authorized by this plan.

## 0.2 Definition of a complete integrated HTML session

Each online session is one separately addressable student-safe learning experience inside its chapter-level HTML player container, with:
1. Session identity, chapter/cycle/role and source revision.
2. Student-facing objective and age-appropriate concept explanation appropriate to O1/O2/O3 role.
3. Required session-specific video segment embedded where its source contract specifies; graceful learning path if video cannot play.
4. Guided learning task, immediate response capture, staged hints and explanatory feedback.
5. Independent item(s) and a distinct transfer item/task; never expose teacher keys/rubrics.
6. Local progress/resume behavior and robust completion evidence according to the player contract.
7. Keyboard/touch accessible controls, visible focus, readable contrast, captions/transcript, text alternatives for diagrams and reduced-motion handling.
8. Student-safe data handling: no privileged keys, private answer sets, teacher rubrics, secret tokens, or unnecessary personal data.
9. Clear completion state that cannot be falsely awarded by merely starting or watching a video.
10. Build manifest and provenance: chapter/session IDs, canonical source hashes/revisions, generator version, asset references, output hash, QA result and timestamp.

A chapter-level HTML container or an individual session view is not complete merely because it renders. It must pass academic-content, instructional, functional, security, accessibility, media, and provenance tests.



## 0.4 Kebijakan metode G04 dan integrasi pendekatan GASING

Bagian ini mengikat semua klaim Cara Cepat CADAS dan teknik GASING pada G04. Teknik GASING hanya diadopsi bila memperkuat konsep dalam raw materials G04, sesuai usia, dapat dijelaskan, dan tidak menambah beban sesi. Teknik yang diadaptasi disebut **teknik fondasional terinspirasi GASING**, bukan klaim bahwa CADAS mengajarkan metode resmi/tersertifikasi GASING atau teknik tersebut terbukti lebih cepat untuk semua siswa.

**Keputusan:** terapkan konkret → visual → simbolik → latihan mental; ikatan bilangan 10; uraian nilai tempat; serta model kelompok/array untuk perkalian. Teknik disisipkan dalam video pada sesi yang mengajarkan konsep terkait, dijelaskan rinci, lalu langsung diterapkan dalam latihan terpandu di video yang sama. HTML melanjutkan latihan interaktif, feedback, hint, remediasi, latihan mandiri dan transfer. Tidak ada sesi, siklus, klinik, atau alokasi waktu baru.

**Batas klaim:** belum ada Cara Cepat CADAS berstatus APPROVED untuk G04. Kompensasi M02 dan pemindaian pasangan faktor M04 tetap `CANDIDATE_NOT_APPROVED`. Cara standar dan alasan matematis tetap wajib.

### 0.4.1 Matriks keputusan per bab

| Bab | Keputusan |
|---|---|
| M01 | Perkuat nilai tempat dan uraian bilangan; bandingkan dari digit paling kiri. Fondasi konsep, bukan shortcut. |
| M02 | Adopsi ikatan bilangan 10 (make-ten/split-and-bridge) dan uraian nilai tempat. Kompensasi dekat puluhan/ratusan tetap kandidat setelah cara standar. |
| M03 | Adopsi kelompok sama banyak/array dan uraian perkalian menurut nilai tempat hanya pada rentang raw materials. Hubungan kali-bagi dan makna sisa tetap fokus. |
| M04 | Pasangan faktor boleh divisualkan sebagai pencarian terstruktur, tetapi kandidat efisiensi belum disahkan. Pola menggunakan selisih tetap dan verifikasi semua suku. Tanpa akar kuadrat atau bilangan negatif. |
| M05 | Tidak menambah shortcut; gunakan keseluruhan sama, partisi sama besar, strip/grid dan pecahan senilai. |
| M06 | Tidak ada shortcut konversi; gunakan benda, alat ukur, pembandingan langsung dan satuan acuan. |
| M07 | Tidak ada shortcut; gunakan manipulasi/komposisi bentuk datar dan klasifikasi sifat sesuai sumber. |
| M08 | Tidak ada shortcut; baca judul, label, satuan, legenda, skala, data, lalu simpulkan sebatas bukti. |
| M09 | Tidak ada trik universal; pilih dan jelaskan strategi dari M01–M08, lalu periksa kewajaran. |

### 0.4.2 Teknik fondasional: ikatan bilangan 10 (M02)

- Bangun pasangan pelengkap 10 dengan benda/kartu/ubin Numeria: 1+9, 2+8, 3+7, 4+6, 5+5.
- Contoh: `8 + 7 = 8 + (2 + 5) = (8 + 2) + 5 = 10 + 5 = 15`.
- Penerapan dua digit sesuai cakupan: `27 + 8 = 27 + (3 + 5) = 30 + 5 = 35`.
- Metafora: kristal/ubin mengisi peti berkapasitas 10; sisa masuk peti berikutnya. Visual harus menjaga jumlah total.
- Non-contoh: `8+7=10+7` salah; 2 dari 7 dipakai untuk melengkapi 8 sehingga sisa hanya 5.
- Di video, pause setelah pemecahan bilangan: minta siswa menjelaskan bagian yang dipindah untuk mencapai 10 dan sisanya. Respons yang direkam/dinilai dilakukan melalui HTML.
- HTML menggunakan item/konteks berbeda dari contoh video.

### 0.4.3 Teknik fondasional: uraian nilai tempat (M01/M02)

- Uraikan ratusan, puluhan dan satuan; gunakan tabel/ubin nilai tempat dan regrouping jika perlu.
- Contoh: `248 + 135 = (200+100) + (40+30) + (8+5) = 300+70+13 = 383`. Jelaskan 13 satuan dapat dikelompokkan menjadi 1 puluhan + 3 satuan.
- Contoh pengurangan: `402 − 178 = 402 − 100 − 70 − 8 = 224`, dengan garis bilangan/kelompok nilai tempat. Jika penguraian belum dipahami, ajarkan regrouping standar terlebih dahulu.
- M01 memakai uraian untuk membaca/menyusun angka dan membandingkan dari kiri.
- Non-contoh: menjumlahkan digit tanpa mempertahankan nilai tempat. Checkpoint meminta siswa menyebut nilai digit/kelompok; HTML memakai bilangan baru.

### 0.4.4 Teknik fondasional: kelompok sama banyak dan array (M03)

- Mulai dengan benda/kelompok di Gudang Numeria, lanjutkan array, kemudian ekspresi perkalian.
- Contoh `23 × 4 = (20 × 4) + (3 × 4) = 80 + 12 = 92` hanya boleh digunakan bila faktor tersebut berada dalam raw materials; jika tidak, ganti dengan contoh yang diizinkan.
- Hubungkan jumlah kelompok, isi kelompok, baris/kolom array dan hasil.
- Perlihatkan pembagian sebagai berbagi rata (partitif) dan membentuk kelompok berukuran tetap (quotitif); hubungkan perkalian balik dan interpretasi sisa.
- Jangan memasukkan 12×23 atau perkalian dua digit × dua digit sebagai target siswa kecuali eksplisit ada di sumber G04.
- Checkpoint video meminta siswa memilih model dan menjelaskan arti angka; HTML memakai array/cerita baru.

### 0.4.5 Kandidat yang tetap belum disahkan

**M02 kompensasi — `CANDIDATE_NOT_APPROVED`:** `199+36=200+36−1=235`; `602−298=602−300+2=304`. Ajarkan cara standar dahulu; jelaskan koreksi dan non-contoh lupa koreksi. HTML memakai item lain: `298+47=345`, `701−398=303`. Jangan klaim resmi atau terbukti lebih cepat.

**M04 pemindaian pasangan faktor — `CANDIDATE_NOT_APPROVED`:** 24: `1×24`, `2×12`, `3×8`, `4×6`; tanpa akar kuadrat. Kasus batas: 36 (6×6 sekali), prima 17/97, dan 1. Pola selisih tetap (+3 pada 5,8,11,14; −4 pada 20,16,12,8) bukan shortcut. Jangan gunakan faktor untuk menebak pola yang tidak ditentukan.

### 0.4.6 Format video, latihan terpandu pada video yang sama, dan handoff HTML

1. **O1 — ajarkan rinci:** misi Numeria singkat → tujuan → konsep konkret → visual → simbol → cara standar → teknik yang sesuai dengan langkah dan alasan → syarat/batas/non-contoh.
2. **Latihan video O1 yang sama:** sesudah demonstrasi, tampilkan soal baru langkah demi langkah; beri jeda agar siswa mencoba, lalu tampilkan penalaran dan pembahasan. Catat scene/cue stabil. Respons yang perlu direkam/dinilai dilakukan melalui HTML.
3. **O2 — praktik terpandu:** ingatkan langkah inti, berikan satu soal pemantik, lalu cue ke checkpoint HTML. Jangan mengulang kuliah O1.
4. **O3 — penerapan/transfer:** masalah Numeria membutuhkan pemilihan strategi, alasan dan pemeriksaan; HTML memakai angka/konteks berbeda.
5. **HTML:** latihan guided → independent → transfer, feedback penjelas, tiga hint bertingkat (konsep, langkah, scaffolding), remediasi dan penyimpanan progres.
6. **Ritme:** tidak menambah 12 siklus, 36 sesi online, 12 klinik manual, durasi atau beban tugas. Latihan terpandu video adalah bagian sesi yang sama.

Urutan visual: Kota Numeria/misi → benda/ubin/kartu → diagram → simbol → cara standar → teknik fondasional → contoh terpandu + jeda mencoba → kesalahan umum/batas → cue HTML → rangkuman. Pertahankan karakter, lokasi, istilah, warna dan alur deck yang ada.

### 0.4.7 Manifest dan kriteria penerimaan

Catat `strategy_id`, `adoption_type` (`FOUNDATIONAL_GASING_INSPIRED` atau `CANDIDATE_NOT_APPROVED`), chapter/cycle/session IDs, domain, prasyarat, `standard_method_id`, `technique_steps`, `worked_video_practice_id`, batas/non-contoh, `checkpoint_id`, scene/cue/timestamp, hint/feedback IDs, HTML practice/transfer IDs dan source hashes.

PASS memerlukan kebenaran/cakupan akademik, langkah teknik terlihat dan dapat dijelaskan, contoh sesuai raw materials, latihan video tidak menduplikasi item HTML, pause/resume dan HTML handoff berfungsi, feedback/hint/remediasi benar, ritme sesi tetap dan review akademik selesai. Tidak ada klaim Cara Cepat CADAS APPROVED tanpa pengesahan formal.

### 0.4.8 Referensi dan batas bukti

Integrasi mengambil prinsip GASING yang aman diadaptasi: prasyarat/kelancaran fondasional, konkret ke abstrak ke mental, ikatan bilangan 10, uraian nilai tempat, dan model kelompok/array. Materi pelatihan yang ditemukan merupakan salinan pihak ketiga; studi kelas IV yang ditemukan menggabungkan GASING dengan TGT dan mengukur pemahaman konsep, bukan membuktikan peningkatan kecepatan universal. Integrasi ini merupakan adaptasi pedagogis terbatas dan tetap memerlukan review akademik serta uji siswa.

## 0.3 Standar wajib video pembelajaran interaktif G04

### 0.3.1 Prinsip dasar: video dibuat untuk mengajar dan menyiapkan latihan

Video G04 **bukan video hiburan, bukan rekaman slide yang dibacakan, dan bukan pengganti latihan HTML**. Video adalah bagian pengajaran terstruktur yang bertugas membangun pemahaman, mengajarkan metode/cara cepat yang benar-benar berguna, menguji pemahaman siswa atas metode tersebut, lalu menyiapkan siswa memasuki latihan soal interaktif biasa di HTML.

Setiap video harus dirancang sejak awal sebagai satu kesatuan dengan sesi HTML yang memakainya. Video dan latihan tidak boleh diproduksi sebagai dua produk yang baru dicocokkan setelah selesai. Video mengajarkan konsep dan strategi; HTML mengambil alih latihan, respons, penilaian, umpan balik, remediasi, dan pencatatan kemajuan.

**Alur wajib setiap video pembelajaran G04:**

1. **Pembuka dan tujuan belajar** — konteks masalah/misi Numeria, apa yang akan dipelajari, dan mengapa kemampuan itu diperlukan. Pembuka singkat; jangan menghabiskan waktu dengan cerita yang tidak mengajar.
2. **Penjelasan materi inti** — bangun konsep secara runtut dari konkret/visual ke representasi dan simbol. Beri definisi, makna, batas penggunaan, dan hubungan antar-konsep sesuai raw materials bab.
3. **Demonstrasi cara standar** — tunjukkan metode baku/konseptual yang menjadi dasar kebenaran. Peragakan langkah, alasan setiap langkah, satuan/notasi, dan cara memeriksa hasil. Cara standar tidak boleh dilewati hanya karena ada trik cepat.
4. **Demonstrasi cara cepat** — ajarkan strategi efisien yang sesuai usia dan ruang lingkup G04. Tunjukkan kapan strategi dapat dipakai, mengapa tetap benar, kapan tidak cocok, dan bagaimana memeriksa hasil. Cara cepat adalah strategi alternatif yang sah, bukan sulap, hafalan tanpa makna, atau jalan pintas yang mengubah konsep.
5. **Checkpoint pertanyaan tentang cara cepat** — video berhenti pada titik yang direncanakan. HTML menampilkan pertanyaan yang secara khusus memeriksa pemahaman siswa atas alasan, urutan, syarat, atau pemilihan cara cepat yang baru diajarkan. Pertanyaan tidak boleh sekadar menanyakan hasil yang baru saja dibacakan atau membocorkan jawaban. Siswa harus mengirim jawaban sebelum video dapat dilanjutkan, kecuali jalur aksesibilitas/QA yang terdefinisi.
6. **Penjelasan dan penguatan** — setelah respons, HTML memberi umpan balik sesuai jawaban. Video kemudian melanjutkan penjelasan atau memutar segmen penguatan yang menerangkan alasan, memperbaiki miskonsepsi umum, dan/atau membandingkan cara standar dengan cara cepat. Jawaban salah tidak boleh hanya diberi tanda salah; berikan petunjuk atau remediasi yang terarah.
7. **Penutup/kesimpulan dan pengantar latihan** — rangkum konsep utama, cara standar, cara cepat, dan satu pemeriksaan penting. Akhiri dengan instruksi yang jelas bahwa siswa akan berpindah ke **latihan soal interaktif biasa di HTML** untuk mempraktikkan kemampuan secara mandiri. Penutup harus menjadi jembatan belajar, bukan layar kredit atau salam yang memutus konteks.
8. **Serah-terima ke latihan HTML** — video selesai dan kontrol berpindah ke aktivitas latihan HTML. Latihan dimulai dengan soal yang berbeda dari contoh video, lalu bertahap menuju penerapan dan transfer. HTML mengelola pengerjaan dan bukti penguasaan.

Urutan tersebut adalah standar isi minimum untuk video pengajaran G04. Penggabungan atau pemisahan segmen hanya boleh dilakukan jika semua fungsi pembelajaran tetap hadir dan urutannya tidak merusak prasyarat pemahaman.

### 0.3.2 Standar materi akademik

- Materi video wajib diturunkan dari `raw-materials.md` bab dan sesi terkait, dengan batas kompetensi serta sumber rujukan dari `references.md`. Story dan visual dari `thematic-concept.md` tidak boleh menambah atau mengubah matematika.
- Sebelum naskah dibuat, tetapkan tujuan belajar yang dapat diamati, prasyarat, konsep inti, representasi konkret/visual, notasi/satuan, contoh kerja, miskonsepsi yang hendak dicegah, dan batas materi.
- Setiap definisi, klaim, contoh, perhitungan, rumus, diagram, cara standar, cara cepat, pertanyaan checkpoint, kunci, hint, dan feedback harus dapat ditelusuri ke sumber akademik atau keputusan akademik yang disetujui.
- Materi harus akurat, sesuai usia kelas 4, berurutan, tidak melompat langkah, dan konsisten antara narasi, teks layar, visual, subtitle, checkpoint, dan latihan HTML.
- Contoh di video berfungsi untuk mengajar. Soal latihan HTML harus berbeda secara substansial dari contoh video; jangan sekadar mengganti nama tokoh atau angka jika struktur berpikirnya tetap identik.
- Jangan memasukkan kompetensi di luar cakupan bab, prosedur formal yang belum diajarkan, istilah yang belum diperkenalkan, atau trik yang belum diverifikasi.
- Untuk matematika, semua hasil dan kunci harus dihitung ulang secara deterministik. Diagram/arsiran, nilai tempat, skala, satuan, dan urutan langkah harus diperiksa tersendiri.
- Jawaban checkpoint tidak boleh bocor melalui narasi, teks layar, animasi, subtitle, thumbnail, cuplikan, atau feedback yang tampil sebelum percobaan.

### 0.3.3 Standar cara standar dan cara cepat

**Cara standar wajib diajarkan lebih dahulu.** Cara standar memperlihatkan makna konsep dan alasan matematis di balik prosedur. Cara cepat boleh diajarkan setelah fondasi tersebut jelas.

Setiap strategi cara cepat harus mempunyai catatan terverifikasi yang memuat:
- nama/ID strategi dan kompetensi yang dilayani;
- syarat angka, bentuk soal, atau kondisi yang membuat strategi berlaku;
- hubungan strategi dengan konsep dan cara standar;
- demonstrasi langkah demi langkah beserta alasan;
- contoh yang valid dan contoh pembanding ketika strategi tidak tepat/tidak efisien;
- cara pemeriksaan hasil;
- miskonsepsi atau kesalahan umum dan umpan baliknya;
- referensi akademik dan status persetujuan.

Tidak semua materi harus memiliki cara cepat. Jika tidak ada strategi yang aman, bermakna, dan sesuai usia, video harus menyatakan bahwa cara standar adalah metode yang digunakan; **dilarang mengarang trik demi memenuhi format**. Strategi yang masih berupa usulan, belum tervalidasi, atau berpotensi menimbulkan miskonsepsi tidak boleh masuk video kandidat siswa.

### 0.3.4 Standar checkpoint pertanyaan cara cepat

- Checkpoint harus muncul tepat setelah demonstrasi cara cepat dan sebelum penjelasan penguatan/segmen berikutnya.
- Video berhenti otomatis pada waktu/penanda cue yang ditetapkan dalam manifest. HTML mengambil alih tampilan soal, input, validasi, hint, feedback, dan keputusan melanjutkan.
- Pertanyaan harus menguji pemahaman strategi, misalnya alasan suatu langkah sah, kondisi kapan strategi dapat digunakan, urutan langkah, koreksi yang diperlukan, atau pemilihan strategi yang tepat. Pertanyaan tidak cukup hanya meminta siswa menyalin hasil dari video.
- Sediakan identitas stabil untuk setiap checkpoint, hubungan ke scene/cue, konsep, strategi, kompetensi, soal, kunci privat, rubrik bila diperlukan, serta feedback dan remediasi.
- Jawaban dan rubrik privat tidak boleh dimasukkan ke aset video publik atau paket HTML siswa yang dapat dibaca sebelum jawaban dikirim.
- Jawaban benar memperoleh alasan mengapa benar. Jawaban salah memperoleh petunjuk bertahap dan/atau diarahkan ke segmen penguatan yang relevan. Jumlah percobaan, aturan kelulusan, dan kebijakan membuka video kembali ditetapkan di kontrak player, bukan dibiarkan berbeda antarvideo.
- Setelah checkpoint dituntaskan sesuai aturan player, video melanjutkan dari posisi/cue yang tepat tanpa mengulang, melompati, atau menggandakan segmen.
- Sediakan kontrol aksesibilitas dan jalur QA yang tidak dapat dipakai sebagai jalan pintas untuk melewati kewajiban belajar pada rilis siswa.

### 0.3.5 Standar penjelasan penguatan dan penutup

Segmen penguatan harus menjelaskan *mengapa* metode bekerja, bukan mengulang instruksi yang sama. Isinya dipilih dari hasil checkpoint: klarifikasi konsep, penekanan langkah rawan salah, ilustrasi alternatif, atau perbandingan cara standar dan cara cepat. Segmen penguatan yang adaptif harus memiliki pemetaan yang eksplisit dari kategori jawaban/kesalahan ke cue video atau konten remediasi; jangan membuat percabangan yang tidak ditulis dalam manifest.

Penutup minimal berisi:
- ringkasan konsep yang dipelajari;
- ringkasan cara standar dan cara cepat beserta batas penggunaan;
- satu cara memeriksa kewajaran/kebenaran hasil;
- instruksi transisi menuju latihan HTML, termasuk apa yang harus dilakukan siswa dan bahwa soal latihan bukan salinan contoh video.

Penutup tidak boleh memberikan kunci untuk soal latihan yang belum dikerjakan.

### 0.3.6 Batas tanggung jawab video dan latihan interaktif HTML

| Bagian | Video pembelajaran | HTML Player |
|---|---|---|
| Mengajar konsep dan memberi konteks | Utama | Menyediakan ringkasan/rujukan bila perlu |
| Menunjukkan cara standar | Utama | Latihan penerapan |
| Menunjukkan cara cepat yang tervalidasi | Utama | Menguji penerapan/pemilihan strategi |
| Mengajukan checkpoint saat pengajaran | Menyediakan cue dan jeda | Menampilkan soal dan menangkap jawaban |
| Memeriksa jawaban checkpoint | Tidak mengandung logika tersembunyi di MP4 | Utama |
| Feedback dan remediasi | Menyediakan segmen/cue penguatan | Mengatur respons dan pemutaran ulang |
| Latihan reguler, mandiri, dan transfer | Tidak menggantikan latihan | Utama |
| Nilai, progress, penyimpanan, laporan guru | Bukan tanggung jawab MP4 | Utama |

MP4 adalah aset pengajaran yang dapat diputar; HTML adalah pengendali pengalaman belajar. Jangan menanam kunci, penilaian, atau logika bercabang hanya di dalam MP4. Jika video juga memiliki subtitle/caption, file tersebut harus berasal dari naskah/cue final dan diuji sinkron.

### 0.3.7 Manifest keterhubungan video–checkpoint–latihan

Setiap sesi video wajib mempunyai manifest terstruktur yang mengikat minimal:
- `chapter_id`, `cycle_id`, `session_id`, `video_id`, `source_revision`;
- urutan segmen: pembuka, materi inti, cara standar, cara cepat, checkpoint, penguatan, kesimpulan/pengantar latihan;
- `scene_id` dan `cue_id` stabil, waktu mulai/akhir, serta relasi segmen ke halaman Canva/aset visual, audio, subtitle dan transcript;
- checkpoint ID, waktu/cue pemicu pause, jenis pertanyaan, ID item, referensi kunci privat, aturan percobaan, hint, feedback, remediasi dan cue resume;
- ID latihan HTML setelah video, termasuk guided task, independent practice, transfer, dan aturan progress;
- checksum sumber, naskah, aset, manifest, MP4 dan paket HTML; versi generator/renderer; hasil tiap QA gate.

Waktu checkpoint harus diverifikasi terhadap MP4 final, bukan hanya diperkirakan dari storyboard. Perubahan pada naskah, audio, urutan scene, durasi, atau render membatalkan pemetaan waktu dan persetujuan yang bergantung padanya sampai diuji ulang.

### 0.3.8 Persyaratan uji dan status kelulusan

Sebelum satu sesi dinyatakan kandidat siap:
1. Backtest akademik membuktikan sumber, contoh, cara standar, cara cepat, soal checkpoint dan feedback konsisten.
2. Backtest urutan video membuktikan seluruh segmen wajib hadir dan berada pada urutan yang benar.
3. Backtest manifest membuktikan tidak ada cue, checkpoint, soal, aset, subtitle, atau latihan yang hilang, ganda, yatim, atau salah taut.
4. Uji browser membuktikan video pause tepat pada checkpoint; pertanyaan muncul; respons tertangkap; feedback tepat; jalur benar/salah berfungsi; video resume pada cue yang benar.
5. Uji mencegah jawaban bocor sebelum percobaan melalui video, subtitle, aset, dan HTML.
6. Uji bahwa setelah kesimpulan, siswa berpindah ke latihan HTML biasa; latihan memiliki item berbeda dari contoh video dan menyimpan progress.
7. Uji keyboard, sentuh, mobile, subtitle, transcript, pemulihan saat video gagal, penyimpanan dan pemulihan progress.
8. Audit MP4 final, audio, subtitle, sinkronisasi visual, checksum, serta human review akademik dan produksi mengikuti `VIDEO-FACTORY-QA.md`.

Kegagalan pada akurasi materi/cara cepat/kunci, urutan pengajaran, jawaban bocor, checkpoint tidak berhenti, feedback salah, atau latihan tidak tersambung adalah penghalang rilis. File MP4 berhasil dibuat atau video dapat diputar bukan bukti kelulusan.

### 0.3.9 Pola baku lintas sesi G04

Pola isi di atas berlaku untuk seluruh sesi video O1/O2/O3, tetapi kedalaman dan porsi tiap segmen mengikuti tujuan sesi:
- O1: penjelasan konsep dan cara standar paling dominan; cara cepat hanya bila sesuai; checkpoint terutama menguji pemahaman awal strategi.
- O2: demonstrasi ringkas/pengingat konsep seperlunya; penekanan pada cara menerapkan strategi melalui contoh terbimbing dan checkpoint langkah.
- O3: penekanan pada pemilihan strategi, alasan, konteks, pemeriksaan, dan transfer; tidak memperkenalkan konsep baru yang belum diajarkan.
- Ketiganya tetap harus ditutup dengan pengantar ke latihan HTML yang sesuai peran sesi. Video tidak boleh mengambil alih seluruh latihan mandiri.

### 0.3.10 Aturan bahasa dokumen G04

Seluruh dokumen operasional dan spesifikasi G04 yang ditujukan kepada tim produksi harus menggunakan Bahasa Indonesia yang konsisten. Istilah teknis, nama file, ID, status mesin, nama perintah, dan istilah baku yang diperlukan kode dapat dipertahankan dalam bahasa aslinya, tetapi makna dan instruksi operasional harus dijelaskan dalam Bahasa Indonesia. Naskah video untuk siswa menggunakan Bahasa Indonesia yang sederhana, alami, sesuai usia kelas 4, dan konsisten dengan istilah pada materi akademik.

---

# 1. Document authority — follow this chain, do not create parallel sources

When sources conflict, follow this order and record the discrepancy; do not silently choose a convenient version.

| Order | Canonical source | Authority | Must not become |
|---|---|---|---|
| 1 | [Grade 4–9 session planning](../../../curriculum/mathematics/regular/grade-4-9-session-planning.md) | Cross-grade mapping, prerequisite, scope boundary, cycles, session counts, O1 focus, calendar assumptions, HTML count formula | A chapter script or a second mapping |
| 2 | Each chapter's `references.md` | Official source pins, curriculum/textbook crosswalk, page locations, source interpretation, CADAS decisions and exclusions | A claim that every item is already externally approved |
| 3 | Each chapter's `raw-materials.md` | Sole academic content: concepts, methods, examples, items, answers, validators, misconceptions, hints and feedback | Student-facing teacher answer key |
| 4 | Each chapter's `thematic-concept.md` | Sole learning experience: story, characters, visual grammar, video plan, sequence, HTML/game mechanics and chapter-specific handoff | A new curriculum mapping or alternative answer key |
| 5 | [G04 Session Architecture](g04-shared/G04-SESSION-ARCHITECTURE.md) | Compact 48-session allocation and instructional contract | A second session-level prompt list |
| 6 | [G04 Student Delivery Map](g04-shared/G04-SESSION-STUDENT-DELIVERY-MAP.md) | Sole maintained session-level student-safe IDs, prompts, hints, feedback, workload estimates, teacher follow-up and evidence | A home for private keys/rubrics/reviewer notes |
| 7 | [G04 HTML/Video Player Contract](g04-shared/G04-HTML-VIDEO-PLAYER.md) | Integrated delivery, playback/checkpoint, response capture and player behavior | A chapter content source |
| 8 | This master plan | Operational sequencing, checklist, evidence links, status, blockers, owner decisions and app handoff gates | A replacement for any academic source above |
| 9 | Generated HTML/video/audio/package | Derived output only; valid only against pinned source hashes | Source of truth for what should be taught |

**Production README rule:** `references.md` = source and mapping; `raw-materials.md` = academic content; `thematic-concept.md` = learning experience. `chapter.json` is machine metadata; each chapter README is an index/status page. Do not make duplicate raw/theme/map documents.

**Single session-map rule:** `G04-SESSION-STUDENT-DELIVERY-MAP.md` is the only maintained session-level map. No separate teacher master map is to be created. Teacher-only keys stay in restricted chapter raw-materials/QA sources. This avoids parallel sources and accidental key leakage.

## 1.1 Change propagation

If a source is changed:
1. Record the source file, change reason, old/new commit or hash and affected chapter/session IDs.
2. Update the canonical source first (session planning if allocation/scope changes; references if source interpretation changes; raw materials if academic content changes; thematic concept if story/learning design changes; delivery map if student session prompts/IDs/hints change).
3. Synchronize the other dependent canonical records in the same PR where practical.
4. Mark every dependent video, narration, slides, audio, HTML, package and manifest as `STALE — REBUILD REQUIRED`.
5. Regenerate affected outputs and run chapter + cross-chapter regression.
6. Close the checklist only when the new output hashes and tests are recorded.

No downstream asset may be patched to conceal an upstream source error.

---

# 2. Project scope and canonical allocation

## 2.1 In scope
- Grade 4 SD, Mathematics Regular, G04-M01–G04-M09.
- 12 cycles, 48 sessions total.
- 36 online sessions exposed through 9 chapter-level integrated student HTML player containers.
- 12 manual Teacher Clinics.
- Kota Numeria narrative continuity across all nine chapters.
- Video/audio/slides and HTML generation, automated QA, manifests and controlled app handoff.
- Academic/source audit, teacher/student-safe data boundary, accessibility, technical tests and pilot evidence.

## 2.2 Out of scope
- G05–G09, TKA, Bahasa Indonesia, IPA/IPAS.
- Expanding an M01–M09 curriculum boundary because a story or template suggests it.
- Generating extra HTML per chapter without a prior session-planning decision.
- Treating a video, Canva deck or game score as a substitute for the complete HTML lesson.
- Publishing to YouTube or releasing to production CADAS app merely because production artifacts pass CI.
- Inventing new student-facing competencies, answer conventions, shortcuts or source citations.

## 2.3 Canonical chapter and session count

| Chapter | Academic domain | Cycles | Online O1/O2/O3 | Manual | Total sessions | Integrated HTML |
|---|---|---:|---:|---:|---:|---:|
| G04-M01 | Bilangan cacah sampai 10.000 | 1 | 3 | 1 | 4 | 3 |
| G04-M02 | Penjumlahan dan pengurangan sampai 1.000 | 2 | 6 | 2 | 8 | 6 |
| G04-M03 | Perkalian dan pembagian sampai 100 | 2 | 6 | 2 | 8 | 6 |
| G04-M04 | Faktor, kelipatan, pola, nilai belum diketahui | 1 | 3 | 1 | 4 | 3 |
| G04-M05 | Pecahan awal, desimal, persen | 2 | 6 | 2 | 8 | 6 |
| G04-M06 | Pengukuran baku dan estimasi | 1 | 3 | 1 | 4 | 3 |
| G04-M07 | Geometri datar dan ruang awal | 1 | 3 | 1 | 4 | 3 |
| G04-M08 | Data dan representasi | 1 | 3 | 1 | 4 | 3 |
| G04-M09 | Pemecahan masalah terpadu | 1 | 3 | 1 | 4 | 3 |
| **TOTAL** | | **12** | **36** | **12** | **48** | **36** |

Baseline formula: `integrated HTML count = online sessions = cycles × 3`. Session counts are from mandatory session planning and G04 session architecture. Do not infer a video count from the number of HTMLs; session-specific video plans are separately reconciled with the delivery map.

## 2.4 Per-session instructional contract

- **O1 — Explain:** teach the concept explicitly; objective, concrete-to-symbolic explanation, accurate worked example, correct method and limits, misconception, understanding check. Never replace with a quiz/drill.
- **O2 — Guided Practice:** guided work from simple to moderate, progressive hints and step-level explanatory feedback.
- **O3 — Apply & Reason:** context, alternate representation, reasoning, transfer and justified decisions. Do not introduce an untaught concept.
- **Manual Teacher Clinic:** diagnose evidence, address misconceptions, intervention, student explanation, recheck/transfer. Session duration is 60 minutes; teacher direct explanation/demo at most 15 minutes. Session estimates are not validated learner timings until trial measurement.

---

# 3. Kota Numeria — master story and world bible

## 3.1 World identity
**Numeria is the one shared city/world of Grade 4 mathematics.** The nine G04 chapters are districts, public services, studios or missions within the same city. The student is the recurring problem-solver who receives assignments, explores districts and helps Numeria function. A chapter theme may have a distinct local setting, but it must remain visibly and narratively inside Kota Numeria.

**Nara is not the city.** Nara is the recurring archive keeper / city guide / coordinator introduced in M01. She may deliver a brief mission dispatch, connect chapters or receive a report. She must not replace the chapter specialist, teach every topic, or introduce new mathematics. Do not use “Kota Nara” as an alternative city/world name.

## 3.2 Character and district continuity register

| Chapter | District / mission identity | Local specialist | Academic role represented | Handoff |
|---|---|---|---|---|
| M01 | Operasi Arsip Rahasia — Buka Kode Kota Numeria | Nara, penjaga arsip | Bilangan, nilai tempat, nol, komposisi/dekomposisi, banding/urut, estimasi kewajaran | Correct archive codes allow warehouse stock records to be read |
| M02 | Misi Gudang Numeria — Selamatkan Persediaan Kota | Danu, koordinator gudang | Addition/subtraction as quantity change, regrouping, strategy and stock stories | Warehouse report is sent to factory |
| M03 | Pabrik Paket Numeria — Susun, Bagi, Kirim | Dira, perancang lini produksi | Equal groups, arrays, partitive/quotitive division, remainder interpretation | Factory report points to festival/pattern systems |
| M04 | Kota Numeria — Festival Pola dan Mesin Kelipatan | Bima, teknisi festival | Factors, multiples, additive patterns, unknown values within Grade 4 boundary | Pattern/festival systems feed later city tasks; do not introduce formal KPK/FPB |
| M05 | Studio Rasa Numeria — Resep, Potongan, dan 100 Kotak | Lila, penjaga studio | Equal whole/parts, same-denominator comparison, equivalence, visual fraction-decimal-percent links | Studio sends recipe/portion data to city logistics |
| M06 | Ekspedisi Numeria: Kota Presisi — Ukur, Timbang, Bangun | Raka, ketua ekspedisi | Length, mass, estimation, area via square units, volume via unit cubes | Measurements support district layouts and festival preparation |
| M07 | Studio Desain Numeria — Bangun Kota dari Bentuk | Timo, arsitek kota | 2D shape properties, composition/decomposition, familiar 3D form retrieval | Design plans are sent to data newsroom |
| M08 | Detektif Data Numeria — Pecahkan Misteri dari Angka | Sita, reporter muda | Tables, pictograms, bar charts, evidence-bounded claims | Data report informs final city mission |
| M09 | Misi Besar Numeria — Selamatkan Festival Kota | Nara as city coordinator + specialists above | Integration/transfer of previously taught M01–M08 competencies only | Culmination; no new mathematics |

**Continuity rules**
- Story is a memory aid and motivation; mathematics is always authoritative.
- Dialogue, props, quantities, dates, labels and diagrams may never alter an item stem or mathematical condition.
- A story transition may be changed to repair continuity; an academic task may not be changed without updating raw materials and delivery map.
- Keep local specialists stable. Nara appears briefly at the opening/closing where helpful; do not crowd every frame with every character.
- Visual motifs: archive code/scanner; warehouse stock-board; packaging array/factory; festival pattern systems; fraction studio/equal portions; field measuring expedition; architecture studio; newsroom/evidence board; festival command board.
- Numeria map, logo and district colors must use approved CADAS visual identity. Avoid redesigning brand assets independently; use the existing official logo asset/source.


## 3.3 Canonical visual opener — user-supplied Kota Numeria teaser

**Asset decision:** the owner-supplied file `CADAS Kota Numeria Wordless Teaser.mp4` is the canonical *world-opening teaser* for G04. It establishes the shared world before the first learning mission; it is not a replacement for chapter/session teaching videos.

### 3.3.1 Source asset record

| Field | Recorded value |
|---|---|
| Original filename | `CADAS Kota Numeria Wordless Teaser.mp4` |
| Container | MP4 |
| Video | H.264, 1344 × 768 |
| Audio | AAC |
| Duration | 15.083 seconds |
| SHA-256 of uploaded source | `4432d4e91c2286387868b32b33a221f16e684a6dfab9865d6b9d8b752881585d` |
| Intended role | G04 world opener / introductory brand-story asset |
| Repository destination | `production/chapters/mathematics/sd/g04-shared/assets/kota-numeria-opening.mp4` |
| Repository status | `PENDING_BINARY_UPLOAD` — source is present in this conversation, not yet verified in Git |
| Derivative transcode/caption | Not required for this wordless teaser unless playback/accessibility tests identify a need |

Do not mark the asset as stored in the repository until the exact path exists on the target branch and its repository SHA-256 matches the source record. Keep the original file unchanged; any optimized derivative must have a separate filename, hash and provenance entry. Do not commit a fake placeholder or a text file with an .mp4 extension.

### 3.3.2 Observed visual grammar — preserve, do not casually redesign

The uploaded teaser depicts a warm, colorful pixel-art platform-adventure world: a river and stepping/bridge platforms in the foreground; lush trees and flowers; a sunset-lit city skyline; towers carrying visible number motifs; a glowing gate marked **KOTA NUMERIA**; and two recurring companions, an orange fox-like character and a small blue robot. The characters traverse the bridge/platforms and approach the city gate.

This is now the G04 visual reference. All future visual production must preserve:
- **World:** one welcoming city beyond the river and bridge, with the illuminated Kota Numeria gate as its recognizable threshold.
- **Style:** polished pixel-art / 2D game-world illustration, warm sunset lighting, saturated but readable colors, friendly and non-threatening atmosphere.
- **Character continuity:** the orange fox-like companion and blue robot remain recognizable recurring companions. Do not rename them or assign academic roles until the canonical character register explicitly does so.
- **Motifs:** bridge/river crossing, glowing gate, skyline/towers and number motifs. Use motifs as environmental storytelling, not as unverified mathematical facts or hidden answer cues.
- **Composition:** preserve a clear focal point and readable foreground/background; keep instructional text, numbers and answer controls separate from decorative art.
- **Tone:** curious, collaborative, adventurous and safe for Grade 4. Avoid combat, threat, frightening stakes or pressure-based failure.

The teaser itself does not establish the characters' canonical names, personalities, dialogue, academic responsibilities, exact district geography, or the meaning of each tower number. Those details must not be invented from a few frames; use the chapter thematic concepts and owner-approved character bible.

### 3.3.3 Story function and placement

1. **First G04 entry:** play the 15-second teaser once as the world introduction, with a visible skip/replay control and a clear transition into M01. Do not make replay mandatory.
2. **Returning learner:** show a short static/animated Numeria identity card or concise welcome; do not force the full teaser on every session entry.
3. **Chapter entry:** transition from the city hub to the chapter's established district/mission and local specialist. Use a short chapter-specific hook that is consistent with that chapter's `thematic-concept.md`.
4. **Session video:** teach the actual objective and mathematics for that O1/O2/O3 session. The 15-second teaser is not a lesson, worked example, assessment or evidence of mastery.
5. **HTML practice:** use the same visual language in navigation, progress, checkpoints, hints, feedback and completion states. Decorative art must never obscure the question, change quantities/conditions, or reveal answers.
6. **Chapter exit:** return the learner to the Numeria hub with a brief report/transition to the next district. M09 may culminate in the city festival, but may only assess previously taught mathematics.

### 3.3.4 End-to-end production chain

`Owner teaser → visual/storyboard reference → chapter mission scene → session teaching media → integrated HTML → item/interaction QA → 36-session package`

For each of the 36 online sessions, maintain the following traceability in the existing canonical delivery map / production manifest (do not create a competing session map):
- chapter, cycle and O1/O2/O3 session ID;
- district, local specialist and story purpose;
- exact learning objective and prerequisite;
- source item IDs and academic source references;
- storyboard/slide/page IDs and asset references;
- narration/audio/video IDs and hashes where applicable;
- HTML output path and hash;
- QA evidence for mathematical correctness, answer/hint/feedback, playback/checkpoints, accessibility, privacy and browser behavior.

**Required visual sequence for each HTML:** Numeria identity cue → chapter mission cue → student objective → teaching/explanation or guided prompt appropriate to session role → learner response/checkpoint → feedback/hint → independent/transfer task as specified → completion/report → next mission transition. O1 must teach; O2 must guide; O3 must apply and reason. Never force an identical full video sequence into all 36 files.

### 3.3.5 Asset and implementation gates

- [ ] Original MP4 is present at the canonical repository destination and SHA-256 matches.
- [ ] Asset is referenced from the G04 master plan and asset manifest using a repository-relative path.
- [ ] Browser playback tested in the actual student HTML player; no autoplay with sound, and skip/replay works.
- [ ] Fallback state is usable when video cannot load; the student can still enter the learning task.
- [ ] Visual style and both companion designs are consistent across chapter and session assets.
- [ ] All instructional text, charts, diagrams and assessment items remain legible and mathematically unambiguous.
- [ ] No decorative number motif is treated as an assessment clue or source-backed mathematical statement.
- [ ] Asset rights/provenance and any derivative/transcode hashes are recorded.
- [ ] The opening teaser is not counted as one of the 36 session-specific teaching videos.


## 3.4 Story and academic boundaries per chapter

- **M01:** bilangan 0–9.999 uses up to four place positions; exactly 10.000 must explicitly show the fifth ten-thousands position. Do not import addition/subtraction/multiplication/division/factors/multiples as core chapter competencies. Rounding to tens/hundreds in CADAS examples is contextual estimation application, not an asserted formal textbook subchapter/mastery requirement; midpoint conventions require approval before scored use.
- **M02:** quantity changes, addition/subtraction within the mapped range, place-value regrouping and contextual strategy. Compensation remains a candidate, not approved Cara Cepat until test + review.
- **M03:** multiplication/division within the mapped boundary; equal groups/arrays; partitive and quotitive division; remainder must be interpreted in the story. Respect recorded source boundary and CP/textbook discrepancy; do not silently expand number range.
- **M04:** simple factors, multiples, additive/increasing/decreasing patterns and missing values. No formal prime factorization, algorithmic KPK/FPB, powered patterns, formal algebra, or negative numbers.
- **M05:** same whole/equal partitions; same-denominator comparisons; model-based equivalent fractions; fraction/decimal/percent examples only where mathematically and developmentally supported by source. Do not generalize arbitrary fractions to terminating decimals or introduce discount formulas.
- **M06:** length, mass, estimate, area by equal square units, volume by unit cubes. Do not mix physical quantity or use a number-only conversion trick. Real-object tolerances are set from actual object/tool by teacher; never invent a universal tolerance.
- **M07:** classify 2D shapes by properties independent of orientation; compose/decompose; familiar solid-shape retrieval only. Formal cube-property inference item Q07 remains excluded/HOLD unless sources and review explicitly authorize it.
- **M08:** read table title/categories/units; apply pictogram legend; read bar-chart scale; limit conclusions to observed/sampled respondents. No formal probability/statistics chapter added.
- **M09:** integrated transfer using previously taught domains only; no new formula/operation/measurement rule/shape property. The proposed 0–3 rubric remains `PENDING_ASSESSMENT_POLICY_REVIEW` until formally approved.

---



## 3.6 Canonical Canva correction — G04-M05 (decision 2026-12-19)

**This addendum supersedes the M05 row and the page-count statements in the earlier 3.5 audit wherever they refer to the old M05 design.** The earlier M05 reference was a legacy design and must not be used as the production source.

- **Canonical current design:** Canva design ID `DAHeKYR-0JE`, title **Misi Pecahan M05**, 11 pages, 1920×1080. View: https://www.canva.com/d/L8tehc52ZAG85WZ
- **Legacy / retired reference:** `DAHdfAimB3w`, title “Studio Rasa Numeria”, 8 pages. It is retained only as historical audit evidence; it is not the current source and must not be exported or revised as the active deck.
- The current deck’s story setting is **Studio Rasa Numeria**, with Lila preparing a cake/recipe and dividing portions fairly. Preserve the existing 11-page composition, illustrations, palette, typography and visual identity. Do not generate a replacement deck or rebuild its slides in SVG/HTML.
- Page count reconciliation: the earlier 9 × 8 = 72-page audit is superseded for the current asset set. With M01–M04 and M06–M09 still 8 pages each and M05 now 11 pages, the current inventory is **75 pages**, subject to rechecking the other eight design IDs before claiming the full inventory is current.
- Current M05 page-content audit (text/metadata, not final rendered visual sign-off):
  - p1 cover; p2 Lila’s recipe mission; p3 equal whole and equal parts; p4 numerator/denominator; p5 “teknik cepat membaca pecahan”; p6 guided 5/8 example; p7 visual equivalent fractions; p8 guided equivalence with a cross-multiplication/formal-simplification explanation; p9 same-denominator comparison; p10 challenge/reflection; p11 closing.
  - **Required academic correction:** remove cross multiplication and formal simplification language/steps on p8. Replace with a visual-only comparison/equivalence explanation grounded in the M05 raw materials (same whole, equal partitions, strip/grid). Do not change the mathematical target by editing only the heading.
  - **Review, do not endorse:** p5 wording “teknik cepat membaca pecahan” must not imply an approved shortcut. M05 remains `NO_VALID_SHORTCUT`; rename to a neutral concept heading such as “Langkah membaca pecahan” if the existing editable text allows it.
  - p7 and p8 equivalence diagrams must show equal wholes and accurately labelled equal partitions. Check every numerator/denominator against the visible shaded parts.
  - p9 same-denominator comparison is in scope only when the whole and denominator are the same.
  - Keep the mapped decimal/percent content for the correct cycle/session; do not force it into this fraction-introduction deck if it is not present in the current approved 11-page design.
- **Edit policy:** preserve all 11 pages and existing page IDs/layout. Make only targeted text/diagram corrections. The owner may manually correct numerals, labels or fraction notation in Canva where programmatic editing risks changing typography, alignment, or diagram integrity. Do not rasterize editable mathematics before this correction is complete.
- **Visual QA remains OPEN:** extracted text and page metadata do not prove that the rendered pages are free of clipping, overlap, contrast defects or incorrect shaded regions. Read back the saved Canva design and inspect all 11 rendered pages before marking it approved.

## 3.7 Canva-to-video production path — use the Canva design as the visual source

**Decision:** yes, the existing Canva design can be turned into the video source in this production process. The preferred path is to export the existing Canva deck to MP4 when its page timing, animation and audio capabilities meet the session specification. This is the least-destructive route and preserves Canva’s own composition and transitions.

If Canva-native MP4 export cannot meet narration timing, checkpoint cues, caption/transcript or media QA requirements, use this fallback:
1. Export the existing Canva pages as full-resolution 1920×1080 PNGs (or equivalent lossless page images), retaining the original deck and page order.
2. Use those page images as the actual scene backgrounds in the video renderer. Add only restrained camera movement, page transitions, audio, captions and timing overlays. Do not redraw the slide, replace characters, invent a new story, or reconstruct the design as generic SVG.
3. Keep mathematical numerals, fractions, labels and diagrams as editable Canva elements until the owner completes any manual corrections. If a number cannot be safely changed by the automated Canva editing interface, stop at that page and request/allow owner manual correction; do not approximate or silently alter it in the video layer.
4. Bind each video scene to the existing Canva page number, source design ID, session/video ID, cue ID, narration/audio asset, caption/transcript and source hash. No new learning session is created by a page or scene.
5. Generate the final MP4, thumbnail, title/description metadata, transcript/captions and provenance manifest through the existing production pipeline; then run pre-render and post-render QA. A successful export/render alone is not evidence of academic or media readiness.

**Important interaction boundary:** a standalone MP4 is linear. It can show a pause-and-think prompt and reveal the worked explanation after a timed pause, but it cannot capture student answers, store progress, deliver private hints or perform adaptive remediation. Those actions remain in the HTML player using stable cue IDs and the video-to-HTML bridge. The MP4 must still play as a complete linear lesson when the bridge is unavailable.

**M05 first pilot:** use the current 11-page Canva deck as the visual source for the mapped M05 video(s), not the legacy 8-page deck and not the rejected generic HyperFrames prototype. Confirm which existing M05 session/video each page supports against the canonical delivery map before timing or rendering. Do not assume all 11 pages belong to one 6-minute O1 video; the chapter allocation remains six online sessions across two cycles, and the page-to-session mapping must be explicit.

**Owner manual-edit allowance:** if a page contains a fraction, numerator, denominator, decimal or percent value that cannot be reliably revised in place, mark the page `OWNER_MANUAL_EDIT_REQUIRED`, provide the exact correction and page number, and wait for the corrected Canva export before video rendering. This is an intentional quality gate, not a production failure.

## 3.5 Canva asset reuse audit — existing designs are the production baseline

**Decision:** Do not generate replacement Canva presentations, slide decks, illustrations, or chapter designs for G04. Reuse the nine existing chapter designs listed below as the canonical visual/slide source. The required work after this document is locked is limited to targeted revisions in the existing designs (text corrections, removal/softening of out-of-scope claims, small labels/transition cards, and alignment of examples). New Canva generation is not in the production plan unless a specific existing page is technically unusable and the owner explicitly approves an exception.

The initial audit used Canva design search, text extraction, page metadata and page thumbnails on 2026-12-19. The original inventory recorded eight pages per design; M05 was subsequently identified as a newer 11-page design. See section 3.6 for the superseding M05 identity and inventory caveat. Search results also surfaced duplicate designs titled “Operasi Arsip Rahasia”; use the canonical IDs below, not a similarly named duplicate. Design IDs and links are the durable references; thumbnails are temporary signed previews.

| Chapter | Existing canonical Canva design | Design ID | Current visible content / reuse decision | Minimum revision before use |
|---|---|---|---|---|
| M01 | [Operasi Arsip Rahasia](https://www.canva.com/design/DAHdfNU7f6M) | `DAHdfNU7f6M` | 8 pages; four-place numbers, 3.286, 7.003, place value 2.150, comparison 4.582 vs 4.528, decomposition. Strong fit with the canonical chapter story. | Page 2 cover claim “bilangan sampai 10.000 dengan empat nilai tempat” is materially misleading: 10.000 uses a fifth position (puluh ribuan), while 0–9.999 use up to four positions. Rewrite the cover sentence to state this boundary correctly. Also visually inspect decomposition notation and tight text joins on pages 2–7; keep estimation contextual and source the challenge from current raw materials. |
| M02 | [Misi Gudang Numeria](https://www.canva.com/design/DAHdfNKXouM) | `DAHdfNKXouM` | 8 pages; stock change, 248+135, 402−178, compensation 199+36, two-step stock story. Strong visual/story fit. | On the compensation page, retain both adjustments (+1 to 199 and −1 from 36) and label it a candidate strategy, not an approved Cara Cepat; fix tight text joins and align examples to the canonical session map. |
| M03 | [Pabrik Paket Numeria](https://www.canva.com/design/DAHdfAIXTks) | `DAHdfAIXTks` | 8 pages; equal groups, repeated addition, multiplication, both division meanings, remainder. Strong fit. | Check all displayed quantities against M03 scope (numbers up to 100); distinguish “how many groups?” from “how many in each group?”; show remainder interpretation in context. |
| M04 | [Festival Pola Numeria](https://www.canva.com/design/DAHdfDguT1s) | `DAHdfDguT1s` | 8 pages; factors, multiples, patterns, missing terms, pattern testing. Reuse the festival/pattern visuals and the pattern pages. | Page 3 factor example must preserve “12 ÷ 5 = 2,4” only as a non-factor contrast and make the non-integer result visually clear. Page 6 currently tells students to “Gunakan faktor” to find a missing number and displays 2, ?, 8, 16; this is a multiplicative/doubling pattern and is outside the M04 raw-material boundary (patterns are based on repeated addition/subtraction). Replace the sequence with an additive pattern, e.g. 3, ?, 9, 12 (missing 6), and replace the factor instruction with an explicit equal-addition rule. Keep factor-pair scan unapproved; exclude formal KPK/FPB algorithms, prime factorization and algebra. Correct cramped text joins on pages 3–7. |
| M05 | **Superseded by section 3.6:** [Misi Pecahan M05](https://www.canva.com/d/L8tehc52ZAG85WZ), design `DAHeKYR-0JE`, 11 pages. Legacy `DAHdfAimB3w` is retired. |
| M06 | [Ekspedisi Kota Presisi](https://www.canva.com/design/DAHdfMkpIWY) | `DAHdfMkpIWY` | 8 pages; estimate, length units/conversion, mass, area by square units, volume by unit cubes. Strong fit. | Verify conversion arrows/labels and distinguish mass from weight. On the volume page, replace “Volume adalah banyaknya ruang di dalam suatu benda” with “Volume menunjukkan banyaknya ruang yang ditempati benda” (or equivalent age-appropriate wording); “ruang di dalam benda” can be confused with capacity. Retain equal square units/no gaps for area and unit cubes for volume. “Dock Konversi Panjang” is a stylistic label, not a mathematical error; change to “Peta Konversi Panjang” only if desired for clearer Indonesian. |
| M07 | [Studio Desain Numeria](https://www.canva.com/design/DAHdfOyPzQ0) | `DAHdfOyPzQ0` | 8 pages; orientation, classification, polygons, composition/decomposition, solid-shape gallery. Mostly reusable. | Page 7 currently states that each solid has different “wajah, rusuk, dan titik sudut”; this introduces formal 3D properties explicitly excluded by M07 raw materials. Replace the entire claim with a retrieval-only prompt to match familiar objects to cube, cuboid, cylinder, cone and sphere models, focusing on overall shape; do not replace “wajah” with “sisi” while retaining the same formal claim. Keep Q07/HOLD excluded from all student-facing assets. |
| M08 | [Detektif Data Numeria](https://www.canva.com/design/DAHdfFRtgB8) | `DAHdfFRtgB8` | 8 pages; tables, pictograms, scale-one bar charts, comparison, evidence-based conclusions. Strong fit. | Page 5: verify the bar chart baseline is zero and each interval is one; fix crowded labels/typos and ensure conclusions stay bounded by the displayed sample. |
| M09 | [Misi Besar Numeria](https://www.canva.com/design/DAHdfDENvDY) | `DAHdfDENvDY` | 8 pages; integrated problem-solving, selecting information, planning, explaining, checking units/reasonableness and strategy comparison. Strong fit. | Page 5 arithmetic is correct (6 + 4 = 10; 10 − 3 = 7), but the two steps are visually crowded/merged and are not a sourced M09 integrated example. Replace with a concise M09-Q01 example: 248 + 175 − 96 = 327 books; target 350, so shortfall 23. Typeset the two decisions as separate lines and retain a brief reason. Keep the cross-domain rubric marked proposal pending assessment-policy review. |

### Confirmed text-level academic audit — 2026-12-19

**Current Canva academic status: `BLOCKED_FOR_STUDENT_USE_PENDING_CORRECTIONS`.** The initial audit inspected 72 pages from the then-listed legacy inventory; that count is superseded for M05 by the current 11-page design (see section 3.6) and checked the flagged examples against the corresponding pinned chapter raw materials. This is a content audit, not a full rendered-slide sign-off: page-level visual inspection for clipping, overlap, contrast, and diagram integrity remains separate and is not claimed as passed.

| Chapter/page | Finding | Severity | Required correction |
|---|---|---|---|
| M01 p2 | “Bilangan sampai 10.000 dengan empat nilai tempat” incorrectly applies the four-place table to the 10.000 boundary. Raw materials explicitly require a fifth puluh-ribuan place for 10.000. | Major | State 0–9.999 use up to four places; 10.000 is the five-place boundary. |
| M02 p3 | “Mengurangi berarti mengambil sebagian” presents only the take-away meaning. The canonical raw materials also require subtraction as finding a remainder and determining the difference between quantities. | Major | Revise to “Mengurangi dapat berarti mengambil sebagian, mencari sisa, atau menentukan selisih”; add a compact difference example if the layout permits. |
| M03 p4 | The sentence “Saat benda dibagi menjadi kelompok yang sama, kita dapat menghitung totalnya dengan perkalian” blurs the distinction between division (forming/identifying equal groups) and multiplication (finding the total from group count and group size). The adjacent worked model is 3 groups × 4 objects = 12. | Moderate | Replace with precise wording: “Jika ada 3 kelompok dan setiap kelompok berisi 4 benda, perkalian 3 × 4 menghitung jumlah seluruh benda.” Preserve the existing 3 × 4 = 12 model. |
| M04 p5 | Pattern 1, 4, 9, 16 is a square-number sequence with changing differences (+3, +5, +7), not a fixed repeated-addition/subtraction pattern specified by the M04 raw materials. | Major | Replace with an in-scope constant-step additive or subtractive sequence; state and verify the same step across terms. |
| M04 p6 | Missing-number prompt says “Gunakan faktor” and shows 2, ?, 8, 16 (doubling). This is not factor reasoning and multiplicative pattern growth is outside the M04 pattern scope (repeated addition/subtraction). | Major | Replace with a repeated-addition sequence such as 3, ?, 9, 12; answer 6; explain +3. |
| M05 p7 | Teaches unlike-denominator fraction addition/subtraction and shows 1/2 + 1/3 via sixths. Raw materials explicitly exclude this operation. | Critical | Replace both instructional text and the worked visual with equivalence (e.g. 1/2 = 2/4 = 4/8) or same-denominator comparison. A heading-only edit is insufficient. |
| M06 p6 | Defines volume as “ruang di dalam suatu benda,” risking confusion with capacity. Raw materials define volume through the amount of space filled by unit cubes and distinguish volume from container capacity. | Major | Define volume as space occupied by a solid and illustrate with unit cubes; preserve the distinction from capacity. |
| M07 p7 | Teaches formal “wajah, rusuk, titik sudut” properties, while M07 permits only retrieval of familiar 3D shapes and excludes formal 3D property instruction. | Major | Replace with matching familiar real objects to 3D models; remove formal property claims. |
| M09 p5 | Arithmetic is correct, but the worked example is crowded/merged and is not a sourced integrated M09 example. | Moderate | Replace with M09-Q01 (248 + 175 − 96 = 327; target 350; shortfall 23) and separate the reasoning lines. |

**Additional checks:** M02 compensation 199 + 36 = 235 is mathematically correct when both adjustments are shown (+1 to 199 and −1 from 36); it remains a candidate method, not an approved Cara Cepat. M02 p4's editable text layer contains 248 + 135 = but no editable result/working; the page includes raster background artwork, so confirm that 383 and the place-value/regrouping reasoning are legible in the rendered slide before deciding whether to revise it. M04 factor example 12 ÷ 5 = 2,4 is mathematically valid only as a non-factor contrast and must remain clearly marked as such. M08 p5 chart still requires rendered visual verification of zero baseline, unit intervals, category/value alignment and data consistency; extracted text alone is not enough to certify the graph.

### Reuse and change-control rules

1. The nine design IDs above are canonical. Do not fork or recreate them just to standardize naming. Do not use duplicate M01 “Operasi Arsip Rahasia” designs unless an owner explicitly identifies one as the preferred canonical source.
2. Keep the existing 8-page structure and 16:9 1920×1080 canvas wherever possible. A page may be edited in place; do not add a new deck for each online session.
3. Canva is the visual/slide asset source, not the academic authority. Every mathematical statement, worked example, answer and boundary must trace to the chapter's `raw-materials.md`, `references.md`, and canonical session delivery map.
4. A single chapter design may supply visual material for the chapter's three O1/O2/O3 videos. Session-specific narration, worked examples, checkpoints and practice tasks must still be separately authored from the canonical session map; do not assume one 8-page deck is itself three complete session videos.
5. Reuse backgrounds, characters, icons, diagrams and page composition. Only revise content that fails academic scope, mathematical accuracy, spelling/readability, or story continuity. Do not replace the overall art direction.
6. The opening Kota Numeria teaser remains the one-time world opener, not an extra chapter deck or a repeated session video. Chapter designs transition from the shared city/world identity to their specialist mission.
7. Do not mark Canva-ready solely because a design exists. After the small revisions, run page-by-page visual QA and record revision IDs, affected page numbers, and reviewer evidence in the master plan. No new Canva AI generation is required by this plan.

### Design QA status

- Inventory: 9/9 canonical chapter designs located; each has 8 pages at 1920×1080.
- Text extraction and page metadata: inspected for all nine.
- Text-level academic audit: 72/72 pages extracted and screened; nine confirmed chapter/page findings above block student use pending correction. M02 p4 and M08 p5 remain visual-evidence holds.
- Structural geometry scan: 72/72 pages inspected through Canva editable element data; zero text boxes extend outside the 1920×1080 page bounds. Text-box intersection candidates were found, many from intentionally stacked headings; these are not automatically treated as defects and still require rendered visual sign-off.
- Full rendered visual review: NOT PASSED; diagram geometry, clipping, overlap, contrast, legibility and chart values still require page-level sign-off.
- In-place revisions: NOT APPLIED. The original Canva designs remain unchanged; no design is approved for student-facing production yet.
- New design generation: **NOT REQUIRED / PROHIBITED BY DEFAULT** for this G04 scope. Reuse and small revisions are the planned path.

| 2026-12-19 | `docs/g04-master-plan-numeria-html-roadmap` / PR #95 | Audited all 72 page texts across nine existing Canva chapter presentations against pinned raw materials. Confirmed six content findings (M01 p2, M04 p6, M05 p7, M06 volume, M07 p7, M09 p5), with M05 a critical scope violation. No new Canva generation is required by default. | Canva search/fetch and page metadata: 9/9 canonical designs found, each 8 pages at 1920×1080. Text-level audit: M01 boundary wording, M04 out-of-scope doubling pattern, M05 unlike-denominator operation, M06 volume definition, M07 formal 3D properties, M09 crowded/unsourced example. M02/M03 arithmetic spot-checks passed; M08 chart still requires rendered visual verification. | Added section 3.4; no Canva asset was edited or approved. | Correct the six confirmed findings in the existing Canva designs, show previews before saving, then complete full page-by-page visual QA including M08 chart; reconcile revisions to raw materials/session map before any Canva-ready or student-use sign-off. |
| 2026-12-19 | `docs/g04-master-plan-numeria-html-roadmap` / PR #95 / `437a1aa7d4b90c7bdcdde254e44db09f5093941c` | Continued slide-by-slide audit against canonical raw materials. Expanded confirmed findings from six to nine: M02 p3 subtraction meaning too narrow; M03 p4 multiplication/division wording ambiguous; M04 p5 square-number sequence outside fixed-step pattern scope. Confirmed M05 p7 remains critical. M02 p4 and M08 p5 held for rendered visual confirmation. | Re-read pinned raw materials M01–M09 as needed; inspected Canva page text and structured editable elements for M02 p4 and M03 p4. Confirmed M02 p4 has no presenter notes and its editable text layer exposes only 248 + 135 =; raster background still needs visual confirmation. M03 model is 3 groups × 4 = 12. All read-only Canva transactions were cancelled; no design was changed. | Expanded section 3.4 audit table and Design QA status. | Correct the nine confirmed findings in the existing decks via in-place edits; show previews before saving. Complete rendered visual review of all 72 pages, especially M02 p4 and M08 p5, then reconcile to source/delivery map. No new Canva generation. |
| 2026-12-19 | `docs/g04-master-plan-numeria-html-roadmap` / PR #95 / `9d1e2da134989794a3a96d4129958cc7dcb69a0a` | Added structural text-boundary scan across all 72 Canva pages. | Canva editable element scan: 72/72 pages returned; zero text boxes outside 1920×1080 bounds. Potential text-box intersections recorded as review candidates, not automatically defects; 9/9 read-only transactions cancelled. Rendered visual QA remains NOT PASSED. | Design QA status updated. | Continue rendered page QA and in-place corrections; no Canva changes saved. |



## 3.5 Mandatory Canva revision and visual-QA protocol

This protocol applies to every existing Canva deck used in G04 and is reusable for future CADAS materials. It is a required production gate, not an optional manual polish step.

### A. Inspect before editing
1. Resolve the canonical design ID from the design register; never infer a design from a similar title or use an old/duplicate deck.
2. Read design metadata, page count, page IDs, editable element content, element geometry, text formatting and page dimensions.
3. Extract and audit every page's text against the owning chapter `references.md`, `raw-materials.md`, and the canonical session delivery map. Check concept boundaries, mathematical accuracy, worked examples, answer consistency, units, terminology, spelling and student suitability.
4. Record each finding with design ID, page number, element locator, severity, source evidence, exact correction and downstream dependencies.
5. Open an edit transaction only after the read-only audit identifies a concrete change. Preserve the original deck, page count, visual identity and existing reusable assets unless a documented defect requires otherwise.

### B. Two independent QA lanes — both required
**Lane 1: semantic and structural QA**
- Re-read the draft after each edit; verify exact text, numbers, symbols, fractions, diagram labels and page association.
- Check page dimensions and all element bounding boxes against the page bounds.
- Detect intersecting text/image/shape bounds, but treat intersections as candidates: intentional layering must be distinguished from actual obstruction.
- Check font size, line height, text-box width, alignment, object ordering, grouping and diagram consistency.
- Run academic arithmetic and scope checks against the canonical source. A visually attractive slide does not waive this lane.

**Lane 2: rendered visual QA**
- Obtain the actual page preview from Canva's draft/preview path. If the integration cannot expose or render the preview URL, try the supported Canva export path (PNG/PDF) and inspect the exported pixels.
- If export is unavailable, use an authenticated Canva editor/browser preview or another supported rendering route. Do not treat a URL existing, an element tree, or successful text extraction as proof that the page was visually reviewed.
- Inspect every page at presentation size for clipping, collisions, contrast, font legibility, hierarchy, whitespace, diagram correctness, chart axes/baselines/labels/data alignment, and consistency with the semantic lane.
- Compare the rendered page against the draft element data and source content. Record the preview/export artifact or a reproducible editor-preview evidence pointer.
- If all supported visual routes fail, mark `VISUAL_QA_BLOCKED`; never silently downgrade this to PASS.

### C. Deterministic fallback ladder
For each page, attempt in order:
1. Canva draft thumbnail/preview from the active edit transaction.
2. Canva page thumbnail from the saved design.
3. Supported Canva PNG/PDF export and local pixel inspection.
4. Authenticated Canva editor/browser preview or supported computer-use route.
5. Structural geometry + semantic inspection as partial evidence only.

A failed route triggers the next route, not a stop or an unsupported claim. Record which route failed and why. Lane 2 remains BLOCKED if no rendered pixels can be inspected.

### D. In-place revision and save control
1. Edit the existing canonical deck in place; do not regenerate a new Canva deck to solve a page-level defect.
2. Make the smallest complete correction. For diagrams, revise all dependent labels, numerators/denominators, operators, bars, connectors and captions together; changing only the heading is not sufficient.
3. Re-read the active transaction and inspect the draft preview after changes. Check for stale or missing transaction IDs; if a transaction expires, reopen from the saved original and reapply only after re-auditing the current state.
4. Present the actual draft preview to the owner and obtain explicit approval before committing. Never commit based solely on text/geometry inspection.
5. After approval and commit, read the saved design again and verify that the saved content matches the approved draft. Record design ID, page, transaction/revision, commit status and post-save evidence.
6. If approval/preview is not available, keep the draft uncommitted or cancel it; do not claim the Canva revision is saved.

### E. Per-page evidence manifest and status
Each page must record:
- canonical design ID, page ID/index and source revision;
- content/academic QA status and evidence;
- geometry/layout QA status and evidence;
- rendered visual QA status and preview/export evidence;
- defect IDs and severity, edit transaction/revision, owner approval and post-save verification;
- final page status.

Allowed statuses: `PASS`, `FAIL`, `BLOCKED`, `NOT_RUN`, `STALE`. A deck is Canva-ready only when every page is PASS in both QA lanes and all P0/P1/P2 defects in scope are closed. A single blocked page blocks the deck-level visual sign-off. Text extraction and geometry scans alone can never produce visual PASS.

### F. Reuse in future material production
- Apply this protocol to every Canva deck before it is mapped to narration/video/HTML.
- Preserve existing Canva assets and use in-place revisions by default.
- Add reusable scripts/checks for text extraction, bounds, overlap candidates, typography and source-term/number scans; keep visual sign-off as an evidence-backed render inspection.
- Store the page manifest with the production run and link it from the one operational master plan. Do not create a competing roadmap or duplicate progress ledger.
- Carry recurring failure modes and their proven fallback route into the production playbook and CI checks where technically automatable.

### G. Current G04 Canva execution status (2026-12-19)
- Canonical deck inventory: 9 designs × 8 pages = 72 pages. No replacement deck has been created.
- Draft content corrections are present in the existing Canva designs: M01 p2, M02 p3, M03 p4, M04 p5–p6, M05 p7, M06 p7, M07 p7, and M09 p5. These are draft-state changes only; none is declared saved or final.
- Structured re-read confirms the intended wording and key values in M01, M02, M03, M04, M06, M07 and M09. This confirms content mutation, not final rendered appearance.
- M05 p7: title/body and displayed fraction numerators/denominators were changed toward 1/2 = 2/4 = 4/8. One attempted operation targeted a rectangle with no text and failed; it did not alter that rectangle. The Canva tool explicitly returned `edits_unverified` and requires before/after thumbnail comparison before further edits. Do not commit this page yet.
- Layout risks requiring render inspection: M09 p5 has long calculation/reasoning text in relatively narrow boxes; M04 p6 has a long instruction in a narrow text box; M07 p7 has a long instruction paragraph. Geometry/text extraction alone cannot prove these fit.
- M08 p5 chart and M02 p4 worked arithmetic example remain open audit items; their content/render evidence has not been revalidated in this execution pass.
- Visual route attempted: Canva edit response supplied a signed PNG preview URL, but the URL was inaccessible to the available image-opening/download route in this session. The available Canva tool catalog did not expose a design-export/download action. The visual QA state therefore remains `BLOCKED`, not PASS.
- Current disposition: retain all draft transactions uncommitted. Continue by establishing an accessible rendered-preview route, inspect every changed page plus all 72 saved pages, correct any overflow/collision/chart issues, then obtain owner approval before committing. After commit, re-read the saved designs and update the per-page evidence manifest.

### Source revision pin register — PR #95 head snapshot (2026-12-19)

These are Git blob SHAs for the exact source revisions inspected during this finalization pass. They pin content identity for audit/reproducibility; they do not imply academic approval. The master plan itself is pinned by the PR head commit, and this table must be refreshed whenever any listed source changes.

| Source | Blob SHA |
|---|---|
| Cross-grade session planning | `3e992c79680a30b84ec1c243ee94f7db9e5346d6` |
| Shared session architecture | `ba1ff14ded80cadc3616715330051a3fbf8301aa` |
| Shared student delivery map | `bdf5e62ba69843e6eef4c6e8ded269e1000c5056` |
| Shared HTML/video player contract | `d8a7d186313954e8f02c30233b0da50df6212e58` |
| M01 references / raw / theme | `b08b510f00f5d7df3ae901f10631e019ed2a8a3b` / `fb151efb5d95a5df71c811ce445f7c2c59fe9c1d` / `92320abd57837ab85ac01ad89ddc651620106df6` |
| M02 references / raw / theme | `434f09a2ff8a0fa4d4127ab3ff35f2f633e69289` / `d9e2219f6a1d6de44fcd18aeaf7db6c416d21cfd` / `e2f37dfb2a9601f0ff188f7d38c6597c824d9283` |
| M03 references / raw / theme | `eefcba4f1d497b49e4a186686a736b24ecd9fa64` / `3d8ac2ff6ce9c7b63b136ff0a3949dc2ead78101` / `2d1ea0e420ef999b10a65257195de117388c9a6d` |
| M04 references / raw / theme | `00f77f3e5b42cb1812ad772415d0a099e026989e` / `af4a0aac471c20529aaa6188c9d7e5b95341376a` / `b23ee300c043380c7c47b4dbc96e3c48760308b7` |
| M05 references / raw / theme | `9d116a32d889e4f9ffc7d4520464f4d03d7bea95` / `f54788747ac204f9fc976a4ccb1dc1b6b30e03c1` / `7c33ffa2012abd54cb84a7d806d6604ca7bb7d44` |
| M06 references / raw / theme | `88a637070d59ff3a1464d696ce4a731a3c9ef394` / `f45638c0e107138c600edd88dcddcc7ba8204029` / `f236b53fb872b7c75e554e3ffb565a6c9d8a6eb0` |
| M07 references / raw / theme | `40ee80a1c8b5edccc0a039f0b806e4772ddcf642` / `5c529bc5466b1ccde046cf9c226b8a8599ac8bd4` / `a25cf98e1ba1af61c5b07d2a970a25fc62867de1` |
| M08 references / raw / theme | `1f7761887a9d62d860b4497e694b448d3c6e0e2e` / `c6033507ad96ffedca02b1b0bed9154ba482c721` / `af6c70393ab39c3e4c327f0340806678a425605f` |
| M09 references / raw / theme | `5c9e00e5f9596bc018ee6eafff6774d396033ec9` / `25fad29421b7abfc00317eabc3b9a7a2402a1c2b` / `8ae729d52d296c6f352c24313f20109f84a197b0` |


---

# 6. Execution roadmap to full integrated HTML

Work in chapter order M01 → M09, but allow bounded parallel work only for independent audit/test tasks. Do not parallel-edit one canonical source file or competing versions of the same session. Academic prerequisites must be completed before dependent chapters are marked ready.

## Phase 0 — Establish and pin baseline
Outputs: this master document, source SHA/revision inventory, existing output inventory, 36-session build inventory, decision log and current CI baseline.
Exit: all sources and generated assets are pinned to a reproducible revision; candidate-vs-final distinction is explicit.

## Phase 1 — Academic source lock
For each chapter:
1. Read current `references.md`, `raw-materials.md`, `thematic-concept.md` in full.
2. Reconcile source/curriculum mapping and explicit inclusions/exclusions.
3. Audit every worked example, prompt, item, correct answer, distractor, hint and feedback.
4. Check numerical accuracy, units, alternate valid answers, boundary cases, developmental suitability and prerequisites.
5. Confirm no teacher-only answer/rubric is student-exportable.
6. Resolve documented holds; retain exclusions until valid source/approval is recorded.
7. Record qualified external/academic review separately from internal QA.
Exit: chapter source internally coherent, item-level traceable and has explicit review disposition; no hidden HOLD material enters generation.

## Phase 2 — Numeria learning design lock
For each chapter:
1. Verify city/district/character role and continuity.
2. Verify thematic mechanics directly represent the academic competency.
3. Confirm every video segment maps to an online session and its matching HTML.
4. Confirm O1/O2/O3 sequence and manual clinic handoff.
5. Verify worked-example values differ from guided/independent/transfer values as required by delivery map.
6. Check video narration, storyboard, slide plan, diagram labels, caption/transcript and visual directions.
Exit: pinned thematic design and session media plan with no academic divergence.

## Phase 3 — Session contract reconciliation
For all 36 online rows and 12 manual rows:
1. Validate unique IDs, cycle and chapter mapping.
2. Validate prerequisite chain.
3. Validate video ID, guided HTML ID, independent ID and transfer ID.
4. Validate student prompt, hint 1/2/3, explanatory feedback, evidence and teacher follow-up.
5. Check each O1/O2/O3 instructional role.
6. Check 60-minute manual clinic and teacher explanation <=15 minutes.
7. Check estimated workload for plausibility; learner timing still needs trial.
Exit: one consistent student delivery map; raw/theme rows synchronize to it; no second maintained map.

## Phase 4 — Video/audio production candidate
For every planned video ID:
1. Produce storyboard with complete worked example, prompt, mathematical reasoning, error beat, answer check and transition.
2. Produce narration script and TTS audio using approved voice/provider configuration.
3. Create slides/visuals in approved production route; preserve Numeria design bible and official logo.
4. Generate captions/subtitles and transcript.
5. Validate all spoken numbers, symbols, operations, names, units, formula reading and page mapping.
6. Render/assemble session-specific media. A chapter playlist may compile segments but cannot replace per-session IDs.
7. Run pre-render and post-render QA; measure actual duration; compare audio/video durations; verify no silent gaps, cuts, wrong slide order or unsupported answer key.
8. Save final media hash and source provenance.
Exit: each video ID has usable, checked media assets and all 36 required session media slots are accounted for (a no-video exception is allowed only if authoritative source explicitly states so).

## Phase 5 — Full HTML generation
For each chapter M01–M09, generate one integrated chapter-level HTML container from pinned source and delivery map. Each container must expose its three online sessions as independent, addressable experiences (36 session experiences across 9 physical HTML files).
2. Embed correct session-specific video or approved media fallback.
3. Include full teach/guide/independent/transfer flow appropriate to O1/O2/O3.
4. Capture learner responses and provide staged hints and explanatory feedback.
5. Persist progress/resume locally using player contract.
6. Protect teacher-only keys/rubrics.
7. Include captions/transcript and accessible math/visual descriptions.
8. Include safe completion rules, error handling and graceful media failure state.
9. Generate build manifest and SHA-256 hash.
Exit: exactly 9 chapter-level HTML files, one per chapter, exposing all 36 unique online session IDs with independent state/progress; no missing/duplicate IDs, stale source revision or teacher-only leakage. A legacy 36-standalone-file preview is not the canonical output and must not be counted as satisfying this contract.

## Phase 6 — Automated QA and regression
Run at least:
- Source schema/required-field validation.
- Session-map count/uniqueness/prerequisite/role check.
- Math fixtures including edge values, zeros, regrouping, remainders, equivalence and measurement units.
- Item/answer-key/feedback consistency checks.
- Cross-chapter scope, prerequisite and item-overlap checks.
- Numeria character/district continuity scan.
- HTML build, static validation, script/runtime errors and asset-reference checks.
- Student-safe export scan; secret/teacher-key/rubric leakage tests.
- Keyboard, touch, focus, contrast, captions/transcript, alt text, reduced-motion checks.
- Browser tests for player, checkpoints, answer capture, completion, resume/local persistence and failed media.
- Manifest/source-hash/output-hash/provenance checks.
- Package reproducibility and integrity checks.
Exit: every required gate PASS or a documented non-release HOLD. No P0/P1 defects remain in candidate.

## Phase 7 — Internal candidate audit
1. Review all 36 separately addressable session experiences across the 9 chapter-level HTML containers, not sample sessions only.
2. Verify every video is correctly embedded and matches lesson/session.
3. Verify every session academic sequence, answer explanation and evidence.
4. Reconcile production report with actual file inventory and hashes.
5. Publish internal candidate package/status as `HTML_CANDIDATE_READY_FOR_APP_TRIAL` only when gates pass.
Exit: package ready for app trial, not automatically approved for release.

## Phase 8 — CADAS app handoff and trial
Target application: [saintmi/cadas-cara-cerdas](https://github.com/saintmi/cadas-cara-cerdas). No app code changes are part of this plan until production candidate passes and handoff requirements are reviewed.
1. Confirm app ingest contract, permitted package type, authentication, role checks and private media handling.
2. Validate source commit, package manifest and every file/hash before ingest.
3. Ingest to non-production/trial path first; never overwrite active learning content without versioned rollback.
4. Verify RLS, teacher/student role separation, media authorization and signed/private assets.
5. Run teacher trial(s) and student trial(s) using actual candidate HTML.
6. Capture results, device/browser context, completion, errors, misunderstandings, workload and feedback.
7. Fix findings at source, rebuild affected outputs, rerun regression, re-ingest a new version.
8. Record owner authorization before production/full release.
Exit: owner-approved release evidence exists. Production deployment is governed by main app repo release policy.

---

# 7. Master checklist — update every work session

**Status vocabulary**
- `NOT_STARTED`: not yet examined.
- `IN_PROGRESS`: being worked; no completion claim.
- `PASS`: acceptance criteria satisfied and evidence linked.
- `HOLD`: blocked by source, decision, review, dependency or risk.
- `FAIL`: tested and did not meet criteria.
- `STALE`: prior PASS invalidated by changed source/output/dependency.
- `N/A`: explicitly not applicable with reason.

A checkbox may be marked `[x]` only when status is PASS and evidence is included.

## 7.1 Governance and source baseline

| ID | Task / acceptance criteria | Status | Evidence / last update |
|---|---|---|---|
| GOV-01 | Master plan is versioned in this G04 directory and linked from directory entry point. | PASS | PR #95; README index links this exact master plan; operational contract finalized in commit `258a8048c0716ac00186654eecf09bcfe2a56851` |
| GOV-02 | Registry matches exactly 9 G04 chapter dossiers M01–M09. | PASS | Chapter Registry; tree inventory confirms 9 dossiers |
| GOV-03 | Authority chain and no-duplicate-source rule confirmed against production README and G04 shared README. | PASS | Both source documents read; one maintained student delivery map |
| GOV-04 | Pin current session planning, registry, nine references/raw/theme, session architecture, delivery map, player contract and cross-chapter QA revisions. | IN_PROGRESS | Full SHA ledger required |
| GOV-05 | Inventory generated output and identify candidate/stale/final status by session ID and hash. | IN_PROGRESS | 18 Dec manifest: 36 legacy standalone HTML candidates; superseded by the 19 Dec canonical 9-container contract and must be revalidated/regenerated before candidate-ready |
| GOV-06 | Reconcile current G04 branches/PRs; no conflicting branch or parallel source edit. | HOLD | PR #95 branch is 14 commits ahead and 1 behind current main after PR #94 merge; CI for finalization commit is queued (run 50435051417); synchronize before merge |
| GOV-07 | Checklist and Progress Ledger updated on every work session and PR. | IN_PROGRESS | Mandatory protocol in section 11 |

## 7.2 Academic/source audit — all 9 chapters

| ID | Chapter | Acceptance criteria | Status | Evidence / last update |
|---|---|---|---|---|
| AC-M01 | M01 | Bilangan/place value/zero/10.000 boundary; estimate caveat; all items, hints, keys and edge cases traceable; no operations/factors in M01. | IN_PROGRESS | Raw/theme read; item audit and external review remain |
| AC-M02 | M02 | Addition/subtraction range, regrouping, context, compensation candidate boundaries; arithmetic and feedback verified. | IN_PROGRESS | Raw/theme read; compensation not approved shortcut |
| AC-M03 | M03 | Multiplication/array, partitive vs quotitive division, remainder decisions, number-range boundary; validate item/key variants. | IN_PROGRESS | Raw/theme read; source/CP discrepancy retained |
| AC-M04 | M04 | Factors/multiples/patterns/unknown values only within G04 mapping; no formal KPK/FPB/algebra/negative numbers. | IN_PROGRESS | Raw/theme read; factor-pair scan not approved shortcut |
| AC-M05 | M05 | Same whole/equal partition, equivalent fractions, decimal/percent limits; no unsupported conversion generalization. | IN_PROGRESS | Raw/theme read; item audit remains |
| AC-M06 | M06 | Length/mass/area/volume distinct; conversion and measurement tolerances source-correct; no number-only shortcut. | IN_PROGRESS | Raw/theme read; Numeria alignment in PR #94 |
| AC-M07 | M07 | Shape properties/classification and composition; familiar solids retrieval only; Q07 remains excluded/HOLD. | HOLD | Raw/theme read; Q07 exclusion retained |
| AC-M08 | M08 | Table/pictogram/bar-chart legends/scales correct; conclusions bounded by sample/respondents; no formal probability. | IN_PROGRESS | Raw/theme read; item-level check remains |
| AC-M09 | M09 | Integration tasks use prior competencies only; cross-domain reasoning and keys verified; rubric pending policy approval. | HOLD | Raw/theme read; rubric PENDING_ASSESSMENT_POLICY_REVIEW |

## 7.3 Numeria world bible and thematic continuity

| ID | Task / acceptance criteria | Status | Evidence / last update |
|---|---|---|---|
| NUM-01 | Kota Numeria is one G04 city/world; no “Kota Nara” variant. | PASS | 9 themes reviewed; no Kota Nara string found |
| NUM-02 | Nara is archive keeper/city guide/coordinator; never city name or sole topic teacher. | PASS | M01 and continuity bridges |
| NUM-03 | District/local specialist register consistent across all nine themes. | IN_PROGRESS | Master register in section 3.2; verify after M06 PR |
| NUM-04 | Every theme explicitly locates mission/district inside Numeria. | IN_PROGRESS | M06 alignment merged in PR #94 (merge commit e38f591e31627586e9a26c3abcbd20b33f15374b) |
| NUM-05 | Numeria map, palette, character sheet, logos, location names and visual grammar canonical, age-appropriate and accessible. | IN_PROGRESS | Owner-supplied 15.083s pixel-art teaser reviewed; visual grammar captured in section 3.3; full asset/character bible review remains |
| NUM-06 | Story language, scene numbers, props, labels and narration agree with raw materials/delivery map; story never alters mathematics. | NOT_STARTED | Per-video storyboard and HTML audit required |
| NUM-07 | M09 brings together specialists without repeating M04 or adding mathematics. | IN_PROGRESS | M09 continuity bridge present; task verification remains |

## 7.4 Session-map and instructional design reconciliation

| ID | Task / acceptance criteria | Status | Evidence / last update |
|---|---|---|---|
| SES-01 | Exactly 12 cycles / 48 sessions / 36 online / 12 manual. | PASS | Session planning + G04 architecture |
| SES-02 | Exactly 36 unique online IDs and 12 unique manual IDs. | IN_PROGRESS | Canonical delivery map; automated report required |
| SES-03 | Each O1 includes concept explanation and worked example. | IN_PROGRESS | Per-session content audit required |
| SES-04 | Each O2 includes guided task, three-stage hints and explanatory feedback. | IN_PROGRESS | Per-session content audit required |
| SES-05 | Each O3 includes application/reasoning/transfer without new concept. | IN_PROGRESS | Per-session content audit required |
| SES-06 | Guided vs independent vs transfer items distinct where required; numbers/roles/context validated. | IN_PROGRESS | Per-session item-role audit required |
| SES-07 | Manual clinics have intervention, evidence and recheck; explanation <=15/60 minutes. | IN_PROGRESS | Map contains estimates; timed pilot pending |
| SES-08 | Raw/theme session addenda synchronize with sole student delivery map. | IN_PROGRESS | Automated row-level report required |
| SES-09 | Workload estimates tested with learners; estimates not presented as measured results. | NOT_STARTED | Trial evidence required |

## 7.5 Video, narration, audio and visual assets

| ID | Task / acceptance criteria | Status | Evidence / last update |
|---|---|---|---|
| MED-01 | All 36 online media slots accounted for with correct ID and disposition. | IN_PROGRESS | 18 Dec manifest: 1 generated, 35 pending |
| MED-02 | Required video has storyboard with worked example, reasoning, misconception, feedback and handoff. | IN_PROGRESS | Per-session artifact audit required |
| MED-03 | Narration scripts validated against source and spoken numbers/symbols. | IN_PROGRESS | Per-session TTS/script QA required |
| MED-04 | Approved TTS voice/provider, audio duration and hash recorded. | IN_PROGRESS | Charon/Gemini manifest for M01-C1-O1 only |
| MED-05 | Slide mapping, diagrams, captions, transcript and labels pass. | IN_PROGRESS | Per-session QA required |
| MED-06 | Media durations, sync, integrity and hashes pass. | IN_PROGRESS | 1 candidate media; 35 pending per baseline |
| MED-07 | Asset provenance/rights recorded; official CADAS logo used. | IN_PROGRESS | Source teaser provenance + SHA-256 recorded in section 3.3; repository binary upload and rights/official-logo audit remain |
| MED-08 | No video leaks private answer to independent/transfer assessment. | IN_PROGRESS | Automated scan + manual QA required |

## 7.6 Integrated student HTML — 36 sessions

| ID | Task / acceptance criteria | Status | Evidence / last update |
|---|---|---|---|
| HTML-01 | Exactly 9 chapter-level student HTML containers expose all 36 canonical online sessions as separately addressable experiences. | IN_PROGRESS | Historical manifest lists 36 candidate HTML records (18 Dec 2026); not yet reconciled to the canonical 9-container output contract. |
| HTML-02 | Every HTML built from pinned raw/theme/delivery revisions; no stale source. | IN_PROGRESS | Cross-check source hashes required |
| HTML-03 | Correct session video embedded; checkpoint pause/resume works. | IN_PROGRESS | M01-C1-O1 browser smoke PASS; 35 pending |
| HTML-04 | O1/O2/O3 teaching/practice/transfer flow complete and role-appropriate. | IN_PROGRESS | Full 36-session content review |
| HTML-05 | Response capture, validation, explanatory feedback and retry correct. | IN_PROGRESS | Full item backtest |
| HTML-06 | Local persistence/resume, completion and evidence reliable; no false completion. | IN_PROGRESS | Candidate browser smoke for one session |
| HTML-07 | Visuals/captions/transcripts have accessible equivalents. | IN_PROGRESS | Per-session accessibility audit |
| HTML-08 | Keyboard/touch/focus/contrast/reduced-motion pass. | IN_PROGRESS | Full browser/accessibility matrix |
| HTML-09 | No keys/rubrics/secrets or privileged backend assumptions in HTML. | IN_PROGRESS | Security/export scan |
| HTML-10 | Assets local or approved secure URLs; no broken/orphan media. | IN_PROGRESS | Package reference audit |
| HTML-11 | Reproducible build or recorded permitted nondeterminism; SHA-256 per file. | IN_PROGRESS | Manifest/hash verification |
| HTML-12 | 36-session manifest, inventory, source commit and QA evidence complete. | IN_PROGRESS | Historical 36-file summary is not the current 9-container/36-route manifest; refresh after builder contract verification |

## 7.7 Automated QA, security, accessibility and regression

| ID | Task / acceptance criteria | Status | Evidence / last update |
|---|---|---|---|
| QA-01 | Registry/planning reconcile to 9 chapters, 12 cycles, 48 sessions, 36 online HTML. | PASS | Source figures reconcile |
| QA-02 | Math regression fixtures and answer/hint/feedback validators pass. | IN_PROGRESS | Historical 81-fixture count needs current run/report link |
| QA-03 | Chapter/cross-chapter scope, prerequisite, duplicate-item scans pass. | IN_PROGRESS | QA source exists; current run evidence needed |
| QA-04 | Numeria continuity/naming scan passes across student/story assets. | IN_PROGRESS | 18 canonical source docs scanned; generated outputs pending |
| QA-05 | HTML validation, browser runtime, asset/console/network checks pass for 36. | IN_PROGRESS | Candidate browser smoke for one session |
| QA-06 | Student-safe export, teacher-key/rubric/secret leakage checks pass. | IN_PROGRESS | Full 36 HTML/package scan required |
| QA-07 | RLS/privacy/authorization/media access pass in target environments. | IN_PROGRESS | Link current CI; app trial pending |
| QA-08 | Accessibility testing passes across session templates and representative content. | IN_PROGRESS | Current evidence required |
| QA-09 | Provenance, hashes, deterministic rebuild and stale-source detection pass. | IN_PROGRESS | Candidate summary; reproducibility proof required |
| QA-10 | Any P0/P1 defect blocks candidate-ready until fixed and revalidated. | PASS | Blocking policy in this plan |

## 7.8 Production package and internal handoff

| ID | Task / acceptance criteria | Status | Evidence / last update |
|---|---|---|---|
| PKG-01 | Exactly 9 chapter-level HTML containers and referenced assets exist; all 36 session IDs are independently addressable; no missing/extra session IDs. | IN_PROGRESS | Historical 36 standalone HTML inventory is non-canonical; builder and manifest verification required |
| PKG-02 | Manifest lists source revisions, generator, output/media hashes, QA and timestamps. | IN_PROGRESS | Existing candidate summary is partial |
| PKG-03 | Clean rebuild reproduces package hash or documents expected changes. | NOT_STARTED | Rebuild/repro test needed |
| PKG-04 | Internal audit checks all 36 sessions, not sample-only. | NOT_STARTED | Audit ledger needed |
| PKG-05 | Candidate status becomes `HTML_CANDIDATE_READY_FOR_APP_TRIAL` only when all Finish A gates pass. | HOLD | Current `HTML_CANDIDATE_NOT_RELEASED` |

## 7.9 CADAS app integration and trial

| ID | Task / acceptance criteria | Status | Evidence / last update |
|---|---|---|---|
| APP-01 | Verify app package-ingest contract and compatibility before ingest. | NOT_STARTED | App repo audit required after Finish A |
| APP-02 | Verify authenticated ingest/private storage/signed URLs/RLS/role separation. | NOT_STARTED | Target app trial evidence required |
| APP-03 | Ingest to isolated trial version; active content untouched and rollback exists. | NOT_STARTED | No app ingest recorded |
| APP-04 | Teacher trial completed and documented with actual candidate HTML. | NOT_STARTED | Evidence required |
| APP-05 | Student trial completed and documented with actual candidate HTML. | NOT_STARTED | Evidence required |
| APP-06 | Trial findings fixed at source; affected package rebuilt and regressions pass. | NOT_STARTED | Evidence required |
| APP-07 | Owner authorizes use/release with exact source/package SHA and scope. | HOLD | Never inferred from CI or trial |
| APP-08 | Main app release policy followed; no production deploy from this repo. | NOT_STARTED | App release evidence required |

---

# 8. Current baseline — evidence, not assumptions

Last recorded shared summary at `g04-shared/outputs/g04-html-v4c-manifest.summary.json`:
- Generated: 2026-12-18T07:15:06Z.
- Status: `HTML_CANDIDATE_NOT_RELEASED`.
- Build backtest: PASS.
- Expected canonical HTML containers: 9; addressable online sessions: 36; manual sessions: 12. The 18 Dec manifest's 36 standalone HTML candidates are legacy preview outputs, not proof of the current canonical container contract.
- Chapters: 9.
- Video assets generated: 1; pending: 35.
- Browser smoke: PASS for a candidate media/checkpoint flow, including pause, response capture, resume and local persistence.
- Media record: M01-C1-O1, candidate v4c MP4; duration 415,500 ms; audio 415,470 ms; voice Charon; source manifest/hash details retained in summary.
- Academic approval: PENDING.
- Teacher trials: PENDING.
- Student trials: PENDING.
- Application ingestion: PENDING.
- Durable media storage: PENDING.
- Full release: NOT_AUTHORIZED.

**Interpretation:** the 18 Dec record proves a historical 36-standalone-file preview baseline and one session's media/browser evidence. It does not prove the canonical 9-container build, 36 independent session routes/states, or 36 videos. Treat those legacy HTML outputs as non-canonical until rebuilt and verified against the current contract.

G04 integrated audit records an internal content-audit disposition, but explicitly leaves external academic review, academic/owner approval and learner pilot as separate release gates. Preserve that distinction.

---

# 9. Release gates and defect severity

## 9.1 Severity
- **P0 — Critical:** wrong mathematics/answer, student sees teacher key/secret, unsafe data exposure, broken core learning path, false mastery/completion. Blocks affected output and Finish A.
- **P1 — Major:** missing session/asset, wrong video-to-session mapping, incomplete explanation/practice/feedback, broken checkpoint/progress, inaccessible required interaction, wrong district/story changes mathematical meaning. Blocks candidate-ready.
- **P2 — Moderate:** clarity, visual hierarchy, non-blocking copy/continuity, secondary feedback improvement. Schedule it; do not conceal P0/P1.
- **P3 — Polish:** optional decorative enhancement that does not impair content or access.
- Uncertain severity stays at the higher plausible level until tested.

## 9.2 Candidate-ready gate (Finish A)
- [ ] 9/9 chapter-level HTML player containers verified; all 36 online session IDs independently addressable within the correct chapter player; required media slots reconciled.
- [ ] All P0/P1 findings closed with evidence.
- [ ] Item-level academic/source traceability and arithmetic validators pass.
- [ ] Student-safe privacy/security, teacher-key exclusion and export scans pass.
- [ ] HTML/player/browser, persistence, checkpoint and asset tests pass.
- [ ] Accessibility and caption/transcript tests pass.
- [ ] Cross-chapter coherence, Numeria continuity and scope checks pass.
- [ ] Source/output manifests and hashes are complete and verifiable.
- [ ] Clean build/reproducibility and package integrity pass.
- [ ] Internal 36-session audit complete.
- [ ] Candidate status changed only with evidence linked.

## 9.3 App-trial/release gate (Finish B)
- [ ] App ingest contract reviewed and versioned.
- [ ] Trial ingest authenticated and isolated; no active content overwritten.
- [ ] Storage/media access/RLS/roles tested.
- [ ] Teacher trial evidence captured.
- [ ] Student trial evidence captured.
- [ ] Trial defects fixed and regression passes.
- [ ] Owner decision recorded with exact source/package hash and scope.
- [ ] Main app release controls green and followed.
- [ ] No public YouTube upload or production deploy inferred from checklist.

---

# 10. Per-session checklist template

Use for each of the 36 online session IDs; duplicate rows in a working issue/report, but do not create another canonical delivery map.

| Gate | Acceptance | Status | Evidence |
|---|---|---|---|
| Source | references/raw/theme/delivery map revisions pinned | NOT_STARTED | |
| Scope | Prerequisite and exclusions valid | NOT_STARTED | |
| Academic | Example/prompt/key/distractors/hints/feedback verified | NOT_STARTED | |
| Story | Numeria district and specialist correct; story not altering math | NOT_STARTED | |
| Video | Correct session ID, storyboard, narration, captions, transcript and measured QA | NOT_STARTED | |
| HTML | Complete O1/O2/O3-specific integrated experience | NOT_STARTED | |
| Assessment | Guided, independent and transfer roles correct/distinct | NOT_STARTED | |
| Privacy | No teacher keys/rubrics/secrets; student-safe output | NOT_STARTED | |
| Accessibility | Keyboard/touch/focus/contrast/reduced-motion/alt text | NOT_STARTED | |
| Runtime | Browser/checkpoint/response/resume/completion/media fallback | NOT_STARTED | |
| Provenance | Manifest and output SHA-256 verified | NOT_STARTED | |
| Regression | Chapter and cross-chapter backtests pass | NOT_STARTED | |

---

# 11. Mandatory progress update protocol — every work session

**The checklist is the progress ledger, not a final report written at the end.**

At the start of every work session:
1. Read this master plan first.
2. Read current Git status/branch/PR and source revisions for the task.
3. Find all affected checklist rows.
4. Verify last evidence still matches current source hashes; mark dependent PASS rows `STALE` if sources changed.

During work:
1. Work on one canonical source per edit sequence.
2. Parallelize only independent audit/test tasks; do not race updates to the same file/branch.
3. Record blockers as HOLD with owner/decision/dependency and next deterministic action.
4. Preserve historical failure/PASS evidence; supersede with dated entries.

Before ending the work session:
1. Update affected checklist statuses and evidence.
2. Update Progress Ledger below with timestamp, branch/PR/commit, what changed, tests run/result, files/output hashes affected and next task.
3. Update chapter README only if index/status actually changes; do not duplicate the plan.
4. Mark dependent outputs STALE until rebuilt if a source changed.
5. Commit checklist update in same PR/change as the work it records.

If no Git write is possible, report the exact blocker; do not claim checklist was updated. This protocol applies to subsequent CADAS production work sessions and requires an explicit Git progress update.

## 11.1 Progress Ledger

| Date (UTC) | Branch / PR / commit | Work completed | Tests / evidence | Checklist rows changed | Blocker / next task |
| 2026-12-19 | `docs/g04-master-plan-numeria-html-roadmap` / PR #95 / superseded by `a851a6c` and `21788fb` | Established the single operational front door, entry/exit protocol, source ownership, evidence-based closure and historical-draft precedence. The initial output wording conflict was subsequently resolved at documentation level in the later ledger entry below. | Master plan, cross-grade planning, session architecture, student delivery map and player contract inspected. | Section 0.0. | Implementation and app-ingest evidence remain P1/HOLD. |
|---|---|---|---|---|---|
| 2026-12-19 | `docs/g04-master-plan-numeria-html-roadmap` / PR #95 / `258a8048c0716ac00186654eecf09bcfe2a56851` | Finalized the operational front door, corrected duplicate section numbering/order, reconciled the 9-container/36-session HTML contract across roadmap and baseline, and added exact source blob pins for the 9 chapter dossiers plus shared controls. | Read all 9 references, 9 raw-materials, 9 thematic concepts, cross-grade planning, session architecture, student delivery map and player contract. Canva: located all 9 canonical decks and read page-level content for all nine; confirmed 3 exact content corrections (M05 p7, M07 p7, M09 p5) plus targeted copy/typography checks. PR #95 CI run 50435051417 queued; branch remains 14 ahead / 1 behind main. | GOV-01; GOV-04/05/06; HTML-12; PKG-01; sections 3.5, 5.1, 6, 7, 8. | Await CI; safely synchronize the one behind commit; complete Canva in-place correction previews and page visual QA; verify builder and current 9-container manifest. |
| 2026-12-19 | `docs/g04-master-plan-numeria-html-roadmap` / PR #95 / `c16e992a0c59e0d02dc48196d746d771db3ea96e` | Added canonical visual-opener specification based on the owner-uploaded Kota Numeria teaser; defined visual grammar, story placement, teaser-to-chapter-to-session-HTML chain and asset acceptance gates. | Uploaded MP4 verified locally: 16,303,167 bytes; H.264 1344×768; AAC; 15.083333s; SHA-256 `4432d4e91c2286387868b32b33a221f16e684a6dfab9865d6b9d8b752881585d`. PR #95 CI run 50433020135: 7/7 jobs PASS at head `c16e992a...`. PR #94 CI run 50431200373: 7/7 jobs PASS and merged as `e38f591e31627586e9a26c3abcbd20b33f15374b`. Binary still not in Git; connector has no binary upload action accepting this local file. | NUM-03/04 updated for merged M06 alignment; NUM-05, MED-07; section 3.3 visual opener gates. | Resolve PR #95 base synchronization after PR #94 merge; transfer MP4 through supported Git binary path, verify repository hash; refresh CI and link checks. |

---

# 12. Owner decisions and controlled holds

Do not invent owner decisions. Each decision entry must contain exact issue, options, recommendation/evidence, affected IDs, owner decision/date and downstream regeneration.

Current controls:
- M02 compensation: candidate only; do not label approved Cara Cepat.
- M04 factor-pair scan: candidate only; no approved shortcut.
- M01/M03/M06/M07/M08/M09: respect NO_VALID_SHORTCUT/not-established decisions in raw materials; do not force a shortcut.
- M07 solid-shape Q07: excluded/HOLD until direct source evidence and academic review explicitly authorize it.
- M06 real measurement tolerance: teacher determines from actual object/tool.
- M09 0–3 rubric: `PENDING_ASSESSMENT_POLICY_REVIEW`.
- Any open source conflict, item-key disagreement or unclear assessment convention: HOLD affected item; do not invent resolution.
- External audit, academic approval, teacher/student trials and owner release authorization are separate evidence records.

Decision log (append only):
| ID | Issue | Affected IDs | Decision owner | Decision / date | Evidence | Downstream rebuild |
|---|---|---|---|---|---|---|
| DEC-001 | Numeria identity: one city; Nara is guide, not city | G04-M01–M09 | CADAS owner | Captured in plan 2026-12-19; no “Kota Nara” variant | 9 themes + 9 raw materials inspected; no “Kota Nara” in the 18 canonical docs | Scan generated story assets |
| DEC-002 | M06 theme explicitly embeds expedition in Numeria | G04-M06 | CADAS owner/repo gate | PR #94 merged after required CI PASS on 2026-12-19 (merge commit e38f591e31627586e9a26c3abcbd20b33f15374b) | PR #94 | Re-pin theme after merge; rebuild affected media/HTML |

---

# 13. First execution queue

1. Merge/reconcile this master plan and M06 Numeria alignment under required repository CI; no direct-main bypass.
2. Pin exact revisions for all 9 references, raw materials, thematic concepts and shared session records.
3. Inspect the builder, then audit the 9 chapter-player outputs against all 36 canonical session IDs; record container paths, session route/state mapping, manifest entries and hashes/status.
4. Establish a per-session video/audio/slide/HTML candidate matrix; refresh the 35-pending figure from current manifest instead of assuming unchanged.
5. Prioritize M01 existing outputs for full academic/item/media/HTML QA; complete one chapter end-to-end as repeatable reference.
6. Run batchable checks for M02–M09; keep M07 Q07 excluded and M09 rubric held.
7. Fix at source; regenerate stale chapter/session outputs; run regression after each batch.
8. Complete Finish A, then start CADAS app trial handoff. Do not start app production deployment as a shortcut around unfinished production.

**Next work session:** read this file first, update ledger/checklist, then continue from the first open item. Do not ask the owner to repeat a known source, session count, repo, character or current status.



### Canva audit execution — 2026-12-19 (continued)

**Scope inspected:** M01 p7, M02 p4, M04 p6, M05 p7, M07 p7, M08 p5, M09 p5. All nine canonical Canva design IDs remain the existing source designs; no replacement deck was created.

**Draft changes applied in Canva (not committed/saved):**
- M01 p7: corrected the missing plus sign in the place-value decomposition so the second line reads `4.000 + 0 + 50 + 2 = 4.052`. Canva returned `edits_unverified`; rendered comparison remains outstanding.
- M04 p6: replaced the doubling pattern `2, ?, 8, 16` and factor-based prompt with the additive pattern `3, 6, ?, 12` and instruction to add 3 each step. The answer is 9. Canva returned `applied_unverified`; rendered comparison remains outstanding.
- M07 p7: replaced the out-of-scope formal-property description with a familiar-solid matching task (cube, cuboid, cylinder, cone, sphere). The text box auto-expanded from about 144 px to 195 px high, encroaching on the next instruction line; this is a confirmed geometry collision in the structured layout and remains a required correction after visual review. Canva returned `edits_unverified`.

**Audit findings / status:**
- M02 p4: the apparent `248 135 + =` extraction is not evidence of missing operators. Structured element data shows separate text objects for `248`, `+`, `135`, and `=`. Keep open only for visual confirmation; no edit applied.
- M05 p7: title/body are changed in the earlier draft toward `1/2 = 2/4 = 4/8`, but the diagram still contains legacy number labels and image-backed fraction graphics. The extracted labels do not yet establish that the three diagrams represent 1/2, 2/4 and 4/8. **HOLD further edits to this diagram until an actual before/after render can be inspected.**
- M08 p5: category labels and vertical scale values (0–6) are present in structured content. The actual bar heights and category-to-value mapping are image/shape-backed and cannot be validated from text extraction alone. No chart correction is authorized without visual/source-data confirmation.
- M09 p5: the current saved page still contains the older worked example `6 + 4 = 10; 10 − 3 = 7` in narrow text boxes (about 216 px and 287 px wide). The alternative `248 + 175 ...` remains an unverified draft from earlier work; do not substitute it until its academic source is checked and its preview is inspected.
- Thumbnail URLs are returned by Canva, but the available image-opening path rejects the Canva media URLs. Consequently, the rendered-pixel comparison step is **VISUAL_QA_BLOCKED**, not PASS. The structured content/geometry audit is useful partial evidence only.

**Current Canva gate:** `DRAFT_EDITS_UNVERIFIED / VISUAL_QA_BLOCKED`. No Canva draft has been committed. Do not claim that the nine decks are final, saved or visually approved.

**Next deterministic actions:**
1. Establish a supported authenticated Canva preview route or obtain supported PNG/PDF exports for the existing nine designs; do not regenerate decks.
2. Inspect before/after renders for every edited page and all 72 pages. Prioritize M05 p7, M07 p7 collision, M04 p6, M01 p7, M09 p5, M08 p5 and M02 p4.
3. Correct only verified defects in the same existing designs; re-read and compare each changed page after each correction.
4. Keep every transaction open/uncommitted until preview evidence is available. Then present the actual previews for owner approval; commit only after explicit approval.
5. Record a per-page evidence manifest with `PASS`, `FAIL`, `BLOCKED`, `NOT_RUN` or `STALE`; no rendered preview means `BLOCKED`.
6. In parallel, verify the academic source for M09's worked example and the intended data values for M08's chart before changing either.


- **Additional preview-route blocker (2026-12-19):** Vercel Sandbox desktop could not be started because the connected Hobby plan returned HTTP 402 (`Snapshots Storage usage limit exceeded`). No desktop session was created and no retry was made. This is an environment/plan limit, not a Canva design failure. Use a supported Canva export or an already-authorized preview route; do not delete snapshots or alter billing settings as an unapproved workaround.

### Canva audit execution — 2026-12-19 (follow-up)

**Additional structured verification of existing drafts (no save/commit in Canva):**
- M07 p7: shortened the instruction to `Cocokkan benda dengan bentuk kubus, balok, tabung, kerucut, atau bola.`. Structured re-read confirms the text box returned to 144 px high, ending at y≈802; the next instruction starts at y≈830, leaving about 28 px clearance. This resolves the measured text-box collision at the geometry level, but remains `VISUAL_QA_BLOCKED` until a rendered preview is inspected.
- M04 p6: structured re-read confirms the intended pattern is `3, ?, 9, 12` and the instruction says add 3 each step. Mathematical answer is 6, **not 9**. The earlier status note that listed 9 as the answer was incorrect and is superseded. Correct progression: 3, 6, 9, 12. The blank is second position, so the answer is 6. The visible sequence elements are correct as 3, ?, 9, 12.
- M01 p7: structured re-read confirms `4.000 + 0 + 50 + 2 = 4.052`; the other decomposition line still reads `4.052 = 4.000 + 0 + 50 +2` (spacing before 2 is inconsistent but value is correct). The four place-value labels and digits are consistent.
- M05 p7: structured re-read confirms title and explanation, but also reveals the diagram's visible fraction labels include `1/2`, another `1/2`, `3/6`, and `4/8` (additional labels appear in image-backed artwork). It therefore does **not** yet present the intended clean equivalence chain `1/2 = 2/4 = 4/8`. Do not attempt more edits based only on this extraction; inspect the diagram render and then make a deliberate in-place correction to the existing three-part visual.
- Canva's `get_design_pages` returns page thumbnails as signed media URLs, but opening those URLs through the available web path returns Internal Error. Vercel Sandbox desktop remains blocked by the connected Hobby plan's snapshot-storage limit (HTTP 402). Therefore no actual rendered-pixel comparison has been completed.

**Corrected gate and answer note:** M04 p6 missing term = 6. M07 p7 text geometry is improved but not visually approved. M05 p7 remains a content/diagram mismatch. All Canva edits remain draft/uncommitted and require the user-visible Canva review flow or a supported rendered export before saving.

**Next execution order:**
1. Resolve a usable preview/export route without creating replacement Canva designs.
2. Fix M05 p7's fraction diagram to show exactly `1/2 = 2/4 = 4/8`, preserving the existing composition and checking all numerator/denominator labels and shaded portions in the rendered page.
3. Recheck M04 p6 visually; answer key for the missing term is 6.
4. Recheck M07 p7's shortened text and ensure the following prompts remain visible.
5. Complete the remaining 72-page visual review and correct only defects supported by page/source evidence.
6. Use the Canva review interaction to show changed pages for owner approval; save only after the user's explicit action. Then reread saved pages and close the per-page evidence manifest.


### Canva preview route research — 2026-12-19

**Purpose:** remove the rendered-preview blocker for the nine existing G04 Canva decks without creating replacement designs or committing unreviewed edits.

**Verified official Canva behavior**
- Canva page-thumbnail URLs returned by `get-design-pages` are signed, expire after 15 minutes, and require the complete query string. They must be consumed immediately; do not persist, strip query parameters, or reuse them later. Official references: Canva MCP `get-design-pages` and Connect API `Get design pages`.
- Canva's export workflow is asynchronous: create export job, poll its job ID until `success` or `failed`, then consume the returned `urls[]` immediately. Export URLs are valid for 24 hours.
- PNG export supports selected page numbers; with `as_single_image=false` (default), multi-page designs return one image URL per page. PNG is preferred for visual QA; PDF is a fallback when page-by-page raster output is unsuitable.
- The Connect API export endpoints require an authenticated Canva OAuth access token with `design:content:read` for a user-authorized app (or `service:design:content:read` for service apps). Export job endpoints are `POST /rest/v1/exports` and `GET /rest/v1/exports/{exportId}`.
- Canva's official MCP catalog lists `get-export-formats` and `export-design` as supported tools, with `export-design` listed for all Canva plans (quality/asset licensing can still constrain the result). The current connected Canva tool inventory in this environment includes neither `get_export_formats` nor `export_design`. This is a connector/tool-exposure gap, not evidence that the G04 designs cannot be exported.
- Canva's troubleshooting guidance recommends checking the actual connected tool list and comparing behavior with Canva MCP Inspector. If expected tools are missing, the client may not expose them. Signed URLs also need correct redirect resolution and immediate rendering.

**Evidence / official references**
- Create export job: https://www.canva.dev/docs/apps/rest-apis/reference/exports/create-design-export-job/
- Get export job: https://www.canva.dev/docs/apps/rest-apis/reference/exports/get-design-export-job/
- Export formats: https://www.canva.dev/docs/apps/mcp/tools/get-export-formats/
- Export design MCP tool: https://www.canva.dev/docs/apps/mcp/tools/export-design/
- Page thumbnails and 15-minute expiry: https://www.canva.dev/docs/apps/mcp/tools/get-design-pages/
- MCP troubleshooting / missing tools / signed URL handling: https://www.canva.dev/docs/apps/mcp/verify-app/

**Recommended implementation — no deck regeneration**
1. Preferred: expose/enable Canva MCP `get-export-formats` and `export-design` in the connected tool integration. Query supported formats for one existing design, then export only the target page as PNG.
2. Fallback: use Canva Connect API with an already-authorized OAuth integration. Confirm the existing app has `design:content:read`; do not create a new OAuth app or request credentials in chat. Create a PNG export job for the single page, poll boundedly, and download the returned URL immediately.
3. Preview adapter must follow redirects, preserve the entire signed URL/query string, fetch the image bytes immediately, and pass the image bytes to the visual inspection runtime. Never store signed URLs in Git, logs, the roadmap, or persistent manifests.
4. Test first on existing M05 page 7 (highest diagram risk). Verify image dimensions, page identity, and that the returned image actually renders. Only then scale to other priority pages and eventually all 72 pages.
5. Draft edits remain a separate gate: an export of the saved design does not prove it contains uncommitted transaction edits. Do not commit a draft just to obtain an export. For draft-state review, use the thumbnail returned by the same active editing transaction if the client can render it; otherwise use the approved Canva review UI or wait for a supported draft-preview route.
6. Keep the existing approval rule: preview all edited pages, present evidence to the owner, and commit only after explicit approval. No Canva design has been saved or approved by this research update.

**Current decision/status**
- Preview strategy selected: single-page PNG export via official Canva MCP export tool; Connect API is the fallback.
- Environment status: `EXPORT_TOOL_NOT_EXPOSED / VISUAL_QA_BLOCKED`. The official capability exists, but is absent from this session's connected Canva tool list; no export job has been started and no PNG has yet been obtained.
- Do not use a generic HTTP fetch, undocumented endpoint, guessed token, or browser workaround to bypass Canva authentication.
- Do not use Vercel Sandbox desktop as the primary route; the previously recorded Hobby snapshot-storage HTTP 402 remains an independent blocker.
- Next execution: enable the two official export tools in the Canva connection (or route through an existing authorized Connect API integration), test M05 p7 only, then update the page evidence register before expanding to the 72-page review.


### Canva draft-preview route test — 2026-12-19 (after export research)

**Test:** M05 page 7, existing active Canva transaction `7572202600285072340`, design `DAHdfAimB3w`. Read the same transaction with `thumbnails` and `design_content` for page 7; no edit, save, commit or cancel was performed.

**Result:** `read_design` returned a page-7 thumbnail URL on `export-download.canva.com` from the active transaction. This is a useful discovery: the same-transaction draft read exposes a distinct signed preview URL, not only the `media.canva.com` page thumbnail returned by the page-list endpoint. However, the connector response surfaced the URL as text rather than an image payload. The browser open path returned Internal Error / inaccessible URL, and the container download gate rejected the URL because it had not been successfully opened by the web tool. Therefore the PNG bytes were not obtained and visual inspection did not occur.

**Structured draft evidence from this read (not visual QA):**
- The M05 p7 draft title and explanation are present, including the intended text `1/2 = 2/4 = 4/8`.
- The diagram still has separate image-backed fraction graphics and text labels; the returned structure includes inconsistent/legacy labels (including 1, 2, 3, 4, 6, 8 and multiple separate numerator/denominator objects). This does not establish the correctness of the shaded areas or equivalence chain. Keep M05 p7 on HOLD; no further diagram edit.
- The active transaction remains uncommitted. Do not use a saved-design export as proof of the draft's state.

**Updated route assessment:**
1. Same-transaction `read_design` thumbnail is now a candidate draft-preview source, but still not renderable in this environment.
2. Official `export-design` remains preferred for saved designs, but the tool is absent from the connected Canva tool inventory.
3. The remaining blocker is image-byte retrieval/rendering from Canva's signed preview/export URL, not a lack of Canva preview metadata.
4. Next technical action: expose the official Canva `export-design` tool and test it on one saved page; separately adapt the client/connector to return or render the same-transaction thumbnail as an image payload. Do not use undocumented endpoints or persist signed URLs.
5. Until one of those routes returns actual pixels, retain `VISUAL_QA_BLOCKED`; do not commit any Canva draft.

### Canva connector recovery gate — 2026-12-19

**New verification:** the current ChatGPT Canva connector tool inventory exposes design read/edit/page tools but does not expose `export-design` or `get-export-formats`. This is a connector capability/visibility gap, not evidence that the Canva account or the nine source designs lack export support. Canva's official MCP catalog lists both export tools, and Canva's Help Center says missing tools should be addressed by restarting the client or disconnecting and re-authorizing the Canva AI Connector.

**Required recovery action (user-side, because this session cannot change connector authorization/tool exposure):**
1. In ChatGPT Settings → Apps/Connectors, disconnect Canva.
2. Reconnect Canva and complete Canva authorization using the same Canva account that owns the nine G04 designs.
3. Start a fresh chat/session and verify that Canva export capability is exposed. If the export tools still do not appear, restart ChatGPT and reconnect once more; do not create a second Canva app or new OAuth credentials.

**Acceptance test after reconnection:**
- Confirm the tool inventory includes `export-design` (and, where exposed, `get-export-formats`).
- Export only M05 (`DAHdfAimB3w`) page 7 as PNG first.
- Confirm the returned file is actually retrievable/renderable; then inspect the saved page visually.
- Separately verify whether the active M05 draft transaction can be previewed without committing it. Do not use a saved-design export as proof of uncommitted draft state.
- If M05 passes, proceed with the other existing eight decks; do not regenerate any deck.

**Guardrails remain:** no Canva design is approved or committed by this connector-recovery step; M05 p7 stays HOLD until its fraction diagram and labels are visually inspected. Do not request or store Canva passwords, client secrets, or access tokens in chat.

### Canva reconnect verification — 2026-12-19

User confirmed Canva was disconnected/reconnected and all permissions allowed. Rechecked the live connected-tool inventory after reconnection:
- `get_design_pages`, `read_design`, and `edit_design` are exposed.
- `export-design` and `get-export-formats` remain absent.

Retested the saved M05 design (`DAHdfAimB3w`), page 7, using `get_design_pages` (one page only). Canva returned page metadata (1920×1080) and a signed thumbnail URL. The URL remains inaccessible to the available web renderer (Internal Error); therefore this reconnection did not resolve pixel retrieval. No image bytes were obtained and no visual QA was performed.

**Current state:** `CANVA_EXPORT_TOOL_NOT_EXPOSED / THUMBNAIL_RENDER_BLOCKED / VISUAL_QA_BLOCKED`. M05 p7 remains HOLD. No edit, commit, save, or discard action was performed. Do not repeat reconnect instructions as if they are likely to solve this by themselves. Next viable route requires Canva connector/provider to expose an actual export action or return the thumbnail as an image payload; until then continue only structural/content QA and do not visually approve the nine decks.


## Mandatory Canva publication policy — effective 2026-12-19

**Every Canva design newly generated by CADAS production must be publicly viewable by anyone with its public link. This is a mandatory production requirement, not an optional preference.** Private-by-default Canva output is non-compliant and must not be accepted as a completed production artifact.

Implementation and verification contract:
1. The required audience setting is **Anyone with the link — can view** (or Canva's exact equivalent public-view setting). Public view access is required; public edit access is prohibited.
2. The generator/production workflow must set the public-view permission as part of the creation/publication workflow where Canva exposes that capability, then verify the resulting share/access setting. Merely possessing an editor URL or a private design ID is not proof of public access.
3. Each generated design's manifest must record the stable design URL, design ID, visibility/access mode, verification timestamp, and verification result. Do not store signed thumbnail/export URLs or access tokens in manifests.
4. If public-view permission cannot be applied or verified, mark the design `PUBLICATION_POLICY_FAIL`, keep the pipeline/job open or failed, and do not mark the design complete or hand it off as a finished artifact. Do not silently fall back to private.
5. Existing Canva designs are not automatically made public by this documentation change. They must be migrated/checked through an authorized Canva sharing capability before being marked compliant. Never claim a design is public without checking its actual share setting.
6. Public publication does not authorize exposing credentials, API keys, access tokens, student personal data, teacher-only answer keys, private rubrics, or other restricted information. Such content must never be placed in a Canva artifact intended for public viewing. Public visibility is not permission to publish sensitive content.
7. Share links must be view-only. Never grant anyone edit access as a shortcut to public preview or QA.

**Enforcement:** Public-view verification is a required pre-handoff QA gate for every Canva design generated by CADAS, across subjects, grades, batches, and production pipelines. No undocumented exception or private-by-default fallback is allowed. If the connected Canva integration cannot set or verify public-view access, the workflow must report the blocker honestly and remain non-compliant until the capability is available.


### Canva video revision guide — 2026-12-19

A detailed chapter-by-chapter audit and in-place Canva revision instruction has been added at [G04-CANVA-VIDEO-REVISION-GUIDE.md](./G04-CANVA-VIDEO-REVISION-GUIDE.md). It covers all nine existing Canva decks / 72 pages, maps current content and required page-level changes, records P0/P1 priorities, checkpoint placement, visual QA criteria, and the limits of the current audit.

**Evidence:** guide commit `6e3350d5cd288593320b7813d10842cd3bdf424a` on branch `docs/g04-master-plan-numeria-html-roadmap`.

**Status:** `TEXT_CONTENT_AUDIT_COMPLETE / CANVA_SAVED_EDITS_NOT_DONE / VISUAL_QA_BLOCKED`. The guide is an instruction document, not proof that Canva designs have been revised or approved. No Canva changes were saved in this work. Visual review remains blocked until the existing page previews can be rendered. Apply the guide to the existing designs only; do not regenerate the nine decks.


---

## 0.6 Canva revision execution contract — required before any deck edit

This section closes the execution gap identified in the Canva/video revision audit on 2026-12-19. It is a control contract, not evidence that any Canva page has been revised.

### A. Supported edit and verification surfaces

- Canva `read_design`: read saved design metadata/content and, with an active transaction, read draft element structure and request thumbnails.
- Canva `edit_design`: apply reversible draft operations to an existing design transaction. Use `keep_open` during work; `commit` is irreversible and is permitted only after the preview has been reviewed and explicitly approved. `cancel` discards the draft.
- Canva `get_design_pages`: retrieve saved-page metadata and thumbnail URLs. It does **not** return a draft thumbnail and must not be used as proof of uncommitted changes.
- Canva `request_edit_review`: can present a draft page for user save/discard review only when a valid “Selected in the Canva editor” context is supplied by the editor. Do not call it without that context.
- A thumbnail URL returned as text is not itself a visual inspection. Do not claim the image was viewed merely because a URL exists. A successful image retrieval/render or an actual editor review is required for visual PASS.

### B. Per-page transaction protocol

1. Pin the target deck ID, page number/page ID, current saved version, and before-state evidence. Confirm the design is the existing canonical deck; do not create a replacement.
2. Read the page with metadata, design content and thumbnail. Record all existing element IDs, text, positions, dimensions, styles, media references and background. Identify the precise defects from the revision guide.
3. Open one edit transaction for the design. Do not have overlapping transactions for the same design. Keep edits limited to the affected page and preserve all unaffected elements and page order.
4. Apply small, deterministic edits. Never delete a whole page composition merely to replace wording unless the visual design specification explicitly requires a rebuild and the user has approved that scope. Prefer updating existing elements; add or remove only the elements necessary.
5. Read the same page through the active transaction. Compare element IDs and properties with the baseline. Check text accuracy, bounding boxes, page bounds (1920×1080 where applicable), font sizes, line heights, media fills, z-order, and whether any untouched elements disappeared.
6. Run structural geometry checks: all visible text/media bounds must remain within the page; no zero/negative dimensions; no unintended duplicate/overlapping text boxes; expected key labels/values present; forbidden content absent. Bounding-box overlap is a warning, not automatic failure, because intentional layering is possible; inspect it against the design.
7. Obtain a genuine visual after-state preview. Preferred route: use the Canva editor-selected context and `request_edit_review` so the user sees the draft and can save/discard. If that context is unavailable, do not pretend that `read_design` text or a thumbnail URL is a preview. Attempt a supported image retrieval/export route only if an available tool explicitly returns image bytes or a renderable image object. The currently available `get_design_pages` surface returns a URL only; it is not a proven draft-export route.
8. If no genuine draft preview can be displayed, stop before commit. Leave the transaction open only if a user/editor review is imminent; otherwise cancel it. Record `BLOCKED_VISUAL_PREVIEW` and the exact missing capability. Never substitute a saved-before thumbnail for an after-state preview.
9. After visual review, require explicit user approval. Then commit the transaction. If the user rejects it, cancel and revise.
10. Re-open the saved design without a transaction and read the page again. Verify saved content and element properties against the approved draft. Retrieve the saved-page preview again and confirm it represents the committed version. Only then record `SAVED_VERIFIED`.
11. Record deck ID, page number/page ID, before and after evidence, transaction outcome, reviewer approval, saved design readback, and commit/date in the page ledger. Do not infer completion from a successful edit API response alone.

### C. Required statuses

- `NOT_STARTED`: no edit attempted.
- `DRAFT_EDITED`: draft operations returned successfully; no visual approval or save yet.
- `STRUCTURE_PASS`: draft structure and geometry passed; visual review still outstanding.
- `BLOCKED_VISUAL_PREVIEW`: no genuine after-state preview can be shown/retrieved.
- `VISUAL_REVIEW_PENDING`: preview displayed, awaiting user review.
- `REJECTED_NEEDS_REVISION`: user rejected the draft or visual QA failed.
- `SAVED_VERIFIED`: user approved, commit succeeded, and a fresh saved-design readback confirms the changes.
- `FAILED_ROLLED_BACK`: edit failed or was cancelled; saved design remains unchanged.

Only `SAVED_VERIFIED` closes a Canva page. A page can never be called complete from `DRAFT_EDITED` or `STRUCTURE_PASS`.

### D. Evidence and visual QA checklist

For every changed page, preserve:
- Before and after preview evidence, with the exact page ID and page number.
- A text/content diff and an element-property diff (IDs, positions, dimensions, font sizes, colors, media).
- Page-bound and overlap-check results, including warnings reviewed manually.
- Academic scope check against the owning raw-materials and delivery-map sources.
- Explicit user review/approval record, commit result and post-commit readback.
- A statement of any remaining defect or limitation.

Visual review must cover mathematical correctness, labels/values, contrast, typography hierarchy, text clipping, image/diagram cropping, alignment, whitespace, layering, color-independent meaning, and consistency with the existing deck. For M05 specifically, compare the equal-whole strip lengths, equal partitions, shaded amounts and fraction labels. Do not accept a structurally valid page as visually correct.

### E. Recovery and fallback rules

- If a draft preview URL is returned but the runtime cannot retrieve/render it, record the failed retrieval and do not call it visual QA.
- `get_design_pages` is a saved-state browser only. It may establish the before-state but cannot verify active draft edits.
- If Canva editor review context is missing, request the user to select/open the target page in the Canva editor so the supported review handoff can be established; do not fabricate the context.
- If image bytes/export are not exposed by any available tool, no automated image fallback is proven. Continue structural QA where useful, but leave the page blocked before commit.
- If a draft is malformed, cancel it and reopen a clean transaction from the saved version. Do not layer a second speculative draft on top.
- Do not use image generation, a recreated mockup, or a separately generated deck as a substitute for the original Canva page preview.

### F. Batch execution gate

Do not start the nine-deck batch until one pilot page completes the full sequence:
`baseline → draft edit → structural QA → genuine visual preview → user approval → commit → saved readback`.
After the pilot passes, process the deck/page inventory in the priority order in the revision guide. Keep a per-page ledger; update this master plan and the revision guide in the same PR/change. If the pilot cannot pass because visual preview cannot be surfaced, report the blocker and the precise editor handoff required rather than claiming batch readiness.

**Initial execution audit 2026-12-19:** Canva read/edit operations and draft structural readback are available. The saved-page browser returns thumbnail URLs, but the active draft thumbnail could not be rendered in this execution environment. No valid Canva-editor-selected review context was present. The earlier M05 page-7 experiment was cancelled; it is not a saved revision. Therefore the pilot is `BLOCKED_VISUAL_PREVIEW`, zero pages are `SAVED_VERIFIED`, and the nine-deck batch is not authorized to proceed yet.


## 0.7 Pilot M05 — kontrak latihan video terpandu yang menjadi standar bab

Acuan instruksional video–HTML pilot ditetapkan pada [G04-CANVA-VIDEO-REVISION-GUIDE.md bagian 3C](./G04-CANVA-VIDEO-REVISION-GUIDE.md). Pilot wajib memuat dua pola latihan terpandu:
- **A — short-response pause:** video mengajukan pertanyaan, memberi jeda 2–5 detik, lalu menjelaskan jawaban dan alasan. HTML pause pada cue sebelum jawaban, meminta respons singkat siswa, memberi feedback, lalu resume.
- **B — full guidance:** video membimbing satu contoh dari konkret/visual ke simbol dan pemeriksaan. HTML memiliki minimal dua checkpoint yang menguji keputusan langkah berbeda.

MP4 harus tetap menjadi video pembelajaran biasa dan utuh ketika ditonton linear. Interaksi tersimpan/terukur hanya terjadi di HTML; jeda visual pada MP4 sendiri bukan bukti siswa menjawab. Dua latihan menggunakan contoh berbeda dari contoh utama, sesuai raw materials M05, dan tidak menambah jumlah sesi/siklus.

**Gate replikasi:** pola A/B baru menjadi acuan bab M01–M09 setelah pilot M05 memiliki video linear, HTML checkpoint, manifest cue, feedback/hint/remediasi, resume, dan QA akademik/instruksional yang lulus. Setelah itu adaptasikan pola ke domain bab masing-masing; jangan menyalin soal pecahan ke bab lain.



## 0.8 Renderer decision — Remotion candidate, HyperFrames master compositor retained (2026-12-19)

- Decision and acceptance gates are defined in [VIDEO-PRODUCTION-ARCHITECTURE.md §12](../../../../../docs/architecture/VIDEO-PRODUCTION-ARCHITECTURE.md).
- Remotion may be evaluated as a deterministic React/SVG renderer for numeric mathematics scenes only. It is not yet the production renderer and does not replace HyperFrames, FFmpeg, Chalkboard/Manim specialist routing, the durable queue, or CADAS Audio/Charon.
- The initial scope is the existing M05 sessions only; no session, cycle, HTML deliverable, or clinic is added.
- Student numeric diagrams must be generated from schema-validated data and SVG geometry assertions. Do not use an AI-generated raster image as the source of exact fractions, labels, or partition counts.
- No switch to Remotion production until the M05 parity report and every P0/P1 acceptance gate in architecture §12 pass. Preserve Canva for editable character/story/environment assets and preserve existing source designs.
- This entry records an evaluation decision, not implementation or production completion.
