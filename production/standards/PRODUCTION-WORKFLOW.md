# CADAS Production Workflow


## 0. Mandatory pre-production reading — Mathematics

**Before starting or revising any Mathematics chapter production, read the complete [Chapter Session Planning — Matematika CADAS Kelas 4–9](../curriculum/mathematics/regular/grade-4-9-session-planning.md).** It is the single source for Regular Grades 4–9 and TKA Grades 6/9 mapping, prerequisite sequence, chapter/domain codes, cycle/session allocation, online/manual split, O1 teaching focus, target calendar windows, mastery evidence, and thematic proposals.

Jumlah paket HTML per bab dihitung dari jumlah sesi online pada dokumen tersebut (jumlah siklus × 3). One online session equals one integrated student HTML package unless an explicitly recorded academic decision approves an exception. The dossier must record the relevant planning row and allocation before the HTML build. Do not infer HTML counts from a generator, prior chapter, or template.

Required sequence: session-planning read → dossier source/crosswalk lock → raw materials → academic review → thematic concept/session breakdown → HTML/video/audio production → Video Factory QA and backtests → approval/release. A mismatch requires updating the canonical session planning first, then affected chapter sources and outputs.

**Version:** 1.0.0  
**Status:** CONSOLIDATED WORKING WORKFLOW — pending owner review

Dokumen ini hanya mengatur urutan kerja dan gerbang produksi. Standar isi akademik berada di [CADAS Academic Content Standard](ACADEMIC-CONTENT-STANDARD.md). Kontrak teknis aplikasi/player berada di dokumentasi sistem yang relevan. Voice generation adalah kapabilitas produksi; tidak diperlukan dokumentasi arsitektur Voice Studio terpisah.

## 1. Sumber kerja per bab

Satu bab menggunakan tiga sumber: `references.md`, `raw-materials.md`, dan `thematic-concept.md`, ditambah metadata mesin `chapter.json`. Output produksi dan bukti QA berada di subfolder bab; bukan dokumen kebijakan tambahan.

Jumlah sesi dan HTML Matematika harus diturunkan dari [single canonical session-planning document](../curriculum/mathematics/regular/grade-4-9-session-planning.md), yang wajib dibaca sebelum produksi. Dokumen tersebut memuat mapping lengkap Reguler 4–9 dan TKA 6/9, prasyarat, kalender dan allocation cycles. Satu sesi online menjadi satu paket HTML terpadu kecuali pengecualian akademik terdokumentasi. Regular dan TKA tetap terpisah.

## 2. Alur kerja

1. **Source lock** — pin sumber resmi, identitas bab, mapping, batas, prasyarat, dan keputusan yang sudah disetujui.
2. **Academic authoring** — susun raw materials; validasi konsep, metode, contoh, item, kunci, rubrik, feedback, dan Cara Cepat/NO_VALID_SHORTCUT.
3. **Academic review** — reviewer manusia mencatat temuan, revisi, versi, dan keputusan. Status belum approved tidak boleh diperlakukan sebagai release-ready.
4. **Learning design** — susun thematic concept dari raw materials yang telah direview; tetapkan sesi, video, visual, latihan, transfer, dan feedback.
5. **Production** — hasilkan storyboard, script, audio, video, subtitle, HTML, dan aset turunan dengan versi sumber yang tercatat.
6. **Technical QA** — uji HTML/player, browser/mobile, aksesibilitas, save/resume, event, submission, keamanan, serta integritas aset.
7. **Academic acceptance** — cocokkan output dengan sumber akademik yang disetujui; periksa angka, simbol, diagram, narasi, soal, dan kunci.
8. **Release** — pin versi dokumen dan output, catat reviewer/owner, bukti tes, blocker, dan status rilis.

## 3. Gerbang dan status

| Gate | Syarat minimum | Status bila belum lengkap |
|---|---|---|
| G0 Source | Sumber, pin, mapping, scope, prasyarat, pengecualian | `SOURCE_PENDING` |
| G1 Academic | Konsep, metode, contoh, kunci, validator, feedback direview | `ACADEMIC_REVIEW_PENDING` |
| G2 Learning design | Tema, sesi, video, latihan, transfer selaras | `DESIGN_PENDING` |
| G3 Production | Aset diproduksi dari versi sumber yang benar | `PRODUCTION_PENDING` |
| G4 Technical | Player, browser, mobile, progress, submit, security lulus | `TECHNICAL_QA_PENDING` |
| G5 Release | Academic dan technical acceptance; artefak/version dipin | `RELEASE_BLOCKED` |

PASS hanya berlaku untuk gate yang benar-benar diuji. Contoh: `BACKTEST_PASS; SOURCE_REVIEW_PENDING` bukan PASS keseluruhan. CI hijau tidak membuktikan validitas akademik.

## 4. Versioning dan dampak perubahan

Setiap output mencatat chapter ID, versi tiga dokumen sumber, source commit, generator/template, asset IDs, dan hash. Jika salah satu sumber berubah, tandai output terdampak `NEEDS_REVALIDATION`. Jangan menimpa output approved/released tanpa riwayat versi dan bukti pengganti.

## 5. Struktur output

Simpan output berdasarkan bab dan jenis artefak, misalnya `outputs/video-01/`, `outputs/session-01/`, `outputs/html/`, `outputs/audio/`, dan `qa/`. Storyboard, narration, timecode, SRT, HTML, manifest, hasil backtest, dan laporan QA tetap dipertahankan jika merupakan artefak aktual atau bukti. Hapus hanya setelah dipastikan duplikat identik dan tidak dirujuk.

## 6. Prinsip pengendalian perubahan

- Satu sumber aktif per fungsi; jangan pelihara salinan editable paralel.
- Dokumen draft terbaru tidak mengalahkan sumber approved.
- Jangan gabungkan data teacher-master dengan student-safe jika dapat membocorkan kunci.
- Jangan pindahkan file yang dibaca script/test sebelum path, fixture, dan semua referensi diperbarui.
- Jangan menghapus dokumen lama sebelum pengganti, referensi, generator, validator, dan CI terverifikasi.
- Setiap perubahan lintas path dilakukan atomik dan dibuktikan dengan backtest yang relevan.

## Durable render execution and safety gate

The API may record render requests only when an authenticated durable worker and its storage adapter are deployed and verified. Until then, `RENDER_QUEUE_ENABLED` must remain unset/false; the API returns `503 RENDER_QUEUE_DISABLED` for render enqueue requests. Do not treat the SQL queue primitives or FFmpeg CLI smoke as an operational consumer.

Migration 0008 provides the database security boundary: short-lived HMAC-signed worker identity, a non-login `NOBYPASSRLS` worker role, a separate non-login function-owner role, active-lease-scoped artifact insertion, authenticated claim/heartbeat/finish functions, and database lifecycle transitions. CI validates these contracts against disposable PostgreSQL only.

Before enabling queue intake, the production workflow must include:
1. A long-running worker service with a separate worker DB login that is a member only of `cadas_video_worker`; it must not use the API runtime role or a BYPASSRLS login.
2. A verified object-storage adapter for reading immutable source assets and persisting rendered artifacts, with checksum and byte-size verification.
3. Worker heartbeat, lease-loss cancellation, retry/backoff, dead-letter handling, idempotency, and restart recovery.
4. A real end-to-end test proving one approved test job can be claimed, rendered, audited, stored, and reflected in the correct lifecycle state.
5. Explicit operator approval before setting `RENDER_QUEUE_ENABLED=true` in the persistent API environment.

CI PASS for migrations and synthetic render is not production worker readiness. No persistent database migration or runtime enablement is authorized by this document.

