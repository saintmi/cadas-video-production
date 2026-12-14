-- Expose an explicit terminal render failure rather than leaving a video stuck in rendering.
ALTER TABLE cadas_video.videos DROP CONSTRAINT IF EXISTS videos_lifecycle_status_check;
ALTER TABLE cadas_video.videos ADD CONSTRAINT videos_lifecycle_status_check CHECK (lifecycle_status IN (
  'draft','prepared','validating','validation_failed','preview_queued','preview_rendering',
  'preview_ready','preview_rejected','ready_for_full_render','render_queued','rendering',
  'render_failed','rendered','post_auditing','post_audit_failed','awaiting_approval',
  'approved','released','cancelled'
));

-- Secure worker identity and least-privilege execution for render queue operations.
-- Forward-only: do not edit migrations 0001-0007.

ALTER TABLE cadas_video.security_config
  ADD COLUMN IF NOT EXISTS worker_context_secret bytea
  CHECK (worker_context_secret IS NULL OR octet_length(worker_context_secret) >= 32);

DO $role$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'cadas_video_worker') THEN
    CREATE ROLE cadas_video_worker NOLOGIN NOBYPASSRLS;
  END IF;
END
$role$;
ALTER ROLE cadas_video_worker NOLOGIN NOBYPASSRLS;
DO $role$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'cadas_video_worker_fn') THEN
    CREATE ROLE cadas_video_worker_fn NOLOGIN BYPASSRLS;
  END IF;
END
$role$;
ALTER ROLE cadas_video_worker_fn NOLOGIN BYPASSRLS;
GRANT USAGE, CREATE ON SCHEMA cadas_video TO cadas_video_worker_fn;
GRANT SELECT ON cadas_video.security_config TO cadas_video_worker_fn;
GRANT SELECT, UPDATE ON cadas_video.render_jobs TO cadas_video_worker_fn;
GRANT SELECT, INSERT, UPDATE ON cadas_video.render_job_attempts TO cadas_video_worker_fn;
GRANT SELECT, UPDATE ON cadas_video.videos TO cadas_video_worker_fn;

CREATE OR REPLACE FUNCTION cadas_video.current_worker_id()
RETURNS text
LANGUAGE plpgsql STABLE SECURITY DEFINER
SET search_path = pg_catalog, cadas_video, public
SET row_security = off
AS $$
DECLARE
  v_payload text;
  v_signature text;
  v_secret bytea;
  v_expected text;
  v_claims jsonb;
  v_expires bigint;
  v_worker_id text;
BEGIN
  v_payload := current_setting('app.worker_context_payload', true);
  v_signature := current_setting('app.worker_context_signature', true);
  SELECT worker_context_secret INTO v_secret
  FROM cadas_video.security_config WHERE singleton = true;
  IF v_payload IS NULL OR v_signature IS NULL OR v_secret IS NULL THEN RETURN NULL; END IF;
  v_expected := encode(public.hmac(convert_to(v_payload, 'UTF8'), v_secret, 'sha256'), 'hex');
  IF v_expected <> v_signature THEN RETURN NULL; END IF;
  v_claims := v_payload::jsonb;
  v_expires := (v_claims->>'expiresAt')::bigint;
  v_worker_id := v_claims->>'workerId';
  IF v_claims->>'audience' <> 'cadas-video-worker'
     OR v_worker_id IS NULL OR length(trim(v_worker_id)) = 0
     OR v_expires IS NULL OR v_expires <= extract(epoch FROM clock_timestamp())::bigint
     OR v_expires > extract(epoch FROM clock_timestamp())::bigint + 120 THEN
    RETURN NULL;
  END IF;
  RETURN v_worker_id;
EXCEPTION WHEN OTHERS THEN
  RETURN NULL;
END;
$$;

-- Queue functions execute with their owner privileges, but only a signed worker
-- context matching the claimed worker id can call them.
ALTER FUNCTION cadas_video.claim_render_job(text, integer) SECURITY DEFINER;
ALTER FUNCTION cadas_video.claim_render_job(text, integer) SET search_path = pg_catalog, cadas_video, public;
ALTER FUNCTION cadas_video.claim_render_job(text, integer) SET row_security = off;
ALTER FUNCTION cadas_video.heartbeat_render_job(uuid, text, integer) SECURITY DEFINER;
ALTER FUNCTION cadas_video.heartbeat_render_job(uuid, text, integer) SET search_path = pg_catalog, cadas_video, public;
ALTER FUNCTION cadas_video.heartbeat_render_job(uuid, text, integer) SET row_security = off;
ALTER FUNCTION cadas_video.finish_render_job(uuid, text, boolean, jsonb, integer) SECURITY DEFINER;
ALTER FUNCTION cadas_video.finish_render_job(uuid, text, boolean, jsonb, integer) SET search_path = pg_catalog, cadas_video, public;
ALTER FUNCTION cadas_video.finish_render_job(uuid, text, boolean, jsonb, integer) SET row_security = off;

