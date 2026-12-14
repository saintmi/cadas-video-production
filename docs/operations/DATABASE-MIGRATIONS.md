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

## Required migration procedure

1. Provision a dedicated CADAS Video database. Do not reuse CADAS learning-platform, APPMI, or other product databases.
2. Take and verify a restorable snapshot/backup.
3. Apply migrations to an isolated disposable PostgreSQL instance first.
4. Run schema assertions, API/RLS integration tests and queue lifecycle tests.
5. Obtain explicit approval before applying to the dedicated persistent environment.
6. Record migration checksum, actor, timestamp, and post-migration verification.

Migrations 0001–0011 are applied and replayed by CI against disposable PostgreSQL only. None has been applied to a persistent database. CI verifies signed user RLS, cross-project isolation, worker identity HMAC validation, `NOBYPASSRLS` worker role, forged-worker denial, queue claim/heartbeat/retry/finish, lease-bound manifest/validation/artifact visibility, API CRUD, idempotent enqueue, platform-admin user provisioning, project-admin membership grant/revoke and denial of cross-project access. The worker E2E additionally renders against disposable S3-compatible storage, audits MP4, registers artifacts, verifies output SHA-256 by read-back and reclaims an expired lease.

## Runtime identity

The application expects an OIDC-compatible identity provider to authenticate users. `OIDC_ISSUER`, `OIDC_AUDIENCE`, and `OIDC_JWKS_URL` configure JWT verification. Each verified `(issuer, subject)` must be provisioned in `cadas_video.users` before API access; platform administrators are allowlisted with `PLATFORM_ADMIN_IDENTITIES` using exact `issuer|subject` entries.

The API sets an HMAC-signed transaction-local identity context before querying. Generate a key with `openssl rand -hex 32`, store its bytes in `cadas_video.security_config.api_context_secret` using `decode('<HEX>','hex')`, and configure the exact hex string as `API_CONTEXT_SECRET` in the API runtime. Never grant runtime roles access to `security_config`. PostgreSQL RLS verifies the HMAC before trusting user, issuer, subject, or platform-admin claims.

The runtime role must be a dedicated non-owner, `NOBYPASSRLS` role. Grant only required table/sequence privileges and `DELETE` on `project_members` for membership revocation. Do not grant access to `security_config`.

## Worker database identity

Migration 0008 creates the non-login role `cadas_video_worker` with `NOBYPASSRLS` and the isolated non-login `cadas_video_worker_fn` function owner with `BYPASSRLS`. The latter owns only narrowly scoped `SECURITY DEFINER` functions and has no login or role members; do not grant it to any runtime identity. A deployment operator must provision a separate login role for the worker service and grant membership in `cadas_video_worker`; do not grant that membership to the API runtime. The worker role has only queue-function execution rights, active-lease-scoped reads of render jobs, manifests, validation records and artifacts, plus lease-bound artifact INSERT permission required by the worker path. The function-owner role has only the table privileges needed by those fixed functions. It cannot read `security_config` or access arbitrary project data.

Provision a separate random 32-byte-or-longer HMAC secret in `cadas_video.security_config.worker_context_secret`. The worker must sign a short-lived JSON claim containing `audience=cadas-video-worker`, its exact `workerId`, and an `expiresAt` no more than 120 seconds ahead; set the signed payload/signature transaction-locally as `app.worker_context_payload` and `app.worker_context_signature`. Never use the legacy `app.worker_identity='true'` setting. Rotate the API and worker context secrets independently. No worker credential or secret is committed to the repository.

## Queue guarantees

The outbox row is inserted in the same database transaction as the state change that requests work. A publisher must claim and retry outbox rows. Workers claim render jobs with expiring leases and record every attempt in `render_job_attempts`. A lease expiry is recoverable; an idempotency key remains unique across retries. The SQL lease/attempt functions are protected by signed worker identity, and CI exercises the NOBYPASSRLS role including artifact insertion. The long-running queue consumer and S3-compatible adapter are implemented in source and exercised by a disposable end-to-end CI job. They are not deployed to a persistent environment. The API render enqueue endpoint is disabled by default; set `RENDER_QUEUE_ENABLED=true` only after a real worker and storage adapter are deployed and verified.

## Release guarantees

A release record references one immutable manifest version and one immutable artifact. The two hashes must be recomputed from stored canonical manifest bytes and stored artifact bytes before release. Revocation is a state transition with actor and reason; never delete a released artifact to revoke it.
