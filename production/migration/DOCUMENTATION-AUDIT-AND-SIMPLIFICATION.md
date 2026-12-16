# Audit Dokumentasi CADAS dan Penyederhanaan — Status Akhir Tahap 1

**Tanggal:** 12 Desember 2026  
**Status dokumen:** HISTORICAL SNAPSHOT — audit restrukturisasi dokumentasi tahap 1 pada 12 Desember 2026.  
**Governance correction (2026-12-16):** pernyataan lama bahwa semua dokumentasi CADAS berada di satu repository sudah superseded. Rujukan final CADAS adalah `cadas-cara-cerdas/docs/ROADMAP.md`; `cadas-video-production` memiliki roadmap produksi sendiri dan menjadi Qualified CADAS Material Supplier. Isi bagian berikut dipertahankan sebagai bukti sejarah migrasi, bukan kebijakan repository terkini.

## 1. Hasil utama

Pada tahap migrasi 12 Desember 2026, dokumentasi CADAS dipusatkan sementara di satu repository dengan dua domain. Pernyataan ini adalah catatan sejarah dan tidak lagi menggambarkan pembagian kepemilikan terkini:

- `docs/` — arsitektur produk/aplikasi, API, integrasi, keamanan, assessment, operasi, deployment, dan governance teknis.
- `production/` — kurikulum, standar akademik, workflow produksi, dossier bab, output media/HTML, QA, dan release evidence.

Repository `cadas-cara-cerdas` dan `cadas-voice-studio` sekarang berfokus pada kode/layanan. Keduanya hanya menyisakan `docs/README.md` sebagai pointer. README root keduanya juga sudah diringkas agar tidak menjadi dokumentasi teknis paralel.

### Integritas migrasi

- **79/79** file dari `cadas-cara-cerdas/docs/` dipertahankan byte-for-byte di repository pusat: 71 Markdown/teks dan 8 JSON/HTML/SRT/PNG.
- **7/7** dokumen Voice Studio dipertahankan byte-for-byte.
- Perbandingan Git blob SHA terhadap backup commit membuktikan tidak ada file sumber yang hilang atau berubah.
- 22 file Bab 1 G04 dan 11 file G07-M04 ditempatkan dalam arsip lokal dossier masing-masing; 46 file aplikasi lain berada di `docs/legacy-source/cadas-cara-cerdas/`.
- Template generator `CANONICAL_LESSON_DATA.template.json` dipindahkan keluar dari docs ke `cadas-cara-cerdas/templates/` karena CI menggunakannya sebagai machine fixture, bukan dokumentasi.

Detail per file ada di [File-Level Migration Inventory](FILE-LEVEL-MIGRATION-INVENTORY.md). Backup sebelum perubahan ada di [Backup Baseline](BACKUP-BASELINE-2026-12-12.md).

## 2. Standar dan workflow yang disederhanakan

Tiga sumber authoring lama (Raw Materials, Thematic Concept, Universal Raw/Thematic) dan pipeline akademik telah dikonsolidasikan menjadi:

1. [CADAS Academic Content Standard](../standards/ACADEMIC-CONTENT-STANDARD.md) — satu aturan aktif untuk references, raw materials, thematic concept, Cara Cepat CADAS, video, HTML, aksesibilitas, assessment, dan approval.
2. [CADAS Production Workflow](../standards/PRODUCTION-WORKFLOW.md) — satu alur dari source lock hingga release.
3. [CADAS Video Factory QA](../standards/VIDEO-FACTORY-QA.md) — satu spesifikasi pre-production, academic checks, script/timing, Canva, audio, caption, cross-modal, rendered MP4, fixtures, severity, dan release gates.

Dokumen lama dipertahankan sebagai snapshot/compatibility pointer; tidak boleh dikembangkan paralel.

## 3. Struktur teknis aktif

Dokumen teknis telah dikelompokkan menurut fungsi dan diberi indeks:

- [Architecture](../../docs/architecture/README.md)
- [Integration](../../docs/integration/README.md)
- [Operations](../../docs/operations/README.md)
- [Assessment](../../docs/assessment/README.md)

Tiga monolit aplikasi/produksi/matematika dari repo aplikasi disimpan sebagai snapshot historis. Informasi yang masih berlaku dipilah ke kontrak produk, HTML Learning Player, assessment, operations/release, curriculum, dan standar produksi.

### Voice/audio generation

Voice generation diperlakukan sebagai kapabilitas produksi, bukan domain dokumentasi teknis tersendiri. Instruksi operator yang benar-benar diperlukan dicantumkan di Production Workflow atau Video Factory QA. Folder dokumentasi Voice Studio tidak lagi menjadi bagian dari docs aktif.

