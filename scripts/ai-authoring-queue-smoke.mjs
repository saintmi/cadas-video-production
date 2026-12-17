import { createHmac } from "node:crypto";
import { Pool } from "pg";

const connectionString = process.env.DATABASE_ADMIN_URL;
if (!connectionString) throw new Error("DATABASE_ADMIN_URL is required for the disposable AI queue smoke.");
const pool = new Pool({ connectionString, max: 1 });
const client = await pool.connect();
const apiSecret = Buffer.from("ab".repeat(32), "hex");
const workerSecret = Buffer.from("cd".repeat(32), "hex");
const sign = (claims, secret) => {
  const payload = JSON.stringify(claims);
  return { payload, signature: createHmac("sha256", secret).update(payload).digest("hex") };
};
const setContext = async (key, claims, secret) => {
  const signed = sign(claims, secret);
  await client.query("SELECT set_config($1,$2,true)", [key + "_payload", signed.payload]);
  await client.query("SELECT set_config($1,$2,true)", [key + "_signature", signed.signature]);
};
const appContext = async (userId, subject, platformAdmin = false) =>
  setContext("app.context", { issuer:"https://issuer.test", subject, userId, platformAdmin }, apiSecret);
const workerContext = async (workerId, audience = "cadas-video-ai-worker") =>
  setContext("app.worker_context", { audience, workerId, expiresAt:Math.floor(Date.now()/1000)+90 }, workerSecret);
const assert = (condition, message) => { if (!condition) throw new Error(message); };
let projectId;
const jobIds = new Set();

async function enqueue({ key, budget = 0.05, maxPrompt = 30000, maxOutput = 12000 }) {
  const result = await client.query(
    "SELECT * FROM cadas_video.enqueue_ai_authoring_job($1,$2,$3,$4,$5,$6,$7,$8,$9,$10::jsonb,$11,$12,$13,$14,$15)",
    [
      projectId, "G04-M01", "M01-C1-O1", "a".repeat(64), "b".repeat(64),
      "google_gemini", "gemini-3.8-flash", "ci-gemini-pricing-v1", key,
      JSON.stringify({ sourceCommit:"ci-fixture", promptVersion:"test-v1" }),
      budget, maxPrompt, maxOutput, 3, 100
    ]
  );
  const job = result.rows[0];
  assert(job?.id, "enqueue did not return a job");
  jobIds.add(job.id);
  return job;
}
async function claim(jobId, workerId) {
  await workerContext(workerId);
  await client.query("SET ROLE cadas_video_ai_worker");
  const result = await client.query("SELECT * FROM cadas_video.claim_ai_authoring_job($1,30)", [workerId]);
  assert(result.rows[0]?.id === jobId, "worker failed to claim expected AI job");
  return result.rows[0];
}
async function markProviderStarted(jobId, workerId) {
  const result = await client.query(
    "SELECT cadas_video.mark_ai_authoring_provider_request_started($1,$2) AS started",
    [jobId, workerId]
  );
  assert(result.rows[0]?.started === true, "provider request start was not recorded under the active lease");
}
async function finish(jobId, workerId, succeeded, options = {}) {
  const result = await client.query(
    "SELECT cadas_video.finish_ai_authoring_job($1,$2,$3,$4::jsonb,$5,$6,$7,$8,$9::jsonb) AS status",
    [
      jobId, workerId, succeeded, options.error ? JSON.stringify(options.error) : null,
      0, options.promptTokens ?? 0, options.outputTokens ?? 0,
      options.responseId ?? null, options.resultManifest ? JSON.stringify(options.resultManifest) : null
    ]
  );
  return result.rows[0].status;
}

