# CADAS Production — Pusat Acuan Tunggal

Dokumen ini adalah pintu masuk tunggal untuk seluruh acuan akademik, kurikulum, materi, desain pembelajaran, produksi video, HTML, dan audio CADAS.

**Aturan utama:** jika pekerjaan menyangkut apa yang diajarkan, kepada siapa, urutannya, sumbernya, atau bagaimana siswa mempelajarinya, mulai dari folder `production/`. Folder `docs/` hanya untuk dokumentasi teknis aplikasi dan operasional, bukan sumber materi akademik.

## 1. Peta lokasi — baca sesuai kebutuhan

| Kebutuhan | Lokasi kanonis |
|---|---|
| Standar akademik tunggal (raw materials + thematic concept) | [ACADEMIC-CONTENT-STANDARD.md](standards/ACADEMIC-CONTENT-STANDARD.md) |
| **WAJIB DIBACA: session planning Matematika Reguler kelas 4–9 + TKA kelas 6/9 (mapping dan dasar jumlah HTML/sesi)** | [Grade 4–9 Session Planning — single source](curriculum/mathematics/regular/grade-4-9-session-planning.md) |
| Workflow produksi tunggal | [PRODUCTION-WORKFLOW.md](standards/PRODUCTION-WORKFLOW.md) |
| Acuan dan dossier setiap bab | [chapters/](chapters/) |
| Daftar bab dan status registrasi | [chapters/CHAPTER-REGISTRY.md](chapters/CHAPTER-REGISTRY.md) |
| Aturan dossier dan template bab | [chapters/README.md](chapters/README.md) dan [chapters/_template/](chapters/_template/) |
| Tema lintas mata pelajaran yang dapat digunakan ulang | [theme-library/](theme-library/) |
| Hasil produksi per bab | Di dalam `outputs/` pada dossier bab yang bersangkutan |
| QA dan bukti backtest per bab | Di dalam `qa/` pada dossier bab yang bersangkutan |

## 2. Aturan sumber kebenaran materi

Setiap bab memiliki satu dossier. Tiga dokumen sumber yang dipelihara adalah:

1. `references.md` — sumber resmi, pin versi/commit, pemetaan kurikulum, kompetensi, prasyarat, batas materi, keputusan akademik.
2. `raw-materials.md` — satu-satunya acuan isi akademik: konsep, penjelasan, metode, contoh, soal, kunci, validator, miskonsepsi, dan feedback.
3. `thematic-concept.md` — satu-satunya acuan pengalaman belajar: judul pemikat, cerita, video, visual, urutan mengajar, latihan, checkpoint, dan pengalaman HTML.

`chapter.json` hanya metadata mesin. `README.md` hanya indeks/status bab. Keduanya tidak boleh menjadi sumber materi alternatif.

**Dilarang:** membuat salinan raw materials atau thematic concepts di folder produksi lain; membuat dokumen acuan bab kedua; menyalin keputusan yang sama ke banyak dokumen; menganggap output video/HTML sebagai sumber akademik.

## 3. Alur kerja wajib

### 3.1 Gate wajib sebelum produksi HTML Matematika

**Setiap produser, penulis materi, instructional designer, dan reviewer WAJIB membaca seluruh dokumen [Chapter Session Planning — Matematika CADAS Kelas 4–9](curriculum/mathematics/regular/grade-4-9-session-planning.md) sebelum memulai atau merevisi produksi HTML.** Dokumen tersebut adalah satu-satunya sumber mapping lintas kelas untuk Matematika Reguler kelas 4–9 dan TKA kelas 6/9.

Session planning menentukan baseline kode bab/domain, urutan materi, jumlah siklus, jumlah sesi online/manual, fokus penjelasan O1, jendela kalender, prasyarat, bukti mastery, serta identitas tematik yang diusulkan. Karena itu, jumlah paket HTML per bab diturunkan dari alokasi sesi pada session planning: satu sesi online membutuhkan satu pengalaman HTML terpadu, kecuali ada keputusan akademik terdokumentasi yang menyatakan pengecualian. Jangan menentukan jumlah HTML dari kebiasaan, template, atau perkiraan generator.