## 4. Kurikulum dan dossier bab

- Mapping Matematika Regular SD kelas 4–6 dan SMP kelas 7–9 sudah ditempatkan di `production/curriculum/mathematics/regular/`.
- Mapping TKA Matematika SD kelas 6/SMP kelas 9 dan Bahasa Indonesia SD kelas 6/SMP kelas 9 sudah ditempatkan di `production/curriculum/`.
- Kalender 2026/2027 dan planning/sequence audit juga sudah dipusatkan.
- 11 mapping/calendar aktif sudah dibandingkan terhadap arsip sumber: 7 exact Git blob SHA, 4 identik secara isi dengan tambahan migration-note saja. Ini membuktikan preservasi isi, bukan persetujuan akademik.

### G04 Matematika Kelas 4

Dokumen lintas bab kini berada di [G04 shared program records](../chapters/mathematics/sd/g04-shared/README.md). Teacher master map dan student-safe map tetap terpisah. Generator HTML dan empat backtest/script terkait sudah diarahkan ke path baru. Arsitektur sesi panjang disederhanakan menjadi allocation summary; versi panjang disimpan di archive.

[Rekonsiliasi G04-M01 Bab 1 lama](../chapters/mathematics/sd/g04-m01/qa/LEGACY-BAB1-RECONCILIATION.md) menjelaskan bahwa paket lama A–I tidak lagi cocok menjadi satu M01: sumber saat ini membagi A–D ke M01, E–F ke M02, G–H ke M03, dan I ke M04. Konten lama tidak dipromosikan kembali tanpa review akademik.

### G07-M04 Aljabar

11 dokumen lama kini tersimpan di arsip lokal dossier G07-M04. [Rekonsiliasi G07-M04](../chapters/mathematics/smp/g07-m04/qa/LEGACY-G07-M04-RECONCILIATION.md) menjelaskan status konsep, storyboard, naskah, timecode, manifest, subtitle, quality gate, dan status produksi lama. Canva preflight saat ini masih **REVIEW**, bukan approval full render; final MP4/audio belum dinyatakan selesai.

## 5. Keputusan keselamatan dan konflik yang masih terbuka

1. **Gemini policy:** sumber Voice Studio saling berbeda tentang bukti persetujuan Google untuk penggunaan yang terkait pembelajaran anak. Environment flag bukan bukti eksternal. Gemini production tetap fail-closed sampai written approval dengan scope yang tepat tersimpan dan diverifikasi.
2. **Quota/key rotation:** legacy 50-key setup tidak berlaku. Dilarang otomatis berpindah project untuk melewati kuota; gunakan credential slot eksplisit dan backoff sesuai kebijakan provider.
3. **Durable audio storage:** Voice Studio mengembalikan WAV bytes dan checksum tetapi tidak menyimpan file untuk retrieval berikutnya. CADAS-side Blob/Neon persistence, asset registry, dan end-to-end retrieval/playback belum terbukti dengan smoke test.
4. **Free Essay Evaluator:** benchmark document sudah dipusatkan, tetapi expert-gold dataset, rubric agreement, critical-error set, dan academic approval masih diperlukan sebelum aktivasi.
5. **Chapter template:** `chapter.json` schema 1.1.0 adalah template kerja baru. `chapter.template.json` schema 1.0.0 tetap legacy candidate sampai pemeriksaan referensi menyeluruh membuktikan aman dipensiunkan.
6. **G04/G07 academic approval:** migrasi dan rekonsiliasi dokumen bukan persetujuan materi. Review item-level, external audit, learner pilot, dan final media QA tetap gate terpisah.

## 6. CI dan backtest

**Verified code/path checks**

