import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const migration = readFileSync(new URL("../../db/migrations/0002_control_plane_runtime.sql", import.meta.url), "utf8");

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
