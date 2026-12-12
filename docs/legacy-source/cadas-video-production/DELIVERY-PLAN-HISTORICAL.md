# CADAS Video — Detailed Delivery Plan (P0 to Finalization)

## Delivery rules

- Work on `main` only; do not create additional branches unless the repository owner explicitly changes this policy.
- Never deploy production infrastructure or connect a production database without explicit authorization.
- Every phase ends with implementation, automated tests, an honest status report, and updated docs.
- No feature is considered complete from documentation or UI mockups alone.
- Use real Canva/CADAS Audio calls for E2E claims. Environment-variable presence is not E2E evidence.
- Full rendering is gated by pre-render backtest and preview review.
- Release is gated by post-render audit and separate academic/production approvals.

## P0 — Repository foundation and product contract

**Goal:** a runnable, tested application foundation and durable architecture.
- Initialize app/runtime and scripts.
- Add strict TypeScript, lint, test, build, and CI.
- Add environment configuration validation with safe placeholders.
- Add product reference, architecture, delivery plan, and quality-gate docs.
- Define typed domain model and versioned source manifest.
- Add test fixtures and test command.
**Acceptance:** clean install, typecheck, unit tests, production build, CI green. No secrets or production services required.

## P1 — Project and asset registry

**Goal:** manage production work without rendering.
- Projects, lessons, videos, scenes.
- Source package and script versions.
- Asset registry for Canva designs/pages/exports, audio, subtitles, thumbnails.
- Hashing and immutable version semantics.
- Dashboard for status and validation findings.
- Role model and audit-event model.
**Acceptance:** create/edit/version project and assets; changed source invalidates old validation/approval; automated tests.

## P2 — Integrations and pre-production validation

**Goal:** connect real authoring and audio services; detect errors early.
- Canva adapter: connection test, read design/pages, import production exports.
- CADAS Audio adapter: authenticated status, submit exact script, retrieve audio.
- Script timing estimator and measured duration analyzer.
- Academic rule validator, scene/page mapping validator, visual metadata validator, audio metadata/coverage validator.
- Configurable semantic-review interface with evidence and human-review requirements.
- Pre-render backtest report with P0–P3 findings.
**Acceptance:** clean pilot fixture passes; every seeded defect fails with expected severity; integrations E2E verified or clearly marked unavailable with no false success.

## P3 — Preview and rendering foundation

**Goal:** a deterministic preview/full renderer.
- Scene manifest schema.
- Containerized FFmpeg worker.
- Image/slide fitting and safe typography.
- Narration, subtitle, pause, transition and checkpoint timing.
- Quick per-scene and low-resolution whole-video preview.
- Render profiles, idempotency, retries, progress, worker lease, structured logs.
- Artifact storage interface and checksum.
**Acceptance:** reproducible test video generated in CI from synthetic assets; preview uses exact manifest; full render blocked until preview approval.

## P4 — Post-render audit and approvals

**Goal:** independently audit the actual MP4 and prevent unsafe release.
- FFprobe metadata and full decode.
- Frame sampling and black/frozen frame checks.
- Audio quality, stream sync and silence checks.
- Subtitle/timecode checks.
- Compare artifact to immutable source manifest.
- Finding triage and audit evidence.
- Academic and production approvals bound to MP4 checksum.
**Acceptance:** known-bad MP4 fixtures are blocked; changed artifact invalidates approval; clean fixture passes; manual approval is recorded.

## P5 — CADAS learning integration

**Goal:** send only released video packages to CADAS learning.
- Release manifest and stable asset URLs.
- MP4, subtitle, poster, duration, checksum, lesson/session mapping.
- HTML player checkpoint events and postMessage contracts.
- Progress persistence and resume.
- No answer leakage into pre-rendered media.
- Compatibility tests with CADAS player.
**Acceptance:** approved pilot video plays in target HTML session; checkpoint responses are handled by HTML, not video; audit trail remains queryable.

## P6 — Batch production and operational readiness

**Goal:** produce many videos reliably.
- Bulk project/scene ingestion.
- Bounded concurrency and priority queues.
- Retry, cancellation, dead-letter, resume, stale job reconciliation.
- Cost/time estimates and production capacity dashboards.
- Batch quality metrics and reviewer workload.
- Backup/retention and disaster recovery.
- Security review, threat model, access controls, rate limits.
- Runbooks and production monitoring.
**Acceptance:** batch backtest, fault injection, retry/idempotency, storage integrity, and operational runbook tests pass.

## Finalization — pilot acceptance

