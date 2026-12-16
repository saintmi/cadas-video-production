# CADAS Production — Pusat Acuan Materi & Supplier

Dokumen ini adalah pintu masuk tunggal untuk seluruh acuan akademik, kurikulum, materi, desain pembelajaran, produksi video, HTML, audio, QA, dan release yang dimiliki supplier `cadas-video-production`. Untuk keputusan lintas-repo dan status akhir produk CADAS, rujukan final tetap `cadas-cara-cerdas/docs/ROADMAP.md`.

**Aturan utama:** jika pekerjaan menyangkut apa yang diajarkan, kepada siapa, urutannya, sumbernya, atau bagaimana siswa mempelajarinya, mulai dari folder `production/`. Folder `docs/` hanya untuk dokumentasi teknis aplikasi dan operasional, bukan sumber materi akademik.

## 1. Peta lokasi — baca sesuai kebutuhan

**Peran repo:** `cadas-video-production` membangun dan mengoperasikan Qualified CADAS Material Supplier. Repo ini menghasilkan paket materi yang memenuhi standar sumber, akademik, desain pembelajaran, QA, provenance, versi dan release. `cadas-cara-cerdas` adalah aplikasi penerima sekaligus pemilik keputusan akhir apakah paket memenuhi kontrak aplikasi dan dapat dipakai dalam pengalaman belajar. Supplier tidak dapat menyatakan paketnya telah diterima aplikasi.

| Kebutuhan | Lokasi kanonis |
|---|---|
| **WAJIB DIBACA sebelum produksi Matematika Reguler/TKA** — mapping lengkap, prasyarat, kalender, jumlah siklus/sesi dan dasar jumlah HTML | [Chapter Session Planning — Matematika CADAS Kelas 4–9](curriculum/mathematics/regular/grade-4-9-session-planning.md) |
| Standar akademik (raw materials + thematic concept) | [Academic Content Standard](standards/ACADEMIC-CONTENT-STANDARD.md) |
| Workflow produksi | [Production Workflow](standards/PRODUCTION-WORKFLOW.md) |
| Pemeriksaan produksi video/audio/HTML dan release | [Video Factory QA](standards/VIDEO-FACTORY-QA.md) |
| Acuan dan dossier setiap bab | [chapters/](chapters/) |
| Daftar bab dan status registrasi | [Chapter Registry](chapters/CHAPTER-REGISTRY.md) |
| Aturan dossier dan template bab | [Chapters README and template](chapters/README.md) |
| Tema lintas mata pelajaran | [Theme Library](theme-library/) |
| Output produksi dan bukti QA | Di dalam folder `outputs/` dan `qa/` dossier bab masing-masing |

## 2. Aturan sumber kebenaran materi

Urutan otoritas lintas domain: (1) `cadas-cara-cerdas/docs/ROADMAP.md` adalah keputusan akhir CADAS untuk produk, batas repo, kontrak supplier–aplikasi dan acceptance akhir; (2) roadmap ini mengatur strategi dan eksekusi supplier di domain produksi; (3) dokumen kurikulum dan dossier di bawah mengatur materi akademik pada scope masing-masing; (4) standar workflow/QA mengatur proses produksi. Jika ada konflik lintas-repo, roadmap aplikasi menang. Jika ada konflik isi akademik, sumber kurikulum resmi dan keputusan akademik yang disetujui mengendalikan isi; roadmap tidak boleh mengubah materi.

Setiap bab memiliki satu dossier. Tiga dokumen sumber yang dipelihara adalah:

1. `references.md` — sumber resmi, pin versi/commit, pemetaan kurikulum, kompetensi, prasyarat, batas materi, keputusan akademik.
2. `raw-materials.md` — satu-satunya acuan isi akademik: konsep, penjelasan, metode, contoh, soal, kunci, validator, miskonsepsi, dan feedback.
3. `thematic-concept.md` — satu-satunya acuan pengalaman belajar: judul pemikat, cerita, video, visual, urutan mengajar, latihan, checkpoint, dan pengalaman HTML.

