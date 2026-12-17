# CADAS Video FFmpeg Worker

This is a containerized deterministic slide+narration renderer. It is deliberately separate from the Vercel control plane.

## Input job JSON

```json
{
  "outputPath": "/work/output/pilot.mp4",
  "width": 1920,
  "height": 1080,
  "fps": 30,
  "scenes": [
    {
      "id": "scene-01",
      "imagePath": "/work/assets/page-01.png",
      "audioPath": "/work/assets/scene-01.wav",
      "durationMs": 12000
    }
  ]
}
```

For scenes with no narration, omit `audioPath`; the worker adds a silent audio stream intentionally. It does not stretch, speed up, or truncate narration to force a fit. Pre-render validation must verify actual WAV duration before invoking the worker.

## Run locally

```bash
npm ci
npx tsc -p tsconfig.worker.json
node dist-worker/worker/render.js ./job.json
# Then audit the resulting MP4 with the expected profile
node dist-worker/worker/audit-cli.js ./audit-job.json
```

## Container

```bash
docker build -f worker/Dockerfile -t cadas-video-renderer .
docker run --rm -v "$PWD/work:/work" cadas-video-renderer
```

The worker currently renders still-image scenes with audio into H.264/AAC MP4 and concatenates the scene segments. The worker now includes an artifact-level audit command that probes the actual MP4, performs a full decode, detects black frames and audio silence/peak metrics, and computes a streaming SHA-256 checksum. Frozen-frame detection is intentionally not enabled for static-slide lessons because static slides are expected; motion-specific freeze checks require an explicit scene expectation. The long-running queue consumer is implemented in `worker/queue-consumer.ts`. It claims signed PostgreSQL leases, resolves immutable manifest assets from a private S3-compatible bucket, renders and audits MP4, uploads the MP4 and audit report, registers both artifacts, and finishes the job. The renderer CLI remains independently usable for local/synthetic jobs.

## Queue and database boundary

The renderer CLI is not itself the queue service. Run the consumer with `node dist-worker/worker/queue-consumer.js` after `npm run worker:build`. It polls `cadas_video.render_jobs`, signs short-lived worker claims, heartbeats every 30 seconds, cancels FFmpeg when a lease is lost, and relies on SQL retry/dead-letter and expired-lease reclaim. The worker reads only the manifest and PASS pre-render validation attached to its active lease (migrations 0009 and 0011), and only reads/registers artifacts within that live lease (migrations 0010 and 0008).

The API render enqueue route remains disabled by default and returns `503 RENDER_QUEUE_DISABLED`. Source/CI now verifies the consumer and S3-compatible adapter end-to-end. Do not enable `RENDER_QUEUE_ENABLED=true` until migrations 0008–0011, a dedicated worker login/secret, a private production bucket, service health/recovery controls and the persistent runtime have been separately authorized and verified. Do not set the legacy `app.worker_identity='true'` database setting.

## Filesystem isolation
Render job image, audio, and output paths must be absolute paths contained within `CADAS_VIDEO_WORK_ROOT` (default `/work`). Before FFmpeg runs, the worker resolves real paths, rejects symlink inputs/outputs, and refuses parent-directory escapes. Mount only the per-job working directory into the container.


## Queue worker runtime configuration

Required environment:
- `WORKER_DATABASE_URL`: dedicated worker login connection string. The login must be a non-owner, `NOBYPASSRLS` role and a member of `cadas_video_worker`; do not reuse the API runtime login.
- `WORKER_CONTEXT_SECRET`: hex-encoded 32-byte-or-longer secret. It must match `cadas_video.security_config.worker_context_secret`; provision/rotate it out of band.
- `WORKER_ID`: stable unique identifier per worker instance (optional; generated if omitted).
- `OBJECT_STORAGE_ENDPOINT`, `OBJECT_STORAGE_BUCKET`, `OBJECT_STORAGE_REGION`, `OBJECT_STORAGE_ACCESS_KEY`, `OBJECT_STORAGE_SECRET_KEY`: private S3-compatible storage credentials and bucket.
- `CADAS_VIDEO_WORK_ROOT`: writable isolated work volume (default `/work`).
- `DATABASE_SSL=require` when the database endpoint requires TLS; `WORKER_POLL_INTERVAL_MS` controls idle polling (default 3000).

Manifest source assets must use `s3://<configured-bucket>/<key>` URIs and include immutable SHA-256 values. Slide assets are referenced by `canvaAssetId`; narration assets by `audioAssetId`. The worker verifies each source checksum before rendering. The MP4 is uploaded under a content-addressed video/manifest/SHA-256 key; the JSON audit report is job-scoped. Both are registered in `cadas_video.artifacts` with URI, SHA-256, MIME type, byte size and media metadata. CI downloads both output objects again and verifies their hashes.