- App `cadas-cara-cerdas`: **4/4 jobs PASS** pada [run 48988376234](https://github.com/saintmi/cadas-cara-cerdas/actions/runs/48988376234) — validate, learning HTTP API, browser E2E, learning intelligence.
- Voice Studio: **1/1 job PASS** pada [run 48988391502](https://github.com/saintmi/cadas-voice-studio/actions/runs/48988391502).
- Central G04 relocation: **5/5 jobs PASS** pada [run 48987020859](https://github.com/saintmi/cadas-video-production/actions/runs/48987020859) — database migration smoke, renderer container smoke, player browser smoke, API container smoke, repository verify.
- Newer central documentation-only workflow runs were queued at the latest check. No further code/path changes were made after the green G04 run.
- Vercel previously returned a build-rate-limit failure; that is a deployment status, not GitHub Actions CI and not proof of application test failure.

## 7. Remaining owner/manual review

- [ ] Review each row in the [file-level inventory](FILE-LEVEL-MIGRATION-INVENTORY.md); archive source is exact, but not every legacy claim has been academically re-approved.
- [ ] Decide whether any useful legacy Bab 1 objective/example/evidence should be promoted into the correct G04-M01–M04 dossier.
- [ ] Review G07-M04 Cara Cepat, examples, and final Canva/voice assets before production approval.
- [ ] Confirm official curriculum mappings and calendar assumptions.
- [ ] Resolve written Gemini policy approval and prove durable audio persistence end-to-end.
- [ ] Supply/approve the Free Essay expert-gold dataset and rubric.
- [ ] Complete the chapter template 1.0.0 reference scan before deleting it.
- [ ] Owner manual audit and final acceptance.

**Kesimpulan historis tahap 1:** migrasi dan preservasi file ke rumah sementara telah dilakukan sesuai keputusan saat itu. Kesimpulan ini tidak berarti `cadas-video-production` tetap menjadi satu-satunya rumah dokumentasi; lihat koreksi tata kelola 2026-12-16 di bagian awal. Tahap struktur dan kompatibilitas kode yang diuji sudah lulus. Persetujuan akademik, policy eksternal, integrasi audio durable, dan keputusan owner tetap terbuka secara eksplisit.

## 8. Link integrity check

Targeted relative-link checks passed for the repository root README, production README, technical documentation indexes, operations handoff/blocker register, Voice Studio active contracts/index, G04 shared/M01 records, G07-M04 QA records, legacy archive indexes, and migration/audit documents. No broken local links were found in those checked files. This is a targeted check, not a claim that every archived historical document has working links.


## Owner-directed revision — 13 December 2026

1. Voice Studio architecture/API/security/deployment documentation is outside the user's required documentation scope. Voice generation remains a production capability; only necessary operator instructions should appear in the main Production Workflow or Video Factory QA. No active Voice Studio technical-doc folder remains under `docs/`.
2. All mathematics mapping for Regular Grades 4–9 and TKA Grades 6/9 is consolidated into [grade-4-9-session-planning.md](../curriculum/mathematics/regular/grade-4-9-session-planning.md), including the previous eight grade-level mapping tables, prerequisites, calendar windows, mastery evidence and TKA practice blueprint. Prior grade mapping paths are pointer-only compatibility files.
3. Session planning is a mandatory read before chapter design and HTML production. HTML package count is derived from online-session count; each online session is one integrated HTML learning experience unless a documented academic exception is approved.
4. The calendar baseline should not be maintained as a separate active document. Relevant target windows and flexibility assumptions are incorporated in session planning; retire the separate baseline after link/reference and QA checks, preserving history in the source archive.
5. Status: implementation committed; link/dependency scan and CI verification remain to be confirmed. Academic approval remains an owner gate.


## 10. Arahan owner — penyederhanaan lanjutan 13 Desember 2026

### A. Voice Studio

Dokumentasi teknis Voice Studio tidak diperlukan. Hapus dari dokumentasi aktif arsitektur, API, credential/key security, deployment, dan integrasi layanan. Kemampuan menghasilkan voice tetap digunakan sebagai kapabilitas produksi; cukup dokumentasikan langkah operator yang diperlukan pada Production Workflow atau Video Factory QA.

### B. Satu sumber mapping/session planning Matematika

Seluruh mapping Matematika Reguler kelas 4–9 dan TKA kelas 6/9 dikonsolidasikan ke [grade-4-9-session-planning.md](../curriculum/mathematics/regular/grade-4-9-session-planning.md). Appendix A memuat tabel cakupan, kompetensi, prasyarat, target kalender, mastery, dan blueprint TKA dari delapan mapping lama. Delapan file mapping lama kini pointer saja, tidak boleh dipelihara sebagai sumber paralel.

### C. Wajib dibaca sebelum produksi HTML

Session planning adalah prasyarat wajib sebelum desain bab maupun produksi/revisi HTML. Alokasi sesi online menjadi baseline jumlah HTML terpadu per bab. Dossier harus mencatat program, kelas, kode bab/domain, siklus, sesi online/manual, prasyarat, target, dan fokus O1. Pengecualian harus didokumentasikan dengan keputusan akademik.

### D. Kalender

Asumsi kalender umum, jendela target, penyesuaian Idulfitri, dan TKA sudah dimasukkan ke session planning. File kalender baseline terpisah telah menjadi pointer historis dan dihapus dari navigasi kurikulum aktif.

### E. Status verifikasi

Perubahan struktur dan isi telah dikomit ke main. Namun CI terbaru dan pemeriksaan seluruh tautan/dependensi masih harus dibuktikan; status keseluruhan belum PASS. Dokumen session planning berstatus working baseline sampai review owner/akademik diselesaikan.
