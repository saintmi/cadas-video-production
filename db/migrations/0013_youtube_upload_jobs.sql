-- Durable, owner-scoped YouTube upload attempts and immutable verified publications.
-- Apply only through the reviewed migration process after a target-environment backup.

CREATE TABLE IF NOT EXISTS cadas_video.youtube_upload_jobs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_user_id uuid NOT NULL REFERENCES cadas_video.users(id) ON DELETE CASCADE,
  channel_id text NOT NULL,
  chapter_code text NOT NULL CHECK (length(chapter_code) BETWEEN 2 AND 80),
  session_id text NOT NULL CHECK (length(session_id) BETWEEN 2 AND 160),
  source_video_sha256 char(64) NOT NULL CHECK (source_video_sha256 ~ '^[a-f0-9]{64}
  source_video_bytes bigint NOT NULL CHECK (source_video_bytes > 0),
  idempotency_key char(64) NOT NULL UNIQUE CHECK (idempotency_key ~ '^[a-f0-9]{64}
  metadata jsonb NOT NULL,
  privacy_status text NOT NULL CHECK (privacy_status IN ('private','unlisted','public')),
  upload_session_envelope text,
  acknowledged_bytes bigint NOT NULL DEFAULT 0 CHECK (acknowledged_bytes >= 0),
  video_id text UNIQUE,
  status text NOT NULL DEFAULT 'prepared' CHECK (status IN ('prepared','uploading','uploaded','processing','verified','failed')),
  failure_code text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  verified_at timestamptz,
  UNIQUE(owner_user_id,channel_id,source_video_sha256,chapter_code,session_id),
  CHECK (acknowledged_bytes <= source_video_bytes),
  CHECK ((status <> 'verified') OR (video_id IS NOT NULL AND verified_at IS NOT NULL))
);

CREATE INDEX IF NOT EXISTS idx_youtube_upload_jobs_owner_status
  ON cadas_video.youtube_upload_jobs(owner_user_id,status,updated_at DESC);

ALTER TABLE cadas_video.youtube_upload_jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE cadas_video.youtube_upload_jobs FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS youtube_upload_jobs_owner_select ON cadas_video.youtube_upload_jobs;
CREATE POLICY youtube_upload_jobs_owner_select ON cadas_video.youtube_upload_jobs
  FOR SELECT USING (owner_user_id = cadas_video.current_app_user_id());
DROP POLICY IF EXISTS youtube_upload_jobs_owner_insert ON cadas_video.youtube_upload_jobs;
CREATE POLICY youtube_upload_jobs_owner_insert ON cadas_video.youtube_upload_jobs
  FOR INSERT WITH CHECK (owner_user_id = cadas_video.current_app_user_id());
DROP POLICY IF EXISTS youtube_upload_jobs_owner_update ON cadas_video.youtube_upload_jobs;
CREATE POLICY youtube_upload_jobs_owner_update ON cadas_video.youtube_upload_jobs
  FOR UPDATE USING (owner_user_id = cadas_video.current_app_user_id())
  WITH CHECK (owner_user_id = cadas_video.current_app_user_id());

CREATE TABLE IF NOT EXISTS cadas_video.youtube_publications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  upload_job_id uuid NOT NULL UNIQUE REFERENCES cadas_video.youtube_upload_jobs(id),
  owner_user_id uuid NOT NULL REFERENCES cadas_video.users(id) ON DELETE CASCADE,
  channel_id text NOT NULL,
  chapter_code text NOT NULL,
  session_id text NOT NULL,
  source_video_sha256 char(64) NOT NULL,
  video_id text NOT NULL UNIQUE,
  watch_url text NOT NULL,
  embed_url text NOT NULL,
  privacy_status text NOT NULL CHECK (privacy_status IN ('private','unlisted','public')),
  processing_status text NOT NULL CHECK (processing_status = 'succeeded'),
  duration_seconds numeric(12,3) NOT NULL CHECK (duration_seconds > 0),
  thumbnail_status text NOT NULL CHECK (thumbnail_status = 'uploaded'),
  verification_evidence jsonb NOT NULL,
  verified_at timestamptz NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_youtube_publications_owner_chapter
  ON cadas_video.youtube_publications(owner_user_id,chapter_code,session_id);

ALTER TABLE cadas_video.youtube_publications ENABLE ROW LEVEL SECURITY;
ALTER TABLE cadas_video.youtube_publications FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS youtube_publications_owner_select ON cadas_video.youtube_publications;
CREATE POLICY youtube_publications_owner_select ON cadas_video.youtube_publications
  FOR SELECT USING (owner_user_id = cadas_video.current_app_user_id());
DROP POLICY IF EXISTS youtube_publications_owner_insert ON cadas_video.youtube_publications;
CREATE POLICY youtube_publications_owner_insert ON cadas_video.youtube_publications
  FOR INSERT WITH CHECK (
    owner_user_id = cadas_video.current_app_user_id()
    AND EXISTS (
      SELECT 1 FROM cadas_video.youtube_upload_jobs j
      WHERE j.id = youtube_publications.upload_job_id
        AND j.owner_user_id = youtube_publications.owner_user_id
        AND j.status = 'verified'
        AND j.video_id = youtube_publications.video_id
        AND j.channel_id = youtube_publications.channel_id
        AND j.source_video_sha256 = youtube_publications.source_video_sha256
        AND j.chapter_code = youtube_publications.chapter_code
        AND j.session_id = youtube_publications.session_id
    )
  );

CREATE OR REPLACE FUNCTION cadas_video.prevent_youtube_publication_mutation()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  RAISE EXCEPTION 'Verified YouTube publication records are immutable';
END;
$$;

DROP TRIGGER IF EXISTS youtube_publications_immutable ON cadas_video.youtube_publications;
CREATE TRIGGER youtube_publications_immutable
  BEFORE UPDATE OR DELETE ON cadas_video.youtube_publications
  FOR EACH ROW EXECUTE FUNCTION cadas_video.prevent_youtube_publication_mutation();

CREATE OR REPLACE FUNCTION cadas_video.guard_youtube_upload_job_identity()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  IF OLD.status = 'verified' THEN
    RAISE EXCEPTION 'Verified YouTube upload jobs are immutable';
  END IF;
  IF NEW.owner_user_id <> OLD.owner_user_id
    OR NEW.channel_id <> OLD.channel_id
    OR NEW.chapter_code <> OLD.chapter_code
    OR NEW.session_id <> OLD.session_id
    OR NEW.source_video_sha256 <> OLD.source_video_sha256
    OR NEW.source_video_bytes <> OLD.source_video_bytes
    OR NEW.idempotency_key <> OLD.idempotency_key
    OR NEW.privacy_status <> OLD.privacy_status THEN
    RAISE EXCEPTION 'YouTube upload job identity fields are immutable';
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS youtube_upload_jobs_identity_guard ON cadas_video.youtube_upload_jobs;
CREATE TRIGGER youtube_upload_jobs_identity_guard
  BEFORE UPDATE ON cadas_video.youtube_upload_jobs
  FOR EACH ROW EXECUTE FUNCTION cadas_video.guard_youtube_upload_job_identity();
),
  source_video_bytes bigint NOT NULL CHECK (source_video_bytes > 0),
  idempotency_key char(64) NOT NULL UNIQUE,
  metadata jsonb NOT NULL,
  privacy_status text NOT NULL CHECK (privacy_status IN ('private','unlisted','public')),
  upload_session_envelope text,
  acknowledged_bytes bigint NOT NULL DEFAULT 0 CHECK (acknowledged_bytes >= 0),
  video_id text UNIQUE,
  status text NOT NULL DEFAULT 'prepared' CHECK (status IN ('prepared','uploading','uploaded','processing','verified','failed')),
  failure_code text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  verified_at timestamptz,
  UNIQUE(owner_user_id,channel_id,source_video_sha256,chapter_code,session_id),
  CHECK (acknowledged_bytes <= source_video_bytes),
  CHECK ((status <> 'verified') OR (video_id IS NOT NULL AND verified_at IS NOT NULL))
);

