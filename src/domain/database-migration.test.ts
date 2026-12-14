import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const migration = readFileSync(new URL("../../db/migrations/0002_control_plane_runtime.sql", import.meta.url), "utf8");
const workerMigration = readFileSync(new URL("../../db/migrations/0008_signed_worker_context.sql", import.meta.url), "utf8");

describe("control-plane migration contract", () => {
  it("maps external identities and project-scoped roles", () => {
    expect(migration).toContain("CREATE TABLE IF NOT EXISTS cadas_video.users");
    expect(migration).toContain("UNIQUE(identity_issuer, identity_subject)");
    expect(migration).toContain("CREATE TABLE IF NOT EXISTS cadas_video.project_members");
    for (const role of ["producer", "academic_reviewer", "production_reviewer", "administrator", "consumer"]) {
      expect(migration).toContain(`'${role}'`);
    }
  });

  it("persists worker leases, attempt history, and retryable outbox events", () => {
    expect(migration).toContain("heartbeat_at");
    expect(migration).toContain("max_attempts");
    expect(migration).toContain("CREATE TABLE IF NOT EXISTS cadas_video.render_job_attempts");
    expect(migration).toContain("CREATE TABLE IF NOT EXISTS cadas_video.worker_heartbeats");
    expect(migration).toContain("CREATE TABLE IF NOT EXISTS cadas_video.outbox_events");
  });

  it("binds immutable releases to manifest and artifact checksums", () => {
    expect(migration).toContain("manifest_sha256");
    expect(migration).toContain("artifact_sha256");
    expect(migration).toContain("CREATE TABLE IF NOT EXISTS cadas_video.releases");
    expect(migration).toContain("UNIQUE(video_id, manifest_sha256, artifact_sha256)");
  });

  it("does not include automatic production database execution", () => {
    expect(migration).toContain("not auto-applied by CI");
  });
});

describe("signed worker migration contract", () => {
  it("does not trust forgeable worker identity settings", () => {
    expect(workerMigration).toContain("worker_context_secret");
    expect(workerMigration).toContain("public.hmac");
    expect(workerMigration).toContain("cadas_video.current_worker_id()");
    expect(workerMigration).not.toContain("current_setting('app.worker_identity', true) = 'true'");
  });

  it("restricts queue functions to the non-login NOBYPASSRLS worker role", () => {
    expect(workerMigration).toContain("CREATE ROLE cadas_video_worker NOLOGIN NOBYPASSRLS");
    expect(workerMigration).toContain("REVOKE ALL ON FUNCTION cadas_video.claim_render_job(text, integer) FROM PUBLIC");
    expect(workerMigration).toContain("GRANT EXECUTE ON FUNCTION cadas_video.claim_render_job(text, integer) TO cadas_video_worker");
    expect(workerMigration).toContain("GRANT INSERT ON cadas_video.artifacts TO cadas_video_worker");
  });

  it("binds artifact insertion to the authenticated worker's active job lease", () => {
    expect(workerMigration).toContain("worker_owns_live_job(render_job_id, video_id, manifest_version_id)");
    expect(workerMigration).toContain("lease_expires_at>now()");
    expect(workerMigration).toContain("'preview_ready'");
    expect(workerMigration).toContain("'render_failed'");
  });
});
