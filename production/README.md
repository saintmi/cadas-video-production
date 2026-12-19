# CADAS Production — Pusat Acuan Tunggal

Dokumen ini adalah pintu masuk tunggal untuk seluruh acuan akademik, kurikulum, materi, desain pembelajaran, produksi video, HTML, dan audio CADAS.

**Aturan utama:** jika pekerjaan menyangkut apa yang diajarkan, kepada siapa, urutannya, sumbernya, atau bagaimana siswa mempelajarinya, mulai dari folder `production/`. Folder `docs/` hanya untuk dokumentasi teknis aplikasi dan operasional, bukan sumber materi akademik.

## 1. Peta lokasi — baca sesuai kebutuhan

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

Setiap bab memiliki satu dossier. Tiga dokumen sumber yang dipelihara adalah:

1. `references.md` — sumber resmi, pin versi/commit, pemetaan kurikulum, kompetensi, prasyarat, batas materi, keputusan akademik.
2. `raw-materials.md` — satu-satunya acuan isi akademik: konsep, penjelasan, metode, contoh, soal, kunci, validator, miskonsepsi, dan feedback.
3. `thematic-concept.md` — satu-satunya acuan pengalaman belajar: judul pemikat, cerita, video, visual, urutan mengajar, latihan, checkpoint, dan pengalaman HTML.

`chapter.json` hanya metadata mesin. `README.md` hanya indeks/status bab. Keduanya tidak boleh menjadi sumber materi alternatif.

**Dilarang:** membuat salinan raw materials atau thematic concepts di folder produksi lain; membuat dokumen acuan bab kedua; menyalin keputusan yang sama ke banyak dokumen; menganggap output video/HTML sebagai sumber akademik.

## 3. Alur kerja wajib

### 3.1 Prasyarat sumber dan mapping

**Setiap produser, penulis materi, instructional designer, dan reviewer WAJIB membaca seluruh dokumen [Chapter Session Planning — Matematika CADAS Kelas 4–9](curriculum/mathematics/regular/grade-4-9-session-planning.md) sebelum memulai atau merevisi produksi HTML.** Dokumen tersebut adalah satu-satunya sumber mapping lintas kelas untuk Matematika Reguler kelas 4–9 dan TKA kelas 6/9.

Session planning menentukan baseline kode bab/domain, urutan materi, jumlah siklus, jumlah sesi online/manual, fokus penjelasan O1, jendela kalender, prasyarat, bukti mastery, serta identitas tematik yang diusulkan. Karena itu, jumlah paket HTML per bab diturunkan dari alokasi sesi pada session planning: satu sesi online membutuhkan satu pengalaman HTML terpadu, kecuali ada keputusan akademik terdokumentasi yang menyatakan pengecualian. Jangan menentukan jumlah HTML dari kebiasaan, template, atau perkiraan generator.

Sebelum produksi dimulai, dossier bab wajib mencatat rujukan session planning, program (Reguler/TKA), kelas, kode bab/domain, jumlah siklus, sesi online dan manual, hasil hitung jumlah HTML, kalender target, prasyarat, batas cakupan, serta fokus O1. Perubahan jumlah sesi atau urutannya harus terlebih dahulu mengubah dokumen session planning kanonis, kemudian thematic concept, baru output HTML terkait diregenerasi dan diuji ulang.

Prasyarat ini menjaga keterlacakan sumber, bukan human approval gate. Jika mapping belum lengkap, catat gap dan jangan mengarang; pekerjaan lain yang sudah memiliki mapping tetap berjalan.

### 3.2 Pipeline produksi kandidat — tanpa human approval gate

`SOURCE/MAPPING` → `RAW MATERIALS` → `LEARNING DESIGN` → `BATCH GENERATION` → `HTML + ASSETS` → `AUTOMATED QA/BACKTEST` → `PACKAGE + MANIFEST + HASH` → `HANDOFF CANDIDATE`.

- Produksi harus memproses daftar bab/sesi sebagai batch, bukan hanya satu bab lewat langkah manual.
- Setiap sesi online menghasilkan satu HTML student-safe dan artefak pendukung sesuai kontrak.
- QA menyimpan PASS/HOLD/FAIL, severity, findings, evidence, source revision, tool version, artifact hash, dan log.
- HOLD/FAIL tetap menghasilkan kandidat HTML dan evidence bila aman disimpan; status tersebut bukan persetujuan manusia.
- Hanya integritas/keamanan otomatis yang boleh mengarantina artefak berbahaya, rusak, atau hash-mismatch.
- Tidak ada reviewer assignment, manual/preview approval, academic sign-off, quorum, atau Full Release di repo produksi.

### 3.3 Tahap aplikasi setelah HTML tersedia

Aplikasi utama `cadas-cara-cerdas` meng-ingest kandidat dan mengendalikan safety gate eksekusi, player, dashboard trial, keputusan guru/siswa, revisi, quorum, dan Full Release. Semua ini bukan prasyarat pembuatan atau handoff HTML.

Jika sumber berubah, output turunan ditandai perlu validasi ulang dan dibuat sebagai versi/hash baru.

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


## G04 HTML batch build (bounded parallel, resumable)

The G04 HTML stage can be run chapter-by-chapter through the batch orchestrator:

\`\`\`bash
npm run html:g04:batch -- --concurrency=3 --max-attempts=2
\`\`\`

- One job is created per G04 chapter; a chapter failure does not cancel independent chapter jobs.
- The builder can be targeted with \`--chapter=G04-M01\`.
- The default state file is \`.cadas-runtime/g04-html-batch-state.json\` (ignored by Git). Pass \`--state-file=/persistent/path/state.json\` when a persistent workspace is available.
- Re-running with the same source/output hashes skips completed chapters. Changed source files or missing/altered outputs trigger a rebuild.
- Failed jobs retry up to \`--max-attempts\`; use \`--retry-failed\` after the limit is exhausted.
- \`--expect-parallel\` and \`--expect-noop\` are CI assertions for bounded parallel execution and idempotent resume.
- The runner records per-chapter attempts, source fingerprints, output hashes, elapsed time, and deterministic HTML build cost (USD 0). It then runs the 36-session G04 inventory backtest when all nine chapters are ready.

**Scope limitation:** this is a persistent-workspace orchestrator for the deterministic HTML build stage. It is not yet the distributed PostgreSQL content-generation queue, and it does not author raw materials with AI. Multi-host durable scheduling, AI model/key routing, token-cost accounting, and the full G04–G09 batch remain separate implementation work.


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
