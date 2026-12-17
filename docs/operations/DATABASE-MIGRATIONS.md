# Database migration policy

Migrations are versioned SQL files under `db/migrations`. CI must not apply them to a live database.

- `0001_initial_schema.sql`: project, video, manifest, asset, validation, render job, artifact, approval, and audit foundation.
- `0002_control_plane_runtime.sql`: external identity mapping, project roles, worker heartbeat/attempts, transactional outbox, and immutable release records.
- `0003_durable_queue_functions.sql`: atomic worker claim, lease heartbeat, retry, and completion functions.
- `0004_project_rls.sql`: forced project-scoped row-level security policies.
- `0005_approval_release_integrity.sql`: database triggers bind approvals to artifacts, require distinct reviewers, and verify release hashes.
- `0006_signed_rls_context.sql`: HMAC-signed identity context; arbitrary custom PostgreSQL settings cannot impersonate users.
- `0007_membership_management.sql`: platform-admin user provisioning and project-admin membership read/grant/revoke policies.
- `0008_signed_worker_context.sql`: separate HMAC-signed worker identity, non-login `NOBYPASSRLS` worker role, lease-scoped artifact insertion, restricted queue-function execution, and database-backed render lifecycle transitions.
- `0009_worker_manifest_read.sql`: permits the worker to read only the immutable manifest bound to its currently active lease.
- `0010_worker_artifact_read.sql`: permits narrowly scoped reads of artifacts attached to the worker's active lease, enabling idempotent artifact registration.
- `0011_worker_validation_read.sql`: permits the worker to read only the pre-render validation record attached to its active lease.
- `0012_durable_ai_authoring_queue.sql`: separate source-bound AI authoring jobs, per-attempt usage/cost records, private artifact registry, immutable platform-admin-approved pricing policies, signed AI worker identity, leases, retry/dead-letter, quota stop, token ceilings and per-job USD budgets. This queue is not a render queue.
- `0013_ai_authoring_budget_preflight.sql`: signed AI-worker budget preflight that checks the lease-bound job's remaining budget and approved policy before artifact upload/registration; it is part of the AI authoring queue, not the render queue.
- `0014_ai_usage_reconciliation_hold.sql`: adds `blocked_usage`, records the timestamp immediately before a provider request, and quarantines expired leases or failed responses with ambiguous provider spend instead of automatically retrying and risking duplicate paid generations.

## Required migration procedure

1. Provision a dedicated CADAS Video database. Do not reuse CADAS learning-platform, APPMI, or other product databases.
2. Take and verify a restorable snapshot/backup.
3. Apply migrations to an isolated disposable PostgreSQL instance first.
4. Run schema assertions, API/RLS integration tests and queue lifecycle tests.
5. Obtain explicit approval before applying to the dedicated persistent environment.
6. Record migration checksum, actor, timestamp, and post-migration verification.

