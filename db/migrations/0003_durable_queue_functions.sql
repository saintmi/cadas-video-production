-- Durable PostgreSQL queue primitives. These functions are infrastructure only;
-- the application API/worker still needs to call them with authenticated identities.

CREATE OR REPLACE FUNCTION cadas_video.claim_render_job(
  p_worker_id text,
  p_lease_seconds integer DEFAULT 120
)
RETURNS SETOF cadas_video.render_jobs
LANGUAGE plpgsql
AS $$
DECLARE
  v_job cadas_video.render_jobs%ROWTYPE;
BEGIN
  IF p_worker_id IS NULL OR length(trim(p_worker_id)) = 0 THEN
    RAISE EXCEPTION 'worker_id is required';
  END IF;
  IF p_lease_seconds < 10 OR p_lease_seconds > 3600 THEN
    RAISE EXCEPTION 'lease_seconds must be between 10 and 3600';
  END IF;

  UPDATE cadas_video.render_jobs
  SET status = 'dead_letter',
      worker_id = NULL,
      lease_expires_at = NULL,
      heartbeat_at = now(),
      finished_at = now()
  WHERE attempt >= max_attempts
    AND (
      (status IN ('queued','failed') AND available_at <= now())
      OR (status IN ('leased','running') AND lease_expires_at <= now())
    );

  WITH candidate AS (
    SELECT id
    FROM cadas_video.render_jobs
    WHERE attempt < max_attempts
      AND (
        (status IN ('queued','failed') AND available_at <= now())
        OR (status IN ('leased','running') AND lease_expires_at <= now())
      )
    ORDER BY priority ASC, available_at ASC, created_at ASC
    FOR UPDATE SKIP LOCKED
    LIMIT 1
  )
  UPDATE cadas_video.render_jobs AS job
  SET status = 'leased',
      worker_id = p_worker_id,
      lease_expires_at = now() + make_interval(secs => p_lease_seconds),
      heartbeat_at = now(),
      attempt = job.attempt + 1,
      started_at = COALESCE(job.started_at, now()),
      error = NULL
  FROM candidate
  WHERE job.id = candidate.id
  RETURNING job.* INTO v_job;

  IF NOT FOUND THEN
    RETURN;
  END IF;

  UPDATE cadas_video.render_job_attempts
  SET status = 'lease_expired', finished_at = now()
  WHERE render_job_id = v_job.id
    AND status IN ('claimed','running')
    AND attempt_number < v_job.attempt;

  INSERT INTO cadas_video.render_job_attempts (
    render_job_id, attempt_number, worker_id, status, heartbeat_at
  ) VALUES (
    v_job.id, v_job.attempt, p_worker_id, 'claimed', now()
  );

  RETURN NEXT v_job;
END;
$$;

CREATE OR REPLACE FUNCTION cadas_video.heartbeat_render_job(
  p_job_id uuid,
  p_worker_id text,
  p_lease_seconds integer DEFAULT 120
)
RETURNS boolean
LANGUAGE plpgsql
AS $$
DECLARE
  v_updated_id uuid;
BEGIN
  IF p_lease_seconds < 10 OR p_lease_seconds > 3600 THEN
    RAISE EXCEPTION 'lease_seconds must be between 10 and 3600';
  END IF;

  UPDATE cadas_video.render_jobs
  SET status = 'running',
      heartbeat_at = now(),
      lease_expires_at = now() + make_interval(secs => p_lease_seconds)
  WHERE id = p_job_id
    AND worker_id = p_worker_id
    AND status IN ('leased','running')
    AND lease_expires_at > now()
  RETURNING id INTO v_updated_id;

  IF v_updated_id IS NULL THEN
    RETURN false;
  END IF;

  UPDATE cadas_video.render_job_attempts
  SET status = 'running', heartbeat_at = now()
  WHERE render_job_id = p_job_id
    AND worker_id = p_worker_id
    AND status IN ('claimed','running');

  RETURN true;
END;
$$;

CREATE OR REPLACE FUNCTION cadas_video.finish_render_job(
  p_job_id uuid,
  p_worker_id text,
  p_succeeded boolean,
  p_error jsonb DEFAULT NULL,
  p_retry_delay_seconds integer DEFAULT 30
)
RETURNS text
LANGUAGE plpgsql
AS $$
DECLARE
  v_job cadas_video.render_jobs%ROWTYPE;
  v_status text;
BEGIN
  IF p_retry_delay_seconds < 0 OR p_retry_delay_seconds > 86400 THEN
    RAISE EXCEPTION 'retry_delay_seconds must be between 0 and 86400';
  END IF;

  SELECT * INTO v_job
  FROM cadas_video.render_jobs
  WHERE id = p_job_id
    AND worker_id = p_worker_id
    AND status IN ('leased','running')
    AND lease_expires_at > now()
  FOR UPDATE;

  IF NOT FOUND THEN
    RETURN 'lease_lost';
  END IF;

  IF p_succeeded THEN
    v_status := 'succeeded';
  ELSIF v_job.attempt >= v_job.max_attempts THEN
    v_status := 'dead_letter';
  ELSE
    v_status := 'failed';
  END IF;

  UPDATE cadas_video.render_jobs
  SET status = v_status,
      error = CASE WHEN p_succeeded THEN NULL ELSE COALESCE(p_error, '{}'::jsonb) END,
      available_at = CASE WHEN v_status = 'failed'
        THEN now() + make_interval(secs => p_retry_delay_seconds)
        ELSE available_at END,
      worker_id = NULL,
      lease_expires_at = NULL,
      heartbeat_at = now(),
      finished_at = CASE WHEN v_status IN ('succeeded','dead_letter') THEN now() ELSE NULL END
  WHERE id = p_job_id;

  UPDATE cadas_video.render_job_attempts
  SET status = CASE WHEN p_succeeded THEN 'succeeded' ELSE 'failed' END,
      finished_at = now(),
      error = CASE WHEN p_succeeded THEN NULL ELSE COALESCE(p_error, '{}'::jsonb) END
  WHERE render_job_id = p_job_id
    AND worker_id = p_worker_id
    AND status IN ('claimed','running');

  RETURN v_status;
END;
$$;

COMMENT ON FUNCTION cadas_video.claim_render_job(text, integer) IS
  'Claims one available job atomically using FOR UPDATE SKIP LOCKED and a bounded lease.';
COMMENT ON FUNCTION cadas_video.heartbeat_render_job(uuid, text, integer) IS
  'Extends a live worker lease; returns false if ownership or lease has been lost.';
COMMENT ON FUNCTION cadas_video.finish_render_job(uuid, text, boolean, jsonb, integer) IS
  'Completes or retries a leased job and records the durable attempt outcome.';