CREATE INDEX IF NOT EXISTS idx_youtube_upload_jobs_owner_status
  ON cadas_video.youtube_upload_jobs(owner_user_id,status,updated_at DESC);

ALTER TABLE cadas_video.youtube_upload_jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE cadas_video.youtube_upload_jobs FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS youtube_upload_jobs_owner_select ON cadas_video.youtube_upload_jobs;
CREATE POLICY youtube_upload_jobs_owner_select ON cadas_video.youtube_upload_jobs
  FOR SELECT USING (owner_user_id = cadas_video.current_app_user_id());
DROP POLICY IF EXISTS youtube_upload_jobs_owner_insert ON cadas_video.youtube_upload_jobs;
CREATE POLICY youtube_upload_jobs_owner_insert ON cadas_video.youtube_upload_jobs
  FOR INSERT WITH CHECK (owner_user_id = cadas_video.current_app_user_id());
DROP POLICY IF EXISTS youtube_upload_jobs_owner_update ON cadas_video.youtube_upload_jobs;
CREATE POLICY youtube_upload_jobs_owner_update ON cadas_video.youtube_upload_jobs
  FOR UPDATE USING (owner_user_id = cadas_video.current_app_user_id())
  WITH CHECK (owner_user_id = cadas_video.current_app_user_id());

