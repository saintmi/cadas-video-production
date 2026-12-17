import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const migration = readFileSync(new URL("../../db/migrations/0012_durable_ai_authoring_queue.sql", import.meta.url), "utf8");

describe("dedicated durable AI authoring queue migration", () => {
  it("creates an independent AI queue rather than reusing video render jobs", () => {
    expect(migration).toContain("CREATE TABLE IF NOT EXISTS cadas_video.ai_authoring_jobs");
    expect(migration).toContain("CREATE TABLE IF NOT EXISTS cadas_video.ai_authoring_job_attempts");
    expect(migration).toContain("CREATE TABLE IF NOT EXISTS cadas_video.ai_authoring_artifacts");
    expect(migration).toContain("Never reuse render_jobs for model calls");
    expect(migration).not.toContain("REFERENCES cadas_video.render_jobs");
  });

  it("pins source, prompt, model, idempotency and bounded retry metadata", () => {
    for (const field of ["source_fingerprint", "prompt_sha256", "model_id", "idempotency_key", "max_attempts", "lease_expires_at", "heartbeat_at"]) {
      expect(migration).toContain(field);
    }
    expect(migration).toContain("FOR UPDATE SKIP LOCKED");
    expect(migration).toContain("ON CONFLICT (idempotency_key) DO NOTHING");
    expect(migration).toContain("idempotency key already belongs to a different AI authoring request");
  });

  it("requires an immutable approved pricing version and calculates cost from token usage", () => {
    expect(migration).toContain("CREATE TABLE IF NOT EXISTS cadas_video.ai_authoring_pricing_policies");
    expect(migration).toContain("AI pricing policies are immutable");
    expect(migration).toContain("register_ai_authoring_pricing_policy");
    expect(migration).toContain("current_platform_admin()");
    expect(migration).toContain("active, approved provider pricing policy required for this model");
    expect(migration).toContain("v_attempt_cost := round((p_prompt_tokens::numeric * v_policy.input_usd_per_million_tokens");
    expect(migration).toContain("estimated_cost_total_usd = v_total_cost");
    expect(migration).toContain("AI_BUDGET_EXCEEDED");
    expect(migration).toContain("AI_TOKEN_CEILING_EXCEEDED");
  });

  it("blocks quota exhaustion instead of silently rotating credentials", () => {
    expect(migration).toContain("'blocked_quota'");
    expect(migration).toContain("'RESOURCE_EXHAUSTED','QUOTA_EXCEEDED','RATE_LIMIT_EXCEEDED','GEMINI_KEY_POOL_COOLDOWN'");
    expect(migration).toContain("'blocked_budget'");
  });

  it("uses a distinct signed AI worker audience and least-privilege RLS role", () => {
    expect(migration).toContain("CREATE ROLE cadas_video_ai_worker NOLOGIN NOBYPASSRLS");
    expect(migration).toContain("CREATE ROLE cadas_video_ai_worker_fn NOLOGIN BYPASSRLS");
    expect(migration).toContain("cadas-video-ai-worker");
    expect(migration).toContain("ai_worker_owns_live_job");
    expect(migration).toContain("ALTER TABLE cadas_video.ai_authoring_artifacts FORCE ROW LEVEL SECURITY");
    expect(migration).toContain("ai_authoring_artifacts_worker_insert");
    expect(migration).toContain("GRANT EXECUTE ON FUNCTION cadas_video.claim_ai_authoring_job");
  });

  it("does not auto-apply the queue migration to production", () => {
    expect(migration).toContain("Never auto-apply to production without backup/review");
  });
});
