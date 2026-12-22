import { createHash, createHmac, randomUUID } from "node:crypto";
import { mkdir, mkdtemp, rm } from "node:fs/promises";
import path from "node:path";
import { Pool, type PoolClient } from "pg";
import { auditMediaFile } from "./audit.js";
import { auditRenderedMedia } from "../src/domain/post-render-audit.js";
import { renderVideo } from "./render.js";
import { renderHyperFramesVideo } from "./hyperframes-render.js";
import type { HyperFramesSceneTemplate } from "../src/integrations/hyperframes-templates.js";
import { inspectWav } from "../src/integrations/cadas-audio.js";
import { readFile } from "node:fs/promises";
import { S3ObjectStorage } from "./object-storage.js";

type QueueJob = {
  id: string;
  video_id: string;
  manifest_version_id: string;
  validation_run_id: string;
  job_type: "scene_preview" | "sequence_preview" | "full_render" | "post_render_audit";
  attempt: number;
  max_attempts: number;
};
type ManifestAsset = { id: string; kind: string; uri: string; sha256?: string };
type ManifestScene = { id: string; startMs: number; endMs: number; canvaAssetId?: string; audioAssetId?: string; visualTemplate?: HyperFramesSceneTemplate };
type ProductionManifest = {
  width: number; height: number; scenes: ManifestScene[]; assets: ManifestAsset[]; targetDurationMs?: number;
};
type Artifact = { kind: "mp4" | "scene_preview" | "sequence_preview" | "audit_report"; uri: string; sha256: string; mimeType: string; byteSize: number; durationMs?: number; metadata: Record<string, unknown> };

export function isCandidateValidationRecordEligible(validation: {
  status: string;
  phase: string;
  inputSha256: string;
  manifestSha256: string;
}): boolean {
  return ["pass", "review", "fail"].includes(validation.status)
    && validation.phase === "pre_render"
    && validation.inputSha256.length === 64
    && validation.inputSha256 === validation.manifestSha256;
}

function required(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) throw new Error("Missing required worker configuration: " + name);
  return value;
}
function workerSecret(): Buffer {
  const value = required("WORKER_CONTEXT_SECRET");
  if (!/^(?:[a-f0-9]{2}){32,}$/i.test(value)) throw new Error("WORKER_CONTEXT_SECRET must be at least 32 bytes encoded as hex.");
  return Buffer.from(value, "hex");
}
function signedContext(workerId: string, secret: Buffer): { payload: string; signature: string } {
  const payload = JSON.stringify({ audience: "cadas-video-worker", workerId, expiresAt: Math.floor(Date.now() / 1000) + 90 });
  return { payload, signature: createHmac("sha256", secret).update(payload).digest("hex") };
}
async function asWorker<T>(pool: Pool, workerId: string, secret: Buffer, operation: (client: PoolClient) => Promise<T>): Promise<T> {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query("SET LOCAL ROLE cadas_video_worker");
    const context = signedContext(workerId, secret);
    await client.query("SELECT set_config('app.worker_context_payload',$1,true),set_config('app.worker_context_signature',$2,true)", [context.payload, context.signature]);
    const result = await operation(client);
    await client.query("COMMIT");
    return result;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}