CREATE TABLE IF NOT EXISTS cadas_video.youtube_publications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  upload_job_id uuid NOT NULL UNIQUE REFERENCES cadas_video.youtube_upload_jobs(id),
  owner_user_id uuid NOT NULL REFERENCES cadas_video.users(id) ON DELETE CASCADE,
  channel_id text NOT NULL,
  chapter_code text NOT NULL,
  session_id text NOT NULL,
  source_video_sha256 char(64) NOT NULL,
  video_id text NOT NULL UNIQUE,
  watch_url text NOT NULL,
  embed_url text NOT NULL,
  privacy_status text NOT NULL CHECK (privacy_status IN ('private','unlisted','public')),
  processing_status text NOT NULL CHECK (processing_status = 'succeeded'),
  duration_seconds numeric(12,3) NOT NULL CHECK (duration_seconds > 0),
  thumbnail_status text NOT NULL CHECK (thumbnail_status = 'uploaded'),
  verification_evidence jsonb NOT NULL,
  verified_at timestamptz NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_youtube_publications_owner_chapter
  ON cadas_video.youtube_publications(owner_user_id,chapter_code,session_id);

ALTER TABLE cadas_video.youtube_publications ENABLE ROW LEVEL SECURITY;
ALTER TABLE cadas_video.youtube_publications FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS youtube_publications_owner_select ON cadas_video.youtube_publications;
CREATE POLICY youtube_publications_owner_select ON cadas_video.youtube_publications
  FOR SELECT USING (owner_user_id = cadas_video.current_app_user_id());
DROP POLICY IF EXISTS youtube_publications_owner_insert ON cadas_video.youtube_publications;
CREATE POLICY youtube_publications_owner_insert ON cadas_video.youtube_publications
  FOR INSERT WITH CHECK (
    owner_user_id = cadas_video.current_app_user_id()
    AND EXISTS (
      SELECT 1 FROM cadas_video.youtube_upload_jobs j
      WHERE j.id = upload_job_id
        AND j.owner_user_id = owner_user_id
        AND j.status = 'verified'
        AND j.video_id = video_id
        AND j.channel_id = channel_id
        AND j.source_video_sha256 = source_video_sha256
        AND j.chapter_code = chapter_code
        AND j.session_id = session_id
    )
  );

CREATE OR REPLACE FUNCTION cadas_video.prevent_youtube_publication_mutation()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  RAISE EXCEPTION 'Verified YouTube publication records are immutable';
END;
$$;

DROP TRIGGER IF EXISTS youtube_publications_immutable ON cadas_video.youtube_publications;
CREATE TRIGGER youtube_publications_immutable
  BEFORE UPDATE OR DELETE ON cadas_video.youtube_publications
  FOR EACH ROW EXECUTE FUNCTION cadas_video.prevent_youtube_publication_mutation();

