# CADAS Video Production — Vercel Runtime Configuration (RUN-005)

**Status date:** 2026-12-15  
**Verified source commit at audit start:** `34942dd06499e4afd7ff35ebba978a4591212234`  
**Production deployment:** `dpl_DLYaZ9Ee4bKT7u8PfjpbWZqg7U7q` (READY)  
**CI:** #1238 / `49433435852` (SUCCESS, 5/5 jobs)

## Deployed compute topology

| Component | Vercel mechanism | Verified state |
|---|---|---|
| Frontend | `services.frontend` | Production `GET /` returns HTTP 200 and serves the CADAS Video Production app. |
| API | `services.api`, container entrypoint `Dockerfile.api` | Production `GET /api/health/live` returns HTTP 200; runtime logs from the deployment identified the API container in region iad1. |
| Render worker | `daemons.render-worker`, entrypoint `Dockerfile.worker` | Declared with `instances: {"iad1": 0}`; no worker instance runs. |

Routing in `vercel.json`: `/api/(.*)` to API and all other paths to frontend.

## Live production checks

Re-verified on 2026-12-15 with cache-busting query strings:

| Request | Result | Meaning |
|---|---|---|
| `GET /` | 200 | Frontend is served. |
| `GET /api/health/live` | 200, `{"status":"live","mode":"degraded"}` | API process is alive but dependencies are not configured. |
| `GET /api/health/ready` | 503 | Correctly not ready; missing keys are DATABASE_URL, OIDC_ISSUER, OIDC_AUDIENCE, OIDC_JWKS_URL, API_CONTEXT_SECRET. |
| `GET /api/projects` | 503 SERVICE_NOT_CONFIGURED | Dependency-backed API fails closed rather than returning 404 or fake data. |

The Vercel project environment inventory returned zero variables. Do not treat liveness as readiness.

## CI evidence and correction

CI #1238 passed all five jobs. Independent inspection of its workflow and job steps found that `api-container-smoke` only built the API Docker image; it did **not** execute HTTP health/auth smoke tests. The workflow also did not invoke `scripts/validate-vercel-config.mjs`. A follow-up CI commit adds these checks; that commit requires its own CI result before the checks can be considered passing.

## Owner-gated configuration

Configure only after confirming the dedicated target and obtaining authorization. Use `.env.example` for the API and `.env.worker.example` for the worker; do not combine the two templates into one process environment:

- `DATABASE_URL`: dedicated CADAS Video PostgreSQL runtime login, non-owner and NOBYPASSRLS; never the migration/admin login.
- `OIDC_ISSUER`, `OIDC_AUDIENCE`, `OIDC_JWKS_URL`: approved identity provider values.
- `API_CONTEXT_SECRET`: secure random 32-byte secret; its bytes must match `cadas_video.security_config.api_context_secret`. Store as Sensitive; never commit or log it.
- Optional API settings: `DATABASE_SSL`, `DATABASE_POOL_MAX`, `PLATFORM_ADMIN_IDENTITIES`.
- Worker Daemon settings: its own `DATABASE_URL` (a separate dedicated worker login; Vercel Service/Daemon environment scopes are configured independently), `WORKER_CONTEXT_SECRET`, `OBJECT_STORAGE_ENDPOINT`, `OBJECT_STORAGE_BUCKET`, `OBJECT_STORAGE_REGION`, `OBJECT_STORAGE_ACCESS_KEY`, `OBJECT_STORAGE_SECRET_KEY`, and `CADAS_VIDEO_WORK_ROOT=/work`. Optional: `WORKER_ID`, `WORKER_POLL_INTERVAL_MS`, `DATABASE_SSL`.

Keep `RENDER_QUEUE_ENABLED=false`. Do not scale the daemon from zero to one until persistent DB migration, private bucket policy, worker credentials, operational controls and explicit owner authorization are complete.

## Remaining status

- RUN-001 persistent DB: BLOCKED.
- RUN-002 OIDC: BLOCKED.
- RUN-003 object storage: PARTIAL; disposable S3-compatible E2E only, no production bucket/retention/restore proof.
- RUN-004 worker/outbox: PARTIAL; consumer source and disposable CI E2E exist, but no persistent worker runtime and no proof of all operator controls/downstream publisher.
- RUN-005 deployment/health: PARTIAL; Vercel compute deployment is verified, but readiness, persistent dependencies and durable observability are not ready.

No production migration, credential provisioning, bucket creation, queue activation, worker scale-up, SSO/protection change, academic approval or publication was performed by this update.