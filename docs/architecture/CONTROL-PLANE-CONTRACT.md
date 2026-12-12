# Control Plane Implementation Boundary

**Status:** implementation foundation committed; live service is not enabled.

## What is included in the current application
- Manifest validation and post-render rules run in-process in the browser application.
- The UI persists only a local draft in browser storage.
- The dashboard counts and provider states are demo fixtures, not database-backed metrics.
- A standalone Node control-plane API verifies OIDC JWTs through remote JWKS, maps provisioned issuer/subject identities, and provides scoped project/video/manifest/validation/render-job/approval/release routes.
- API database operations run in transactions with HMAC-signed identity context; PostgreSQL RLS rejects unsigned or forged custom settings.
- The API supports platform-admin OIDC identity provisioning and project-admin role grant/revoke, writes render jobs and transactional outbox events atomically, and is exercised against disposable PostgreSQL. A live worker/outbox publisher and persistent provider/storage services remain unconnected.

## Runtime architecture contract
1. Browser requests a control-plane API; it never receives provider credentials or database connection strings.
2. API authenticates a session and authorizes each operation by role and project scope.
3. API validates input and records an immutable manifest version and an audit event in PostgreSQL.
4. Queue insertion and state transition occur in one transaction (transactional outbox); workers claim jobs using leases with heartbeat and bounded retry.
5. Binary assets are stored privately and immutably; database rows retain object key, byte size, MIME type, SHA-256, source revision, and creation actor.
6. External service adapters run only server-side. Their results are persisted as evidence with provider request IDs and asset hashes.
7. Render worker consumes a leased job, fetches immutable inputs, renders to a temporary key, probes and fully decodes the MP4, then publishes a new immutable artifact record.
8. Release requires academic and production approval by distinct reviewer identities, bound to the same manifest hash and MP4 SHA-256.

## Implemented API routes and remaining integration gaps
| Method | Route | Role | Contract |
|---|---|---|---|
| GET | /api/health/ready | public | readiness without secrets; dependency state only |
| GET/POST | /api/projects | member/platform admin | list assigned projects and create a project for a configured platform admin |
| POST | /api/users | platform admin | provision an OIDC identity from the configured issuer |
| GET/POST | /api/projects/:projectId/members | project administrator | list memberships and grant scoped roles |
| DELETE | /api/projects/:projectId/members/:userId/:role | project administrator | revoke a scoped role assignment |
| GET/POST | /api/projects/:projectId/videos | project producer/admin | list and create video records |
| GET/PUT | /api/videos/:videoId/manifest | project producer/admin | read current manifest; create immutable revision |
| GET/POST | /api/videos/:videoId/validations | producer/reviewer | read validation evidence or run server-side deterministic validation |
| GET/POST | /api/videos/:videoId/render-jobs | producer/admin | list jobs or enqueue idempotent preview/full render with transactional outbox |
| GET/POST | /api/videos/:videoId/approvals | authorized reviewer | read or record artifact-bound preview/academic/production decisions |
| GET | /api/releases/:releaseId | project member | fetch released package metadata; signed storage URLs await object-storage integration |
| POST | /api/videos/:videoId/releases | administrator | release only after distinct academic/production approvals for exact MP4 and manifest hashes |

The API uses bearer-token authentication rather than cookies, so cookie CSRF controls are not applicable. All write routes require request schema validation, signed actor identity, project-scoped authorization, and audit logging. Error bodies must be stable, non-sensitive and correlation-ID tagged.

## Authorization matrix
- producer: manage projects/assets/manifests and enqueue preview; cannot approve own release.
- academic_reviewer: read source and validation evidence; approve/reject academic correctness only.
- production_reviewer: inspect preview/MP4 and approve/reject production quality only.
- administrator: manage accounts, roles and integrations; elevated actions remain audited.
- consumer: read only released packages within assigned scope.

## Student player package
- `npm run player:build` compiles the standalone package builder.
- `node dist-player/src/player/cli.js <manifest.json> <video.mp4|video.webm> <output-dir> [parent-origin]` creates a self-contained student package.
- The public lesson payload includes only title, video filename/hash and checkpoint prompts; internal academic evidence and answer keys are excluded.
- Checkpoints pause playback until a response is entered. Progress is local per learner name/class, reset affects only the active key, and parent messages require an explicit HTTP(S) origin.
- Chromium CI covers pause/resume, local storage, reset and postMessage. LMS release delivery and server-side gradebook sync remain unconnected.

## Required persistence entities
The initial database migration/schema must be reviewed and extended to represent users/sessions, project membership, source and manifest revisions, assets, validation evidence, outbox/jobs/attempts/leases, worker heartbeats, render artifacts, audit events, approvals, releases and access scopes. Every immutable media record must be hash-bound. Do not point this application at another CADAS application's production database.

## Security invariants
- User provisioning is restricted to the configured platform-admin allowlist; project roles can only be granted/revoked by project administrators or platform administrators.
- PostgreSQL identity context is HMAC-signed; custom GUCs alone are never trusted. Runtime roles cannot read the signing-key table.
- Provider secrets and DATABASE_URL are server-only and must never be prefixed with VITE_.
- Never return token values, raw connection strings, signed storage credentials, or internal stack traces from API routes.
- Every resource lookup must enforce project-level authorization; opaque IDs are not authorization.
- Approval requires reviewer role, evidence, exact hash, and reviewer separation.
- Manifest or renderer/profile change invalidates prior validation and approvals.
- Release endpoint serves only released immutable artifacts.
- Rate-limit login, provider jobs, and expensive rendering endpoints.
- Add audit events for auth failures, permission denials, manifest changes, approvals, queue actions and releases.

## Acceptance tests before calling this operational
- Authenticated and unauthenticated API tests for every role and route (core CRUD, identity provisioning, membership, validation, render enqueue and idempotency currently run against disposable PostgreSQL).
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
