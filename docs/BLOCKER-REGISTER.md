# CADAS Video — Blocker Register and Audit

**Last reviewed:** 2026-12-11  
**Branch:** main only  
**Acceptance policy:** no claimed integration or release without executable evidence from the real service/artifact.

## Verified repository state
- GitHub repository: `saintmi/cadas-video-production`.
- Default branch: `main`; branch inventory contains exactly one branch.
- HEAD before this audit: `4fa548b9d82577346e0b8b13ee93c46e16ce6ed6`.
- CI run 48574843937 completed successfully for that HEAD.
- Vercel project exists and a deployment is READY; this alone does not prove a persistent backend or production service readiness.
- No Neon project named CADAS Video was found in the connected Neon account. Existing CADAS/APPMI projects were not modified.

## Current blocker register
| ID | Severity | Area | Evidence / remaining work | Can repository work proceed? |
|---|---|---|---|---|
| B-01 | P0 | Control-plane API, authentication, RBAC, persistent CRUD | OIDC/JWKS API now provides scoped projects/videos/manifests, server-side validations, idempotent render enqueue/outbox, artifact-bound approvals, and release creation; HMAC-signed RLS context added. Live IdP/DB provisioning and E2E remain | Yes |
| B-02 | P0 | Canva page export | Metadata and thumbnail contract only; immutable export ingestion absent | Yes, pending provider capability/credentials for E2E |
| B-03 | P0 | CADAS Audio E2E | WAV inspector exists; live authenticated Charon generate/retrieve not evidenced | Yes, pending service credentials |
| B-04 | P0 | Academic evidence | Structural checks exist; source-grounded deterministic checks and human approval workflow still need runtime implementation | Yes |
| B-05 | P0 | Visual/OCR | Page-level export/OCR/layout and math diagram review not implemented | Yes, some semantic sign-off inherently needs reviewer |
| B-06 | P0 | Durable worker queue | SQL claim/heartbeat/retry/finish plus transactional outbox enqueue are tested; separate outbox publisher and FFmpeg worker consumer still need runtime integration | Yes |
| B-07 | P0 | Actual MP4 audit | Worker now probes real MP4 bytes, full-decodes, detects black frames/audio silence/peak, and streams SHA-256; scene-aware visual/OCR review and production evidence persistence remain absent | Yes |
| B-08 | P0 | Immutable object storage | Storage adapter/private bucket and checksum enforcement absent | Yes, pending storage credentials/provisioning |
| B-09 | P1 | Approval workflow | API records artifact-bound preview/academic/production approvals; DB trigger enforces reviewer separation and exact manifest/artifact; review UI and live E2E remain | Yes |
| B-10 | P1 | CADAS HTML Player | Release package/checkpoint integration and browser E2E absent | Yes |
| B-11 | P1 | Batch/reliability | Batch UI, dead-letter queue, metrics and fault-injection absent | Yes |
| B-12 | P1 | Operational deployment | Vercel frontend deployment exists; production DB/worker/storage/provider integration not verified | Yes, pending safe provisioning |

## Findings from this review
1. Dashboard uses a sample manifest, sample post-render metrics, and hard-coded project/provider cards. Local storage saves only the JSON draft; it is not multi-user persistence.
2. `src/server/env.ts` validates environment variables but no HTTP server/API, database repository, session auth, or RBAC implementation is present.
3. CI's former dependency audit was report-only (it used `|| true`) and used `npm install`; this review changes it to `npm ci` and a blocking high/critical audit, plus lint.
4. A Vercel deployment marked READY is not evidence that API routes, DB migrations, queue, asset storage, or provider transactions work.
5. A Neon inventory search found no dedicated CADAS Video project. No other product's DB has been adopted as an implicit substitute.
6. A browser fixture returning PASS must not be interpreted as production validation, post-render audit, or approval.

## Latest verified additions (2026-12-11)
- CI #118 PASS on commit `1a406b1`: verify, Docker render+actual MP4 audit, and PostgreSQL migration/RLS smoke passed.
- API route set now includes server-side validation, render-job enqueue/outbox, artifact-bound approvals/releases, platform-admin user provisioning, and project-admin membership grant/revoke; CI tests project-admin actions with a non-platform-admin identity.
- Migration 0005 adds database-level approval separation and release checksum triggers. Migration 0006 replaces forgeable identity GUCs with HMAC-signed context verified by PostgreSQL.
- API is packaged as a standalone container; no persistent database, OIDC provider, object storage, or production deployment was provisioned.\n- CI #102 PASS on commit `18fd099`: verify, Docker render+actual MP4 audit smoke, and PostgreSQL migrations/queue lifecycle smoke all passed.\n- Standalone OIDC-authenticated API routes added for readiness, projects, project videos, and immutable manifest revisions; API compilation and route boundary tests are now CI gates.\n- Migration 0004 adds forced RLS policies for identity, project, video, media, approval, audit, and release tables. CI tests cross-project isolation with a non-BYPASSRLS runtime role.\n- Worker artifact audit command added: `worker/audit-cli.ts` + `worker/audit.ts`; reads actual MP4 with FFprobe/FFmpeg, full decode, black-frame/audio detection and SHA-256.\n- Docker smoke now renders and audits an actual synthetic MP4; this is a technical smoke, not a lesson-quality sign-off.\n- Static-slide lessons intentionally do not use generic frozen-frame detection because a still slide is expected to remain static.\n\n## Safe repository work performed in this iteration
- CI is hardened to deterministic lockfile install and fail on high/critical dependency vulnerabilities.
- CI now executes lint, typecheck, tests, app build, worker build and Docker renderer smoke.
- Added explicit control-plane API/RBAC/persistence/queue/storage contract and acceptance tests to prevent implementation scope drift.

## Exit criteria
Each blocker closes only with code, automated regression tests, successful CI for the exact commit, and real integration evidence where applicable. External dependencies are explicit blockers only for their own E2E checks; they do not stop independent repository implementation.