CREATE OR REPLACE FUNCTION cadas_video.claim_render_job(
  p_worker_id text,
  p_lease_seconds integer DEFAULT 120
)
RETURNS SETOF cadas_video.render_jobs
LANGUAGE plpgsql SECURITY DEFINER
SET search_path = pg_catalog, cadas_video, public
SET row_security = off
AS $$
DECLARE v_job cadas_video.render_jobs%ROWTYPE;
BEGIN
  IF cadas_video.current_worker_id() IS DISTINCT FROM p_worker_id THEN
    RAISE EXCEPTION 'authenticated worker identity required';
  END IF;
  IF p_lease_seconds < 10 OR p_lease_seconds > 3600 THEN
    RAISE EXCEPTION 'lease_seconds must be between 10 and 3600';
  END IF;
  UPDATE cadas_video.render_jobs
  SET status='dead_letter', worker_id=NULL, lease_expires_at=NULL,
      heartbeat_at=now(), finished_at=now()
  WHERE attempt >= max_attempts
    AND ((status IN ('queued','failed') AND available_at <= now())
      OR (status IN ('leased','running') AND lease_expires_at <= now()));
  WITH candidate AS (
    SELECT id FROM cadas_video.render_jobs
    WHERE attempt < max_attempts
      AND ((status IN ('queued','failed') AND available_at <= now())
        OR (status IN ('leased','running') AND lease_expires_at <= now()))
    ORDER BY priority ASC, available_at ASC, created_at ASC
    FOR UPDATE SKIP LOCKED LIMIT 1
  )
  UPDATE cadas_video.render_jobs AS job
  SET status='leased', worker_id=p_worker_id,
      lease_expires_at=now()+make_interval(secs=>p_lease_seconds),
      heartbeat_at=now(), attempt=job.attempt+1,
      started_at=COALESCE(job.started_at,now()), error=NULL
  FROM candidate WHERE job.id=candidate.id
  RETURNING job.* INTO v_job;
  IF NOT FOUND THEN RETURN; END IF;
  UPDATE cadas_video.videos
  SET lifecycle_status = CASE
    WHEN v_job.job_type IN ('scene_preview','sequence_preview') THEN 'preview_rendering'
    WHEN v_job.job_type = 'full_render' THEN 'rendering'
    WHEN v_job.job_type = 'post_render_audit' THEN 'post_auditing'
    ELSE lifecycle_status END,
    updated_at = now()
  WHERE id = v_job.video_id;
  UPDATE cadas_video.render_job_attempts
  SET status='lease_expired', finished_at=now()
  WHERE render_job_id=v_job.id AND status IN ('claimed','running')
    AND attempt_number < v_job.attempt;
  INSERT INTO cadas_video.render_job_attempts(render_job_id,attempt_number,worker_id,status,heartbeat_at)
  VALUES(v_job.id,v_job.attempt,p_worker_id,'claimed',now());
  RETURN NEXT v_job;
END;
$$;

CREATE OR REPLACE FUNCTION cadas_video.heartbeat_render_job(
  p_job_id uuid, p_worker_id text, p_lease_seconds integer DEFAULT 120
)
RETURNS boolean
LANGUAGE plpgsql SECURITY DEFINER
SET search_path = pg_catalog, cadas_video, public
SET row_security = off
AS $$
DECLARE v_updated_id uuid;
BEGIN
  IF cadas_video.current_worker_id() IS DISTINCT FROM p_worker_id THEN
    RAISE EXCEPTION 'authenticated worker identity required';
  END IF;
  IF p_lease_seconds < 10 OR p_lease_seconds > 3600 THEN
    RAISE EXCEPTION 'lease_seconds must be between 10 and 3600';
  END IF;
  UPDATE cadas_video.render_jobs
  SET status='running', heartbeat_at=now(),
      lease_expires_at=now()+make_interval(secs=>p_lease_seconds)
  WHERE id=p_job_id AND worker_id=p_worker_id
    AND status IN ('leased','running') AND lease_expires_at>now()
  RETURNING id INTO v_updated_id;
  IF v_updated_id IS NULL THEN RETURN false; END IF;
  UPDATE cadas_video.render_job_attempts
  SET status='running', heartbeat_at=now()
  WHERE render_job_id=p_job_id AND worker_id=p_worker_id
    AND status IN ('claimed','running');
  RETURN true;
