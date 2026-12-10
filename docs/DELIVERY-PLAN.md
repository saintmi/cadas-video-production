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
