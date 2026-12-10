-- CADAS Video control-plane persistence extensions.
-- This migration is intentionally not auto-applied by CI. Apply only to a
-- separately provisioned CADAS Video database after backup and review.

CREATE TABLE IF NOT EXISTS cadas_video.users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  identity_issuer text NOT NULL,
  identity_subject text NOT NULL,
  email text,
  display_name text,
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active','disabled')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(identity_issuer, identity_subject)
);

CREATE TABLE IF NOT EXISTS cadas_video.project_members (
  project_id uuid NOT NULL REFERENCES cadas_video.projects(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES cadas_video.users(id) ON DELETE CASCADE,
  role text NOT NULL CHECK (role IN ('producer','academic_reviewer','production_reviewer','administrator','consumer')),
  granted_by uuid REFERENCES cadas_video.users(id),
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY(project_id, user_id, role)
);

CREATE INDEX IF NOT EXISTS idx_project_members_user ON cadas_video.project_members(user_id, project_id);

ALTER TABLE cadas_video.render_jobs
  ADD COLUMN IF NOT EXISTS available_at timestamptz NOT NULL DEFAULT now(),
  ADD COLUMN IF NOT EXISTS heartbeat_at timestamptz,
  ADD COLUMN IF NOT EXISTS max_attempts integer NOT NULL DEFAULT 5 CHECK (max_attempts BETWEEN 1 AND 20),
  ADD COLUMN IF NOT EXISTS priority integer NOT NULL DEFAULT 100 CHECK (priority BETWEEN 0 AND 1000);

CREATE TABLE IF NOT EXISTS cadas_video.render_job_attempts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  render_job_id uuid NOT NULL REFERENCES cadas_video.render_jobs(id) ON DELETE CASCADE,
  attempt_number integer NOT NULL CHECK (attempt_number > 0),
  worker_id text NOT NULL,
  status text NOT NULL CHECK (status IN ('claimed','running','succeeded','failed','lease_expired','cancelled')),
  started_at timestamptz NOT NULL DEFAULT now(),
  heartbeat_at timestamptz,
  finished_at timestamptz,
  error jsonb,
  UNIQUE(render_job_id, attempt_number)
);

CREATE INDEX IF NOT EXISTS idx_render_job_attempts_job ON cadas_video.render_job_attempts(render_job_id, attempt_number DESC);

CREATE TABLE IF NOT EXISTS cadas_video.worker_heartbeats (
  worker_id text PRIMARY KEY,
  worker_version text NOT NULL,
  capabilities jsonb NOT NULL DEFAULT '{}'::jsonb,
  status text NOT NULL DEFAULT 'ready' CHECK (status IN ('ready','busy','draining','offline')),
  last_seen_at timestamptz NOT NULL DEFAULT now(),
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb
);

CREATE TABLE IF NOT EXISTS cadas_video.outbox_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_type text NOT NULL,
  aggregate_type text NOT NULL,
  aggregate_id text NOT NULL,
  payload jsonb NOT NULL,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','publishing','published','failed')),
  attempts integer NOT NULL DEFAULT 0 CHECK (attempts >= 0),
  available_at timestamptz NOT NULL DEFAULT now(),
  locked_at timestamptz,
  locked_by text,
  published_at timestamptz,
  last_error jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_outbox_pending ON cadas_video.outbox_events(available_at, created_at)
  WHERE status IN ('pending','failed');

CREATE TABLE IF NOT EXISTS cadas_video.releases (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  video_id uuid NOT NULL REFERENCES cadas_video.videos(id),
  manifest_version_id uuid NOT NULL REFERENCES cadas_video.manifest_versions(id),
  artifact_id uuid NOT NULL REFERENCES cadas_video.artifacts(id),
  manifest_sha256 char(64) NOT NULL,
  artifact_sha256 char(64) NOT NULL,
  status text NOT NULL DEFAULT 'released' CHECK (status IN ('released','revoked')),
  package_manifest jsonb NOT NULL,
  released_by uuid NOT NULL REFERENCES cadas_video.users(id),
  released_at timestamptz NOT NULL DEFAULT now(),
  revoked_by uuid REFERENCES cadas_video.users(id),
  revoked_at timestamptz,
  revoke_reason text,
  UNIQUE(video_id, manifest_sha256, artifact_sha256)
);

CREATE INDEX IF NOT EXISTS idx_releases_video_status ON cadas_video.releases(video_id, status, released_at DESC);

CREATE UNIQUE INDEX IF NOT EXISTS idx_approval_single_decision_per_reviewer
  ON cadas_video.approvals(video_id, manifest_version_id, approval_type, reviewer_id, COALESCE(artifact_id, '00000000-0000-0000-0000-000000000000'::uuid));

COMMENT ON TABLE cadas_video.outbox_events IS
  'Transactional outbox: enqueue event in the same transaction as the state change; publisher retries pending/failed rows.';
COMMENT ON TABLE cadas_video.render_job_attempts IS
  'Durable attempt history for worker lease, retry, recovery, and incident audit.';
COMMENT ON TABLE cadas_video.releases IS
  'Immutable release records bound to exact manifest and artifact SHA-256 values.';