`chapter.json` hanya metadata mesin. `README.md` hanya indeks/status bab. Keduanya tidak boleh menjadi sumber materi alternatif.

**Dilarang:** membuat salinan raw materials atau thematic concepts di folder produksi lain; membuat dokumen acuan bab kedua; menyalin keputusan yang sama ke banyak dokumen; menganggap output video/HTML sebagai sumber akademik.

## 2.1 Status sumber materi G04-M01 terbaru yang diperiksa (2026-12-16)

- Kandidat materi terbaru berada pada PR [#4](https://github.com/saintmi/cadas-video-production/pull/4), branch `g04-m01-batch1-production-prep`, head `7a74ce4d01f79f772c91d83e615d9fdc57a68c27`. PR belum merged; jangan menganggap kandidat sebagai materi rilis.
- Sumber yang harus dibaca bersama: `references.md`, `raw-materials.md`, `thematic-concept.md`, dan G04 student delivery map. `chapter.json` hanya metadata approval/status.
- CI #1595 / [run 49770591300](https://github.com/saintmi/cadas-video-production/actions/runs/49770591300) PASS 5/5 pada head tersebut. Ini bukti teknis, bukan persetujuan akademik.
- **Tiga cacat akademis yang sebelumnya ditemukan telah dikoreksi pada kandidat PR #4:**
  1. Pembulatan 4.860 ke ratusan membandingkan ratusan berurutan 4.800 (jarak 60) dan 4.900 (jarak 40), sehingga hasil 4.900.
  2. Soal transfer 3.480 membandingkan 3.400 (jarak 80) dan 3.500 (jarak 20), sehingga hasil 3.500. Raw materials, thematic concept dan student delivery map harus tetap identik.
  3. Batas inklusif 10.000 diajarkan dengan lima posisi; dekomposisi ditulis eksplisit sebagai 1×10.000 + 0×1.000 + 0×100 + 0×10 + 0×1. O2 memiliki item transfer khusus T04.
- Manifest sesi O1/O2/O3 telah dipasang ulang dengan hash terbaru untuk raw materials, thematic concept dan student delivery map. Status backtest pada manifest tetap PENDING sampai audit akademik berlapis dan approval ditutup.
- **M01 tetap HOLD:** `ownerReview` invalidated karena revisi sumber, `academicReview` PENDING, `externalAudit` NOT_RUN. Live two-cycle Gemini audit dan third-cycle closure belum dijalankan; CI PASS bukan bukti bahwa model evaluator dapat diakses atau bahwa materi telah disetujui.
- Pin commit lama `cfd5aedd...` adalah jejak provenance mapping awal, bukan instruksi untuk kembali menulis materi di repo aplikasi.

## 3. Alur kerja wajib

### 3.1 Gate wajib sebelum produksi HTML Matematika

**Setiap produser, penulis materi, instructional designer, dan reviewer WAJIB membaca seluruh dokumen [Chapter Session Planning — Matematika CADAS Kelas 4–9](curriculum/mathematics/regular/grade-4-9-session-planning.md) sebelum memulai atau merevisi produksi HTML.** Dokumen tersebut adalah satu-satunya sumber mapping lintas kelas untuk Matematika Reguler kelas 4–9 dan TKA kelas 6/9.

Session planning menentukan baseline kode bab/domain, urutan materi, jumlah siklus, jumlah sesi online/manual, fokus penjelasan O1, jendela kalender, prasyarat, bukti mastery, serta identitas tematik yang diusulkan. Karena itu, jumlah paket HTML per bab diturunkan dari alokasi sesi pada session planning: satu sesi online membutuhkan satu pengalaman HTML terpadu, kecuali ada keputusan akademik terdokumentasi yang menyatakan pengecualian. Jangan menentukan jumlah HTML dari kebiasaan, template, atau perkiraan generator.

Sebelum produksi dimulai, dossier bab wajib mencatat rujukan session planning, program (Reguler/TKA), kelas, kode bab/domain, jumlah siklus, sesi online dan manual, hasil hitung jumlah HTML, kalender target, prasyarat, batas cakupan, serta fokus O1. Perubahan jumlah sesi atau urutannya harus terlebih dahulu mengubah dokumen session planning kanonis, kemudian thematic concept, baru output HTML terkait diregenerasi dan diuji ulang.

Gate ini berlaku untuk produksi HTML baru maupun revisi besar. Produksi tidak boleh dimulai bila mapping/sesi belum dapat ditelusuri ke dokumen kanonis atau jalur Reguler dan TKA tercampur.

`REFERENCES` → `RAW MATERIALS` → `THEMATIC CONCEPT` → `VIDEO / HTML / AUDIO` → `QA / BACKTEST` → `APPROVAL` → `RELEASE`.

Jika sumber atau raw materials berubah, seluruh output turunan yang terdampak harus ditandai perlu validasi ulang. CI PASS tidak sama dengan persetujuan akademik.

### 3.2 Audit AI akademik berlapis — wajib untuk Matematika G04

Setiap kandidat sumber harus menjalani dua siklus audit dan backtest yang berbeda:
1. Audit author berbasis sumber: raw materials, thematic concept, references, student delivery map dan artefak pembelajaran diperiksa terhadap kurikulum, matematika, urutan penjelasan dan latihan.
2. Audit adversarial oleh model evaluator berbeda: hitung ulang contoh/soal/kunci, cari counterexample dan miskonsepsi, uji distraktor, hint/feedback, tingkat kesulitan, assessment, workload dan konsistensi seluruh artefak.
3. Setelah koreksi yang disetujui, jalankan closure audit terarah pada hash baru. Setiap temuan blocking dari dua siklus sebelumnya harus mendapat status RESOLVED/SUPERSEDED dengan bukti; coverage yang hilang atau temuan belum selesai berarti HOLD.

Setiap siklus menjalankan deterministic backtests sebelum model dipanggil. Untuk M01, cakupan minimum meliputi arithmetic, session map, student delivery map, HTML preview/browser, serta sinkronisasi narration/TTS. AI hanya mengusulkan temuan/perubahan; AI tidak boleh mengubah sumber kanonis atau menyetujui materinya sendiri.

Panduan dan status implementasi: [Production Roadmap](../roadmap.md) dan [AI Platform Research and Decisions](../docs/architecture/AI-PLATFORM-RESEARCH-AND-DECISIONS.md). Runner G04 tersedia pada PR #4; live Gemini execution, model entitlement dan independent external audit tetap merupakan gate terpisah.

## 4. Penempatan dokumen

- Standar yang berlaku lintas bab berada di `production/standards/`.
- Dokumen yang berlaku untuk satu bab atau satu kelompok bab berada di dossier bab terkait, bukan di root `docs/`.
- Dokumen kurikulum lintas bab dan pemetaan program berada di area acuan kurikulum dalam `production/`.
- Dokumen arsitektur aplikasi, API, database, deployment, worker, dan integrasi teknis berada di `docs/`.
- Catatan investigasi sementara tidak menjadi dokumen permanen. Keputusan final dipindahkan ke dokumen kanonis, lalu catatan sementara ditutup/diarsipkan sesuai kebutuhan audit.

## 6. Status restrukturisasi

Restrukturisasi dokumentasi materi/produksi dan aplikasi sudah dilakukan. Audio/voice adalah kapabilitas produksi; dokumentasi teknis internal Voice Studio tidak menjadi deliverable dokumentasi aktif. Mapping Matematika Reguler kelas 4–9 dan TKA kelas 6/9 disatukan di session planning kanonis yang wajib dibaca sebelum produksi. Rekonsiliasi isi unik dan pemeriksaan CI lanjutan dicatat pada [Migration Register](migration/ACADEMIC-DOCUMENT-MIGRATION.md) dan [File-Level Inventory](migration/FILE-LEVEL-MIGRATION-INVENTORY.md). Jangan menghapus arsip sumber hanya berdasarkan nama.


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
