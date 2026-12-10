# Control Plane Implementation Boundary

**Status:** implementation foundation committed; live service is not enabled.

## What is included in the current application
- Manifest validation and post-render rules run in-process in the browser application.
- The UI persists only a local draft in browser storage.
- The dashboard counts and provider states are demo fixtures, not database-backed metrics.
- `src/server/env.ts` validates server environment configuration; it is not an HTTP API, authentication system, or persistence adapter.
- The repository does not currently provide API route handlers, database client/repository, session authentication, role authorization, or durable queue implementation.

## Runtime architecture contract
1. Browser requests a control-plane API; it never receives provider credentials or database connection strings.
2. API authenticates a session and authorizes each operation by role and project scope.
3. API validates input and records an immutable manifest version and an audit event in PostgreSQL.
4. Queue insertion and state transition occur in one transaction (transactional outbox); workers claim jobs using leases with heartbeat and bounded retry.
5. Binary assets are stored privately and immutably; database rows retain object key, byte size, MIME type, SHA-256, source revision, and creation actor.
6. External service adapters run only server-side. Their results are persisted as evidence with provider request IDs and asset hashes.
7. Render worker consumes a leased job, fetches immutable inputs, renders to a temporary key, probes and fully decodes the MP4, then publishes a new immutable artifact record.
8. Release requires academic and production approval by distinct reviewer identities, bound to the same manifest hash and MP4 SHA-256.

## API contract to implement
| Method | Route | Role | Contract |
|---|---|---|---|
| GET | /api/health/ready | public | readiness without secrets; dependency state only |
| GET/POST | /api/projects | producer/admin | list and create projects |
| GET/PATCH | /api/projects/:projectId | producer/admin | scoped project detail/update |
| GET/POST | /api/projects/:projectId/videos | producer/admin | list/create video records |
| GET/PUT | /api/videos/:videoId/manifest | producer/admin | read current manifest; create immutable revision |
| GET/POST | /api/videos/:videoId/validations | producer/reviewer | run and persist report for exact manifest hash |
| GET/POST | /api/videos/:videoId/render-jobs | producer/admin | enqueue preview/full render only when gates permit |
| GET/POST | /api/videos/:videoId/approvals | reviewer | separate academic/production decisions |
| GET | /api/releases/:releaseId | consumer/authorized producer | fetch release metadata and signed asset references |

All write routes require CSRF protection for cookie sessions, request schema validation, actor identity, authorization, and audit logging. Error bodies must be stable, non-sensitive and correlation-ID tagged.

## Authorization matrix
- producer: manage projects/assets/manifests and enqueue preview; cannot approve own release.
- academic_reviewer: read source and validation evidence; approve/reject academic correctness only.
- production_reviewer: inspect preview/MP4 and approve/reject production quality only.
- administrator: manage accounts, roles and integrations; elevated actions remain audited.
- consumer: read only released packages within assigned scope.

## Required persistence entities
The initial database migration/schema must be reviewed and extended to represent users/sessions, project membership, source and manifest revisions, assets, validation evidence, outbox/jobs/attempts/leases, worker heartbeats, render artifacts, audit events, approvals, releases and access scopes. Every immutable media record must be hash-bound. Do not point this application at another CADAS application's production database.

## Security invariants
- Provider secrets and DATABASE_URL are server-only and must never be prefixed with VITE_.
- Never return token values, raw connection strings, signed storage credentials, or internal stack traces from API routes.
- Every resource lookup must enforce project-level authorization; opaque IDs are not authorization.
- Approval requires reviewer role, evidence, exact hash, and reviewer separation.
- Manifest or renderer/profile change invalidates prior validation and approvals.
- Release endpoint serves only released immutable artifacts.
- Rate-limit login, provider jobs, and expensive rendering endpoints.
- Add audit events for auth failures, permission denials, manifest changes, approvals, queue actions and releases.

## Acceptance tests before calling this operational
- Authenticated and unauthenticated API tests for every role and route.
- Cross-project IDOR tests for every resource operation.
- CSRF, session expiry, replay/idempotency and rate-limit tests.
- Database migration from empty schema and migration replay safety.
- Transactional outbox recovery and worker lease expiry/reclaim tests.
- Duplicate job submission produces one idempotent job.
- Concurrent approval updates preserve reviewer separation.
- Changed manifest hash invalidates all prior gate/approval evidence.
- Secrets absent from browser bundle, logs, and API error responses.
- Object storage private-access, checksum, immutability and retention tests.

## Provisioning boundary
This repository commit does not create or modify a Neon project, apply any SQL to an existing database, provision object storage, create Vercel secrets, or deploy a production worker. Those actions require a confirmed target and explicit provisioning authorization.
