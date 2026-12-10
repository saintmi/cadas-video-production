import { spawn } from "node:child_process";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import { z } from "zod";

const jobSchema = z.object({
  outputPath: z.string().min(1).refine(isLocalPath, "Only local filesystem paths are allowed."),
  width: z.number().int().positive().default(1920),
  height: z.number().int().positive().default(1080),
  fps: z.number().int().min(24).max(60).default(30),
  scenes: z.array(z.object({
    id: z.string().min(1),
    imagePath: z.string().min(1).refine(isLocalPath, "Only local filesystem paths are allowed."),
    audioPath: z.string().refine(isLocalPath, "Only local filesystem paths are allowed.").optional(),
    durationMs: z.number().int().positive()
  })).min(1)
});
function isLocalPath(value: string): boolean { return !/^[a-z][a-z0-9+.-]*:\/\//i.test(value); }
export type RenderJobInput = z.infer<typeof jobSchema>;
export function validateRenderJob(input: unknown): RenderJobInput { return jobSchema.parse(input); }

export function buildSceneArgs(input: RenderJobInput, scene: RenderJobInput["scenes"][number], segmentPath: string): string[] {
  const duration = (scene.durationMs / 1000).toFixed(3);
  const args = ["-hide_banner", "-loglevel", "error", "-y", "-loop", "1", "-framerate", String(input.fps), "-i", scene.imagePath];
  if (scene.audioPath) args.push("-i", scene.audioPath);
  else args.push("-f", "lavfi", "-t", duration, "-i", "anullsrc=channel_layout=stereo:sample_rate=48000");
  args.push(
    "-map", "0:v:0", "-map", "1:a:0",
    "-vf", `scale=${input.width}:${input.height}:force_original_aspect_ratio=decrease,pad=${input.width}:${input.height}:(ow-iw)/2:(oh-ih)/2,setsar=1,fps=${input.fps}`,
    "-t", duration, "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p",
    "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2", "-af", "apad",
    "-movflags", "+faststart", segmentPath
  );
  return args;
}

async function run(binary: string, args: string[]): Promise<void> {
  await new Promise<void>((resolve, reject) => {
    const child = spawn(binary, args, { stdio: "inherit", shell: false });
    child.once("error", reject);
    child.once("exit", (code) => code === 0 ? resolve() : reject(new Error(binary + " exited with code " + code)));
  });
}

export async function renderVideo(jobInput: unknown): Promise<{ outputPath: string; sceneCount: number }> {
  const job = validateRenderJob(jobInput);
  const workDir = await mkdtemp(path.join(os.tmpdir(), "cadas-video-"));
  try {
    const segments: string[] = [];
    for (let index = 0; index < job.scenes.length; index += 1) {
      const scene = job.scenes[index];
      const segmentPath = path.join(workDir, `scene-${String(index + 1).padStart(4, "0")}.mp4`);
      await run("ffmpeg", buildSceneArgs(job, scene, segmentPath));
      segments.push(segmentPath);
    }
    const concatPath = path.join(workDir, "concat.txt");
    const concatText = ["ffconcat version 1.0", ...segments.map((file) => "file '" + file.replace(/\\/g, "/").replace(/'/g, "'\\''") + "'")].join("\n");
    await writeFile(concatPath, concatText, "utf8");
    await mkdir(path.dirname(path.resolve(job.outputPath)), { recursive: true });
    await run("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", "-f", "concat", "-safe", "0", "-i", concatPath, "-c", "copy", "-movflags", "+faststart", path.resolve(job.outputPath)]);
    return { outputPath: path.resolve(job.outputPath), sceneCount: job.scenes.length };
  } finally {
    await rm(workDir, { recursive: true, force: true });
  }
}

async function main(): Promise<void> {
  const inputPath = process.argv[2];
  if (!inputPath) throw new Error("Usage: node render.js <job.json>");
  const input = JSON.parse(await readFile(inputPath, "utf8")) as unknown;
  const result = await renderVideo(input);
  process.stdout.write(JSON.stringify(result) + "\n");
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname)) {
  main().catch((error: unknown) => { process.stderr.write((error instanceof Error ? error.message : String(error)) + "\n"); process.exitCode = 1; });
}