Provision the login role using a privileged operator account after migrations 0008–0011:
```sql
CREATE ROLE cadas_video_worker_login LOGIN NOBYPASSRLS PASSWORD '<secret-from-secret-manager>';
GRANT cadas_video_worker TO cadas_video_worker_login;
```
Do not grant `cadas_video_worker_fn` to any login or runtime identity. Do not grant the worker role to the API login.

The API still returns `503 RENDER_QUEUE_DISABLED` by default. Only enable `RENDER_QUEUE_ENABLED=true` after the worker, private bucket, DB role/secret, persistent migrations 0008–0011, and deployment health/recovery checks have been explicitly approved and verified. CI E2E uses disposable PostgreSQL and a disposable S3-compatible test server; it does not provision production infrastructure.


## AI authoring worker (separate service)

The AI authoring worker is a separate runtime and database login from the FFmpeg render worker. Build it with `npm run ai:worker:build` and the isolated image `docker build -f worker/Dockerfile.ai -t cadas-video-ai-authoring .`. Start only after the dedicated database has explicitly received migrations 0012–0014, a platform administrator has registered an effective immutable model-pricing policy, the producer enqueue API is available, the private bucket is configured, and the owner authorizes operation.

The first runtime slice is deliberately limited to G04-M01 O1 sessions. It verifies the pinned prompt hash and source fingerprint before provider invocation, requires Gemini credentials mapped to known Google Cloud project IDs, enforces token ceilings, checks the pinned pricing policy/budget before uploading artifacts, compiles a candidate HTML package, and stores student lesson, private assessment, generation manifest and HTML candidate in private object storage. The database records token usage/cost and private artifact metadata. All outputs remain drafts; no academic approval or publication is inferred. The code path is implemented on PR #32, including an authenticated producer enqueue endpoint and project-scoped queue-status endpoint. It remains disabled by default: the API returns `503 AI_AUTHORING_QUEUE_DISABLED` unless `AI_AUTHORING_QUEUE_ENABLED=true` is explicitly configured. Do not confuse source implementation with a production deployment or authorization to run the worker.

Configuration template: `.env.ai-worker.example`. Never reuse the API or render-worker DB login, and never use unknown/unmapped Gemini key pools to route around quota.


## AI worker runtime configuration

### Provider usage and budget accounting

Malformed JSON, empty candidate and safety-stop responses with HTTP 200 are provider responses and may still have billable usage. The client attaches the raw usage metadata and request ID to these errors; the generator writes the private usage sidecar before propagating the failure. The worker charges the reconciled prompt and candidate-plus-thinking counts on failed jobs. If usage is missing or cannot be priced, the worker records `GEMINI_USAGE_RECONCILIATION_REQUIRED` with the provider request ID and raw counters for manual follow-up; do not interpret this state as zero cost.

For Gemini 3.8 Flash, billable output tokens are the sum of `candidatesTokenCount` and `thoughtsTokenCount`. The worker must pass this combined value to the database budget/cost functions; visible JSON response tokens alone understate output cost when the model uses internal reasoning. The generation manifest and private usage sidecar preserve both component counts and the reconciled billable output count.

The authoring request currently uses no tools or context caching. If provider usage reports `toolUsePromptTokenCount` or `cachedContentTokenCount`, the normalizer fails closed until a separately approved pricing policy and calculation are implemented. Missing or inconsistent usage metadata also blocks artifact publication; a usage sidecar is written before academic validation so a later validation failure does not erase provider cost.

Google's published Gemini 3.8 Flash Standard paid-tier rates are date-sensitive: $0.75 input / $3.75 output per million tokens through 2026-12-31, then $1.50 / $7.50 from 2027-01-01. Do not register either policy until the owner approves the model, service tier, effective dates and per-job budget. The current worker is synchronous; do not apply Batch API pricing to it.


The dedicated AI worker reads `.env.ai-worker.example`; do not reuse `DATABASE_URL`, `WORKER_DATABASE_URL`, or any render-worker credential. Required variables include:
- `AI_WORKER_DATABASE_URL`: dedicated non-owner, `NOBYPASSRLS` AI worker database login.
- `AI_WORKER_CONTEXT_SECRET`: worker HMAC/context secret provisioned out-of-band and matching the database's worker secret.
- `AI_WORKER_ID`: stable instance identity.
- `GEMINI_CREDENTIALS_JSON`: approved credential entries, each mapped to its verified Google Cloud `projectId` and approved alias; never infer project IDs or use unknown-project key pools for quota evasion.
- `GEMINI_MODEL_ID`, request timeout, attempt ceiling and token ceilings.
- Private S3-compatible `OBJECT_STORAGE_*` endpoint/bucket/credentials.
- `DATABASE_SSL=require` where required.

