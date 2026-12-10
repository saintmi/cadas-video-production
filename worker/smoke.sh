#!/usr/bin/env bash
set -euo pipefail
mkdir -p /work/assets /work/output
ffmpeg -hide_banner -loglevel error -y -f lavfi -i "color=c=0x26384F:s=1920x1080:d=2" -frames:v 1 /work/assets/slide.png
ffmpeg -hide_banner -loglevel error -y -f lavfi -i "sine=frequency=440:duration=1.5" -c:a pcm_s16le /work/assets/narration.wav
cat > /work/job.json <<'JSON'
{
  "outputPath": "/work/output/smoke.mp4",
  "width": 1920,
  "height": 1080,
  "fps": 30,
  "scenes": [
    {
      "id": "smoke-scene-01",
      "imagePath": "/work/assets/slide.png",
      "audioPath": "/work/assets/narration.wav",
      "durationMs": 2000
    }
  ]
}
JSON
node /app/dist-worker/worker/render.js /work/job.json
ffprobe -v error -show_entries stream=codec_type,width,height -show_entries format=duration -of json /work/output/smoke.mp4 > /work/output/probe.json
node -e 'const p=require("/work/output/probe.json");const v=p.streams.find(s=>s.codec_type==="video");const a=p.streams.find(s=>s.codec_type==="audio");const d=Number(p.format.duration);if(!v||!a||v.width!==1920||v.height!==1080||Math.abs(d-2)>.3)process.exit(1);console.log(JSON.stringify({video:v,audio:a,duration:d}));'

cat > /work/audit-job.json <<'JSON'
{"filePath":"/work/output/smoke.mp4","expectedWidth":1920,"expectedHeight":1080,"expectedDurationMs":2000}
JSON
node /app/dist-worker/worker/audit-cli.js /work/audit-job.json > /work/output/audit.json
node -e 'const r=require("/work/output/audit.json");if(!r.evidence.fullDecodeSucceeded||!r.evidence.sha256||r.report.status!=="PASS")process.exit(1);console.log(JSON.stringify({audit:r.report.status,sha256:r.evidence.sha256,fullDecode:r.evidence.fullDecodeSucceeded}));'

# Prove lexical-in-root paths cannot escape through symlinked inputs or outputs.
rm -f /work/escape-input /work/escape-output
ln -s /etc /work/escape-input
cat > /work/escape-input-job.json <<'JSON'
{"outputPath":"/work/output/escape-input.mp4","width":1920,"height":1080,"fps":30,"scenes":[{"id":"escape-input","imagePath":"/work/escape-input/passwd","durationMs":1000}]}
JSON
if node /app/dist-worker/worker/render.js /work/escape-input-job.json; then
  echo "Symlink input escape unexpectedly succeeded" >&2
  exit 1
fi
rm -f /work/escape-input
ln -s /etc /work/escape-output
cat > /work/escape-output-job.json <<'JSON'
{"outputPath":"/work/escape-output/escape.mp4","width":1920,"height":1080,"fps":30,"scenes":[{"id":"escape-output","imagePath":"/work/assets/slide.png","durationMs":1000}]}
JSON
if node /app/dist-worker/worker/render.js /work/escape-output-job.json; then
  echo "Symlink output escape unexpectedly succeeded" >&2
  exit 1
fi
rm -f /work/escape-output
echo "Filesystem symlink isolation PASS"
