# CADAS Production Workflow


## 0. Mandatory pre-production reading — Mathematics

**Before starting or revising any Mathematics chapter production, read the complete [Chapter Session Planning — Matematika CADAS Kelas 4–9](../curriculum/mathematics/regular/grade-4-9-session-planning.md).** It is the single source for Regular Grades 4–9 and TKA Grades 6/9 mapping, prerequisite sequence, chapter/domain codes, cycle/session allocation, online/manual split, O1 teaching focus, target calendar windows, mastery evidence, and thematic proposals.

Jumlah paket HTML per bab dihitung dari jumlah sesi online pada dokumen tersebut (jumlah siklus × 3). One online session equals one integrated student HTML package unless an explicitly recorded academic decision approves an exception. The dossier must record the relevant planning row and allocation before the HTML build. Do not infer HTML counts from a generator, prior chapter, or template.

Required sequence: session-planning read → source/crosswalk lock → raw materials → learning design → batch HTML/video/audio generation → automated QA/backtests → candidate package + manifest + hash → app handoff. Source mismatches are recorded and corrected at the canonical mapping; they do not create a human approval gate for other ready jobs.

**Version:** 1.0.0  
**Status:** CONSOLIDATED WORKING WORKFLOW — pending owner review

Dokumen ini hanya mengatur urutan kerja dan gerbang produksi. Standar isi akademik berada di [CADAS Academic Content Standard](ACADEMIC-CONTENT-STANDARD.md). Kontrak teknis aplikasi/player berada di dokumentasi sistem yang relevan. Voice generation adalah kapabilitas produksi; tidak diperlukan dokumentasi arsitektur Voice Studio terpisah.

## 1. Sumber kerja per bab

Satu bab menggunakan tiga sumber: `references.md`, `raw-materials.md`, dan `thematic-concept.md`, ditambah metadata mesin `chapter.json`. Output produksi dan bukti QA berada di subfolder bab; bukan dokumen kebijakan tambahan.

Jumlah sesi dan HTML Matematika harus diturunkan dari [single canonical session-planning document](../curriculum/mathematics/regular/grade-4-9-session-planning.md), yang wajib dibaca sebelum produksi. Dokumen tersebut memuat mapping lengkap Reguler 4–9 dan TKA 6/9, prasyarat, kalender dan allocation cycles. Satu sesi online menjadi satu paket HTML terpadu kecuali pengecualian akademik terdokumentasi. Regular dan TKA tetap terpisah.

## 2. Required production pipeline

1. **Source/mapping lock** — pin official sources, chapter identity, scope, prerequisites, program and allocation.
2. **Academic authoring** — create raw materials with concepts, methods, worked examples, question items, keys, rubrics, misconceptions and feedback.
3. **Learning design** — derive theme, session breakdown, O1 explanation, guided practice, transfer, checkpoints and feedback.
4. **Batch generation** — generate all assigned online sessions from versioned inputs; avoid manual per-session copy/paste.
5. **Automated QA/backtests** — validate schema, source references, item/answer correctness, student/teacher separation, HTML/browser/accessibility, progress and asset integrity.
6. **Candidate packaging/handoff** — always produce candidate HTML + manifest + hash + QA findings/evidence, including QA HOLD/FAIL when safe to store.
7. **Application trial/Full Release** — only in cadas-cara-cerdas after ingestion and safe player execution.

## 3. Automation and status contract

The reusable orchestrator accepts a queue of chapter-session jobs with deterministic IDs, idempotent reruns, bounded concurrency, resumable stages, capped retries/backoff, and a revision/dead-letter queue. AI stages use schema-validated structured outputs, provider/model routing, key-pool preflight, rate-limit handling and cost/token telemetry. QA evidence is immutable and hash-bound. Automated repair is limited to bounded, testable defects; conceptual/source conflicts go to a revision queue.