async function claim(pool: Pool, workerId: string, secret: Buffer): Promise<QueueJob | null> {
  return asWorker(pool, workerId, secret, async (client) => {
    const result = await client.query<QueueJob>("SELECT * FROM cadas_video.claim_render_job($1,120)", [workerId]);
    return result.rows[0] ?? null;
  });
}
async function heartbeat(pool: Pool, workerId: string, secret: Buffer, jobId: string): Promise<boolean> {
  return asWorker(pool, workerId, secret, async (client) => {
    const result = await client.query<{ alive: boolean }>("SELECT cadas_video.heartbeat_render_job($1,$2,120) AS alive", [jobId, workerId]);
    return result.rows[0]?.alive === true;
  });
}
async function loadManifest(pool: Pool, workerId: string, secret: Buffer, job: QueueJob): Promise<ProductionManifest> {
  return asWorker(pool, workerId, secret, async (client) => {
    const result = await client.query<{ manifest: ProductionManifest; manifest_sha256: string; validation_status: string; validation_phase: string; validation_input_sha256: string }>(
      "SELECT mv.manifest,mv.manifest_sha256,vr.status AS validation_status,vr.phase AS validation_phase,vr.input_sha256 AS validation_input_sha256 FROM cadas_video.manifest_versions mv JOIN cadas_video.validation_runs vr ON vr.id=$3 AND vr.video_id=mv.video_id AND vr.manifest_version_id=mv.id WHERE mv.id=$1 AND mv.video_id=$2",
      [job.manifest_version_id, job.video_id, job.validation_run_id]
    );
    if (!result.rows[0]) throw new Error("Claimed job manifest or pre-render validation is not visible or does not match its video.");
    if (!isCandidateValidationRecordEligible({
      status: result.rows[0].validation_status,
      phase: result.rows[0].validation_phase,
      inputSha256: result.rows[0].validation_input_sha256,
      manifestSha256: result.rows[0].manifest_sha256
    })) {
      throw new Error("Worker refuses candidate rendering without a recognized pre-render validation record bound to the exact manifest hash.");
    }
    if (!["full_render", "sequence_preview", "scene_preview"].includes(job.job_type)) throw new Error("Unsupported render job type: " + job.job_type);
    const manifest = result.rows[0].manifest;
    if (!Array.isArray(manifest.scenes) || !Array.isArray(manifest.assets) || !manifest.scenes.length) throw new Error("Manifest does not contain renderable scenes and assets.");
    return manifest;
  });
}
function artifactKey(job: QueueJob, suffix: string): string {
  return ["cadas-video", job.video_id, job.manifest_version_id, job.id, suffix].join("/");
}
async function finish(pool: Pool, workerId: string, secret: Buffer, job: QueueJob, succeeded: boolean, error: unknown, artifacts: Artifact[] = []): Promise<string> {
  return asWorker(pool, workerId, secret, async (client) => {
    for (const artifact of artifacts) {
      await client.query(
        "INSERT INTO cadas_video.artifacts(video_id,manifest_version_id,render_job_id,kind,object_uri,sha256,mime_type,byte_size,duration_ms,metadata) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10::jsonb) ON CONFLICT(video_id,manifest_version_id,kind,sha256) DO NOTHING",
        [job.video_id, job.manifest_version_id, job.id, artifact.kind, artifact.uri, artifact.sha256, artifact.mimeType, artifact.byteSize, artifact.durationMs ?? null, JSON.stringify(artifact.metadata)]
      );
    }
    const errorJson = succeeded ? null : { code: "RENDER_WORKER_FAILED", message: error instanceof Error ? error.message.slice(0, 1000) : "Unknown render worker error." };
    const result = await client.query<{ status: string }>(
      "SELECT cadas_video.finish_render_job($1,$2,$3,$4::jsonb,30) AS status",
      [job.id, workerId, succeeded, errorJson ? JSON.stringify(errorJson) : null]
    );
    return result.rows[0]?.status ?? "unknown";
  });
}
async function processJob(pool: Pool, storage: S3ObjectStorage, workerId: string, secret: Buffer, job: QueueJob, workRoot: string): Promise<void> {
  const jobDir = await mkdtemp(path.join(workRoot, "job-" + job.id + "-"));
  const controller = new AbortController();
  let leaseLost = false;
  let heartbeatBusy = false;
  const heartbeatTimer = setInterval(() => {
    if (heartbeatBusy || leaseLost) return;
    heartbeatBusy = true;
    void heartbeat(pool, workerId, secret, job.id)
      .then((alive) => { if (!alive) { leaseLost = true; controller.abort(new Error("Render job lease lost; cancelling worker process.")); } })
      .catch(() => { leaseLost = true; controller.abort(new Error("Render job heartbeat failed; cancelling worker process.")); })
      .finally(() => { heartbeatBusy = false; });
  }, 30_000);
  heartbeatTimer.unref();
  try {
    const manifest = await loadManifest(pool, workerId, secret, job);
    const assets = new Map(manifest.assets.map((asset) => [asset.id, asset]));
    const scenes: Array<{ id:string; imagePath?:string; audioPath?:string; durationMs:number; template?:HyperFramesSceneTemplate }> = [];
    for (let index = 0; index < manifest.scenes.length; index += 1) {
      const scene = manifest.scenes[index];
      let imagePath: string | undefined;
      if (scene.visualTemplate) {
        if (scene.canvaAssetId) throw new Error("Scene " + scene.id + " cannot combine a Canva asset and a deterministic visual template.");
      } else {
        if (!scene.canvaAssetId) throw new Error("Scene " + scene.id + " has no immutable slide asset or approved visual template.");
        const image = assets.get(scene.canvaAssetId);
        if (!image || !image.sha256) throw new Error("Slide asset is missing or has no pinned SHA-256: " + scene.canvaAssetId);
        imagePath = path.join(jobDir, "scene-" + index + ".png");
        await storage.download(image.uri, imagePath, image.sha256);
      }
      let audioPath: string | undefined;
      if (scene.audioAssetId) {
        const audio = assets.get(scene.audioAssetId);
        if (!audio || !audio.sha256) throw new Error("Audio asset is missing or has no pinned SHA-256: " + scene.audioAssetId);
        audioPath = path.join(jobDir, "scene-" + index + ".wav");
        await storage.download(audio.uri, audioPath, audio.sha256);
      }
      scenes.push({ id: scene.id, imagePath, audioPath, durationMs: scene.endMs - scene.startMs, template:scene.visualTemplate });
    }
    if (leaseLost) throw new Error("Render lease lost before renderer start.");
    const outputPath = path.join(jobDir, "render.mp4");
    const renderEngine = process.env.CADAS_RENDER_ENGINE || "ffmpeg";
    if (renderEngine === "ffmpeg") {
      if (scenes.some(scene => scene.template || !scene.imagePath)) throw new Error("The FFmpeg renderer only accepts immutable raster slide assets; use the HyperFrames candidate worker for template scenes.");
      await renderVideo({ outputPath, width: manifest.width, height: manifest.height, fps: 30, scenes:scenes.map(scene=>({id:scene.id,imagePath:scene.imagePath!,audioPath:scene.audioPath,durationMs:scene.durationMs})) }, controller.signal);
    } else if (renderEngine === "hyperframes") {
      const projectAssets: Array<{ id:string; kind:"image"|"audio"; relativePath:string; sha256:string; mimeType:string }> = [];
      const brandLogoPath=path.resolve(process.cwd(),"assets/branding/cadas-logo.png");
      const brandLogoBytes=new Uint8Array(await readFile(brandLogoPath));
      const brandLogoId="cadas-brand-logo-v1";
      projectAssets.push({id:brandLogoId,kind:"image",relativePath:"assets/cadas-brand-logo.png",sha256:createHash("sha256").update(brandLogoBytes).digest("hex"),mimeType:"image/png"});
      const assetFiles: Array<{ id:string; path:string }> = [{id:brandLogoId,path:brandLogoPath}];
      const projectScenes: Array<{ id:string; startMs:number; durationMs:number; visualAssetId?:string; template?:HyperFramesSceneTemplate; audioAssetId?:string; audioDurationMs?:number }> = [];
      for (let index = 0; index < scenes.length; index += 1) {
        const sourceScene = manifest.scenes[index];
        const sceneInput: { id:string; startMs:number; durationMs:number; visualAssetId?:string; template?:HyperFramesSceneTemplate; audioAssetId?:string; audioDurationMs?:number } = {
          id:"scene-" + String(index + 1).padStart(4, "0"),
          startMs:sourceScene.startMs,
          durationMs:sourceScene.endMs - sourceScene.startMs
        };
        if (sourceScene.visualTemplate) {
          sceneInput.template = sourceScene.visualTemplate;
        } else {
          const visualSource = assets.get(sourceScene.canvaAssetId!)!;
          const visualId = "visual-" + String(index + 1).padStart(4, "0");
          projectAssets.push({ id:visualId, kind:"image", relativePath:"assets/" + visualId + ".png", sha256:visualSource.sha256!, mimeType:"image/png" });
          assetFiles.push({ id:visualId, path:scenes[index].imagePath! });
          sceneInput.visualAssetId = visualId;
        }
        if (scenes[index].audioPath && sourceScene.audioAssetId) {
          const audioSource = assets.get(sourceScene.audioAssetId);
          if (!audioSource?.sha256) throw new Error("Audio asset is missing a pinned SHA-256: " + sourceScene.audioAssetId);
          const audioId = "audio-" + String(index + 1).padStart(4, "0");
          const audioMetadata = inspectWav(new Uint8Array(await readFile(scenes[index].audioPath!)));
          projectAssets.push({ id:audioId, kind:"audio", relativePath:"assets/" + audioId + ".wav", sha256:audioSource.sha256, mimeType:"audio/wav" });
          assetFiles.push({ id:audioId, path:scenes[index].audioPath! });
          sceneInput.audioAssetId = audioId;
          sceneInput.audioDurationMs = audioMetadata.actualWavDurationMs;
        }
        projectScenes.push(sceneInput);
      }
      const expectedProjectDurationMs = manifest.targetDurationMs ?? Math.max(...manifest.scenes.map(scene => scene.endMs));
      await renderHyperFramesVideo({
        project:{ title:"CADAS " + job.video_id, width:manifest.width, height:manifest.height, fps:30, durationMs:expectedProjectDurationMs, assets:projectAssets, scenes:projectScenes, branding:{logoAssetId:brandLogoId,website:"lescadas.net"} },
        assetFiles,
        outputPath,
        workRoot,
        signal:controller.signal
      });
    } else {
      throw new Error("Unsupported CADAS_RENDER_ENGINE: " + renderEngine);
    }
    if (leaseLost || controller.signal.aborted) throw new Error("Render lease lost before artifact audit.");
    const evidence = await auditMediaFile(outputPath);
    const durationMs = Math.round(Number(evidence.probe.format?.duration) * 1000);
    const expectedDurationMs = Math.max(...manifest.scenes.map((scene) => scene.endMs));
    const report = auditRenderedMedia({
      expectedWidth: manifest.width,
      expectedHeight: manifest.height,
      expectedDurationMs: manifest.targetDurationMs ?? expectedDurationMs,
      probe: evidence.probe,
      fullDecodeSucceeded: evidence.fullDecodeSucceeded,
      blackFrameCount: evidence.blackFrameCount,
      frozenFrameCount: evidence.frozenFrameCount,
      audioPeakDbfs: evidence.audioPeakDbfs,
      audioSilenceRatio: evidence.audioSilenceRatio
    });
    if (!evidence.sha256 || durationMs <= 0 || report.status !== "PASS") {
      throw new Error("Rendered MP4 failed post-render acceptance: " + JSON.stringify(report.findings));
    }
    const outputKind = job.job_type === "full_render" ? "mp4" : job.job_type === "sequence_preview" ? "sequence_preview" : "scene_preview";
    const output = await storage.uploadFile(outputPath, ["cadas-video", job.video_id, job.manifest_version_id, "sha256", evidence.sha256 + ".mp4"].join("/"), "video/mp4");
    const auditPath = path.join(jobDir, "audit.json");
    const auditEvidence = { ...evidence, filePath: "object-storage-artifact", sha256: output.sha256 };
    const { writeFile } = await import("node:fs/promises");
    await writeFile(auditPath, JSON.stringify({ status: report.status, jobId: job.id, evidence: auditEvidence, report }, null, 2));
    const audit = await storage.uploadFile(auditPath, artifactKey(job, "audit.json"), "application/json");
    if (leaseLost) throw new Error("Render lease lost before artifact registration.");
    const artifacts: Artifact[] = [
      { kind: outputKind, uri: output.uri, sha256: output.sha256, mimeType: "video/mp4", byteSize: output.byteSize, durationMs, metadata: { sceneCount: scenes.length, width: manifest.width, height: manifest.height, fps: 30, renderer: renderEngine, auditStatus: "PASS" } },
      { kind: "audit_report", uri: audit.uri, sha256: audit.sha256, mimeType: "application/json", byteSize: audit.byteSize, metadata: { auditStatus: report.status, fullDecodeSucceeded: true, blackFrameCount: evidence.blackFrameCount, frozenFrameCount: evidence.frozenFrameCount, findings: report.findings.length } }
    ];
    const status = await finish(pool, workerId, secret, job, true, null, artifacts);
    if (status !== "succeeded") throw new Error("Worker could not finalize the active lease: " + status);
    process.stdout.write(JSON.stringify({ event: "render_job.succeeded", jobId: job.id, artifactUri: output.uri, sha256: output.sha256 }) + "\n");
  } catch (error) {
    if (leaseLost) {
      process.stderr.write("Render job " + job.id + " lost its lease; leaving recovery to the queue.\n");
      return;
    }
    try {
      const status = await finish(pool, workerId, secret, job, false, error);
      process.stderr.write("Render job " + job.id + " failed with queue status " + status + ": " + (error instanceof Error ? error.message : String(error)) + "\n");
    } catch (finishError) {
      process.stderr.write("Could not record render failure for " + job.id + ": " + (finishError instanceof Error ? finishError.message : String(finishError)) + "\n");
    }
  } finally {
    clearInterval(heartbeatTimer);
    await rm(jobDir, { recursive: true, force: true });
  }
}

