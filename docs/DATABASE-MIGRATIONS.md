# Database migration policy

Migrations are versioned SQL files under `db/migrations`. CI must not apply them to a live database.

- `0001_initial_schema.sql`: project, video, manifest, asset, validation, render job, artifact, approval, and audit foundation.
- `0002_control_plane_runtime.sql`: external identity mapping, project roles, worker heartbeat/attempts, transactional outbox, and immutable release records.

## Required migration procedure

1. Provision a dedicated CADAS Video database. Do not reuse CADAS learning-platform, APPMI, or other product databases.
2. Take and verify a restorable snapshot/backup.
3. Apply migrations to an isolated disposable PostgreSQL instance first.
4. Run schema assertions and API/worker integration tests.
5. Obtain explicit approval before applying to the dedicated persistent environment.
6. Record migration checksum, actor, timestamp, and post-migration verification.

The current connected Neon account did not expose a dedicated CADAS Video database during the repository audit. Therefore migration 0002 is committed as reviewed source only and has not been applied anywhere.

## Runtime identity

The application expects an OIDC-compatible identity provider to authenticate users. The `users` table maps a trusted issuer + subject pair to a stable internal user ID. Project roles are scoped through `project_members`. Do not trust role claims supplied by browser request bodies.

## Queue guarantees

The outbox row must be inserted in the same database transaction as the state change that requests work. A publisher claims and retries outbox rows. Workers claim render jobs with expiring leases and record every attempt in `render_job_attempts`. A lease expiry is recoverable; an idempotency key remains unique across retries.

## Release guarantees

A release record references one immutable manifest version and one immutable artifact. The two hashes must be recomputed from stored canonical manifest bytes and stored artifact bytes before release. Revocation is a state transition with actor and reason; never delete a released artifact to revoke it.
