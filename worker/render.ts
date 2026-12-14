import { spawn } from "node:child_process";
import { lstat, mkdtemp, mkdir, readFile, realpath, rm, writeFile } from "node:fs/promises";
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
function isLocalPath(value: string): boolean {
  if (!path.isAbsolute(value) || /^[a-z][a-z0-9+.-]*:\/\//i.test(value) || value.includes("\0")) return false;
  const root = path.resolve(process.env.CADAS_VIDEO_WORK_ROOT ?? "/work");
  const relative = path.relative(root, path.resolve(value));
  return relative.length > 0 && relative !== ".." && !relative.startsWith(".." + path.sep) && !path.isAbsolute(relative);
}

function assertInsideRoot(root: string, candidate: string, allowRoot = false): void {
  const relative = path.relative(root, candidate);
  if ((!allowRoot && relative === "") || relative === ".." || relative.startsWith(".." + path.sep) || path.isAbsolute(relative)) {
    throw new Error("Worker path escapes the configured work root.");
  }
}

async function safeInputPath(root: string, filePath: string): Promise<string> {
  const info = await lstat(filePath);
  if (info.isSymbolicLink() || !info.isFile()) throw new Error("Worker input must be a regular non-symlink file.");
  const actual = await realpath(filePath);
  assertInsideRoot(root, actual);
  return actual;
}

async function safeDirectory(root: string, requestedPath: string): Promise<string> {
  const resolved = path.resolve(requestedPath);
  assertInsideRoot(root, resolved, true);
  const relative = path.relative(root, resolved);
  let current = root;
  for (const part of relative.split(path.sep).filter(Boolean)) {
    current = path.join(current, part);
    try {
      const info = await lstat(current);
      if (info.isSymbolicLink() || !info.isDirectory()) throw new Error("Worker output directory contains a symlink or non-directory component.");
    } catch (error) {
      if (!(error instanceof Error) || !("code" in error) || (error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
      try { await mkdir(current); }
      catch (mkdirError) {
        if (!(mkdirError instanceof Error) || !("code" in mkdirError) || (mkdirError as NodeJS.ErrnoException).code !== "EEXIST") throw mkdirError;
      }
      const info = await lstat(current);
      if (info.isSymbolicLink() || !info.isDirectory()) throw new Error("Worker output directory contains a symlink or non-directory component.");
    }
    const actual = await realpath(current);
    assertInsideRoot(root, actual, true);
    current = actual;
  }
  return current;
}

async function safeOutputPath(root: string, filePath: string): Promise<string> {
  const resolved = path.resolve(filePath);
  const actualParent = await safeDirectory(root, path.dirname(resolved));
  const candidate = path.join(actualParent, path.basename(resolved));
  try {
    const info = await lstat(candidate);
    if (info.isSymbolicLink()) throw new Error("Worker output must not overwrite a symlink.");
    const actualOutput = await realpath(candidate);
    assertInsideRoot(root, actualOutput);
  } catch (error) {
    if (!(error instanceof Error) || !("code" in error) || (error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
  }
  return candidate;
}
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

async function run(binary: string, args: string[], signal?: AbortSignal): Promise<void> {
  await new Promise<void>((resolve, reject) => {
    const child = spawn(binary, args, { stdio: "inherit", shell: false, signal });
    child.once("error", reject);
    child.once("exit", (code) => code === 0 ? resolve() : reject(new Error(binary + " exited with code " + code)));
  });
}

export async function renderVideo(jobInput: unknown, signal?: AbortSignal): Promise<{ outputPath: string; sceneCount: number }> {
  const job = validateRenderJob(jobInput);
  const workRoot = await realpath(path.resolve(process.env.CADAS_VIDEO_WORK_ROOT ?? "/work"));
  const scenes = await Promise.all(job.scenes.map(async (scene) => ({
    ...scene,
    imagePath: await safeInputPath(workRoot, scene.imagePath),
    audioPath: scene.audioPath ? await safeInputPath(workRoot, scene.audioPath) : undefined
  })));
  const safeJob: RenderJobInput = {
    ...job,
    scenes,
    outputPath: await safeOutputPath(workRoot, job.outputPath)
  };
  const workDir = await mkdtemp(path.join(os.tmpdir(), "cadas-video-"));
  try {
    const segments: string[] = [];
    for (let index = 0; index < safeJob.scenes.length; index += 1) {
      if (signal?.aborted) throw signal.reason ?? new Error("Render cancelled.");
      const scene = safeJob.scenes[index];
      const segmentPath = path.join(workDir, `scene-${String(index + 1).padStart(4, "0")}.mp4`);
      await run("ffmpeg", buildSceneArgs(safeJob, scene, segmentPath), signal);
      segments.push(segmentPath);
    }
    const concatPath = path.join(workDir, "concat.txt");
    const concatText = ["ffconcat version 1.0", ...segments.map((file) => "file '" + file.replace(/\\/g, "/").replace(/'/g, "'\\''") + "'")].join("\n");
    await writeFile(concatPath, concatText, "utf8");
    await run("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", "-f", "concat", "-safe", "0", "-i", concatPath, "-c", "copy", "-movflags", "+faststart", safeJob.outputPath], signal);
    return { outputPath: path.resolve(job.outputPath), sceneCount: safeJob.scenes.length };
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
