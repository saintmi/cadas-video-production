-- CADAS Video initial relational schema (PostgreSQL)
-- Apply only after DATABASE_URL is intentionally provisioned for this application.
CREATE SCHEMA IF NOT EXISTS cadas_video;

CREATE TABLE IF NOT EXISTS cadas_video.projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text NOT NULL UNIQUE,
  title text NOT NULL,
  description text,
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active','archived')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS cadas_video.videos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES cadas_video.projects(id),
  code text NOT NULL,
  title text NOT NULL,
  learner_level text NOT NULL,
  lifecycle_status text NOT NULL DEFAULT 'draft' CHECK (lifecycle_status IN (
    'draft','prepared','validating','validation_failed','preview_queued','preview_rendering',
    'preview_ready','preview_rejected','ready_for_full_render','render_queued','rendering',
    'rendered','post_auditing','post_audit_failed','awaiting_approval','approved','released','cancelled'
  )),
  current_manifest_version_id uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(project_id, code)
);

CREATE TABLE IF NOT EXISTS cadas_video.manifest_versions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  video_id uuid NOT NULL REFERENCES cadas_video.videos(id),
  revision integer NOT NULL CHECK (revision > 0),
  manifest jsonb NOT NULL,
  manifest_sha256 char(64) NOT NULL,
  created_by text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(video_id, revision),
  UNIQUE(video_id, manifest_sha256)
);

ALTER TABLE cadas_video.videos
  DROP CONSTRAINT IF EXISTS videos_current_manifest_fk;
ALTER TABLE cadas_video.videos
  ADD CONSTRAINT videos_current_manifest_fk
  FOREIGN KEY (current_manifest_version_id) REFERENCES cadas_video.manifest_versions(id);

CREATE TABLE IF NOT EXISTS cadas_video.assets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  video_id uuid NOT NULL REFERENCES cadas_video.videos(id),
  manifest_version_id uuid REFERENCES cadas_video.manifest_versions(id),
  asset_code text NOT NULL,
  kind text NOT NULL CHECK (kind IN ('source','canva_design','canva_page','audio','subtitle','thumbnail','preview','video','audit_evidence')),
  origin text NOT NULL CHECK (origin IN ('canva','cadas_audio','upload','renderer','system')),
  object_uri text NOT NULL,
  sha256 char(64) NOT NULL,
  mime_type text,
  byte_size bigint CHECK (byte_size IS NULL OR byte_size >= 0),
  duration_ms bigint CHECK (duration_ms IS NULL OR duration_ms > 0),
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(video_id, asset_code, sha256)
);

CREATE TABLE IF NOT EXISTS cadas_video.validation_runs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  video_id uuid NOT NULL REFERENCES cadas_video.videos(id),
  manifest_version_id uuid NOT NULL REFERENCES cadas_video.manifest_versions(id),
  phase text NOT NULL CHECK (phase IN ('pre_render','post_render')),
  validator_version text NOT NULL,
  status text NOT NULL CHECK (status IN ('pass','fail','review')),
  findings jsonb NOT NULL DEFAULT '[]'::jsonb,
  summary jsonb NOT NULL DEFAULT '{}'::jsonb,
  input_sha256 char(64) NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS cadas_video.render_jobs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  video_id uuid NOT NULL REFERENCES cadas_video.videos(id),
  manifest_version_id uuid NOT NULL REFERENCES cadas_video.manifest_versions(id),
  validation_run_id uuid NOT NULL REFERENCES cadas_video.validation_runs(id),
  job_type text NOT NULL CHECK (job_type IN ('scene_preview','sequence_preview','full_render','post_render_audit')),
  status text NOT NULL DEFAULT 'queued' CHECK (status IN ('queued','leased','running','succeeded','failed','cancelled','dead_letter')),
  idempotency_key text NOT NULL UNIQUE,
  worker_id text,
  lease_expires_at timestamptz,
  attempt integer NOT NULL DEFAULT 0 CHECK (attempt >= 0),
  progress_percent integer NOT NULL DEFAULT 0 CHECK (progress_percent BETWEEN 0 AND 100),
  error jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  started_at timestamptz,
  finished_at timestamptz
);

CREATE TABLE IF NOT EXISTS cadas_video.artifacts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  video_id uuid NOT NULL REFERENCES cadas_video.videos(id),
  manifest_version_id uuid NOT NULL REFERENCES cadas_video.manifest_versions(id),
  render_job_id uuid REFERENCES cadas_video.render_jobs(id),
  kind text NOT NULL CHECK (kind IN ('scene_preview','sequence_preview','mp4','subtitle','poster','audio_master','audit_report')),
  object_uri text NOT NULL,
  sha256 char(64) NOT NULL,
  mime_type text NOT NULL,
  byte_size bigint NOT NULL CHECK (byte_size >= 0),
  duration_ms bigint CHECK (duration_ms IS NULL OR duration_ms > 0),
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(video_id, manifest_version_id, kind, sha256)
);

CREATE TABLE IF NOT EXISTS cadas_video.approvals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  video_id uuid NOT NULL REFERENCES cadas_video.videos(id),
  manifest_version_id uuid NOT NULL REFERENCES cadas_video.manifest_versions(id),
  artifact_id uuid REFERENCES cadas_video.artifacts(id),
  approval_type text NOT NULL CHECK (approval_type IN ('preview','academic','production','release')),
  decision text NOT NULL CHECK (decision IN ('approved','rejected','waived')),
  reviewer_id text NOT NULL,
  rationale text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS cadas_video.audit_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  video_id uuid REFERENCES cadas_video.videos(id),
  actor_id text NOT NULL,
  event_type text NOT NULL,
  entity_type text NOT NULL,
  entity_id text NOT NULL,
  details jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_videos_project_status ON cadas_video.videos(project_id, lifecycle_status);
CREATE INDEX IF NOT EXISTS idx_assets_video_kind ON cadas_video.assets(video_id, kind);
CREATE INDEX IF NOT EXISTS idx_validation_video_created ON cadas_video.validation_runs(video_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_render_queue ON cadas_video.render_jobs(status, created_at) WHERE status IN ('queued','failed');
CREATE INDEX IF NOT EXISTS idx_artifacts_video_kind ON cadas_video.artifacts(video_id, kind);
CREATE INDEX IF NOT EXISTS idx_audit_events_video_created ON cadas_video.audit_events(video_id, created_at DESC);