CREATE OR REPLACE FUNCTION cadas_video.guard_youtube_upload_job_identity()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  IF OLD.status = 'verified' THEN
    RAISE EXCEPTION 'Verified YouTube upload jobs are immutable';
  END IF;
  IF NEW.owner_user_id <> OLD.owner_user_id
    OR NEW.channel_id <> OLD.channel_id
    OR NEW.chapter_code <> OLD.chapter_code
    OR NEW.session_id <> OLD.session_id
    OR NEW.source_video_sha256 <> OLD.source_video_sha256
    OR NEW.source_video_bytes <> OLD.source_video_bytes
    OR NEW.idempotency_key <> OLD.idempotency_key
    OR NEW.privacy_status <> OLD.privacy_status THEN
    RAISE EXCEPTION 'YouTube upload job identity fields are immutable';
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS youtube_upload_jobs_identity_guard ON cadas_video.youtube_upload_jobs;
CREATE TRIGGER youtube_upload_jobs_identity_guard
  BEFORE UPDATE ON cadas_video.youtube_upload_jobs
  FOR EACH ROW EXECUTE FUNCTION cadas_video.guard_youtube_upload_job_identity();
),
  metadata jsonb NOT NULL,
  privacy_status text NOT NULL CHECK (privacy_status IN ('private','unlisted','public')),
  upload_session_envelope text,
  acknowledged_bytes bigint NOT NULL DEFAULT 0 CHECK (acknowledged_bytes >= 0),
  video_id text UNIQUE,
  status text NOT NULL DEFAULT 'prepared' CHECK (status IN ('prepared','uploading','uploaded','processing','verified','failed')),
  failure_code text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  verified_at timestamptz,
  UNIQUE(owner_user_id,channel_id,source_video_sha256,chapter_code,session_id),
  CHECK (acknowledged_bytes <= source_video_bytes),
  CHECK ((status <> 'verified') OR (video_id IS NOT NULL AND verified_at IS NOT NULL))
);

CREATE INDEX IF NOT EXISTS idx_youtube_upload_jobs_owner_status
  ON cadas_video.youtube_upload_jobs(owner_user_id,status,updated_at DESC);

ALTER TABLE cadas_video.youtube_upload_jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE cadas_video.youtube_upload_jobs FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS youtube_upload_jobs_owner_select ON cadas_video.youtube_upload_jobs;
CREATE POLICY youtube_upload_jobs_owner_select ON cadas_video.youtube_upload_jobs
  FOR SELECT USING (owner_user_id = cadas_video.current_app_user_id());
DROP POLICY IF EXISTS youtube_upload_jobs_owner_insert ON cadas_video.youtube_upload_jobs;
CREATE POLICY youtube_upload_jobs_owner_insert ON cadas_video.youtube_upload_jobs
  FOR INSERT WITH CHECK (owner_user_id = cadas_video.current_app_user_id());
DROP POLICY IF EXISTS youtube_upload_jobs_owner_update ON cadas_video.youtube_upload_jobs;
CREATE POLICY youtube_upload_jobs_owner_update ON cadas_video.youtube_upload_jobs
  FOR UPDATE USING (owner_user_id = cadas_video.current_app_user_id())
  WITH CHECK (owner_user_id = cadas_video.current_app_user_id());

CREATE TABLE IF NOT EXISTS cadas_video.youtube_publications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  upload_job_id uuid NOT NULL UNIQUE REFERENCES cadas_video.youtube_upload_jobs(id),
  owner_user_id uuid NOT NULL REFERENCES cadas_video.users(id) ON DELETE CASCADE,
  channel_id text NOT NULL,
  chapter_code text NOT NULL,
  session_id text NOT NULL,
  source_video_sha256 char(64) NOT NULL,
  video_id text NOT NULL UNIQUE,
  watch_url text NOT NULL,
  embed_url text NOT NULL,
  privacy_status text NOT NULL CHECK (privacy_status IN ('private','unlisted','public')),
  processing_status text NOT NULL CHECK (processing_status = 'succeeded'),
  duration_seconds numeric(12,3) NOT NULL CHECK (duration_seconds > 0),
  thumbnail_status text NOT NULL CHECK (thumbnail_status = 'uploaded'),
  verification_evidence jsonb NOT NULL,
  verified_at timestamptz NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_youtube_publications_owner_chapter
  ON cadas_video.youtube_publications(owner_user_id,chapter_code,session_id);

ALTER TABLE cadas_video.youtube_publications ENABLE ROW LEVEL SECURITY;
ALTER TABLE cadas_video.youtube_publications FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS youtube_publications_owner_select ON cadas_video.youtube_publications;
CREATE POLICY youtube_publications_owner_select ON cadas_video.youtube_publications
  FOR SELECT USING (owner_user_id = cadas_video.current_app_user_id());
