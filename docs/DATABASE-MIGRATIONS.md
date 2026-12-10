# Database migration policy

Migrations are versioned SQL files under `db/migrations`. CI must not apply them to a live database.

- `0001_initial_schema.sql`: project, video, manifest, asset, validation, render job, artifact, approval, and audit foundation.
- `0002_control_plane_runtime.sql`: external identity mapping, project roles, worker heartbeat/attempts, transactional outbox, and immutable release records.\n- `0003_durable_queue_functions.sql`: atomic worker claim, lease heartbeat, retry, and completion functions.\n- `0004_project_rls.sql`: forced project-scoped row-level security policies.
- `0005_approval_release_integrity.sql`: database triggers bind approvals to artifacts, require distinct reviewers, and verify release hashes.
- `0006_signed_rls_context.sql`: HMAC-signed identity context; arbitrary custom PostgreSQL settings cannot impersonate users.
- `0007_membership_management.sql`: platform-admin user provisioning and project-admin membership read/grant/revoke policies.

## Required migration procedure

1. Provision a dedicated CADAS Video database. Do not reuse CADAS learning-platform, APPMI, or other product databases.
2. Take and verify a restorable snapshot/backup.
3. Apply migrations to an isolated disposable PostgreSQL instance first.
4. Run schema assertions and API/worker integration tests.
5. Obtain explicit approval before applying to the dedicated persistent environment.
6. Record migration checksum, actor, timestamp, and post-migration verification.

The current connected Neon account did not expose a dedicated CADAS Video database during the repository audit. Migrations 0002–0007 are committed as source and CI-tested on disposable PostgreSQL only; none has been applied to a persistent database. The API smoke also verifies platform-admin identity provisioning and project-admin membership grants/revocations using a non-platform-admin actor.

## Runtime identity

The application expects an OIDC-compatible identity provider to authenticate users. `OIDC_ISSUER`, `OIDC_AUDIENCE`, and `OIDC_JWKS_URL` configure JWT verification. Each verified `(issuer, subject)` must be provisioned in `cadas_video.users` before API access; platform administrators are allowlisted with `PLATFORM_ADMIN_IDENTITIES` using exact `issuer|subject` entries. The API sets an HMAC-signed transaction-local identity context before querying. Generate a key with `openssl rand -hex 32`, store its bytes in `cadas_video.security_config.api_context_secret` using `decode('<HEX>','hex')`, and configure the exact hex string as `API_CONTEXT_SECRET` in the API runtime. Never grant runtime roles access to `security_config`. PostgreSQL RLS verifies the HMAC before trusting user, issuer, subject, or platform-admin claims. The `users` table maps a trusted issuer + subject pair to a stable internal user ID. Project roles are scoped through `project_members`. Do not trust role claims supplied by browser request bodies or unsigned PostgreSQL custom settings.

## Queue guarantees

The outbox row must be inserted in the same database transaction as the state change that requests work. A publisher claims and retries outbox rows. Workers claim render jobs with expiring leases and record every attempt in `render_job_attempts`. A lease expiry is recoverable; an idempotency key remains unique across retries.

## Release guarantees

A release record references one immutable manifest version and one immutable artifact. The two hashes must be recomputed from stored canonical manifest bytes and stored artifact bytes before release. Revocation is a state transition with actor and reason; never delete a released artifact to revoke it.