Use the already defined pilot:
- G07-M04 Bentuk Aljabar dan Persamaan Linear.
- Video 1 Bentuk Aljabar.
- Video 2 Persamaan Linear.
- 16:9 at 1920×1080; chalkboard dark visual treatment; white hand-drawn mathematical illustrations; yellow emphasis; calm narration; Gemini Charon voice.
- HTML checkpoint remains in player.

Final release criteria:
- both videos have complete source manifests;
- Canva exports and audio assets are immutable and hashed;
- all pre-render backtests pass;
- preview reviewed;
- rendered MP4s decode and pass post-render audit;
- both required human approvals recorded;
- HTML integration verified in browser;
- no open P0/P1/P2 issue;
- release package verified and documented.

## Work ownership

Assistant-owned work: repository implementation, docs, code, validators, fixtures, renderer, tests, integrations that have working API access, CI, reports.

Operator-owned actions only when technically necessary: granting/approving external provider OAuth access, supplying an unavailable export/download, or providing a human academic/production approval that cannot truthfully be delegated to automation. These are not reasons to stop unrelated implementation.

## Status ledger

This file must be updated as each phase becomes evidenced by merged code/tests and actual artifacts. Use `NOT_STARTED`, `IN_PROGRESS`, `BLOCKED_EXTERNAL_ACCESS`, `IMPLEMENTED_UNVERIFIED`, and `VERIFIED`; do not use ambiguous "done".


## Current execution ledger (reconciled 2026-12-11; latest CI #148)

| Area | Status | Evidence / next action |
|---|---|---|
| P0 product contract, architecture and documentation | VERIFIED | Product reference, architecture, quality gates, delivery plan and blocker register committed. |
| P0 application shell and build pipeline | VERIFIED for CI scope | React/Vite production build, strict typecheck and lint pass in CI #148; this does not imply a production deployment. |
| P0 manifest schema and deterministic validator | VERIFIED for automated contract scope | Manifest schema and validator are included in the CI typecheck/test/build path. Real pilot evidence still requires source assets and human academic review. |
| P0 CI | VERIFIED | CI #187 on `c1d122f9526595f132eaebd140d9a90df5b498a2`; all five jobs passed. |
| P1 database schema, migrations and RLS | VERIFIED on disposable PostgreSQL only | Migrations 0001–0007 apply and replay in CI; signed identity context, project isolation, membership policies and queue lifecycle tests pass. No persistent DB has been migrated. |
| P1 API/authentication/RBAC and immutable manifests | VERIFIED on disposable PostgreSQL only | OIDC/JWKS validation, signed DB context, project/video/manifest/validation/render/approval/release routes, provisioning and membership operations are covered by API integration tests. Real issuer and persistent DB are not configured. |
| P1 private object storage and asset lifecycle | NOT_STARTED | B-07. Implement S3-compatible private immutable object storage, upload intents, checksum verification and signed retrieval before claiming asset lifecycle complete. |
| P2 Canva adapter | IMPLEMENTED_UNVERIFIED | Design/page metadata and thumbnails are available; export/download, ingestion, OCR and immutable asset registration remain B-02. |
| P2 CADAS Audio adapter | IMPLEMENTED_UNVERIFIED | Audio metadata/inspection foundation exists; live Charon generation, authenticated retrieval, retry and real asset registration remain B-03. |
| P2 academic/source and visual evidence | IN_PROGRESS | Manifest checks and approval contracts exist; real source mapping, OCR/math/layout inspection and scene-by-scene review remain B-04/B-05. |
| P3 FFmpeg renderer and technical audit | VERIFIED for synthetic CI fixture | Non-root container renders a synthetic MP4; FFprobe/full decode, black-frame/audio metrics and symlink escape tests pass. Not evidence of lesson quality. |
| P3 durable outbox publisher and queue consumer | IMPLEMENTED_UNVERIFIED | SQL claim/heartbeat/retry/finish and transactional outbox enqueue are tested; long-running publisher/consumer and storage-backed asset retrieval remain B-06. |
| P4 artifact-bound approval and release API | VERIFIED on disposable PostgreSQL only | Approval/release API and DB integrity gates are tested; reviewer-facing UI and real authenticated human review remain B-09. |
| YouTube metadata and thumbnail pack | VERIFIED for automated package contract | CI #204 passes metadata and CLI tests, input safety validation, YouTube chapter/tag constraints, actual Sharp render of branded 1280×720 PNG, and retains a downloadable 14-day example artifact. Four theme presets and official logo bundle verified. Human review of real pilot artwork/copy remains; no YouTube upload integration. |
| P5 standalone HTML Player | VERIFIED for standalone browser contract | MP4/WebM package builder and Chromium checkpoint, response capture, local progress, parent messaging and active-learner reset tests pass. |
| P5 release publication and LMS progress sync | NOT_STARTED | B-10. Release API/storage pipeline does not yet publish the package or persist student progress to CADAS LMS. |
| P6 batch operations and production operations | NOT_STARTED | B-11. Dead-letter UI, fleet metrics, alerts, fault injection, batch controls, retention and recovery remain. |
| Finalization: two G07-M04 pilot videos | BLOCKED_EXTERNAL_ACCESS | B-02/B-03/B-04/B-05/B-07/B-08. Real Canva exports, Charon narration, final MP4s, independent academic/production approvals and release packages are not yet present. |
| Production provisioning/deployment | BLOCKED_EXTERNAL_ACCESS | B-01/B-12. No dedicated persistent DB, OIDC secrets, private storage or production worker has been provisioned; no production deployment was performed. |

