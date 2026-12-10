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
```

## Container

```bash
docker build -f worker/Dockerfile -t cadas-video-renderer .
docker run --rm -v "$PWD/work:/work" cadas-video-renderer
```

The worker currently renders still-image scenes with audio into H.264/AAC MP4 and concatenates the scene segments. It is not yet connected to the durable job queue, object storage, subtitle compositor, or post-render auditor. Do not treat this renderer as release-ready until those components and artifact-level tests are integrated.
