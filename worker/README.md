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

The worker currently renders still-image scenes with audio into H.264/AAC MP4 and concatenates the scene segments. The worker now includes an artifact-level audit command that probes the actual MP4, performs a full decode, detects black frames and audio silence/peak metrics, and computes a streaming SHA-256 checksum. Frozen-frame detection is intentionally not enabled for static-slide lessons because static slides are expected; motion-specific freeze checks require an explicit scene expectation. The worker is still not connected to the durable job queue, object storage, subtitle compositor, or release approval workflow.

## Queue and database boundary

The renderer CLI is not itself a deployed queue consumer. Migration 0008 adds signed worker-context validation, a non-login `NOBYPASSRLS` worker role, a separate non-login `BYPASSRLS` function-owner role with narrowly scoped grants, lease-bound artifact insertion, authenticated claim/heartbeat/finish functions, and DB lifecycle transitions. CI exercises those database contracts with disposable PostgreSQL.

The API render enqueue route is disabled by default and returns `503 RENDER_QUEUE_DISABLED`. Do not enable `RENDER_QUEUE_ENABLED=true` until a long-running consumer is connected to a verified object-storage adapter, processes real job inputs, persists artifacts and audit evidence, handles retries/lease loss, and passes end-to-end recovery tests. Do not set the legacy `app.worker_identity='true'` database setting.

## Filesystem isolation
Render job image, audio, and output paths must be absolute paths contained within `CADAS_VIDEO_WORK_ROOT` (default `/work`). Before FFmpeg runs, the worker resolves real paths, rejects symlink inputs/outputs, and refuses parent-directory escapes. Mount only the per-job working directory into the container.
