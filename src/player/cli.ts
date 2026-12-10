import { buildPlayerPackageFromFiles } from "./build.js";
const [manifestPath, videoPath, outputDir, parentOrigin] = process.argv.slice(2);
if (!manifestPath || !videoPath || !outputDir) {
  process.stderr.write("Usage: node dist-player/src/player/cli.js <manifest.json> <video.mp4> <output-dir> [parent-origin]\n");
  process.exitCode = 1;
} else {
  buildPlayerPackageFromFiles(manifestPath, videoPath, outputDir, parentOrigin)
    .then((result) => process.stdout.write(JSON.stringify(result, null, 2) + "\n"))
    .catch((error: unknown) => {
      process.stderr.write((error instanceof Error ? error.message : String(error)) + "\n");
      process.exitCode = 1;
    });
}