| Status | Meaning | Candidate effect |
|---|---|---|
| `SOURCE_PENDING` | Source/mapping missing | Do not invent; other ready jobs continue |
| `AUTHORING_PENDING` / `DESIGN_PENDING` | Content/design incomplete | Continue job |
| `GENERATING` | HTML/assets building | Resume job |
| `QA_PASS` | Checks passed | Candidate delivered |
| `QA_HOLD` / `QA_FAIL` | Findings need review | Candidate + evidence delivered if safe to store; app may block execution |
| `INTEGRITY_BLOCKED` | Corrupt/malicious/hash mismatch | Quarantine unsafe artifact; preserve safe evidence |
| `HANDOFF_READY` | HTML + manifest + hash + evidence packaged | Production complete |
| `TRIAL_PENDING` / `FULL_RELEASE` | App-owned states | Never production gates |

A QA PASS is not human approval or Full Release. HOLD/FAIL does not suppress safe candidate creation. Safety/integrity can quarantine unsafe artifacts.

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

**B-19 is CLOSED at source/CI level.** The long-running worker and S3-compatible adapter are implemented and verified by CI #1233 / 49391145968 (5/5 jobs PASS). This is not a production deployment approval.

The worker entry point is `worker/queue-consumer.ts`; the container's default command runs the queue consumer. It polls the PostgreSQL `render_jobs` table directly rather than requiring an external message broker. The worker:
- authenticates with a short-lived HMAC claim using a dedicated non-owner `NOBYPASSRLS` worker login;
- reads only the manifest and PASS `pre_render` validation bound to the active lease and exact manifest hash;
- downloads slide/audio assets from a private S3-compatible bucket and verifies their SHA-256;
- renders with FFmpeg and applies `auditRenderedMedia` acceptance checks;
- uploads the MP4 under a content-addressed key and stores the per-job JSON audit report;
- registers both artifacts with hashes and metadata, heartbeats the lease, and cancels FFmpeg if the lease is lost;
- relies on bounded SQL retry/dead-letter behavior and expired-lease reclaim after worker failure.

Migrations 0008–0011 provide the worker security boundary: signed identity, lease-scoped artifact writes, active-lease manifest reads, idempotent artifact reads and active-job pre-render validation reads. CI #1233 verifies the actual PostgreSQL + S3-compatible + FFmpeg path, artifact read-back checksums, lifecycle completion and expired-lease recovery. CI uses synthetic fixtures; it does not prove real G04 production media.

The API render enqueue route remains disabled by default and returns `503 RENDER_QUEUE_DISABLED`. Do not set `RENDER_QUEUE_ENABLED=true` in a persistent environment until all of the following are explicitly authorized and verified:

1. Apply migrations 0008–0011 to the authorized persistent database after the required backup and migration review. No persistent database migration has been performed by this work.
2. Provision a private production bucket with least-privilege worker credentials, versioning/immutability policy, retention and restore procedures. The CI bucket is disposable and is not a production storage configuration.
3. Provision a dedicated worker login that is a member of `cadas_video_worker` only; do not reuse the API runtime login or grant `BYPASSRLS`. Store the matching `WORKER_CONTEXT_SECRET` outside source control.
4. Deploy the worker as a separate service with a writable isolated `CADAS_VIDEO_WORK_ROOT`, TLS database connection, health monitoring, logs and restart policy.
5. Run an approved real-media job using the exact approved source/asset hashes. Verify the MP4 and audit JSON in persistent storage, read-back checksums, post-render acceptance and lifecycle state.
6. Obtain explicit owner approval before enabling `RENDER_QUEUE_ENABLED=true` for the persistent API.

The separate publisher for outbox events to downstream subscribers, operator pause/resume/cancel controls, persistent-runtime fault drills and production observability remain RUN-004/RUN-005 work. They are not silently treated as complete by the B-19 source/CI closure. No persistent database migration, worker credential provisioning, deployment, YouTube publication or queue activation was performed by this change.
