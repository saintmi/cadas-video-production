import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { spawnSync } from "node:child_process";

const output = path.resolve(process.argv[2] ?? "/tmp/cadas-youtube-test-fixture");
await mkdir(output, { recursive: true });
function run(command, args) {
  const result = spawnSync(command, args, { encoding: "utf8" });
  if (result.status !== 0) throw new Error(command + " failed: " + (result.stderr || result.error?.message || "unknown error"));
}
const mp4 = path.join(output, "cadas-youtube-private-test.mp4");
const thumbnail = path.join(output, "youtube-thumbnail.png");
const metadata = path.join(output, "youtube-metadata.json");
run("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", "-f", "lavfi", "-i", "color=c=0x17324d:s=1280x720:r=25:d=8", "-f", "lavfi", "-i", "sine=frequency=440:sample_rate=48000:duration=8", "-vf", "drawtext=text='CADAS YOUTUBE PRIVATE TEST':fontcolor=white:fontsize=48:x=(w-text_w)/2:y=(h-text_h)/2", "-c:v", "libx264", "-preset", "ultrafast", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "128k", "-shortest", "-fflags", "+bitexact", "-map_metadata", "-1", "-metadata", "creation_time=2020-01-01T00:00:00Z", "-threads", "1", "-movflags", "+faststart", mp4]);
run("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", "-i", mp4, "-frames:v", "1", "-vf", "scale=1280:720", thumbnail]);
const probe = spawnSync("ffprobe", ["-v", "error", "-show_streams", "-show_format", "-of", "json", mp4], { encoding: "utf8" });
if (probe.status !== 0) throw new Error("ffprobe failed to inspect generated MP4.");
const info = JSON.parse(probe.stdout);
if (!info.streams?.some((stream) => stream.codec_type === "video") || !info.streams?.some((stream) => stream.codec_type === "audio") || !(Number(info.format?.duration) >= 7)) throw new Error("Generated fixture must contain video, audio and at least seven seconds of duration.");
const packageMetadata = {
  title: "CADAS Private YouTube Integration Test",
  description: "Synthetic non-student test fixture for validating CADAS YouTube upload automation. Keep private; do not publish.",
  tags: ["CADAS", "integration-test"],
  categoryId: "27",
  language: "id",
  playlistTitle: null
};
await writeFile(metadata, JSON.stringify(packageMetadata, null, 2) + "\n");
process.stdout.write(JSON.stringify({ status: "fixture_ready", mp4, thumbnail, metadata, durationSeconds: Number(info.format.duration), streams: info.streams.map((stream) => stream.codec_type) }, null, 2) + "\n");