The worker has a separate Docker image and starts only when all required runtime gates are satisfied. Build/test commands do not contact Gemini. The deterministic source pin command is provider-free. The enqueue helper calls the API and creates a real job, so do not run it as a smoke test unless the owner has authorized a costed job and the target environment is isolated.


### Provider timeout and worker-crash safety

The AI worker records `provider_request_started_at` immediately before launching the Gemini request. Gemini timeout retries are disabled inside a single generation attempt because the provider may have accepted/billed a request even when the client never receives a response. A timeout or an expired worker lease after provider-request start is moved to terminal `blocked_usage`; it is not automatically retried. The operator must reconcile the provider request/usage before creating a new job. Expired leases before provider-request start remain safely reclaimable. This favors avoiding duplicate paid calls over automatic recovery when spend is ambiguous.

## AI authoring control-plane and first pilot

The control-plane API supports:
- `POST /api/ai/authoring-pricing-policies`: platform-admin-only registration of immutable Gemini pricing versions. Operators must enter verified vendor rates and effective dates; no default pricing is supplied.
- `POST /api/projects/:projectId/ai-authoring-jobs`: producer/administrator enqueue, with idempotency key, pinned source/prompt hashes, model, approved pricing policy, budget and token ceilings. This endpoint returns `503 AI_AUTHORING_QUEUE_DISABLED` unless the API environment explicitly sets `AI_AUTHORING_QUEUE_ENABLED=true`.
- `GET /api/projects/:projectId/ai-authoring-jobs`: project-scoped queue status for producers/administrators.

Before enqueueing, calculate the exact canonical G04-M01 source fingerprint without calling Gemini:
```bash
node scripts/g04-ai-source-fingerprint.mjs G04-M01 M01-C1-O1
```
The output is `SOURCE_PIN_ONLY_NO_PROVIDER_CALL`. The authenticated enqueue helper recalculates that fingerprint and pins it to the request:
```bash
CADAS_API_URL=https://YOUR_API_ORIGIN \
CADAS_API_BEARER_TOKEN=... \
CADAS_PROJECT_ID=... \
AI_PRICING_POLICY_ID=... \
AI_JOB_BUDGET_USD=0.25 \
npm run ai:g04:enqueue -- M01-C1-O1
```
Use an actual owner-approved pricing policy ID and a deliberately approved budget; the example budget is illustrative only, not a recommended spend or vendor price. The API feature flag must remain disabled until migrations 0012–0013 are applied to the intended dedicated database, a separate AI worker login/HMAC secret and private bucket are provisioned, and the owner authorizes the runtime.

The first worker slice supports only G04-M01 online O1 sessions. It is not a batch run for all G04 sessions, and it does not yet establish readiness for G05–G09. The source fingerprint and prompt hash are verified before provider invocation; the generated HTML is a candidate only. All artifacts remain private in object storage until review/release workflows are separately implemented and approved.


## Canva immutable page export import (candidate)

The direct Canva Connect export adapter can turn selected one-based design pages into immutable private object-storage assets. Configure either `CANVA_ACCESS_TOKEN` or the Canva service-app client credentials plus the private S3 settings, then run:

```bash
npm run canva:export-import -- DAHdPUEymow 1,2,3 canva/G04-M01
```

The command exports PNG pages, downloads them immediately, verifies their PNG signatures and SHA-256 values, and uploads content-addressed objects. It prints JSON asset records including design ID, export job ID, page number, private S3 URI, SHA-256, MIME type and byte size. Output remains candidate material: the operator must bind these records into a versioned scene manifest and pass pre-render validation. Do not use Canva thumbnail URLs as render assets.


## Structured scene templates
HyperFrames can render typed, trusted template scenes without Canva page images. Current templates: `title_card`, `story`, `place_value`, `decomposition`, `comparison`, `checkpoint`, and `recap`. A production manifest scene may supply either `visualTemplate` or an immutable `canvaAssetId`, never both. Template content is bounded and escaped; arbitrary model-authored HTML/JavaScript is not accepted. The queue routes these scenes to HyperFrames only; FFmpeg fails closed for template-only scenes.


## Performance and capture mode
The candidate Docker image disables HyperFrames low-memory mode to enable BeginFrame capture where supported. The worker still uses one render worker and a bounded timeout. Set `CADAS_HYPERFRAMES_LOW_MEMORY_MODE=true` only on constrained hosts; this may fall back to slower screenshot capture. CI uses a 1 GiB shared-memory allocation. The verified baseline is 1080p/30 FPS, 4 seconds rendered in 4.8 seconds on software GPU; benchmark the actual deployment host before scaling concurrency.