Migrations 0001–0014 are applied and replayed by CI against disposable PostgreSQL only. Migration 0012 has passed its first disposable PostgreSQL migration and AI queue lifecycle smoke verification (PR #30; workflow run 50028260461, 5/5 jobs PASS). None has been applied to a persistent database. CI verifies signed user RLS, cross-project isolation, worker identity HMAC validation, `NOBYPASSRLS` worker role, forged-worker denial, queue claim/heartbeat/retry/finish, lease-bound manifest/validation/artifact visibility, API CRUD, idempotent enqueue, platform-admin user provisioning, project-admin membership grant/revoke and denial of cross-project access. The worker E2E additionally renders against disposable S3-compatible storage, audits MP4, registers artifacts, verifies output SHA-256 by read-back and reclaims an expired lease.

## Runtime identity

The application expects an OIDC-compatible identity provider to authenticate users. `OIDC_ISSUER`, `OIDC_AUDIENCE`, and `OIDC_JWKS_URL` configure JWT verification. Each verified `(issuer, subject)` must be provisioned in `cadas_video.users` before API access; platform administrators are allowlisted with `PLATFORM_ADMIN_IDENTITIES` using exact `issuer|subject` entries.

The API sets an HMAC-signed transaction-local identity context before querying. Generate a key with `openssl rand -hex 32`, store its bytes in `cadas_video.security_config.api_context_secret` using `decode('<HEX>','hex')`, and configure the exact hex string as `API_CONTEXT_SECRET` in the API runtime. Never grant runtime roles access to `security_config`. PostgreSQL RLS verifies the HMAC before trusting user, issuer, subject, or platform-admin claims.

The runtime role must be a dedicated non-owner, `NOBYPASSRLS` role. Grant only required table/sequence privileges and `DELETE` on `project_members` for membership revocation. Do not grant access to `security_config`.

## Worker database identity

Migration 0008 creates the non-login role `cadas_video_worker` with `NOBYPASSRLS` and the isolated non-login `cadas_video_worker_fn` function owner with `BYPASSRLS`. The latter owns only narrowly scoped `SECURITY DEFINER` functions and has no login or role members; do not grant it to any runtime identity. A deployment operator must provision a separate login role for the worker service and grant membership in `cadas_video_worker`; do not grant that membership to the API runtime. The worker role has only queue-function execution rights, active-lease-scoped reads of render jobs, manifests, validation records and artifacts, plus lease-bound artifact INSERT permission required by the worker path. The function-owner role has only the table privileges needed by those fixed functions. It cannot read `security_config` or access arbitrary project data.

Provision a separate random 32-byte-or-longer HMAC secret in `cadas_video.security_config.worker_context_secret`. The worker must sign a short-lived JSON claim containing `audience=cadas-video-worker`, its exact `workerId`, and an `expiresAt` no more than 120 seconds ahead; set the signed payload/signature transaction-locally as `app.worker_context_payload` and `app.worker_context_signature`. Never use the legacy `app.worker_identity='true'` setting. Rotate the API and worker context secrets independently. No worker credential or secret is committed to the repository.


## AI authoring worker database identity

Migration 0012 provisions a separate non-login `cadas_video_ai_worker` role with `NOBYPASSRLS` and a narrowly scoped non-login `cadas_video_ai_worker_fn` function owner with `BYPASSRLS`. Do not grant the function-owner role to any runtime identity. Provision a separate login for the AI authoring worker and grant only membership in `cadas_video_ai_worker`; never reuse the render worker login or API runtime. The worker claim audience is exactly `cadas-video-ai-worker`, signed with the worker context secret and a short expiry. The render worker audience remains `cadas-video-worker`.

AI pricing policies are immutable versions registered only by a platform administrator through the signed application identity. A job pins one policy ID and model ID; the database calculates attempt cost from recorded provider token usage and the pinned input/output USD-per-million-token rates. No default rates are seeded or assumed. The queue cannot accept a job without an effective approved pricing policy, explicit per-job budget, and token ceilings. Quota exhaustion becomes `blocked_quota`; token or budget overrun becomes `blocked_budget`; ambiguous provider usage, provider timeouts, or an expired lease after provider-request start become terminal `blocked_usage` and require operator reconciliation before a new enqueue. Do not rotate credentials to bypass provider quota. Private assessment artifact URIs are visible only to producer, administrator, and academic-reviewer project roles, never student/consumer roles.

## Queue guarantees

The outbox row is inserted in the same database transaction as the state change that requests work. A publisher must claim and retry outbox rows. Workers claim render jobs with expiring leases and record every attempt in `render_job_attempts`. A lease expiry is recoverable; an idempotency key remains unique across retries. The SQL lease/attempt functions are protected by signed worker identity, and CI exercises the NOBYPASSRLS role including artifact insertion. The long-running queue consumer and S3-compatible adapter are implemented in source and exercised by a disposable end-to-end CI job. They are not deployed to a persistent environment. The API render enqueue endpoint is disabled by default; set `RENDER_QUEUE_ENABLED=true` only after a real worker and storage adapter are deployed and verified. AI authoring jobs use the separate `ai_authoring_jobs` lifecycle and signed AI worker; the AI worker, enqueue API and pricing policy are not yet deployed.

## Release guarantees

A release record references one immutable manifest version and one immutable artifact. The two hashes must be recomputed from stored canonical manifest bytes and stored artifact bytes before release. Revocation is a state transition with actor and reason; never delete a released artifact to revoke it.