Sebelum produksi dimulai, dossier bab wajib mencatat rujukan session planning, program (Reguler/TKA), kelas, kode bab/domain, jumlah siklus, sesi online dan manual, kalender target, prasyarat, batas cakupan, serta fokus O1. Perubahan jumlah sesi atau urutannya harus terlebih dahulu mengubah dokumen session planning kanonis, kemudian thematic concept, baru output HTML terkait diregenerasi dan diuji ulang.

Gate ini berlaku untuk produksi HTML baru maupun revisi besar. Produksi tidak boleh dimulai bila mapping/sesi belum dapat ditelusuri ke dokumen kanonis atau jalur Reguler dan TKA tercampur.

`REFERENCES` → `RAW MATERIALS` → `THEMATIC CONCEPT` → `VIDEO / HTML / AUDIO` → `QA / BACKTEST` → `APPROVAL` → `RELEASE`.

Jika sumber atau raw materials berubah, seluruh output turunan yang terdampak harus ditandai perlu validasi ulang. CI PASS tidak sama dengan persetujuan akademik.

## 4. Penempatan dokumen

- Standar yang berlaku lintas bab berada di `production/standards/`.
- Dokumen yang berlaku untuk satu bab atau satu kelompok bab berada di dossier bab terkait, bukan di root `docs/`.
- Dokumen kurikulum lintas bab dan pemetaan program berada di area acuan kurikulum dalam `production/`.
- Dokumen arsitektur aplikasi, API, database, deployment, worker, dan integrasi teknis berada di `docs/`.
- Catatan investigasi sementara tidak menjadi dokumen permanen. Keputusan final dipindahkan ke dokumen kanonis, lalu catatan sementara ditutup/diarsipkan sesuai kebutuhan audit.

## 5. Penggabungan CADAS Voice Studio

CADAS Voice Studio tetap merupakan layanan kode terpisah. Seluruh dokumentasi arsitektur, API, integrasi, TTS, keamanan key, dan deployment dipusatkan di [docs/integration/voice-studio/](../docs/integration/voice-studio/README.md). Repository Voice Studio hanya menyimpan kode dan README pointer; migrasi kode/hosting adalah pekerjaan terpisah dan tidak dilakukan oleh konsolidasi dokumen ini.

## 6. Status restrukturisasi

Restrukturisasi tahap pertama sudah diterapkan: dokumentasi aplikasi dan Voice Studio dipusatkan, repository sumber menyisakan pointer, pemetaan kurikulum disusun per program/jenjang, dan dokumen lintas bab G04 dipindahkan ke shared dossier. Rekonsiliasi isi unik dan pemeriksaan CI lanjutan dicatat pada [Migration Register](migration/ACADEMIC-DOCUMENT-MIGRATION.md) dan [File-Level Inventory](migration/FILE-LEVEL-MIGRATION-INVENTORY.md). Jangan menghapus arsip sumber hanya berdasarkan nama.


## 7. Migration control

See [Migration Register](migration/ACADEMIC-DOCUMENT-MIGRATION.md) for the authoritative source-to-destination map, version conflict policy, repository boundaries, and completion checklist.

## 8. Audit dan penyederhanaan dokumen

Lihat [Audit Dokumentasi dan Rekomendasi Penyederhanaan](migration/DOCUMENTATION-AUDIT-AND-SIMPLIFICATION.md) sebelum memindahkan, menggabungkan, mengarsipkan, atau menghapus dokumen. Migration register hanya mencatat sumber dan tujuan; audit ini menetapkan keputusan konsolidasi.

## 9. Dokumen konsolidasi dan backup

- [CADAS Academic Content Standard](standards/ACADEMIC-CONTENT-STANDARD.md) adalah draft konsolidasi tunggal untuk aturan raw materials dan thematic concept; menunggu review owner.
- [CADAS Production Workflow](standards/PRODUCTION-WORKFLOW.md) adalah draft workflow ringkas; menunggu review owner.
- [Backup baseline 12 Desember 2026](migration/BACKUP-BASELINE-2026-12-12.md) mencatat commit snapshot ketiga repository sebelum penyederhanaan.
- Dokumen sumber lama tetap dipertahankan sebagai pembanding selama review; jangan mengeditnya paralel sebagai standar baru.

## Video production QA

- [Video Factory QA](standards/VIDEO-FACTORY-QA.md) defines academic, instructional, media, rendered-MP4, severity, and release checks.
