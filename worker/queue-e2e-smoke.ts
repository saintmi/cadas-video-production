import { createHash } from "node:crypto";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { mkdtemp, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { Pool } from "pg";
import { S3ObjectStorage } from "./object-storage.js";
import { runOneJob } from "./queue-consumer.js";

const execFileAsync = promisify(execFile);
function ensure(condition: unknown, message: string): asserts condition { if (!condition) throw new Error(message); }
const secretHex = "ab".repeat(32);
const workerId = "ci-durable-render-worker";
async function main(): Promise<void> {
  const admin = new Pool({ connectionString: process.env.DATABASE_ADMIN_URL });
  const workRoot = await mkdtemp(path.join(os.tmpdir(), "cadas-worker-e2e-"));
  process.env.CADAS_VIDEO_WORK_ROOT = workRoot;
  const storage = new S3ObjectStorage({
    endpoint: process.env.OBJECT_STORAGE_ENDPOINT!,
    bucket: process.env.OBJECT_STORAGE_BUCKET!,
    region: process.env.OBJECT_STORAGE_REGION || "us-east-1",
    accessKey: process.env.OBJECT_STORAGE_ACCESS_KEY!,
    secretKey: process.env.OBJECT_STORAGE_SECRET_KEY!
  });
  try {
    await storage.createBucket();
    await execFileAsync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", "-f", "lavfi", "-i", "color=c=0x26384F:s=1920x1080:d=2", "-frames:v", "1", path.join(workRoot, "slide.png")]);
    await execFileAsync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", "-f", "lavfi", "-i", "sine=frequency=440:duration=2", "-c:a", "pcm_s16le", path.join(workRoot, "narration.wav")]);
    const slide = await storage.uploadFile(path.join(workRoot, "slide.png"), "ci-fixtures/slide.png", "image/png");
    const audio = await storage.uploadFile(path.join(workRoot, "narration.wav"), "ci-fixtures/narration.wav", "audio/wav");
    await admin.query("UPDATE cadas_video.security_config SET worker_context_secret=decode($1,'hex') WHERE singleton=true", [secretHex]);
    await admin.query("DO $role$ BEGIN IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname='cadas_video_worker_login') THEN CREATE ROLE cadas_video_worker_login LOGIN PASSWORD 'ci-worker-password'; END IF; END $role$");
    await admin.query("ALTER ROLE cadas_video_worker_login LOGIN PASSWORD 'ci-worker-password' NOBYPASSRLS");
    await admin.query("GRANT cadas_video_worker TO cadas_video_worker_login");
    await admin.query("GRANT CONNECT ON DATABASE cadas_video_test TO cadas_video_worker_login");

    const project = await admin.query<{ id: string }>("INSERT INTO cadas_video.projects(code,title) VALUES('CI-WORKER-E2E','CI Worker E2E') RETURNING id");
    const video = await admin.query<{ id: string }>("INSERT INTO cadas_video.videos(project_id,code,title,learner_level,lifecycle_status) VALUES($1,'WORKER-E2E','Worker E2E','Test','render_queued') RETURNING id", [project.rows[0].id]);
    const videoId = video.rows[0].id;
    const manifest = {
      schemaVersion: "1.0.0", projectId: project.rows[0].id, videoId, title: "Worker E2E",
      learnerLevel: "Test", aspectRatio: "16:9", width: 1920, height: 1080,
      sourceRevision: "ci", scriptRevision: "ci",
      scenes: [{ id: "scene-01", title: "CI Scene", learningObjective: "Verify durable render execution.", startMs: 0, endMs: 2000, narrationText: "Uji worker render.", expectedWordsPerMinute: 125, pauseMs: 0, canvaPage: 1, canvaAssetId: "slide-01", requiredVisualTerms: [], audioAssetId: "audio-01", academicCheckIds: ["check-01"] }],
      academicChecks: [{ id: "check-01", claim: "CI fixture", sourceReference: "CI", category: "concept", decision: "verified", verificationMethod: "deterministic", evidence: "CI fixture." }],
      assets: [
        { id: "slide-01", kind: "canva_page", uri: slide.uri, sha256: slide.sha256, pageNumber: 1 },
        { id: "audio-01", kind: "audio", uri: audio.uri, sha256: audio.sha256, durationMs: 1500 }
      ]
    };
    const manifestHash = createHash("sha256").update(JSON.stringify(manifest)).digest("hex");
    const manifestRow = await admin.query<{ id: string }>("INSERT INTO cadas_video.manifest_versions(video_id,revision,manifest,manifest_sha256,created_by) VALUES($1,1,$2::jsonb,$3,'ci-worker-e2e') RETURNING id", [videoId, JSON.stringify(manifest), manifestHash]);
    const manifestId = manifestRow.rows[0].id;
    await admin.query("UPDATE cadas_video.videos SET current_manifest_version_id=$1 WHERE id=$2", [manifestId, videoId]);
    const validation = await admin.query<{ id: string }>("INSERT INTO cadas_video.validation_runs(video_id,manifest_version_id,phase,validator_version,status,findings,summary,input_sha256) VALUES($1,$2,'pre_render','ci-worker-e2e','pass','[]'::jsonb,'{}'::jsonb,$3) RETURNING id", [videoId, manifestId, manifestHash]);
    const firstJob = await admin.query<{ id: string }>("INSERT INTO cadas_video.render_jobs(video_id,manifest_version_id,validation_run_id,job_type,idempotency_key) VALUES($1,$2,$3,'full_render','ci-worker-first') RETURNING id", [videoId, manifestId, validation.rows[0].id]);

    const workerPool = new Pool({ connectionString: process.env.WORKER_DATABASE_URL, max: 2 });
    try {
      const ran = await runOneJob(workerPool, storage, workerId, Buffer.from(secretHex, "hex"), workRoot);
      ensure(ran, "Worker did not claim the queued test job.");
      const result = await admin.query<{ status: string; lifecycle_status: string; artifacts: string; attempts: string }>(
        "SELECT j.status,v.lifecycle_status,(SELECT count(*)::text FROM cadas_video.artifacts a WHERE a.render_job_id=j.id) artifacts,(SELECT count(*)::text FROM cadas_video.render_job_attempts t WHERE t.render_job_id=j.id) attempts FROM cadas_video.render_jobs j JOIN cadas_video.videos v ON v.id=j.video_id WHERE j.id=$1",
        [firstJob.rows[0].id]
      );
      ensure(result.rows[0]?.status === "succeeded", "Render job did not reach succeeded.");
      ensure(result.rows[0]?.lifecycle_status === "rendered", "Video lifecycle did not reach rendered.");
      ensure(result.rows[0]?.artifacts === "2", "MP4 and audit report were not both persisted.");
      ensure(result.rows[0]?.attempts === "1", "Expected one durable attempt for first render.");
      const persisted = await admin.query<{ kind: string; object_uri: string; sha256: string }>(
        "SELECT kind,object_uri,sha256 FROM cadas_video.artifacts WHERE render_job_id=$1 ORDER BY kind",
        [firstJob.rows[0].id]
      );
      ensure(persisted.rows.length === 2, "Expected both MP4 and audit report records.");
      for (let index = 0; index < persisted.rows.length; index += 1) {
        await storage.download(persisted.rows[index].object_uri, path.join(workRoot, "roundtrip-" + index + ".bin"), persisted.rows[index].sha256);
      }

      const recoveredJob = await admin.query<{ id: string }>(
        "INSERT INTO cadas_video.render_jobs(video_id,manifest_version_id,validation_run_id,job_type,idempotency_key,status,worker_id,lease_expires_at,attempt) VALUES($1,$2,$3,'full_render','ci-worker-recovery','running','crashed-worker',now()-interval '1 second',1) RETURNING id",
        [videoId, manifestId, validation.rows[0].id]
      );
      await admin.query("INSERT INTO cadas_video.render_job_attempts(render_job_id,attempt_number,worker_id,status) VALUES($1,1,'crashed-worker','running')", [recoveredJob.rows[0].id]);
      const recovered = await runOneJob(workerPool, storage, workerId, Buffer.from(secretHex, "hex"), workRoot);
      ensure(recovered, "Worker did not reclaim the expired lease.");
      const recoveryResult = await admin.query<{ status: string; attempt: number; expired: string; succeeded: string }>(
        "SELECT j.status,j.attempt,(SELECT count(*)::text FROM cadas_video.render_job_attempts t WHERE t.render_job_id=j.id AND t.status='lease_expired') expired,(SELECT count(*)::text FROM cadas_video.render_job_attempts t WHERE t.render_job_id=j.id AND t.status='succeeded') succeeded FROM cadas_video.render_jobs j WHERE j.id=$1",
        [recoveredJob.rows[0].id]
      );
      ensure(recoveryResult.rows[0]?.status === "succeeded" && recoveryResult.rows[0]?.attempt === 2, "Expired job was not reclaimed and completed on attempt two.");
      ensure(recoveryResult.rows[0]?.expired === "1" && recoveryResult.rows[0]?.succeeded === "1", "Attempt history did not record lease expiry and recovery.");
      process.stdout.write(JSON.stringify({ status: "PASS", firstJob: firstJob.rows[0].id, recoveredJob: recoveredJob.rows[0].id, artifactsPerJob: 2, recoveredAttempt: 2 }) + "\n");
    } finally {
      await workerPool.end();
    }
  } finally {
    await admin.end();
    await rm(workRoot, { recursive: true, force: true });
  }
}
main().catch((error: unknown) => { process.stderr.write((error instanceof Error ? error.message : String(error)) + "\n"); process.exitCode = 1; });
