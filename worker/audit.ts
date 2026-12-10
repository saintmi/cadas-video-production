import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { createReadStream } from "node:fs";
import { resolve } from "node:path";

export type MediaAuditEvidence = {
  filePath: string;
  sha256?: string;
  probe: { format?: { duration?: string }; streams?: Array<{ codec_type?: string; codec_name?: string; width?: number; height?: number; sample_rate?: string; channels?: number }> };
  fullDecodeSucceeded: boolean;
  blackFrameCount: number;
  frozenFrameCount: number;
  audioPeakDbfs?: number;
  audioSilenceRatio?: number;
  diagnostics: string[];
};

type ProcessResult = { stdout: string; stderr: string };

function run(binary: string, args: string[]): Promise<ProcessResult> {
  return new Promise((resolvePromise, reject) => {
    const child = spawn(binary, args, { shell: false, stdio: ["ignore", "pipe", "pipe"] });
    let stdout = "";
    let stderr = "";
    child.stdout.setEncoding("utf8").on("data", (chunk: string) => { stdout += chunk; });
    child.stderr.setEncoding("utf8").on("data", (chunk: string) => { stderr += chunk; });
    child.once("error", reject);
    child.once("close", (code) => code === 0
      ? resolvePromise({ stdout, stderr })
      : reject(new Error(binary + " exited with code " + code + ": " + stderr.slice(-2000))));
  });
}

export function parseDetectionEvidence(stderr: string, durationSeconds: number) {
  const count = (pattern: RegExp) => [...stderr.matchAll(pattern)].length;
  const silenceSeconds = [...stderr.matchAll(/silence_duration:\s*([0-9.]+)/g)]
    .reduce((sum, match) => sum + Number(match[1]), 0);
  const peakMatch = stderr.match(/max_volume:\s*(-?[0-9.]+)\s*dB/);
  return {
    blackFrameCount: count(/black_start:/g),
    frozenFrameCount: count(/freeze_start:/g),
    audioPeakDbfs: peakMatch ? Number(peakMatch[1]) : undefined,
    audioSilenceRatio: durationSeconds > 0 ? Math.min(1, silenceSeconds / durationSeconds) : undefined
  };
}

export async function auditMediaFile(filePath: string): Promise<MediaAuditEvidence> {
  const absolutePath = resolve(filePath);
  const diagnostics: string[] = [];
  const probeResult = await run("ffprobe", [
    "-v", "error", "-show_entries",
    "format=duration:stream=codec_type,codec_name,width,height,sample_rate,channels",
    "-of", "json", absolutePath
  ]);
  const probe = JSON.parse(probeResult.stdout) as MediaAuditEvidence["probe"];
  const durationSeconds = Number(probe.format?.duration);
  if (!Number.isFinite(durationSeconds) || durationSeconds <= 0) throw new Error("FFprobe returned an invalid media duration.");

  let fullDecodeSucceeded = true;
  try {
    await run("ffmpeg", ["-v", "error", "-xerror", "-i", absolutePath, "-f", "null", "-"]);
  } catch (error) {
    fullDecodeSucceeded = false;
    diagnostics.push(error instanceof Error ? error.message : String(error));
  }

  const detectionArgs = [
    "-hide_banner", "-nostats", "-i", absolutePath, "-vf",
    "blackdetect=d=0.1:pix_th=0.10"
  ];
  if (probe.streams?.some((stream) => stream.codec_type === "audio")) {
    detectionArgs.push("-af", "silencedetect=noise=-50dB:d=0.1,volumedetect");
  }
  detectionArgs.push("-f", "null", "-");
  // Detection failure is fail-closed: never publish an incomplete audit as PASS.
  const detection = await run("ffmpeg", detectionArgs);
  const metrics = parseDetectionEvidence(detection.stderr, durationSeconds);
  const sha256 = await hashFile(absolutePath);
  return {
    filePath: absolutePath,
    sha256,
    probe,
    fullDecodeSucceeded,
    ...metrics,
    diagnostics
  };
}

async function hashFile(filePath: string): Promise<string> {
  const hash = createHash("sha256");
  await new Promise<void>((resolvePromise, reject) => {
    const stream = createReadStream(filePath);
    stream.on("data", (chunk) => hash.update(chunk));
    stream.once("error", reject);
    stream.once("end", resolvePromise);
  });
  return hash.digest("hex");
}