DROP POLICY IF EXISTS youtube_publications_owner_insert ON cadas_video.youtube_publications;
CREATE POLICY youtube_publications_owner_insert ON cadas_video.youtube_publications
  FOR INSERT WITH CHECK (
    owner_user_id = cadas_video.current_app_user_id()
    AND EXISTS (
      SELECT 1 FROM cadas_video.youtube_upload_jobs j
      WHERE j.id = upload_job_id
        AND j.owner_user_id = owner_user_id
        AND j.status = 'verified'
        AND j.video_id = video_id
        AND j.channel_id = channel_id
        AND j.source_video_sha256 = source_video_sha256
        AND j.chapter_code = chapter_code
        AND j.session_id = session_id
    )
  );

CREATE OR REPLACE FUNCTION cadas_video.prevent_youtube_publication_mutation()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  RAISE EXCEPTION 'Verified YouTube publication records are immutable';
END;
$$;

DROP TRIGGER IF EXISTS youtube_publications_immutable ON cadas_video.youtube_publications;
CREATE TRIGGER youtube_publications_immutable
  BEFORE UPDATE OR DELETE ON cadas_video.youtube_publications
  FOR EACH ROW EXECUTE FUNCTION cadas_video.prevent_youtube_publication_mutation();

CREATE OR REPLACE FUNCTION cadas_video.guard_youtube_upload_job_identity()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  IF OLD.status = 'verified' THEN
    RAISE EXCEPTION 'Verified YouTube upload jobs are immutable';
  END IF;
  IF NEW.owner_user_id <> OLD.owner_user_id
    OR NEW.channel_id <> OLD.channel_id
    OR NEW.chapter_code <> OLD.chapter_code
    OR NEW.session_id <> OLD.session_id
    OR NEW.source_video_sha256 <> OLD.source_video_sha256
    OR NEW.source_video_bytes <> OLD.source_video_bytes
    OR NEW.idempotency_key <> OLD.idempotency_key
    OR NEW.privacy_status <> OLD.privacy_status THEN
    RAISE EXCEPTION 'YouTube upload job identity fields are immutable';
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS youtube_upload_jobs_identity_guard ON cadas_video.youtube_upload_jobs;
CREATE TRIGGER youtube_upload_jobs_identity_guard
  BEFORE UPDATE ON cadas_video.youtube_upload_jobs
  FOR EACH ROW EXECUTE FUNCTION cadas_video.guard_youtube_upload_job_identity();
),
  source_video_bytes bigint NOT NULL CHECK (source_video_bytes > 0),
  idempotency_key char(64) NOT NULL UNIQUE,
  metadata jsonb NOT NULL,
  privacy_status text NOT NULL CHECK (privacy_status IN ('private','unlisted','public')),
  upload_session_envelope text,
  acknowledged_bytes bigint NOT NULL DEFAULT 0 CHECK (acknowledged_bytes >= 0),
  video_id text UNIQUE,
  status text NOT NULL DEFAULT 'prepared' CHECK (status IN ('prepared','uploading','uploaded','processing','verified','failed')),
  failure_code text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  verified_at timestamptz,
  UNIQUE(owner_user_id,channel_id,source_video_sha256,chapter_code,session_id),
  CHECK (acknowledged_bytes <= source_video_bytes),
  CHECK ((status <> 'verified') OR (video_id IS NOT NULL AND verified_at IS NOT NULL))
);

CREATE INDEX IF NOT EXISTS idx_youtube_upload_jobs_owner_status
  ON cadas_video.youtube_upload_jobs(owner_user_id,status,updated_at DESC);

ALTER TABLE cadas_video.youtube_upload_jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE cadas_video.youtube_upload_jobs FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS youtube_upload_jobs_owner_select ON cadas_video.youtube_upload_jobs;
CREATE POLICY youtube_upload_jobs_owner_select ON cadas_video.youtube_upload_jobs
  FOR SELECT USING (owner_user_id = cadas_video.current_app_user_id());
DROP POLICY IF EXISTS youtube_upload_jobs_owner_insert ON cadas_video.youtube_upload_jobs;
CREATE POLICY youtube_upload_jobs_owner_insert ON cadas_video.youtube_upload_jobs
  FOR INSERT WITH CHECK (owner_user_id = cadas_video.current_app_user_id());