export async function runOneJob(pool: Pool, storage: S3ObjectStorage, workerId: string, secret: Buffer, workRoot: string): Promise<boolean> {
  const job = await claim(pool, workerId, secret);
  if (!job) return false;
  await processJob(pool, storage, workerId, secret, job, workRoot);
  return true;
}

async function main(): Promise<void> {
  const workerId = process.env.WORKER_ID?.trim() || "cadas-video-worker-" + randomUUID();
  const secret = workerSecret();
  const pool = new Pool({ connectionString: required("WORKER_DATABASE_URL"), max: 4, ssl: process.env.DATABASE_SSL === "require" ? { rejectUnauthorized: true } : undefined });
  const storage = new S3ObjectStorage({
    endpoint: required("OBJECT_STORAGE_ENDPOINT"),
    bucket: required("OBJECT_STORAGE_BUCKET"),
    region: process.env.OBJECT_STORAGE_REGION || "us-east-1",
    accessKey: required("OBJECT_STORAGE_ACCESS_KEY"),
    secretKey: required("OBJECT_STORAGE_SECRET_KEY"),
    urlStyle: process.env.OBJECT_STORAGE_URL_STYLE === "virtual-host" ? "virtual-host" : "path"
  });
  const workRoot = path.resolve(process.env.CADAS_VIDEO_WORK_ROOT || "/work");
  await mkdir(workRoot, { recursive: true });
  let stopping = false;
  process.on("SIGTERM", () => { stopping = true; });
  process.on("SIGINT", () => { stopping = true; });
  process.stdout.write(JSON.stringify({ event: "worker.started", workerId, version: "1.0.0" }) + "\n");
  try {
    while (!stopping) {
      let claimed = false;
      try { claimed = await runOneJob(pool, storage, workerId, secret, workRoot); }
      catch (error) { process.stderr.write("Queue claim failed: " + (error instanceof Error ? error.message : String(error)) + "\n"); }
      if (!claimed) await new Promise((resolve) => setTimeout(resolve, Number(process.env.WORKER_POLL_INTERVAL_MS || 3000)));
    }
  } finally {
    await pool.end();
    process.stdout.write(JSON.stringify({ event: "worker.stopped", workerId }) + "\n");
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname)) {
  main().catch((error: unknown) => { process.stderr.write((error instanceof Error ? error.message : String(error)) + "\n"); process.exitCode = 1; });
}