**Evidence boundary:** CI #148 is a repository/contract verification result. It does not verify live OIDC, Canva export, Charon TTS, persistent storage, production DB migration, or the two real pilot videos.

## Revised execution order (parallel workstreams)

1. **Foundation hardening (parallel):** CI for all latest commits; validator edge-case suite; database migration review; browser smoke tests.
2. **Control plane:** API, identity/RBAC, project/video CRUD, immutable manifest versioning, asset registry, validation report persistence and audit trail.
3. **Provider adapters (parallel):** Canva metadata/export and CADAS Audio generate/retrieve/verify contracts. Both adapters must use mock contract tests plus real E2E once credentials/access are configured.
4. **Pre-render backtest:** academic source mapping, script timing, Canva OCR/text extraction and visual evidence, audio duration/transcript alignment, checkpoint leak detection, preview approval gate.
5. **Worker/rendering:** durable queue, containerized FFmpeg worker, preview first, then full render only after exact-manifest approval.
6. **Post-render auditor:** inspect the actual MP4 and bind audit/approvals to checksum.
7. **CADAS integration and scale:** release package, HTML/browser E2E, batch orchestration, fault injection, monitoring and runbooks.

No full render or release is enabled until the preceding gates are implemented and tested.


## Thematic learning design workstream (added 2026-12-11)

| Area | Status | Evidence / next action |
|---|---|---|
| G07-M04 thematic chapter identity | VERIFIED for source-linked pilot brief | Canonical source title: Bentuk Aljabar dan Persamaan Linear. “Laboratorium Kode Aljabar” is a proposed story wrapper, not an approved curriculum title. |
| Learner engagement brief and storyboard | VERIFIED for automated contract scope (CI #231) | Hook → discover → explain → guided mission → challenge → reflect, with explicit O1/O2/O3/Teacher Clinic guidance; automated tests added. |
| Production manifest thematic contract | VERIFIED for schema/test scope (CI #231) | Optional lessonExperience and per-scene storyBeat fields with schema tests. |
| YouTube thematic metadata/thumbnail | VERIFIED for automated package scope (CI #231) | Thematic title, academic subtitle, story premise/hook in description, academic tags and adventure-quest visual preset. |
| Per-chapter production archive and source provenance | IMPLEMENTED_UNVERIFIED | G07-M04 dossier, chapter registry, input snapshot, source pin and chapter-scoped output routing added; CI validation pending. |\n| Reusable cross-subject theme library | IMPLEMENTED_UNVERIFIED | Mission-based investigation theme family documented separately from chapter content; chapter-specific adaptation and approval remain required. |\n| Full class 4–9 thematic catalog | NOT_STARTED | Import approved chapter identities from CADAS curriculum sources; propose story wrappers separately and reject unknown chapter codes rather than invent themes. |
| Canva lesson artwork and scene-by-scene visual storytelling | NOT_STARTED | Convert the creative brief into Canva page prompts/layouts and verify actual page exports; no live export E2E is claimed. |
| Learning-content engagement validation | NOT_STARTED | Pilot with students/teachers; evaluate title appeal, concept comprehension, persistence, hint usefulness and attitude toward mathematics without substituting engagement metrics for mastery. |


**Thematic pilot CI evidence:** CI #231 on commit 264985354ed67fa0ac69fbbe6362b5c3e52716c9 passed all five jobs for the creative brief/storyboard and manifest contracts. Chapter dossier storage, automatic output routing, source provenance and reusable cross-subject theme library are newer work and remain pending their own CI run.