END;
$$;

CREATE OR REPLACE FUNCTION cadas_video.finish_render_job(
  p_job_id uuid, p_worker_id text, p_succeeded boolean,
  p_error jsonb DEFAULT NULL, p_retry_delay_seconds integer DEFAULT 30
)
RETURNS text
LANGUAGE plpgsql SECURITY DEFINER
SET search_path = pg_catalog, cadas_video, public
SET row_security = off
AS $$
DECLARE v_job cadas_video.render_jobs%ROWTYPE; v_status text;
BEGIN
  IF cadas_video.current_worker_id() IS DISTINCT FROM p_worker_id THEN
    RAISE EXCEPTION 'authenticated worker identity required';
  END IF;
  IF p_retry_delay_seconds < 0 OR p_retry_delay_seconds > 86400 THEN
    RAISE EXCEPTION 'retry_delay_seconds must be between 0 and 86400';
  END IF;
  SELECT * INTO v_job FROM cadas_video.render_jobs
  WHERE id=p_job_id AND worker_id=p_worker_id
    AND status IN ('leased','running') AND lease_expires_at>now()
  FOR UPDATE;
  IF NOT FOUND THEN RETURN 'lease_lost'; END IF;
  IF p_succeeded THEN v_status:='succeeded';
  ELSIF v_job.attempt>=v_job.max_attempts THEN v_status:='dead_letter';
  ELSE v_status:='failed'; END IF;
  UPDATE cadas_video.render_jobs
  SET status=v_status,
      error=CASE WHEN p_succeeded THEN NULL ELSE COALESCE(p_error,'{}'::jsonb) END,
      available_at=CASE WHEN v_status='failed'
        THEN now()+make_interval(secs=>p_retry_delay_seconds) ELSE available_at END,
      worker_id=NULL, lease_expires_at=NULL, heartbeat_at=now(),
      finished_at=CASE WHEN v_status IN ('succeeded','dead_letter') THEN now() ELSE NULL END
  WHERE id=p_job_id;
  UPDATE cadas_video.videos
  SET lifecycle_status = CASE
    WHEN p_succeeded AND v_job.job_type IN ('scene_preview','sequence_preview') THEN 'preview_ready'
    WHEN p_succeeded AND v_job.job_type = 'full_render' THEN 'rendered'
    WHEN NOT p_succeeded AND v_status = 'failed' AND v_job.job_type IN ('scene_preview','sequence_preview') THEN 'preview_queued'
    WHEN NOT p_succeeded AND v_status = 'failed' AND v_job.job_type = 'full_render' THEN 'render_queued'
    WHEN NOT p_succeeded AND v_status = 'dead_letter' THEN 'render_failed'
    ELSE lifecycle_status END,
    updated_at = now()
  WHERE id = v_job.video_id;
  UPDATE cadas_video.render_job_attempts
  SET status=CASE WHEN p_succeeded THEN 'succeeded' ELSE 'failed' END,
      finished_at=now(),
      error=CASE WHEN p_succeeded THEN NULL ELSE COALESCE(p_error,'{}'::jsonb) END
  WHERE render_job_id=p_job_id AND worker_id=p_worker_id
    AND status IN ('claimed','running');
  RETURN v_status;
END;
$$;

CREATE OR REPLACE FUNCTION cadas_video.worker_owns_live_job(
  p_job_id uuid, p_video_id uuid, p_manifest_version_id uuid
)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER
SET search_path = pg_catalog, cadas_video
SET row_security = off
AS $worker_fn$
  SELECT EXISTS (
    SELECT 1 FROM cadas_video.render_jobs job
    WHERE job.id=p_job_id
      AND job.video_id=p_video_id
      AND job.manifest_version_id=p_manifest_version_id
      AND job.worker_id=cadas_video.current_worker_id()
      AND job.status IN ('leased','running')
      AND job.lease_expires_at>now()
  )
$worker_fn$;

CREATE OR REPLACE FUNCTION cadas_video.can_read_render_job(p_video_id uuid)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER
SET search_path = pg_catalog, cadas_video
SET row_security = off
AS $job_read$
  SELECT EXISTS (
    SELECT 1 FROM cadas_video.videos v
    WHERE v.id = p_video_id
      AND cadas_video.has_project_role(v.project_id, ARRAY['producer','administrator','academic_reviewer','production_reviewer'])
  )