try {
  await client.query("BEGIN");
  const userResult = await client.query("SELECT id FROM cadas_video.users WHERE identity_subject='user-a'");
  const projectResult = await client.query("SELECT id FROM cadas_video.projects WHERE code='RLS-A'");
  assert(userResult.rows[0] && projectResult.rows[0], "RLS-A CI fixtures are missing");
  const userId = userResult.rows[0].id;
  projectId = projectResult.rows[0].id;

  await appContext(userId, "user-a", true);
  const policy = await client.query(
    "SELECT * FROM cadas_video.register_ai_authoring_pricing_policy($1,$2,$3,$4,$5,now()-interval '1 day',NULL)",
    ["ci-gemini-pricing-v1", "google_gemini", "gemini-3.8-flash", 1, 2]
  );
  assert(policy.rows[0]?.id === "ci-gemini-pricing-v1", "platform-admin pricing policy registration failed");

  await appContext(userId, "user-a", false);
  const first = await enqueue({ key:"ai-queue-ci-idempotency-001" });
  const duplicate = await enqueue({ key:"ai-queue-ci-idempotency-001" });
  assert(first.id === duplicate.id, "idempotent enqueue returned a different job");

  const workerId = "ai-worker-ci-success";
  await claim(first.id, workerId);
  const heartbeat = await client.query("SELECT cadas_video.heartbeat_ai_authoring_job($1,$2,30) AS alive", [first.id, workerId]);
  const budgetAllowed = await client.query("SELECT cadas_video.ai_authoring_cost_within_budget($1,$2,1000,1000) AS allowed", [first.id, workerId]);
  assert(budgetAllowed.rows[0].allowed === true, "AI worker budget preflight rejected a within-budget attempt");
  assert(heartbeat.rows[0].alive === true, "AI worker heartbeat failed");
  const artifact = await client.query(
    "INSERT INTO cadas_video.ai_authoring_artifacts(ai_authoring_job_id,artifact_type,storage_uri,sha256,mime_type,byte_size) VALUES($1,'private_assessment','private://ci/teacher-key.json',$2,'application/json',64) RETURNING id",
    [first.id, "c".repeat(64)]
  );
  assert(artifact.rows[0]?.id, "worker could not insert lease-bound private assessment artifact");
  const successStatus = await finish(first.id, workerId, true, {
    promptTokens:1000, outputTokens:1000, responseId:"ci-provider-response",
    resultManifest:{ studentLesson:"private://ci/student.json", privateAssessment:"private://ci/teacher-key.json" }
  });
  assert(successStatus === "succeeded", "expected successful AI job, received " + successStatus);
  await client.query("RESET ROLE");

  await client.query(
    "INSERT INTO cadas_video.users(identity_issuer,identity_subject,email) VALUES('https://issuer.test','user-c','c@example.test')"
  );
  await client.query(
    "INSERT INTO cadas_video.project_members(project_id,user_id,role) SELECT $1,id,'consumer' FROM cadas_video.users WHERE identity_subject='user-c'",
    [projectId]
  );
  const consumerId = (await client.query("SELECT id FROM cadas_video.users WHERE identity_subject='user-c'")).rows[0].id;
  await appContext(consumerId, "user-c", false);
  await client.query("SET ROLE cadas_video_runtime");
  const hidden = await client.query("SELECT count(*)::int AS count FROM cadas_video.ai_authoring_artifacts WHERE ai_authoring_job_id=$1", [first.id]);
  assert(hidden.rows[0].count === 0, "consumer role can read teacher-private AI assessment artifact URI");
  await client.query("RESET ROLE");

  await appContext(userId, "user-a", false);
  const quotaJob = await enqueue({ key:"ai-queue-ci-quota-block-001" });
  const quotaWorker = "ai-worker-ci-quota";
  await claim(quotaJob.id, quotaWorker);
  const quotaStatus = await finish(quotaJob.id, quotaWorker, false, { error:{ code:"RESOURCE_EXHAUSTED" } });
  assert(quotaStatus === "blocked_quota", "quota exhaustion did not block the AI job");

  const budgetJob = await enqueue({ key:"ai-queue-ci-budget-block-001", budget:0.0001 });
  const budgetWorker = "ai-worker-ci-budget";
  await claim(budgetJob.id, budgetWorker);
  const budgetPreflight = await client.query("SELECT cadas_video.ai_authoring_cost_within_budget($1,$2,1000,1000) AS allowed", [budgetJob.id, budgetWorker]);
  assert(budgetPreflight.rows[0].allowed === false, "AI worker budget preflight allowed an over-budget attempt");
  const budgetStatus = await finish(budgetJob.id, budgetWorker, true, {
    promptTokens:1000, outputTokens:1000, responseId:"ci-budget-response",
    resultManifest:{ studentLesson:"private://ci/student-budget.json" }
  });
  assert(budgetStatus === "blocked_budget", "over-budget AI job was not blocked");

  const tokenJob = await enqueue({ key:"ai-queue-ci-token-block-001", maxPrompt:10 });
  const tokenWorker = "ai-worker-ci-token";
  await claim(tokenJob.id, tokenWorker);
  const tokenStatus = await finish(tokenJob.id, tokenWorker, true, {
    promptTokens:11, outputTokens:1, responseId:"ci-token-response",
    resultManifest:{ studentLesson:"private://ci/student-token.json" }
  });
  assert(tokenStatus === "blocked_budget", "AI token ceiling overrun was not blocked");

  const recoveryJob = await enqueue({ key:"ai-queue-ci-lease-recovery-001" });
  await claim(recoveryJob.id, "ai-worker-ci-expired");
  await client.query("RESET ROLE");
  await client.query("UPDATE cadas_video.ai_authoring_jobs SET lease_expires_at=now()-interval '1 second' WHERE id=$1", [recoveryJob.id]);
  await claim(recoveryJob.id, "ai-worker-ci-recovered");
  const attempts = await client.query(
    "SELECT attempt_number,status FROM cadas_video.ai_authoring_job_attempts WHERE ai_authoring_job_id=$1 ORDER BY attempt_number",
    [recoveryJob.id]
  );
  assert(attempts.rows.length === 2 && attempts.rows[0].status === "lease_expired" && attempts.rows[1].status === "claimed",
    "expired AI worker lease was not recovered into a new attempt");
  const recoveryStatus = await finish(recoveryJob.id, "ai-worker-ci-recovered", true, {
    promptTokens:1000, outputTokens:1000, responseId:"ci-recovered-response",
    resultManifest:{ studentLesson:"private://ci/student-recovered.json" }
  });
  assert(recoveryStatus === "succeeded", "recovered AI job did not complete");

  const usageUnknownJob = await enqueue({ key:"ai-queue-ci-usage-unknown-001" });
  const usageUnknownWorker = "ai-worker-ci-usage-unknown";
  await claim(usageUnknownJob.id, usageUnknownWorker);
  const usageUnknownStatus = await finish(usageUnknownJob.id, usageUnknownWorker, false, {
    error:{ code:"GEMINI_USAGE_RECONCILIATION_REQUIRED", message:"provider response usage cannot be reconciled" }
  });
  assert(usageUnknownStatus === "blocked_usage", "unreconciled provider usage was not quarantined: " + usageUnknownStatus);

  const expiredAfterProviderStart = await enqueue({ key:"ai-queue-ci-expired-provider-start-001" });
  const expiredWorker = "ai-worker-ci-expired-after-start";
  await claim(expiredAfterProviderStart.id, expiredWorker);
  await markProviderStarted(expiredAfterProviderStart.id, expiredWorker);
  await client.query("RESET ROLE");
  await client.query("UPDATE cadas_video.ai_authoring_jobs SET lease_expires_at=now()-interval '1 second' WHERE id=$1", [expiredAfterProviderStart.id]);
  await workerContext("ai-worker-ci-no-duplicate-retry");
  await client.query("SET ROLE cadas_video_ai_worker");
  const duplicateClaim = await client.query("SELECT * FROM cadas_video.claim_ai_authoring_job($1,30)", ["ai-worker-ci-no-duplicate-retry"]);
  assert(duplicateClaim.rows.length === 0, "expired job with provider request started was automatically retried");
  await client.query("RESET ROLE");
  const quarantined = await client.query("SELECT status,error->>'code' AS code FROM cadas_video.ai_authoring_jobs WHERE id=$1", [expiredAfterProviderStart.id]);
  const quarantinedAttempt = await client.query("SELECT status FROM cadas_video.ai_authoring_job_attempts WHERE ai_authoring_job_id=$1 ORDER BY attempt_number DESC LIMIT 1", [expiredAfterProviderStart.id]);
  assert(quarantined.rows[0]?.status === "blocked_usage" && quarantined.rows[0]?.code === "AI_PROVIDER_USAGE_UNKNOWN",
    "expired provider-started job was not quarantined with unknown-usage reason");
  assert(quarantinedAttempt.rows[0]?.status === "failed", "ambiguous provider attempt was not closed");

  await client.query("RESET ROLE");
  await appContext(userId, "user-a", false);
  await client.query("SET ROLE cadas_video_runtime");
  const visible = await client.query("SELECT count(*)::int AS count FROM cadas_video.ai_authoring_jobs WHERE id=$1", [first.id]);
  assert(visible.rows[0].count === 1, "producer role cannot read its AI authoring job");
  await client.query("RESET ROLE");

  await client.query("ROLLBACK");
  process.stdout.write(JSON.stringify({
    status:"PASS",
    checks:[
      "platform-admin immutable pricing registration",
      "idempotent AI job enqueue",
      "signed AI worker claim and heartbeat",
      "lease-bound private artifact insert",
      "consumer denied private assessment URI read",
      "token-usage-derived pricing and success",
      "quota exhaustion blocked without automatic key rotation",
      "unreconciled provider usage blocks automatic retry",
      "expired lease after provider request start is quarantined without duplicate paid request",
      "per-job budget overrun blocked",
      "prompt token ceiling enforced",
      "expired lease recovery and attempt history",
      "producer RLS read"
    ]
  },null,2)+"\n");
} catch (error) {
  await client.query("ROLLBACK").catch(()=>{});
  throw error;
} finally {
  client.release();
  await pool.end();
}