DROP POLICY IF EXISTS youtube_upload_jobs_owner_update ON cadas_video.youtube_upload_jobs;
CREATE POLICY youtube_upload_jobs_owner_update ON cadas_video.youtube_upload_jobs
  FOR UPDATE USING (owner_user_id = cadas_video.current_app_user_id())
  WITH CHECK (owner_user_id = cadas_video.current_app_user_id());

CREATE TABLE IF NOT EXISTS cadas_video.youtube_publications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  upload_job_id uuid NOT NULL UNIQUE REFERENCES cadas_video.youtube_upload_jobs(id),
  owner_user_id uuid NOT NULL REFERENCES cadas_video.users(id) ON DELETE CASCADE,
  channel_id text NOT NULL,
  chapter_code text NOT NULL,
  session_id text NOT NULL,
  source_video_sha256 char(64) NOT NULL,
  video_id text NOT NULL UNIQUE,
  watch_url text NOT NULL,
  embed_url text NOT NULL,
  privacy_status text NOT NULL CHECK (privacy_status IN ('private','unlisted','public')),
  processing_status text NOT NULL CHECK (processing_status = 'succeeded'),
  duration_seconds numeric(12,3) NOT NULL CHECK (duration_seconds > 0),
  thumbnail_status text NOT NULL CHECK (thumbnail_status = 'uploaded'),
  verification_evidence jsonb NOT NULL,
  verified_at timestamptz NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_youtube_publications_owner_chapter
  ON cadas_video.youtube_publications(owner_user_id,chapter_code,session_id);

ALTER TABLE cadas_video.youtube_publications ENABLE ROW LEVEL SECURITY;
ALTER TABLE cadas_video.youtube_publications FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS youtube_publications_owner_select ON cadas_video.youtube_publications;
CREATE POLICY youtube_publications_owner_select ON cadas_video.youtube_publications
  FOR SELECT USING (owner_user_id = cadas_video.current_app_user_id());
DROP POLICY IF EXISTS youtube_publications_owner_insert ON cadas_video.youtube_publications;
CREATE POLICY youtube_publications_owner_insert ON cadas_video.youtube_publications
  FOR INSERT WITH CHECK (
    owner_user_id = cadas_video.current_app_user_id()
    AND EXISTS (
      SELECT 1 FROM cadas_video.youtube_upload_jobs j
      WHERE j.id = upload_job_id
        AND j.owner_user_id = owner_user_id
        AND j.status = 'verified'
        AND j.video_id = video_id
        AND j.channel_id = channel_id
        AND j.source_video_sha256 = source_video_sha256
        AND j.chapter_code = chapter_code
        AND j.session_id = session_id
    )
  );

CREATE OR REPLACE FUNCTION cadas_video.prevent_youtube_publication_mutation()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  RAISE EXCEPTION 'Verified YouTube publication records are immutable';
END;
$$;

DROP TRIGGER IF EXISTS youtube_publications_immutable ON cadas_video.youtube_publications;
CREATE TRIGGER youtube_publications_immutable
  BEFORE UPDATE OR DELETE ON cadas_video.youtube_publications
  FOR EACH ROW EXECUTE FUNCTION cadas_video.prevent_youtube_publication_mutation();

CREATE OR REPLACE FUNCTION cadas_video.guard_youtube_upload_job_identity()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  IF OLD.status = 'verified' THEN
    RAISE EXCEPTION 'Verified YouTube upload jobs are immutable';
  END IF;
  IF NEW.owner_user_id <> OLD.owner_user_id
    OR NEW.channel_id <> OLD.channel_id
    OR NEW.chapter_code <> OLD.chapter_code
    OR NEW.session_id <> OLD.session_id
    OR NEW.source_video_sha256 <> OLD.source_video_sha256
    OR NEW.source_video_bytes <> OLD.source_video_bytes
    OR NEW.idempotency_key <> OLD.idempotency_key
    OR NEW.privacy_status <> OLD.privacy_status THEN
    RAISE EXCEPTION 'YouTube upload job identity fields are immutable';
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS youtube_upload_jobs_identity_guard ON cadas_video.youtube_upload_jobs;
CREATE TRIGGER youtube_upload_jobs_identity_guard
  BEFORE UPDATE ON cadas_video.youtube_upload_jobs
  FOR EACH ROW EXECUTE FUNCTION cadas_video.guard_youtube_upload_job_identity();