$job_read$;

ALTER FUNCTION cadas_video.current_worker_id() OWNER TO cadas_video_worker_fn;
ALTER FUNCTION cadas_video.can_read_render_job(uuid) OWNER TO cadas_video_worker_fn;
ALTER FUNCTION cadas_video.worker_owns_live_job(uuid, uuid, uuid) OWNER TO cadas_video_worker_fn;
ALTER FUNCTION cadas_video.claim_render_job(text, integer) OWNER TO cadas_video_worker_fn;
ALTER FUNCTION cadas_video.heartbeat_render_job(uuid, text, integer) OWNER TO cadas_video_worker_fn;
ALTER FUNCTION cadas_video.finish_render_job(uuid, text, boolean, jsonb, integer) OWNER TO cadas_video_worker_fn;
REVOKE CREATE ON SCHEMA cadas_video FROM cadas_video_worker_fn;

REVOKE ALL ON FUNCTION cadas_video.can_read_render_job(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION cadas_video.can_read_render_job(uuid) TO PUBLIC;
REVOKE ALL ON FUNCTION cadas_video.current_worker_id() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION cadas_video.current_worker_id() TO PUBLIC;
REVOKE ALL ON FUNCTION cadas_video.worker_owns_live_job(uuid, uuid, uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION cadas_video.worker_owns_live_job(uuid, uuid, uuid) TO PUBLIC;
REVOKE ALL ON FUNCTION cadas_video.claim_render_job(text, integer) FROM PUBLIC;
REVOKE ALL ON FUNCTION cadas_video.heartbeat_render_job(uuid, text, integer) FROM PUBLIC;
REVOKE ALL ON FUNCTION cadas_video.finish_render_job(uuid, text, boolean, jsonb, integer) FROM PUBLIC;
GRANT USAGE ON SCHEMA cadas_video TO cadas_video_worker;
GRANT EXECUTE ON FUNCTION cadas_video.current_worker_id() TO cadas_video_worker;
GRANT EXECUTE ON FUNCTION cadas_video.worker_owns_live_job(uuid, uuid, uuid) TO cadas_video_worker;
GRANT EXECUTE ON FUNCTION cadas_video.claim_render_job(text, integer) TO cadas_video_worker;
GRANT EXECUTE ON FUNCTION cadas_video.heartbeat_render_job(uuid, text, integer) TO cadas_video_worker;
GRANT EXECUTE ON FUNCTION cadas_video.finish_render_job(uuid, text, boolean, jsonb, integer) TO cadas_video_worker;
GRANT INSERT ON cadas_video.artifacts TO cadas_video_worker;
GRANT SELECT ON cadas_video.render_jobs TO cadas_video_worker;
GRANT SELECT ON cadas_video.videos TO cadas_video_worker;
GRANT SELECT ON cadas_video.manifest_versions TO cadas_video_worker;

DROP POLICY IF EXISTS videos_worker_read ON cadas_video.videos;
CREATE POLICY videos_worker_read ON cadas_video.videos FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM cadas_video.render_jobs job
    WHERE job.video_id = videos.id
      AND job.worker_id = cadas_video.current_worker_id()
      AND job.status IN ('leased','running')
      AND job.lease_expires_at > now()
  )
);

DROP POLICY IF EXISTS render_jobs_member_read ON cadas_video.render_jobs;
CREATE POLICY render_jobs_member_read ON cadas_video.render_jobs FOR SELECT
USING (cadas_video.can_read_render_job(video_id));

DROP POLICY IF EXISTS render_jobs_worker_read ON cadas_video.render_jobs;
CREATE POLICY render_jobs_worker_read ON cadas_video.render_jobs FOR SELECT
USING (
  worker_id = cadas_video.current_worker_id()
  AND status IN ('leased','running')
  AND lease_expires_at > now()
);

DROP POLICY IF EXISTS artifacts_worker_insert ON cadas_video.artifacts;
CREATE POLICY artifacts_worker_insert ON cadas_video.artifacts FOR INSERT
WITH CHECK (
  cadas_video.current_worker_id() IS NOT NULL
  AND render_job_id IS NOT NULL
  AND cadas_video.worker_owns_live_job(render_job_id, video_id, manifest_version_id)
);

COMMENT ON COLUMN cadas_video.security_config.worker_context_secret IS
  'Private HMAC key for short-lived signed worker identity claims; never grant runtime roles access.';
COMMENT ON FUNCTION cadas_video.current_worker_id() IS
  'Returns a worker id only for a valid, unexpired HMAC-signed transaction-local worker claim.';
