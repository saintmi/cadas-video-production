-- Dedicated durable queue for AI lesson authoring.
-- This is separate from render_jobs: AI jobs have provider usage, budget,
-- source/prompt fingerprints, private artifacts, and academic-review gates.
-- Forward-only migration. Never auto-apply to production without backup/review.

DO $role$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'cadas_video_ai_worker') THEN
    CREATE ROLE cadas_video_ai_worker NOLOGIN NOBYPASSRLS;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'cadas_video_ai_worker_fn') THEN
    CREATE ROLE cadas_video_ai_worker_fn NOLOGIN BYPASSRLS;
  END IF;
END
$role$;
ALTER ROLE cadas_video_ai_worker NOLOGIN NOBYPASSRLS;
ALTER ROLE cadas_video_ai_worker_fn NOLOGIN BYPASSRLS;


CREATE TABLE IF NOT EXISTS cadas_video.ai_authoring_pricing_policies (
  id text PRIMARY KEY CHECK (length(trim(id)) BETWEEN 3 AND 120),
  provider text NOT NULL CHECK (provider IN ('google_gemini')),
  model_id text NOT NULL CHECK (model_id ~ '^[A-Za-z0-9._-]{2,120}$'),
  input_usd_per_million_tokens numeric(14,8) NOT NULL CHECK (input_usd_per_million_tokens >= 0),
  output_usd_per_million_tokens numeric(14,8) NOT NULL CHECK (output_usd_per_million_tokens >= 0),
  effective_from timestamptz NOT NULL,
  effective_to timestamptz,
  approved_by uuid NOT NULL REFERENCES cadas_video.users(id),
  created_at timestamptz NOT NULL DEFAULT now(),
  CHECK (effective_to IS NULL OR effective_to > effective_from)
);

CREATE TABLE IF NOT EXISTS cadas_video.ai_authoring_jobs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES cadas_video.projects(id) ON DELETE CASCADE,
  chapter_code text NOT NULL CHECK (chapter_code ~ '^G(04|05|06R|07|08|09R)-M[0-9]{2}$'),
  session_id text NOT NULL CHECK (session_id ~ '^M[0-9]{2}-C[0-9]+-O[123]$'),
  source_fingerprint char(64) NOT NULL CHECK (source_fingerprint ~ '^[a-f0-9]{64}$'),
  prompt_sha256 char(64) NOT NULL CHECK (prompt_sha256 ~ '^[a-f0-9]{64}$'),
  provider text NOT NULL CHECK (provider IN ('google_gemini')),
  model_id text NOT NULL CHECK (model_id ~ '^[A-Za-z0-9._-]{2,120}$'),
  pricing_policy_id text NOT NULL REFERENCES cadas_video.ai_authoring_pricing_policies(id),
  idempotency_key text NOT NULL UNIQUE CHECK (length(idempotency_key) BETWEEN 16 AND 200),
  request_manifest jsonb NOT NULL CHECK (jsonb_typeof(request_manifest) = 'object'),
  result_manifest jsonb CHECK (result_manifest IS NULL OR jsonb_typeof(result_manifest) = 'object'),
  status text NOT NULL DEFAULT 'queued' CHECK (status IN (
    'queued','leased','running','succeeded','failed','cancelled',
    'dead_letter','blocked_budget','blocked_quota'
  )),
  priority integer NOT NULL DEFAULT 100 CHECK (priority BETWEEN 0 AND 1000),
  available_at timestamptz NOT NULL DEFAULT now(),
  attempt integer NOT NULL DEFAULT 0 CHECK (attempt >= 0),
  max_attempts integer NOT NULL DEFAULT 3 CHECK (max_attempts BETWEEN 1 AND 10),
  max_prompt_tokens integer NOT NULL DEFAULT 30000 CHECK (max_prompt_tokens BETWEEN 1 AND 200000),
  max_output_tokens integer NOT NULL DEFAULT 12000 CHECK (max_output_tokens BETWEEN 1 AND 100000),
  prompt_tokens_total bigint NOT NULL DEFAULT 0 CHECK (prompt_tokens_total >= 0),
  output_tokens_total bigint NOT NULL DEFAULT 0 CHECK (output_tokens_total >= 0),
  estimated_cost_total_usd numeric(18,10) NOT NULL DEFAULT 0 CHECK (estimated_cost_total_usd >= 0),
  budget_limit_usd numeric(18,10) NOT NULL CHECK (budget_limit_usd > 0),
  worker_id text,
  lease_expires_at timestamptz,
  heartbeat_at timestamptz,
  created_by uuid NOT NULL REFERENCES cadas_video.users(id),
  created_at timestamptz NOT NULL DEFAULT now(),
  started_at timestamptz,
  finished_at timestamptz,
  error jsonb,
  CHECK ((status IN ('leased','running')) = (worker_id IS NOT NULL AND lease_expires_at IS NOT NULL))
);

CREATE INDEX IF NOT EXISTS idx_ai_authoring_queue
  ON cadas_video.ai_authoring_jobs(priority, available_at, created_at)
  WHERE status IN ('queued','failed');
CREATE INDEX IF NOT EXISTS idx_ai_authoring_project_created
  ON cadas_video.ai_authoring_jobs(project_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_ai_authoring_source
  ON cadas_video.ai_authoring_jobs(chapter_code, session_id, source_fingerprint);

CREATE TABLE IF NOT EXISTS cadas_video.ai_authoring_job_attempts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  ai_authoring_job_id uuid NOT NULL REFERENCES cadas_video.ai_authoring_jobs(id) ON DELETE CASCADE,
  attempt_number integer NOT NULL CHECK (attempt_number > 0),
  worker_id text NOT NULL,
  pricing_policy_id text NOT NULL REFERENCES cadas_video.ai_authoring_pricing_policies(id),
  status text NOT NULL CHECK (status IN (
    'claimed','running','succeeded','failed','lease_expired','quota_blocked','budget_blocked'
  )),
  provider_response_id text,
  prompt_tokens bigint NOT NULL DEFAULT 0 CHECK (prompt_tokens >= 0),
  output_tokens bigint NOT NULL DEFAULT 0 CHECK (output_tokens >= 0),
  estimated_cost_usd numeric(18,10) NOT NULL DEFAULT 0 CHECK (estimated_cost_usd >= 0),
  started_at timestamptz NOT NULL DEFAULT now(),
  heartbeat_at timestamptz,
  finished_at timestamptz,
  error jsonb,
  UNIQUE(ai_authoring_job_id, attempt_number)
);
CREATE INDEX IF NOT EXISTS idx_ai_authoring_attempts_job
  ON cadas_video.ai_authoring_job_attempts(ai_authoring_job_id, attempt_number DESC);

CREATE TABLE IF NOT EXISTS cadas_video.ai_authoring_artifacts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  ai_authoring_job_id uuid NOT NULL REFERENCES cadas_video.ai_authoring_jobs(id) ON DELETE CASCADE,
  artifact_type text NOT NULL CHECK (artifact_type IN (
    'student_lesson','private_assessment','generation_manifest','html_candidate'
  )),
  storage_uri text NOT NULL CHECK (length(trim(storage_uri)) BETWEEN 1 AND 2048),
  sha256 char(64) NOT NULL CHECK (sha256 ~ '^[a-f0-9]{64}$'),
  mime_type text NOT NULL,
  byte_size bigint NOT NULL CHECK (byte_size >= 0),
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb CHECK (jsonb_typeof(metadata) = 'object'),
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(ai_authoring_job_id, artifact_type, sha256)
);
CREATE INDEX IF NOT EXISTS idx_ai_authoring_artifacts_job
  ON cadas_video.ai_authoring_artifacts(ai_authoring_job_id, artifact_type);

-- Application readers can inspect jobs and provenance, but private artifact URIs
-- are visible only to producer/admin/academic-reviewer roles.
ALTER TABLE cadas_video.ai_authoring_jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE cadas_video.ai_authoring_jobs FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS ai_authoring_jobs_member_read ON cadas_video.ai_authoring_jobs;
CREATE POLICY ai_authoring_jobs_member_read ON cadas_video.ai_authoring_jobs FOR SELECT
USING (cadas_video.has_project_role(project_id, ARRAY['producer','administrator','academic_reviewer']));
DROP POLICY IF EXISTS ai_authoring_jobs_worker_read ON cadas_video.ai_authoring_jobs;
CREATE POLICY ai_authoring_jobs_worker_read ON cadas_video.ai_authoring_jobs FOR SELECT
USING (
  worker_id = cadas_video.current_ai_worker_id()
  AND status IN ('leased','running')
  AND lease_expires_at > now()
);

ALTER TABLE cadas_video.ai_authoring_job_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE cadas_video.ai_authoring_job_attempts FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS ai_authoring_attempts_member_read ON cadas_video.ai_authoring_job_attempts;
CREATE POLICY ai_authoring_attempts_member_read ON cadas_video.ai_authoring_job_attempts FOR SELECT
USING (EXISTS (
  SELECT 1 FROM cadas_video.ai_authoring_jobs job
  WHERE job.id = ai_authoring_job_id
    AND cadas_video.has_project_role(job.project_id, ARRAY['producer','administrator','academic_reviewer'])
));
DROP POLICY IF EXISTS ai_authoring_attempts_worker_read ON cadas_video.ai_authoring_job_attempts;
CREATE POLICY ai_authoring_attempts_worker_read ON cadas_video.ai_authoring_job_attempts FOR SELECT
USING (EXISTS (
  SELECT 1 FROM cadas_video.ai_authoring_jobs job
  WHERE job.id = ai_authoring_job_id
    AND job.worker_id = cadas_video.current_ai_worker_id()
    AND job.status IN ('leased','running')
    AND job.lease_expires_at > now()
));

ALTER TABLE cadas_video.ai_authoring_artifacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE cadas_video.ai_authoring_artifacts FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS ai_authoring_artifacts_reviewer_read ON cadas_video.ai_authoring_artifacts;
CREATE POLICY ai_authoring_artifacts_reviewer_read ON cadas_video.ai_authoring_artifacts FOR SELECT
USING (EXISTS (
  SELECT 1 FROM cadas_video.ai_authoring_jobs job
  WHERE job.id = ai_authoring_job_id
    AND cadas_video.has_project_role(job.project_id, ARRAY['producer','administrator','academic_reviewer'])
));
DROP POLICY IF EXISTS ai_authoring_artifacts_worker_read ON cadas_video.ai_authoring_artifacts;
CREATE POLICY ai_authoring_artifacts_worker_read ON cadas_video.ai_authoring_artifacts FOR SELECT
USING (EXISTS (
  SELECT 1 FROM cadas_video.ai_authoring_jobs job
  WHERE job.id = ai_authoring_job_id
    AND job.worker_id = cadas_video.current_ai_worker_id()
    AND job.status IN ('leased','running')
    AND job.lease_expires_at > now()
));
DROP POLICY IF EXISTS ai_authoring_artifacts_worker_insert ON cadas_video.ai_authoring_artifacts;
CREATE POLICY ai_authoring_artifacts_worker_insert ON cadas_video.ai_authoring_artifacts FOR INSERT
WITH CHECK (cadas_video.ai_worker_owns_live_job(ai_authoring_job_id));

GRANT USAGE ON SCHEMA cadas_video TO cadas_video_ai_worker;
GRANT SELECT ON cadas_video.ai_authoring_jobs TO cadas_video_ai_worker;
GRANT SELECT ON cadas_video.ai_authoring_job_attempts TO cadas_video_ai_worker;
GRANT SELECT, INSERT ON cadas_video.ai_authoring_artifacts TO cadas_video_ai_worker;

GRANT USAGE, CREATE ON SCHEMA cadas_video TO cadas_video_ai_worker_fn;
GRANT SELECT ON cadas_video.security_config TO cadas_video_ai_worker_fn;
GRANT SELECT ON cadas_video.projects, cadas_video.project_members, cadas_video.users TO cadas_video_ai_worker_fn;
GRANT SELECT, INSERT, UPDATE ON cadas_video.ai_authoring_jobs TO cadas_video_ai_worker_fn;
GRANT SELECT, INSERT, UPDATE ON cadas_video.ai_authoring_job_attempts TO cadas_video_ai_worker_fn;
GRANT SELECT, INSERT ON cadas_video.ai_authoring_artifacts TO cadas_video_ai_worker_fn;

CREATE OR REPLACE FUNCTION cadas_video.current_ai_worker_id()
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
  IF v_claims->>'audience' <> 'cadas-video-ai-worker'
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

CREATE OR REPLACE FUNCTION cadas_video.ai_worker_owns_live_job(p_job_id uuid)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER
SET search_path = pg_catalog, cadas_video
SET row_security = off
AS $fn$
  SELECT EXISTS (
    SELECT 1 FROM cadas_video.ai_authoring_jobs job
    WHERE job.id = p_job_id
      AND job.worker_id = cadas_video.current_ai_worker_id()
      AND job.status IN ('leased','running')
      AND job.lease_expires_at > now()
  )
$fn$;


CREATE OR REPLACE FUNCTION cadas_video.register_ai_authoring_pricing_policy(
  p_policy_id text,
  p_provider text,
  p_model_id text,
  p_input_usd_per_million_tokens numeric,
  p_output_usd_per_million_tokens numeric,
  p_effective_from timestamptz,
  p_effective_to timestamptz DEFAULT NULL
)
RETURNS SETOF cadas_video.ai_authoring_pricing_policies
LANGUAGE plpgsql SECURITY DEFINER
SET search_path = pg_catalog, cadas_video
SET row_security = off
AS $
DECLARE v_user_id uuid; v_policy cadas_video.ai_authoring_pricing_policies%ROWTYPE;
BEGIN
  v_user_id := cadas_video.current_app_user_id();
  IF v_user_id IS NULL OR NOT cadas_video.current_platform_admin() THEN
    RAISE EXCEPTION 'platform administrator identity required to register provider pricing';
  END IF;
  IF p_policy_id IS NULL OR length(trim(p_policy_id)) NOT BETWEEN 3 AND 120
     OR p_provider <> 'google_gemini'
     OR p_model_id IS NULL OR p_model_id !~ '^[A-Za-z0-9._-]{2,120}
  p_project_id uuid,
  p_chapter_code text,
  p_session_id text,
  p_source_fingerprint text,
  p_prompt_sha256 text,
  p_provider text,
  p_model_id text,
  p_pricing_policy_id text,
  p_idempotency_key text,
  p_request_manifest jsonb,
  p_budget_limit_usd numeric,
  p_max_prompt_tokens integer DEFAULT 30000,
  p_max_output_tokens integer DEFAULT 12000,
  p_max_attempts integer DEFAULT 3,
  p_priority integer DEFAULT 100
)
RETURNS SETOF cadas_video.ai_authoring_jobs
LANGUAGE plpgsql SECURITY DEFINER
SET search_path = pg_catalog, cadas_video
SET row_security = off
AS $$
DECLARE
  v_user_id uuid;
  v_project_status text;
  v_policy cadas_video.ai_authoring_pricing_policies%ROWTYPE;
  v_existing cadas_video.ai_authoring_jobs%ROWTYPE;
BEGIN
  v_user_id := cadas_video.current_app_user_id();
  IF v_user_id IS NULL OR NOT cadas_video.has_project_role(p_project_id, ARRAY['producer','administrator']) THEN
    RAISE EXCEPTION 'producer or administrator project identity required';
  END IF;
  SELECT status INTO v_project_status FROM cadas_video.projects WHERE id = p_project_id;
  IF v_project_status IS DISTINCT FROM 'active' THEN RAISE EXCEPTION 'active project required'; END IF;
  SELECT * INTO v_policy FROM cadas_video.ai_authoring_pricing_policies
  WHERE id = p_pricing_policy_id AND provider = p_provider AND model_id = p_model_id
    AND effective_from <= now() AND (effective_to IS NULL OR effective_to > now());
  IF NOT FOUND THEN RAISE EXCEPTION 'active, approved provider pricing policy required for this model'; END IF;

  IF p_chapter_code !~ '^G(04|05|06R|07|08|09R)-M[0-9]{2}$'
     OR p_session_id !~ '^M[0-9]{2}-C[0-9]+-O[123]$'
     OR p_source_fingerprint !~ '^[a-f0-9]{64}$'
     OR p_prompt_sha256 !~ '^[a-f0-9]{64}$'
     OR p_provider <> 'google_gemini'
     OR p_model_id !~ '^[A-Za-z0-9._-]{2,120}$'
     OR p_pricing_policy_id IS NULL OR length(trim(p_pricing_policy_id)) NOT BETWEEN 3 AND 120
     OR p_idempotency_key IS NULL OR length(p_idempotency_key) NOT BETWEEN 16 AND 200
     OR p_request_manifest IS NULL OR jsonb_typeof(p_request_manifest) <> 'object'
     OR p_budget_limit_usd IS NULL OR p_budget_limit_usd <= 0
     OR p_max_prompt_tokens NOT BETWEEN 1 AND 200000
     OR p_max_output_tokens NOT BETWEEN 1 AND 100000
     OR p_max_attempts NOT BETWEEN 1 AND 10
     OR p_priority NOT BETWEEN 0 AND 1000 THEN
    RAISE EXCEPTION 'invalid AI authoring job request or budget policy';
  END IF;

  INSERT INTO cadas_video.ai_authoring_jobs (
    project_id, chapter_code, session_id, source_fingerprint, prompt_sha256,
    provider, model_id, pricing_policy_id, idempotency_key, request_manifest,
    budget_limit_usd, max_prompt_tokens, max_output_tokens, max_attempts,
    priority, created_by
  ) VALUES (
    p_project_id, p_chapter_code, p_session_id, p_source_fingerprint, p_prompt_sha256,
    p_provider, p_model_id, p_pricing_policy_id, p_idempotency_key, p_request_manifest,
    p_budget_limit_usd, p_max_prompt_tokens, p_max_output_tokens, p_max_attempts,
    p_priority, v_user_id
  ) ON CONFLICT (idempotency_key) DO NOTHING;

  SELECT * INTO v_existing FROM cadas_video.ai_authoring_jobs WHERE idempotency_key = p_idempotency_key;
  IF NOT FOUND THEN RAISE EXCEPTION 'AI authoring enqueue failed'; END IF;
  IF v_existing.project_id <> p_project_id
     OR v_existing.chapter_code <> p_chapter_code
     OR v_existing.session_id <> p_session_id
     OR v_existing.source_fingerprint <> p_source_fingerprint
     OR v_existing.prompt_sha256 <> p_prompt_sha256
     OR v_existing.provider <> p_provider
     OR v_existing.model_id <> p_model_id
     OR v_existing.pricing_policy_id <> p_pricing_policy_id
     OR v_existing.budget_limit_usd <> p_budget_limit_usd
     OR v_existing.request_manifest <> p_request_manifest THEN
    RAISE EXCEPTION 'idempotency key already belongs to a different AI authoring request';
  END IF;
  RETURN NEXT v_existing;
END;
$$;

CREATE OR REPLACE FUNCTION cadas_video.claim_ai_authoring_job(
  p_worker_id text,
  p_lease_seconds integer DEFAULT 120
)
RETURNS SETOF cadas_video.ai_authoring_jobs
LANGUAGE plpgsql SECURITY DEFINER
SET search_path = pg_catalog, cadas_video, public
SET row_security = off
AS $$
DECLARE v_job cadas_video.ai_authoring_jobs%ROWTYPE;
BEGIN
  IF cadas_video.current_ai_worker_id() IS DISTINCT FROM p_worker_id THEN
    RAISE EXCEPTION 'authenticated AI worker identity required';
  END IF;
  IF p_lease_seconds < 10 OR p_lease_seconds > 3600 THEN
    RAISE EXCEPTION 'lease_seconds must be between 10 and 3600';
  END IF;

  UPDATE cadas_video.ai_authoring_jobs
  SET status = 'dead_letter', worker_id = NULL, lease_expires_at = NULL,
      heartbeat_at = now(), finished_at = now()
  WHERE attempt >= max_attempts
    AND ((status IN ('queued','failed') AND available_at <= now())
      OR (status IN ('leased','running') AND lease_expires_at <= now()));

  UPDATE cadas_video.ai_authoring_jobs
  SET status = 'blocked_budget', worker_id = NULL, lease_expires_at = NULL,
      heartbeat_at = now(), finished_at = now(),
      error = jsonb_build_object('code','AI_BUDGET_EXHAUSTED','message','Accumulated estimated cost reached the job budget.')
  WHERE estimated_cost_total_usd >= budget_limit_usd
    AND status IN ('queued','failed')
    AND available_at <= now();

  WITH candidate AS (
    SELECT id FROM cadas_video.ai_authoring_jobs
    WHERE attempt < max_attempts
      AND estimated_cost_total_usd < budget_limit_usd
      AND ((status IN ('queued','failed') AND available_at <= now())
        OR (status IN ('leased','running') AND lease_expires_at <= now()))
    ORDER BY priority ASC, available_at ASC, created_at ASC
    FOR UPDATE SKIP LOCKED LIMIT 1
  )
  UPDATE cadas_video.ai_authoring_jobs AS job
  SET status = 'leased', worker_id = p_worker_id,
      lease_expires_at = now() + make_interval(secs => p_lease_seconds),
      heartbeat_at = now(), attempt = job.attempt + 1,
      started_at = COALESCE(job.started_at, now()), error = NULL
  FROM candidate WHERE job.id = candidate.id
  RETURNING job.* INTO v_job;
  IF NOT FOUND THEN RETURN; END IF;

  UPDATE cadas_video.ai_authoring_job_attempts
  SET status = 'lease_expired', finished_at = now()
  WHERE ai_authoring_job_id = v_job.id
    AND status IN ('claimed','running')
    AND attempt_number < v_job.attempt;

  INSERT INTO cadas_video.ai_authoring_job_attempts (
    ai_authoring_job_id, attempt_number, worker_id, pricing_policy_id, status, heartbeat_at
  ) VALUES (v_job.id, v_job.attempt, p_worker_id, v_job.pricing_policy_id, 'claimed', now());

  RETURN NEXT v_job;
END;
$$;

CREATE OR REPLACE FUNCTION cadas_video.heartbeat_ai_authoring_job(
  p_job_id uuid,
  p_worker_id text,
  p_lease_seconds integer DEFAULT 120
)
RETURNS boolean
LANGUAGE plpgsql SECURITY DEFINER
SET search_path = pg_catalog, cadas_video, public
SET row_security = off
AS $$
DECLARE v_updated_id uuid;
BEGIN
  IF cadas_video.current_ai_worker_id() IS DISTINCT FROM p_worker_id THEN
    RAISE EXCEPTION 'authenticated AI worker identity required';
  END IF;
  IF p_lease_seconds < 10 OR p_lease_seconds > 3600 THEN
    RAISE EXCEPTION 'lease_seconds must be between 10 and 3600';
  END IF;
  UPDATE cadas_video.ai_authoring_jobs
  SET status = 'running', heartbeat_at = now(),
      lease_expires_at = now() + make_interval(secs => p_lease_seconds)
  WHERE id = p_job_id AND worker_id = p_worker_id
    AND status IN ('leased','running') AND lease_expires_at > now()
  RETURNING id INTO v_updated_id;
  IF v_updated_id IS NULL THEN RETURN false; END IF;
  UPDATE cadas_video.ai_authoring_job_attempts
  SET status = 'running', heartbeat_at = now()
  WHERE ai_authoring_job_id = p_job_id AND worker_id = p_worker_id
    AND status IN ('claimed','running');
  RETURN true;
END;
$$;

CREATE OR REPLACE FUNCTION cadas_video.finish_ai_authoring_job(
  p_job_id uuid,
  p_worker_id text,
  p_succeeded boolean,
  p_error jsonb DEFAULT NULL,
  p_retry_delay_seconds integer DEFAULT 30,
  p_prompt_tokens bigint DEFAULT 0,
  p_output_tokens bigint DEFAULT 0,
  p_provider_response_id text DEFAULT NULL,
  p_result_manifest jsonb DEFAULT NULL
)
RETURNS text
LANGUAGE plpgsql SECURITY DEFINER
SET search_path = pg_catalog, cadas_video, public
SET row_security = off
AS $$
DECLARE
  v_job cadas_video.ai_authoring_jobs%ROWTYPE;
  v_policy cadas_video.ai_authoring_pricing_policies%ROWTYPE;
  v_attempt_cost numeric(18,10);
  v_token_ceiling_exceeded boolean;
  v_status text;
  v_attempt_status text;
  v_total_cost numeric(18,10);
  v_error jsonb;
BEGIN
  IF cadas_video.current_ai_worker_id() IS DISTINCT FROM p_worker_id THEN
    RAISE EXCEPTION 'authenticated AI worker identity required';
  END IF;
  IF p_succeeded IS NULL OR p_retry_delay_seconds IS NULL OR p_retry_delay_seconds < 0 OR p_retry_delay_seconds > 86400
     OR p_prompt_tokens IS NULL OR p_output_tokens IS NULL
     OR p_prompt_tokens < 0 OR p_output_tokens < 0 THEN
    RAISE EXCEPTION 'invalid retry delay, token usage, or cost';
  END IF;
  IF p_succeeded AND (p_result_manifest IS NULL OR jsonb_typeof(p_result_manifest) <> 'object') THEN
    RAISE EXCEPTION 'successful AI authoring job requires a result manifest';
  END IF;

  SELECT * INTO v_job FROM cadas_video.ai_authoring_jobs
  WHERE id = p_job_id AND worker_id = p_worker_id
    AND status IN ('leased','running') AND lease_expires_at > now()
  FOR UPDATE;
  IF NOT FOUND THEN RETURN 'lease_lost'; END IF;

  SELECT * INTO v_policy FROM cadas_video.ai_authoring_pricing_policies WHERE id = v_job.pricing_policy_id;
  IF NOT FOUND THEN RAISE EXCEPTION 'pinned AI pricing policy is missing'; END IF;
  v_attempt_cost := round((p_prompt_tokens::numeric * v_policy.input_usd_per_million_tokens + p_output_tokens::numeric * v_policy.output_usd_per_million_tokens) / 1000000, 10);
  v_total_cost := v_job.estimated_cost_total_usd + v_attempt_cost;
  v_token_ceiling_exceeded := p_prompt_tokens > v_job.max_prompt_tokens OR p_output_tokens > v_job.max_output_tokens;
  v_error := COALESCE(p_error, '{}'::jsonb);
  IF p_succeeded AND v_token_ceiling_exceeded THEN
    v_status := 'blocked_budget';
    v_attempt_status := 'budget_blocked';
    v_error := jsonb_build_object('code','AI_TOKEN_CEILING_EXCEEDED','message','Provider usage exceeded the job token ceiling; generated output is withheld.');
  ELSIF p_succeeded AND v_total_cost > v_job.budget_limit_usd THEN
    v_status := 'blocked_budget';
    v_attempt_status := 'budget_blocked';
    v_error := jsonb_build_object('code','AI_BUDGET_EXCEEDED','message','Provider completed, but the recorded cost exceeded the approved job budget.');
  ELSIF p_succeeded AND (p_prompt_tokens = 0 OR p_output_tokens = 0 OR COALESCE(trim(p_provider_response_id),'') = '') THEN
    RAISE EXCEPTION 'successful AI authoring job requires nonzero provider usage and a response id';
  ELSIF p_succeeded THEN
    v_status := 'succeeded';
    v_attempt_status := 'succeeded';
    v_error := NULL;
  ELSIF COALESCE(v_error->>'code','') IN ('RESOURCE_EXHAUSTED','QUOTA_EXCEEDED','RATE_LIMIT_EXCEEDED','GEMINI_KEY_POOL_COOLDOWN') THEN
    v_status := 'blocked_quota';
    v_attempt_status := 'quota_blocked';
  ELSIF v_total_cost >= v_job.budget_limit_usd THEN
    v_status := 'blocked_budget';
    v_attempt_status := 'budget_blocked';
  ELSIF v_job.attempt >= v_job.max_attempts THEN
    v_status := 'dead_letter';
    v_attempt_status := 'failed';
  ELSE
    v_status := 'failed';
    v_attempt_status := 'failed';
  END IF;

  UPDATE cadas_video.ai_authoring_jobs
  SET status = v_status,
      prompt_tokens_total = prompt_tokens_total + p_prompt_tokens,
      output_tokens_total = output_tokens_total + p_output_tokens,
      estimated_cost_total_usd = v_total_cost,
      result_manifest = CASE WHEN v_status = 'succeeded' THEN p_result_manifest ELSE NULL END,
      error = CASE WHEN v_status = 'succeeded' THEN NULL ELSE v_error END,
      available_at = CASE WHEN v_status = 'failed'
        THEN now() + make_interval(secs => p_retry_delay_seconds) ELSE available_at END,
      worker_id = NULL, lease_expires_at = NULL, heartbeat_at = now(),
      finished_at = CASE WHEN v_status IN ('succeeded','dead_letter','blocked_budget','blocked_quota') THEN now() ELSE NULL END
  WHERE id = p_job_id;

  UPDATE cadas_video.ai_authoring_job_attempts
  SET status = v_attempt_status,
      provider_response_id = p_provider_response_id,
      prompt_tokens = p_prompt_tokens,
      output_tokens = p_output_tokens,
      pricing_policy_id = v_job.pricing_policy_id,
      estimated_cost_usd = v_attempt_cost,
      finished_at = now(),
      error = CASE WHEN v_attempt_status IN ('succeeded') THEN NULL ELSE v_error END
  WHERE ai_authoring_job_id = p_job_id
    AND worker_id = p_worker_id
    AND status IN ('claimed','running');

  RETURN v_status;
END;
$$;

CREATE OR REPLACE FUNCTION cadas_video.can_read_ai_authoring_job(p_project_id uuid)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER
SET search_path = pg_catalog, cadas_video
SET row_security = off
AS $fn$
  SELECT cadas_video.has_project_role(p_project_id, ARRAY['producer','administrator','academic_reviewer'])
$fn$;

ALTER FUNCTION cadas_video.current_ai_worker_id() OWNER TO cadas_video_ai_worker_fn;
ALTER FUNCTION cadas_video.ai_worker_owns_live_job(uuid) OWNER TO cadas_video_ai_worker_fn;
ALTER FUNCTION cadas_video.register_ai_authoring_pricing_policy(text,text,text,numeric,numeric,timestamptz,timestamptz) OWNER TO cadas_video_ai_worker_fn;
ALTER FUNCTION cadas_video.enqueue_ai_authoring_job(uuid,text,text,text,text,text,text,text,text,jsonb,numeric,integer,integer,integer,integer) OWNER TO cadas_video_ai_worker_fn;
ALTER FUNCTION cadas_video.claim_ai_authoring_job(text,integer) OWNER TO cadas_video_ai_worker_fn;
ALTER FUNCTION cadas_video.heartbeat_ai_authoring_job(uuid,text,integer) OWNER TO cadas_video_ai_worker_fn;
ALTER FUNCTION cadas_video.finish_ai_authoring_job(uuid,text,boolean,jsonb,integer,bigint,bigint,text,jsonb) OWNER TO cadas_video_ai_worker_fn;
ALTER FUNCTION cadas_video.can_read_ai_authoring_job(uuid) OWNER TO cadas_video_ai_worker_fn;
REVOKE CREATE ON SCHEMA cadas_video FROM cadas_video_ai_worker_fn;

REVOKE ALL ON FUNCTION cadas_video.current_ai_worker_id() FROM PUBLIC;
REVOKE ALL ON FUNCTION cadas_video.ai_worker_owns_live_job(uuid) FROM PUBLIC;
REVOKE ALL ON FUNCTION cadas_video.claim_ai_authoring_job(text,integer) FROM PUBLIC;
REVOKE ALL ON FUNCTION cadas_video.heartbeat_ai_authoring_job(uuid,text,integer) FROM PUBLIC;
REVOKE ALL ON FUNCTION cadas_video.finish_ai_authoring_job(uuid,text,boolean,jsonb,integer,bigint,bigint,text,jsonb) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION cadas_video.current_ai_worker_id() TO cadas_video_ai_worker;
GRANT EXECUTE ON FUNCTION cadas_video.ai_worker_owns_live_job(uuid) TO cadas_video_ai_worker;
GRANT EXECUTE ON FUNCTION cadas_video.claim_ai_authoring_job(text,integer) TO cadas_video_ai_worker;
GRANT EXECUTE ON FUNCTION cadas_video.heartbeat_ai_authoring_job(uuid,text,integer) TO cadas_video_ai_worker;
GRANT EXECUTE ON FUNCTION cadas_video.finish_ai_authoring_job(uuid,text,boolean,jsonb,integer,bigint,bigint,text,jsonb) TO cadas_video_ai_worker;

REVOKE ALL ON FUNCTION cadas_video.register_ai_authoring_pricing_policy(text,text,text,numeric,numeric,timestamptz,timestamptz) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION cadas_video.register_ai_authoring_pricing_policy(text,text,text,numeric,numeric,timestamptz,timestamptz) TO PUBLIC;
REVOKE ALL ON FUNCTION cadas_video.enqueue_ai_authoring_job(uuid,text,text,text,text,text,text,text,text,jsonb,numeric,integer,integer,integer,integer) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION cadas_video.enqueue_ai_authoring_job(uuid,text,text,text,text,text,text,text,text,jsonb,numeric,integer,integer,integer,integer) TO PUBLIC;
REVOKE ALL ON FUNCTION cadas_video.can_read_ai_authoring_job(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION cadas_video.can_read_ai_authoring_job(uuid) TO PUBLIC;

COMMENT ON TABLE cadas_video.ai_authoring_pricing_policies IS
  'Immutable approved Gemini model pricing versions. Job cost is calculated from this pinned policy and provider token usage.';
COMMENT ON TABLE cadas_video.ai_authoring_jobs IS
  'Dedicated source-bound AI lesson authoring queue. Never reuse render_jobs for model calls.';
COMMENT ON TABLE cadas_video.ai_authoring_job_attempts IS
  'Per-attempt provider response, token usage, cost, lease and failure history for AI authoring.';
COMMENT ON TABLE cadas_video.ai_authoring_artifacts IS
  'Immutable AI authoring artifact registry. Private assessment URI is never exposed to student roles.';
COMMENT ON FUNCTION cadas_video.claim_ai_authoring_job(text, integer) IS
  'Atomically claims one AI authoring job using FOR UPDATE SKIP LOCKED and a bounded signed-worker lease.';
COMMENT ON FUNCTION cadas_video.finish_ai_authoring_job(uuid,text,boolean,jsonb,integer,bigint,bigint,text,jsonb) IS
  'Finishes, retries, dead-letters, or blocks an AI job for quota/budget while recording provider usage.';
ALTER TABLE cadas_video.ai_authoring_pricing_policies ENABLE ROW LEVEL SECURITY;
ALTER TABLE cadas_video.ai_authoring_pricing_policies FORCE ROW LEVEL SECURITY;
GRANT SELECT, INSERT ON cadas_video.ai_authoring_pricing_policies TO cadas_video_ai_worker_fn;
REVOKE ALL ON cadas_video.ai_authoring_pricing_policies FROM PUBLIC;

CREATE OR REPLACE FUNCTION cadas_video.reject_ai_pricing_policy_mutation()
RETURNS trigger
LANGUAGE plpgsql
AS $
BEGIN
  RAISE EXCEPTION 'AI pricing policies are immutable; create a new version instead';
END;
$;
REVOKE ALL ON FUNCTION cadas_video.reject_ai_pricing_policy_mutation() FROM PUBLIC;
DROP TRIGGER IF EXISTS ai_authoring_pricing_policy_immutable ON cadas_video.ai_authoring_pricing_policies;
CREATE TRIGGER ai_authoring_pricing_policy_immutable
BEFORE UPDATE OR DELETE ON cadas_video.ai_authoring_pricing_policies
FOR EACH ROW EXECUTE FUNCTION cadas_video.reject_ai_pricing_policy_mutation();

CREATE TABLE IF NOT EXISTS cadas_video.ai_authoring_jobs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES cadas_video.projects(id) ON DELETE CASCADE,
  chapter_code text NOT NULL CHECK (chapter_code ~ '^G(04|05|06R|07|08|09R)-M[0-9]{2}$'),
  session_id text NOT NULL CHECK (session_id ~ '^M[0-9]{2}-C[0-9]+-O[123]$'),
  source_fingerprint char(64) NOT NULL CHECK (source_fingerprint ~ '^[a-f0-9]{64}$'),
  prompt_sha256 char(64) NOT NULL CHECK (prompt_sha256 ~ '^[a-f0-9]{64}$'),
  provider text NOT NULL CHECK (provider IN ('google_gemini')),
  model_id text NOT NULL CHECK (model_id ~ '^[A-Za-z0-9._-]{2,120}$'),
  pricing_policy_id text NOT NULL CHECK (length(trim(pricing_policy_id)) BETWEEN 3 AND 120),
  idempotency_key text NOT NULL UNIQUE CHECK (length(idempotency_key) BETWEEN 16 AND 200),
  request_manifest jsonb NOT NULL CHECK (jsonb_typeof(request_manifest) = 'object'),
  result_manifest jsonb CHECK (result_manifest IS NULL OR jsonb_typeof(result_manifest) = 'object'),
  status text NOT NULL DEFAULT 'queued' CHECK (status IN (
    'queued','leased','running','succeeded','failed','cancelled',
    'dead_letter','blocked_budget','blocked_quota'
  )),
  priority integer NOT NULL DEFAULT 100 CHECK (priority BETWEEN 0 AND 1000),
  available_at timestamptz NOT NULL DEFAULT now(),
  attempt integer NOT NULL DEFAULT 0 CHECK (attempt >= 0),
  max_attempts integer NOT NULL DEFAULT 3 CHECK (max_attempts BETWEEN 1 AND 10),
  max_prompt_tokens integer NOT NULL DEFAULT 30000 CHECK (max_prompt_tokens BETWEEN 1 AND 200000),
  max_output_tokens integer NOT NULL DEFAULT 12000 CHECK (max_output_tokens BETWEEN 1 AND 100000),
  prompt_tokens_total bigint NOT NULL DEFAULT 0 CHECK (prompt_tokens_total >= 0),
  output_tokens_total bigint NOT NULL DEFAULT 0 CHECK (output_tokens_total >= 0),
  estimated_cost_total_usd numeric(18,10) NOT NULL DEFAULT 0 CHECK (estimated_cost_total_usd >= 0),
  budget_limit_usd numeric(18,10) NOT NULL CHECK (budget_limit_usd > 0),
  worker_id text,
  lease_expires_at timestamptz,
  heartbeat_at timestamptz,
  created_by uuid NOT NULL REFERENCES cadas_video.users(id),
  created_at timestamptz NOT NULL DEFAULT now(),
  started_at timestamptz,
  finished_at timestamptz,
  error jsonb,
  CHECK ((status IN ('leased','running')) = (worker_id IS NOT NULL AND lease_expires_at IS NOT NULL))
);

CREATE INDEX IF NOT EXISTS idx_ai_authoring_queue
  ON cadas_video.ai_authoring_jobs(priority, available_at, created_at)
  WHERE status IN ('queued','failed');
CREATE INDEX IF NOT EXISTS idx_ai_authoring_project_created
  ON cadas_video.ai_authoring_jobs(project_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_ai_authoring_source
  ON cadas_video.ai_authoring_jobs(chapter_code, session_id, source_fingerprint);

CREATE TABLE IF NOT EXISTS cadas_video.ai_authoring_job_attempts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  ai_authoring_job_id uuid NOT NULL REFERENCES cadas_video.ai_authoring_jobs(id) ON DELETE CASCADE,
  attempt_number integer NOT NULL CHECK (attempt_number > 0),
  worker_id text NOT NULL,
  status text NOT NULL CHECK (status IN (
    'claimed','running','succeeded','failed','lease_expired','quota_blocked','budget_blocked'
  )),
  provider_response_id text,
  prompt_tokens bigint NOT NULL DEFAULT 0 CHECK (prompt_tokens >= 0),
  output_tokens bigint NOT NULL DEFAULT 0 CHECK (output_tokens >= 0),
  estimated_cost_usd numeric(18,10) NOT NULL DEFAULT 0 CHECK (estimated_cost_usd >= 0),
  started_at timestamptz NOT NULL DEFAULT now(),
  heartbeat_at timestamptz,
  finished_at timestamptz,
  error jsonb,
  UNIQUE(ai_authoring_job_id, attempt_number)
);
CREATE INDEX IF NOT EXISTS idx_ai_authoring_attempts_job
  ON cadas_video.ai_authoring_job_attempts(ai_authoring_job_id, attempt_number DESC);

CREATE TABLE IF NOT EXISTS cadas_video.ai_authoring_artifacts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  ai_authoring_job_id uuid NOT NULL REFERENCES cadas_video.ai_authoring_jobs(id) ON DELETE CASCADE,
  artifact_type text NOT NULL CHECK (artifact_type IN (
    'student_lesson','private_assessment','generation_manifest','html_candidate'
  )),
  storage_uri text NOT NULL CHECK (length(trim(storage_uri)) BETWEEN 1 AND 2048),
  sha256 char(64) NOT NULL CHECK (sha256 ~ '^[a-f0-9]{64}$'),
  mime_type text NOT NULL,
  byte_size bigint NOT NULL CHECK (byte_size >= 0),
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb CHECK (jsonb_typeof(metadata) = 'object'),
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(ai_authoring_job_id, artifact_type, sha256)
);
CREATE INDEX IF NOT EXISTS idx_ai_authoring_artifacts_job
  ON cadas_video.ai_authoring_artifacts(ai_authoring_job_id, artifact_type);

-- Application readers can inspect jobs and provenance, but private artifact URIs
-- are visible only to producer/admin/academic-reviewer roles.
ALTER TABLE cadas_video.ai_authoring_jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE cadas_video.ai_authoring_jobs FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS ai_authoring_jobs_member_read ON cadas_video.ai_authoring_jobs;
CREATE POLICY ai_authoring_jobs_member_read ON cadas_video.ai_authoring_jobs FOR SELECT
USING (cadas_video.has_project_role(project_id, ARRAY['producer','administrator','academic_reviewer']));
DROP POLICY IF EXISTS ai_authoring_jobs_worker_read ON cadas_video.ai_authoring_jobs;
CREATE POLICY ai_authoring_jobs_worker_read ON cadas_video.ai_authoring_jobs FOR SELECT
USING (
  worker_id = cadas_video.current_ai_worker_id()
  AND status IN ('leased','running')
  AND lease_expires_at > now()
);

ALTER TABLE cadas_video.ai_authoring_job_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE cadas_video.ai_authoring_job_attempts FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS ai_authoring_attempts_member_read ON cadas_video.ai_authoring_job_attempts;
CREATE POLICY ai_authoring_attempts_member_read ON cadas_video.ai_authoring_job_attempts FOR SELECT
USING (EXISTS (
  SELECT 1 FROM cadas_video.ai_authoring_jobs job
  WHERE job.id = ai_authoring_job_id
    AND cadas_video.has_project_role(job.project_id, ARRAY['producer','administrator','academic_reviewer'])
));
DROP POLICY IF EXISTS ai_authoring_attempts_worker_read ON cadas_video.ai_authoring_job_attempts;
CREATE POLICY ai_authoring_attempts_worker_read ON cadas_video.ai_authoring_job_attempts FOR SELECT
USING (EXISTS (
  SELECT 1 FROM cadas_video.ai_authoring_jobs job
  WHERE job.id = ai_authoring_job_id
    AND job.worker_id = cadas_video.current_ai_worker_id()
    AND job.status IN ('leased','running')
    AND job.lease_expires_at > now()
));

ALTER TABLE cadas_video.ai_authoring_artifacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE cadas_video.ai_authoring_artifacts FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS ai_authoring_artifacts_reviewer_read ON cadas_video.ai_authoring_artifacts;
CREATE POLICY ai_authoring_artifacts_reviewer_read ON cadas_video.ai_authoring_artifacts FOR SELECT
USING (EXISTS (
  SELECT 1 FROM cadas_video.ai_authoring_jobs job
  WHERE job.id = ai_authoring_job_id
    AND cadas_video.has_project_role(job.project_id, ARRAY['producer','administrator','academic_reviewer'])
));
DROP POLICY IF EXISTS ai_authoring_artifacts_worker_read ON cadas_video.ai_authoring_artifacts;
CREATE POLICY ai_authoring_artifacts_worker_read ON cadas_video.ai_authoring_artifacts FOR SELECT
USING (EXISTS (
  SELECT 1 FROM cadas_video.ai_authoring_jobs job
  WHERE job.id = ai_authoring_job_id
    AND job.worker_id = cadas_video.current_ai_worker_id()
    AND job.status IN ('leased','running')
    AND job.lease_expires_at > now()
));
DROP POLICY IF EXISTS ai_authoring_artifacts_worker_insert ON cadas_video.ai_authoring_artifacts;
CREATE POLICY ai_authoring_artifacts_worker_insert ON cadas_video.ai_authoring_artifacts FOR INSERT
WITH CHECK (cadas_video.ai_worker_owns_live_job(ai_authoring_job_id));

GRANT USAGE ON SCHEMA cadas_video TO cadas_video_ai_worker;
GRANT SELECT ON cadas_video.ai_authoring_jobs TO cadas_video_ai_worker;
GRANT SELECT ON cadas_video.ai_authoring_job_attempts TO cadas_video_ai_worker;
GRANT SELECT, INSERT ON cadas_video.ai_authoring_artifacts TO cadas_video_ai_worker;

GRANT USAGE, CREATE ON SCHEMA cadas_video TO cadas_video_ai_worker_fn;
GRANT SELECT ON cadas_video.security_config TO cadas_video_ai_worker_fn;
GRANT SELECT ON cadas_video.projects, cadas_video.project_members, cadas_video.users TO cadas_video_ai_worker_fn;
GRANT SELECT, INSERT, UPDATE ON cadas_video.ai_authoring_jobs TO cadas_video_ai_worker_fn;
GRANT SELECT, INSERT, UPDATE ON cadas_video.ai_authoring_job_attempts TO cadas_video_ai_worker_fn;
GRANT SELECT, INSERT ON cadas_video.ai_authoring_artifacts TO cadas_video_ai_worker_fn;

CREATE OR REPLACE FUNCTION cadas_video.current_ai_worker_id()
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
  IF v_claims->>'audience' <> 'cadas-video-ai-worker'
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

CREATE OR REPLACE FUNCTION cadas_video.ai_worker_owns_live_job(p_job_id uuid)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER
SET search_path = pg_catalog, cadas_video
SET row_security = off
AS $fn$
  SELECT EXISTS (
    SELECT 1 FROM cadas_video.ai_authoring_jobs job
    WHERE job.id = p_job_id
      AND job.worker_id = cadas_video.current_ai_worker_id()
      AND job.status IN ('leased','running')
      AND job.lease_expires_at > now()
  )
$fn$;

CREATE OR REPLACE FUNCTION cadas_video.enqueue_ai_authoring_job(
  p_project_id uuid,
  p_chapter_code text,
  p_session_id text,
  p_source_fingerprint text,
  p_prompt_sha256 text,
  p_provider text,
  p_model_id text,
  p_pricing_policy_id text,
  p_idempotency_key text,
  p_request_manifest jsonb,
  p_budget_limit_usd numeric,
  p_max_prompt_tokens integer DEFAULT 30000,
  p_max_output_tokens integer DEFAULT 12000,
  p_max_attempts integer DEFAULT 3,
  p_priority integer DEFAULT 100
)
RETURNS SETOF cadas_video.ai_authoring_jobs
LANGUAGE plpgsql SECURITY DEFINER
SET search_path = pg_catalog, cadas_video
SET row_security = off
AS $$
DECLARE
  v_user_id uuid;
  v_project_status text;
  v_existing cadas_video.ai_authoring_jobs%ROWTYPE;
BEGIN
  v_user_id := cadas_video.current_app_user_id();
  IF v_user_id IS NULL OR NOT cadas_video.has_project_role(p_project_id, ARRAY['producer','administrator']) THEN
    RAISE EXCEPTION 'producer or administrator project identity required';
  END IF;
  SELECT status INTO v_project_status FROM cadas_video.projects WHERE id = p_project_id;
  IF v_project_status IS DISTINCT FROM 'active' THEN RAISE EXCEPTION 'active project required'; END IF;
  IF p_chapter_code !~ '^G(04|05|06R|07|08|09R)-M[0-9]{2}$'
     OR p_session_id !~ '^M[0-9]{2}-C[0-9]+-O[123]$'
     OR p_source_fingerprint !~ '^[a-f0-9]{64}$'
     OR p_prompt_sha256 !~ '^[a-f0-9]{64}$'
     OR p_provider <> 'google_gemini'
     OR p_model_id !~ '^[A-Za-z0-9._-]{2,120}$'
     OR p_pricing_policy_id IS NULL OR length(trim(p_pricing_policy_id)) NOT BETWEEN 3 AND 120
     OR p_idempotency_key IS NULL OR length(p_idempotency_key) NOT BETWEEN 16 AND 200
     OR p_request_manifest IS NULL OR jsonb_typeof(p_request_manifest) <> 'object'
     OR p_budget_limit_usd IS NULL OR p_budget_limit_usd <= 0
     OR p_max_prompt_tokens NOT BETWEEN 1 AND 200000
     OR p_max_output_tokens NOT BETWEEN 1 AND 100000
     OR p_max_attempts NOT BETWEEN 1 AND 10
     OR p_priority NOT BETWEEN 0 AND 1000 THEN
    RAISE EXCEPTION 'invalid AI authoring job request or budget policy';
  END IF;

  INSERT INTO cadas_video.ai_authoring_jobs (
    project_id, chapter_code, session_id, source_fingerprint, prompt_sha256,
    provider, model_id, pricing_policy_id, idempotency_key, request_manifest,
    budget_limit_usd, max_prompt_tokens, max_output_tokens, max_attempts,
    priority, created_by
  ) VALUES (
    p_project_id, p_chapter_code, p_session_id, p_source_fingerprint, p_prompt_sha256,
    p_provider, p_model_id, p_pricing_policy_id, p_idempotency_key, p_request_manifest,
    p_budget_limit_usd, p_max_prompt_tokens, p_max_output_tokens, p_max_attempts,
    p_priority, v_user_id
  ) ON CONFLICT (idempotency_key) DO NOTHING;

  SELECT * INTO v_existing FROM cadas_video.ai_authoring_jobs WHERE idempotency_key = p_idempotency_key;
  IF NOT FOUND THEN RAISE EXCEPTION 'AI authoring enqueue failed'; END IF;
  IF v_existing.project_id <> p_project_id
     OR v_existing.chapter_code <> p_chapter_code
     OR v_existing.session_id <> p_session_id
     OR v_existing.source_fingerprint <> p_source_fingerprint
     OR v_existing.prompt_sha256 <> p_prompt_sha256
     OR v_existing.provider <> p_provider
     OR v_existing.model_id <> p_model_id
     OR v_existing.pricing_policy_id <> p_pricing_policy_id
     OR v_existing.budget_limit_usd <> p_budget_limit_usd
     OR v_existing.request_manifest <> p_request_manifest THEN
    RAISE EXCEPTION 'idempotency key already belongs to a different AI authoring request';
  END IF;
  RETURN NEXT v_existing;
END;
$$;

CREATE OR REPLACE FUNCTION cadas_video.claim_ai_authoring_job(
  p_worker_id text,
  p_lease_seconds integer DEFAULT 120
)
RETURNS SETOF cadas_video.ai_authoring_jobs
LANGUAGE plpgsql SECURITY DEFINER
SET search_path = pg_catalog, cadas_video, public
SET row_security = off
AS $$
DECLARE v_job cadas_video.ai_authoring_jobs%ROWTYPE;
BEGIN
  IF cadas_video.current_ai_worker_id() IS DISTINCT FROM p_worker_id THEN
    RAISE EXCEPTION 'authenticated AI worker identity required';
  END IF;
  IF p_lease_seconds < 10 OR p_lease_seconds > 3600 THEN
    RAISE EXCEPTION 'lease_seconds must be between 10 and 3600';
  END IF;

  UPDATE cadas_video.ai_authoring_jobs
  SET status = 'dead_letter', worker_id = NULL, lease_expires_at = NULL,
      heartbeat_at = now(), finished_at = now()
  WHERE attempt >= max_attempts
    AND ((status IN ('queued','failed') AND available_at <= now())
      OR (status IN ('leased','running') AND lease_expires_at <= now()));

  UPDATE cadas_video.ai_authoring_jobs
  SET status = 'blocked_budget', worker_id = NULL, lease_expires_at = NULL,
      heartbeat_at = now(), finished_at = now(),
      error = jsonb_build_object('code','AI_BUDGET_EXHAUSTED','message','Accumulated estimated cost reached the job budget.')
  WHERE estimated_cost_total_usd >= budget_limit_usd
    AND status IN ('queued','failed')
    AND available_at <= now();

  WITH candidate AS (
    SELECT id FROM cadas_video.ai_authoring_jobs
    WHERE attempt < max_attempts
      AND estimated_cost_total_usd < budget_limit_usd
      AND ((status IN ('queued','failed') AND available_at <= now())
        OR (status IN ('leased','running') AND lease_expires_at <= now()))
    ORDER BY priority ASC, available_at ASC, created_at ASC
    FOR UPDATE SKIP LOCKED LIMIT 1
  )
  UPDATE cadas_video.ai_authoring_jobs AS job
  SET status = 'leased', worker_id = p_worker_id,
      lease_expires_at = now() + make_interval(secs => p_lease_seconds),
      heartbeat_at = now(), attempt = job.attempt + 1,
      started_at = COALESCE(job.started_at, now()), error = NULL
  FROM candidate WHERE job.id = candidate.id
  RETURNING job.* INTO v_job;
  IF NOT FOUND THEN RETURN; END IF;

  UPDATE cadas_video.ai_authoring_job_attempts
  SET status = 'lease_expired', finished_at = now()
  WHERE ai_authoring_job_id = v_job.id
    AND status IN ('claimed','running')
    AND attempt_number < v_job.attempt;

  INSERT INTO cadas_video.ai_authoring_job_attempts (
    ai_authoring_job_id, attempt_number, worker_id, status, heartbeat_at
  ) VALUES (v_job.id, v_job.attempt, p_worker_id, 'claimed', now());

  RETURN NEXT v_job;
END;
$$;

CREATE OR REPLACE FUNCTION cadas_video.heartbeat_ai_authoring_job(
  p_job_id uuid,
  p_worker_id text,
  p_lease_seconds integer DEFAULT 120
)
RETURNS boolean
LANGUAGE plpgsql SECURITY DEFINER
SET search_path = pg_catalog, cadas_video, public
SET row_security = off
AS $$
DECLARE v_updated_id uuid;
BEGIN
  IF cadas_video.current_ai_worker_id() IS DISTINCT FROM p_worker_id THEN
    RAISE EXCEPTION 'authenticated AI worker identity required';
  END IF;
  IF p_lease_seconds < 10 OR p_lease_seconds > 3600 THEN
    RAISE EXCEPTION 'lease_seconds must be between 10 and 3600';
  END IF;
  UPDATE cadas_video.ai_authoring_jobs
  SET status = 'running', heartbeat_at = now(),
      lease_expires_at = now() + make_interval(secs => p_lease_seconds)
  WHERE id = p_job_id AND worker_id = p_worker_id
    AND status IN ('leased','running') AND lease_expires_at > now()
  RETURNING id INTO v_updated_id;
  IF v_updated_id IS NULL THEN RETURN false; END IF;
  UPDATE cadas_video.ai_authoring_job_attempts
  SET status = 'running', heartbeat_at = now()
  WHERE ai_authoring_job_id = p_job_id AND worker_id = p_worker_id
    AND status IN ('claimed','running');
  RETURN true;
END;
$$;

CREATE OR REPLACE FUNCTION cadas_video.finish_ai_authoring_job(
  p_job_id uuid,
  p_worker_id text,
  p_succeeded boolean,
  p_error jsonb DEFAULT NULL,
  p_retry_delay_seconds integer DEFAULT 30,
  p_prompt_tokens bigint DEFAULT 0,
  p_output_tokens bigint DEFAULT 0,
  p_provider_response_id text DEFAULT NULL,
  p_result_manifest jsonb DEFAULT NULL
)
RETURNS text
LANGUAGE plpgsql SECURITY DEFINER
SET search_path = pg_catalog, cadas_video, public
SET row_security = off
AS $$
DECLARE
  v_job cadas_video.ai_authoring_jobs%ROWTYPE;
  v_policy cadas_video.ai_authoring_pricing_policies%ROWTYPE;
  v_attempt_cost numeric(18,10);
  v_status text;
  v_attempt_status text;
  v_total_cost numeric(18,10);
  v_error jsonb;
BEGIN
  IF cadas_video.current_ai_worker_id() IS DISTINCT FROM p_worker_id THEN
    RAISE EXCEPTION 'authenticated AI worker identity required';
  END IF;
  IF p_retry_delay_seconds < 0 OR p_retry_delay_seconds > 86400
     OR p_prompt_tokens IS NULL OR p_output_tokens IS NULL
     OR p_prompt_tokens < 0 OR p_output_tokens < 0 THEN
    RAISE EXCEPTION 'invalid retry delay or token usage';
  END IF;
  IF p_succeeded AND (p_result_manifest IS NULL OR jsonb_typeof(p_result_manifest) <> 'object') THEN
    RAISE EXCEPTION 'successful AI authoring job requires a result manifest';
  END IF;

  SELECT * INTO v_job FROM cadas_video.ai_authoring_jobs
  WHERE id = p_job_id AND worker_id = p_worker_id
    AND status IN ('leased','running') AND lease_expires_at > now()
  FOR UPDATE;
  IF NOT FOUND THEN RETURN 'lease_lost'; END IF;

  SELECT * INTO v_policy FROM cadas_video.ai_authoring_pricing_policies WHERE id = v_job.pricing_policy_id;
  IF NOT FOUND THEN RAISE EXCEPTION 'pinned AI pricing policy is missing'; END IF;
  v_attempt_cost := round((p_prompt_tokens::numeric * v_policy.input_usd_per_million_tokens + p_output_tokens::numeric * v_policy.output_usd_per_million_tokens) / 1000000, 6);
  v_total_cost := v_job.estimated_cost_total_usd + v_attempt_cost;
  v_error := COALESCE(p_error, '{}'::jsonb);
  IF p_succeeded AND v_total_cost > v_job.budget_limit_usd THEN
    v_status := 'blocked_budget';
    v_attempt_status := 'budget_blocked';
    v_error := jsonb_build_object('code','AI_BUDGET_EXCEEDED','message','Provider completed, but the recorded cost exceeded the approved job budget.');
  ELSIF p_succeeded THEN
    v_status := 'succeeded';
    v_attempt_status := 'succeeded';
    v_error := NULL;
  ELSIF COALESCE(v_error->>'code','') IN ('RESOURCE_EXHAUSTED','QUOTA_EXCEEDED','RATE_LIMIT_EXCEEDED','GEMINI_KEY_POOL_COOLDOWN') THEN
    v_status := 'blocked_quota';
    v_attempt_status := 'quota_blocked';
  ELSIF v_total_cost >= v_job.budget_limit_usd THEN
    v_status := 'blocked_budget';
    v_attempt_status := 'budget_blocked';
  ELSIF v_job.attempt >= v_job.max_attempts THEN
    v_status := 'dead_letter';
    v_attempt_status := 'failed';
  ELSE
    v_status := 'failed';
    v_attempt_status := 'failed';
  END IF;

  UPDATE cadas_video.ai_authoring_jobs
  SET status = v_status,
      prompt_tokens_total = prompt_tokens_total + p_prompt_tokens,
      output_tokens_total = output_tokens_total + p_output_tokens,
      estimated_cost_total_usd = v_total_cost,
      result_manifest = CASE WHEN v_status = 'succeeded' THEN p_result_manifest ELSE NULL END,
      error = CASE WHEN v_status = 'succeeded' THEN NULL ELSE v_error END,
      available_at = CASE WHEN v_status = 'failed'
        THEN now() + make_interval(secs => p_retry_delay_seconds) ELSE available_at END,
      worker_id = NULL, lease_expires_at = NULL, heartbeat_at = now(),
      finished_at = CASE WHEN v_status IN ('succeeded','dead_letter','blocked_budget','blocked_quota') THEN now() ELSE NULL END
  WHERE id = p_job_id;

  UPDATE cadas_video.ai_authoring_job_attempts
  SET status = v_attempt_status,
      provider_response_id = p_provider_response_id,
      prompt_tokens = p_prompt_tokens,
      output_tokens = p_output_tokens,
      pricing_policy_id = v_job.pricing_policy_id,
      estimated_cost_usd = v_attempt_cost,
      finished_at = now(),
      error = CASE WHEN v_attempt_status IN ('succeeded') THEN NULL ELSE v_error END
  WHERE ai_authoring_job_id = p_job_id
    AND worker_id = p_worker_id
    AND status IN ('claimed','running');

  RETURN v_status;
END;
$$;

CREATE OR REPLACE FUNCTION cadas_video.can_read_ai_authoring_job(p_project_id uuid)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER
SET search_path = pg_catalog, cadas_video
SET row_security = off
AS $fn$
  SELECT cadas_video.has_project_role(p_project_id, ARRAY['producer','administrator','academic_reviewer'])
$fn$;

ALTER FUNCTION cadas_video.current_ai_worker_id() OWNER TO cadas_video_ai_worker_fn;
ALTER FUNCTION cadas_video.ai_worker_owns_live_job(uuid) OWNER TO cadas_video_ai_worker_fn;
ALTER FUNCTION cadas_video.enqueue_ai_authoring_job(uuid,text,text,text,text,text,text,text,text,jsonb,numeric,integer,integer,integer,integer) OWNER TO cadas_video_ai_worker_fn;
ALTER FUNCTION cadas_video.claim_ai_authoring_job(text,integer) OWNER TO cadas_video_ai_worker_fn;
ALTER FUNCTION cadas_video.heartbeat_ai_authoring_job(uuid,text,integer) OWNER TO cadas_video_ai_worker_fn;
ALTER FUNCTION cadas_video.finish_ai_authoring_job(uuid,text,boolean,jsonb,integer,bigint,bigint,numeric,text,jsonb) OWNER TO cadas_video_ai_worker_fn;
ALTER FUNCTION cadas_video.can_read_ai_authoring_job(uuid) OWNER TO cadas_video_ai_worker_fn;
REVOKE CREATE ON SCHEMA cadas_video FROM cadas_video_ai_worker_fn;

REVOKE ALL ON FUNCTION cadas_video.current_ai_worker_id() FROM PUBLIC;
REVOKE ALL ON FUNCTION cadas_video.ai_worker_owns_live_job(uuid) FROM PUBLIC;
REVOKE ALL ON FUNCTION cadas_video.claim_ai_authoring_job(text,integer) FROM PUBLIC;
REVOKE ALL ON FUNCTION cadas_video.heartbeat_ai_authoring_job(uuid,text,integer) FROM PUBLIC;
REVOKE ALL ON FUNCTION cadas_video.finish_ai_authoring_job(uuid,text,boolean,jsonb,integer,bigint,bigint,numeric,text,jsonb) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION cadas_video.current_ai_worker_id() TO cadas_video_ai_worker;
GRANT EXECUTE ON FUNCTION cadas_video.ai_worker_owns_live_job(uuid) TO cadas_video_ai_worker;
GRANT EXECUTE ON FUNCTION cadas_video.claim_ai_authoring_job(text,integer) TO cadas_video_ai_worker;
GRANT EXECUTE ON FUNCTION cadas_video.heartbeat_ai_authoring_job(uuid,text,integer) TO cadas_video_ai_worker;
GRANT EXECUTE ON FUNCTION cadas_video.finish_ai_authoring_job(uuid,text,boolean,jsonb,integer,bigint,bigint,numeric,text,jsonb) TO cadas_video_ai_worker;

REVOKE ALL ON FUNCTION cadas_video.enqueue_ai_authoring_job(uuid,text,text,text,text,text,text,text,text,jsonb,numeric,integer,integer,integer,integer) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION cadas_video.enqueue_ai_authoring_job(uuid,text,text,text,text,text,text,text,text,jsonb,numeric,integer,integer,integer,integer) TO PUBLIC;
REVOKE ALL ON FUNCTION cadas_video.can_read_ai_authoring_job(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION cadas_video.can_read_ai_authoring_job(uuid) TO PUBLIC;

COMMENT ON TABLE cadas_video.ai_authoring_jobs IS
  'Dedicated source-bound AI lesson authoring queue. Never reuse render_jobs for model calls.';
COMMENT ON TABLE cadas_video.ai_authoring_job_attempts IS
  'Per-attempt provider response, token usage, cost, lease and failure history for AI authoring.';
COMMENT ON TABLE cadas_video.ai_authoring_artifacts IS
  'Immutable AI authoring artifact registry. Private assessment URI is never exposed to student roles.';
COMMENT ON FUNCTION cadas_video.claim_ai_authoring_job(text, integer) IS
  'Atomically claims one AI authoring job using FOR UPDATE SKIP LOCKED and a bounded signed-worker lease.';
COMMENT ON FUNCTION cadas_video.finish_ai_authoring_job(uuid,text,boolean,jsonb,integer,bigint,bigint,numeric,text,jsonb) IS
  'Finishes, retries, dead-letters, or blocks an AI job for quota/budget while recording provider usage.';

     OR p_input_usd_per_million_tokens IS NULL OR p_input_usd_per_million_tokens < 0
     OR p_output_usd_per_million_tokens IS NULL OR p_output_usd_per_million_tokens < 0
     OR p_effective_from IS NULL
     OR (p_effective_to IS NOT NULL AND p_effective_to <= p_effective_from) THEN
    RAISE EXCEPTION 'invalid immutable provider pricing policy';
  END IF;
  INSERT INTO cadas_video.ai_authoring_pricing_policies (
    id, provider, model_id, input_usd_per_million_tokens,
    output_usd_per_million_tokens, effective_from, effective_to, approved_by
  ) VALUES (
    p_policy_id, p_provider, p_model_id, p_input_usd_per_million_tokens,
    p_output_usd_per_million_tokens, p_effective_from, p_effective_to, v_user_id
  ) RETURNING * INTO v_policy;
  RETURN NEXT v_policy;
END;
$;

CREATE OR REPLACE FUNCTION cadas_video.enqueue_ai_authoring_job(
  p_project_id uuid,
  p_chapter_code text,
  p_session_id text,
  p_source_fingerprint text,
  p_prompt_sha256 text,
  p_provider text,
  p_model_id text,
  p_pricing_policy_id text,
  p_idempotency_key text,
  p_request_manifest jsonb,
  p_budget_limit_usd numeric,
  p_max_prompt_tokens integer DEFAULT 30000,
  p_max_output_tokens integer DEFAULT 12000,
  p_max_attempts integer DEFAULT 3,
  p_priority integer DEFAULT 100
)
RETURNS SETOF cadas_video.ai_authoring_jobs
LANGUAGE plpgsql SECURITY DEFINER
SET search_path = pg_catalog, cadas_video
SET row_security = off
AS $$
DECLARE
  v_user_id uuid;
  v_project_status text;
  v_policy cadas_video.ai_authoring_pricing_policies%ROWTYPE;
  v_existing cadas_video.ai_authoring_jobs%ROWTYPE;
BEGIN
  v_user_id := cadas_video.current_app_user_id();
  IF v_user_id IS NULL OR NOT cadas_video.has_project_role(p_project_id, ARRAY['producer','administrator']) THEN
    RAISE EXCEPTION 'producer or administrator project identity required';
  END IF;
  SELECT status INTO v_project_status FROM cadas_video.projects WHERE id = p_project_id;
  IF v_project_status IS DISTINCT FROM 'active' THEN RAISE EXCEPTION 'active project required'; END IF;
  SELECT * INTO v_policy FROM cadas_video.ai_authoring_pricing_policies
  WHERE id = p_pricing_policy_id AND provider = p_provider AND model_id = p_model_id
    AND effective_from <= now() AND (effective_to IS NULL OR effective_to > now());
  IF NOT FOUND THEN RAISE EXCEPTION 'active, approved provider pricing policy required for this model'; END IF;

  IF p_chapter_code !~ '^G(04|05|06R|07|08|09R)-M[0-9]{2}$'
     OR p_session_id !~ '^M[0-9]{2}-C[0-9]+-O[123]$'
     OR p_source_fingerprint !~ '^[a-f0-9]{64}$'
     OR p_prompt_sha256 !~ '^[a-f0-9]{64}$'
     OR p_provider <> 'google_gemini'
     OR p_model_id !~ '^[A-Za-z0-9._-]{2,120}$'
     OR p_pricing_policy_id IS NULL OR length(trim(p_pricing_policy_id)) NOT BETWEEN 3 AND 120
     OR p_idempotency_key IS NULL OR length(p_idempotency_key) NOT BETWEEN 16 AND 200
     OR p_request_manifest IS NULL OR jsonb_typeof(p_request_manifest) <> 'object'
     OR p_budget_limit_usd IS NULL OR p_budget_limit_usd <= 0
     OR p_max_prompt_tokens NOT BETWEEN 1 AND 200000
     OR p_max_output_tokens NOT BETWEEN 1 AND 100000
     OR p_max_attempts NOT BETWEEN 1 AND 10
     OR p_priority NOT BETWEEN 0 AND 1000 THEN
    RAISE EXCEPTION 'invalid AI authoring job request or budget policy';
  END IF;

  INSERT INTO cadas_video.ai_authoring_jobs (
    project_id, chapter_code, session_id, source_fingerprint, prompt_sha256,
    provider, model_id, pricing_policy_id, idempotency_key, request_manifest,
    budget_limit_usd, max_prompt_tokens, max_output_tokens, max_attempts,
    priority, created_by
  ) VALUES (
    p_project_id, p_chapter_code, p_session_id, p_source_fingerprint, p_prompt_sha256,
    p_provider, p_model_id, p_pricing_policy_id, p_idempotency_key, p_request_manifest,
    p_budget_limit_usd, p_max_prompt_tokens, p_max_output_tokens, p_max_attempts,
    p_priority, v_user_id
  ) ON CONFLICT (idempotency_key) DO NOTHING;

  SELECT * INTO v_existing FROM cadas_video.ai_authoring_jobs WHERE idempotency_key = p_idempotency_key;
  IF NOT FOUND THEN RAISE EXCEPTION 'AI authoring enqueue failed'; END IF;
  IF v_existing.project_id <> p_project_id
     OR v_existing.chapter_code <> p_chapter_code
     OR v_existing.session_id <> p_session_id
     OR v_existing.source_fingerprint <> p_source_fingerprint
     OR v_existing.prompt_sha256 <> p_prompt_sha256
     OR v_existing.provider <> p_provider
     OR v_existing.model_id <> p_model_id
     OR v_existing.pricing_policy_id <> p_pricing_policy_id
     OR v_existing.budget_limit_usd <> p_budget_limit_usd
     OR v_existing.request_manifest <> p_request_manifest THEN
    RAISE EXCEPTION 'idempotency key already belongs to a different AI authoring request';
  END IF;
  RETURN NEXT v_existing;
END;
$$;

CREATE OR REPLACE FUNCTION cadas_video.claim_ai_authoring_job(
  p_worker_id text,
  p_lease_seconds integer DEFAULT 120
)
RETURNS SETOF cadas_video.ai_authoring_jobs
LANGUAGE plpgsql SECURITY DEFINER
SET search_path = pg_catalog, cadas_video, public
SET row_security = off
AS $$
DECLARE v_job cadas_video.ai_authoring_jobs%ROWTYPE;
BEGIN
  IF cadas_video.current_ai_worker_id() IS DISTINCT FROM p_worker_id THEN
    RAISE EXCEPTION 'authenticated AI worker identity required';
  END IF;
  IF p_lease_seconds < 10 OR p_lease_seconds > 3600 THEN
    RAISE EXCEPTION 'lease_seconds must be between 10 and 3600';
  END IF;

  UPDATE cadas_video.ai_authoring_jobs
  SET status = 'dead_letter', worker_id = NULL, lease_expires_at = NULL,
      heartbeat_at = now(), finished_at = now()
  WHERE attempt >= max_attempts
    AND ((status IN ('queued','failed') AND available_at <= now())
      OR (status IN ('leased','running') AND lease_expires_at <= now()));

  UPDATE cadas_video.ai_authoring_jobs
  SET status = 'blocked_budget', worker_id = NULL, lease_expires_at = NULL,
      heartbeat_at = now(), finished_at = now(),
      error = jsonb_build_object('code','AI_BUDGET_EXHAUSTED','message','Accumulated estimated cost reached the job budget.')
  WHERE estimated_cost_total_usd >= budget_limit_usd
    AND status IN ('queued','failed')
    AND available_at <= now();

  WITH candidate AS (
    SELECT id FROM cadas_video.ai_authoring_jobs
    WHERE attempt < max_attempts
      AND estimated_cost_total_usd < budget_limit_usd
      AND ((status IN ('queued','failed') AND available_at <= now())
        OR (status IN ('leased','running') AND lease_expires_at <= now()))
    ORDER BY priority ASC, available_at ASC, created_at ASC
    FOR UPDATE SKIP LOCKED LIMIT 1
  )
  UPDATE cadas_video.ai_authoring_jobs AS job
  SET status = 'leased', worker_id = p_worker_id,
      lease_expires_at = now() + make_interval(secs => p_lease_seconds),
      heartbeat_at = now(), attempt = job.attempt + 1,
      started_at = COALESCE(job.started_at, now()), error = NULL
  FROM candidate WHERE job.id = candidate.id
  RETURNING job.* INTO v_job;
  IF NOT FOUND THEN RETURN; END IF;

  UPDATE cadas_video.ai_authoring_job_attempts
  SET status = 'lease_expired', finished_at = now()
  WHERE ai_authoring_job_id = v_job.id
    AND status IN ('claimed','running')
    AND attempt_number < v_job.attempt;

  INSERT INTO cadas_video.ai_authoring_job_attempts (
    ai_authoring_job_id, attempt_number, worker_id, pricing_policy_id, status, heartbeat_at
  ) VALUES (v_job.id, v_job.attempt, p_worker_id, v_job.pricing_policy_id, 'claimed', now());

  RETURN NEXT v_job;
END;
$$;

CREATE OR REPLACE FUNCTION cadas_video.heartbeat_ai_authoring_job(
  p_job_id uuid,
  p_worker_id text,
  p_lease_seconds integer DEFAULT 120
)
RETURNS boolean
LANGUAGE plpgsql SECURITY DEFINER
SET search_path = pg_catalog, cadas_video, public
SET row_security = off
AS $$
DECLARE v_updated_id uuid;
BEGIN
  IF cadas_video.current_ai_worker_id() IS DISTINCT FROM p_worker_id THEN
    RAISE EXCEPTION 'authenticated AI worker identity required';
  END IF;
  IF p_lease_seconds < 10 OR p_lease_seconds > 3600 THEN
    RAISE EXCEPTION 'lease_seconds must be between 10 and 3600';
  END IF;
  UPDATE cadas_video.ai_authoring_jobs
  SET status = 'running', heartbeat_at = now(),
      lease_expires_at = now() + make_interval(secs => p_lease_seconds)
  WHERE id = p_job_id AND worker_id = p_worker_id
    AND status IN ('leased','running') AND lease_expires_at > now()
  RETURNING id INTO v_updated_id;
  IF v_updated_id IS NULL THEN RETURN false; END IF;
  UPDATE cadas_video.ai_authoring_job_attempts
  SET status = 'running', heartbeat_at = now()
  WHERE ai_authoring_job_id = p_job_id AND worker_id = p_worker_id
    AND status IN ('claimed','running');
  RETURN true;
END;
$$;

CREATE OR REPLACE FUNCTION cadas_video.finish_ai_authoring_job(
  p_job_id uuid,
  p_worker_id text,
  p_succeeded boolean,
  p_error jsonb DEFAULT NULL,
  p_retry_delay_seconds integer DEFAULT 30,
  p_prompt_tokens bigint DEFAULT 0,
  p_output_tokens bigint DEFAULT 0,
  p_provider_response_id text DEFAULT NULL,
  p_result_manifest jsonb DEFAULT NULL
)
RETURNS text
LANGUAGE plpgsql SECURITY DEFINER
SET search_path = pg_catalog, cadas_video, public
SET row_security = off
AS $$
DECLARE
  v_job cadas_video.ai_authoring_jobs%ROWTYPE;
  v_policy cadas_video.ai_authoring_pricing_policies%ROWTYPE;
  v_attempt_cost numeric(18,10);
  v_token_ceiling_exceeded boolean;
  v_status text;
  v_attempt_status text;
  v_total_cost numeric(18,10);
  v_error jsonb;
BEGIN
  IF cadas_video.current_ai_worker_id() IS DISTINCT FROM p_worker_id THEN
    RAISE EXCEPTION 'authenticated AI worker identity required';
  END IF;
  IF p_succeeded IS NULL OR p_retry_delay_seconds IS NULL OR p_retry_delay_seconds < 0 OR p_retry_delay_seconds > 86400
     OR p_prompt_tokens IS NULL OR p_output_tokens IS NULL
     OR p_prompt_tokens < 0 OR p_output_tokens < 0 THEN
    RAISE EXCEPTION 'invalid retry delay, token usage, or cost';
  END IF;
  IF p_succeeded AND (p_result_manifest IS NULL OR jsonb_typeof(p_result_manifest) <> 'object') THEN
    RAISE EXCEPTION 'successful AI authoring job requires a result manifest';
  END IF;

  SELECT * INTO v_job FROM cadas_video.ai_authoring_jobs
  WHERE id = p_job_id AND worker_id = p_worker_id
    AND status IN ('leased','running') AND lease_expires_at > now()
  FOR UPDATE;
  IF NOT FOUND THEN RETURN 'lease_lost'; END IF;

  SELECT * INTO v_policy FROM cadas_video.ai_authoring_pricing_policies WHERE id = v_job.pricing_policy_id;
  IF NOT FOUND THEN RAISE EXCEPTION 'pinned AI pricing policy is missing'; END IF;
  v_attempt_cost := round((p_prompt_tokens::numeric * v_policy.input_usd_per_million_tokens + p_output_tokens::numeric * v_policy.output_usd_per_million_tokens) / 1000000, 10);
  v_total_cost := v_job.estimated_cost_total_usd + v_attempt_cost;
  v_token_ceiling_exceeded := p_prompt_tokens > v_job.max_prompt_tokens OR p_output_tokens > v_job.max_output_tokens;
  v_error := COALESCE(p_error, '{}'::jsonb);
  IF p_succeeded AND v_token_ceiling_exceeded THEN
    v_status := 'blocked_budget';
    v_attempt_status := 'budget_blocked';
    v_error := jsonb_build_object('code','AI_TOKEN_CEILING_EXCEEDED','message','Provider usage exceeded the job token ceiling; generated output is withheld.');
  ELSIF p_succeeded AND v_total_cost > v_job.budget_limit_usd THEN
    v_status := 'blocked_budget';
    v_attempt_status := 'budget_blocked';
    v_error := jsonb_build_object('code','AI_BUDGET_EXCEEDED','message','Provider completed, but the recorded cost exceeded the approved job budget.');
  ELSIF p_succeeded AND (p_prompt_tokens = 0 OR p_output_tokens = 0 OR COALESCE(trim(p_provider_response_id),'') = '') THEN
    RAISE EXCEPTION 'successful AI authoring job requires nonzero provider usage and a response id';
  ELSIF p_succeeded THEN
    v_status := 'succeeded';
    v_attempt_status := 'succeeded';
    v_error := NULL;
  ELSIF COALESCE(v_error->>'code','') IN ('RESOURCE_EXHAUSTED','QUOTA_EXCEEDED','RATE_LIMIT_EXCEEDED','GEMINI_KEY_POOL_COOLDOWN') THEN
    v_status := 'blocked_quota';
    v_attempt_status := 'quota_blocked';
  ELSIF v_total_cost >= v_job.budget_limit_usd THEN
    v_status := 'blocked_budget';
    v_attempt_status := 'budget_blocked';
  ELSIF v_job.attempt >= v_job.max_attempts THEN
    v_status := 'dead_letter';
    v_attempt_status := 'failed';
  ELSE
    v_status := 'failed';
    v_attempt_status := 'failed';
  END IF;

  UPDATE cadas_video.ai_authoring_jobs
  SET status = v_status,
      prompt_tokens_total = prompt_tokens_total + p_prompt_tokens,
      output_tokens_total = output_tokens_total + p_output_tokens,
      estimated_cost_total_usd = v_total_cost,
      result_manifest = CASE WHEN v_status = 'succeeded' THEN p_result_manifest ELSE NULL END,
      error = CASE WHEN v_status = 'succeeded' THEN NULL ELSE v_error END,
      available_at = CASE WHEN v_status = 'failed'
        THEN now() + make_interval(secs => p_retry_delay_seconds) ELSE available_at END,
      worker_id = NULL, lease_expires_at = NULL, heartbeat_at = now(),
      finished_at = CASE WHEN v_status IN ('succeeded','dead_letter','blocked_budget','blocked_quota') THEN now() ELSE NULL END
  WHERE id = p_job_id;

  UPDATE cadas_video.ai_authoring_job_attempts
  SET status = v_attempt_status,
      provider_response_id = p_provider_response_id,
      prompt_tokens = p_prompt_tokens,
      output_tokens = p_output_tokens,
      pricing_policy_id = v_job.pricing_policy_id,
      estimated_cost_usd = v_attempt_cost,
      finished_at = now(),
      error = CASE WHEN v_attempt_status IN ('succeeded') THEN NULL ELSE v_error END
  WHERE ai_authoring_job_id = p_job_id
    AND worker_id = p_worker_id
    AND status IN ('claimed','running');

  RETURN v_status;
END;
$$;

CREATE OR REPLACE FUNCTION cadas_video.can_read_ai_authoring_job(p_project_id uuid)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER
SET search_path = pg_catalog, cadas_video
SET row_security = off
AS $fn$
  SELECT cadas_video.has_project_role(p_project_id, ARRAY['producer','administrator','academic_reviewer'])
$fn$;

ALTER FUNCTION cadas_video.current_ai_worker_id() OWNER TO cadas_video_ai_worker_fn;
ALTER FUNCTION cadas_video.ai_worker_owns_live_job(uuid) OWNER TO cadas_video_ai_worker_fn;
ALTER FUNCTION cadas_video.enqueue_ai_authoring_job(uuid,text,text,text,text,text,text,text,text,jsonb,numeric,integer,integer,integer,integer) OWNER TO cadas_video_ai_worker_fn;
ALTER FUNCTION cadas_video.claim_ai_authoring_job(text,integer) OWNER TO cadas_video_ai_worker_fn;
ALTER FUNCTION cadas_video.heartbeat_ai_authoring_job(uuid,text,integer) OWNER TO cadas_video_ai_worker_fn;
ALTER FUNCTION cadas_video.finish_ai_authoring_job(uuid,text,boolean,jsonb,integer,bigint,bigint,text,jsonb) OWNER TO cadas_video_ai_worker_fn;
ALTER FUNCTION cadas_video.can_read_ai_authoring_job(uuid) OWNER TO cadas_video_ai_worker_fn;
REVOKE CREATE ON SCHEMA cadas_video FROM cadas_video_ai_worker_fn;

REVOKE ALL ON FUNCTION cadas_video.current_ai_worker_id() FROM PUBLIC;
REVOKE ALL ON FUNCTION cadas_video.ai_worker_owns_live_job(uuid) FROM PUBLIC;
REVOKE ALL ON FUNCTION cadas_video.claim_ai_authoring_job(text,integer) FROM PUBLIC;
REVOKE ALL ON FUNCTION cadas_video.heartbeat_ai_authoring_job(uuid,text,integer) FROM PUBLIC;
REVOKE ALL ON FUNCTION cadas_video.finish_ai_authoring_job(uuid,text,boolean,jsonb,integer,bigint,bigint,text,jsonb) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION cadas_video.current_ai_worker_id() TO cadas_video_ai_worker;
GRANT EXECUTE ON FUNCTION cadas_video.ai_worker_owns_live_job(uuid) TO cadas_video_ai_worker;
GRANT EXECUTE ON FUNCTION cadas_video.claim_ai_authoring_job(text,integer) TO cadas_video_ai_worker;
GRANT EXECUTE ON FUNCTION cadas_video.heartbeat_ai_authoring_job(uuid,text,integer) TO cadas_video_ai_worker;
GRANT EXECUTE ON FUNCTION cadas_video.finish_ai_authoring_job(uuid,text,boolean,jsonb,integer,bigint,bigint,text,jsonb) TO cadas_video_ai_worker;

REVOKE ALL ON FUNCTION cadas_video.enqueue_ai_authoring_job(uuid,text,text,text,text,text,text,text,text,jsonb,numeric,integer,integer,integer,integer) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION cadas_video.enqueue_ai_authoring_job(uuid,text,text,text,text,text,text,text,text,jsonb,numeric,integer,integer,integer,integer) TO PUBLIC;
REVOKE ALL ON FUNCTION cadas_video.can_read_ai_authoring_job(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION cadas_video.can_read_ai_authoring_job(uuid) TO PUBLIC;

COMMENT ON TABLE cadas_video.ai_authoring_pricing_policies IS
  'Immutable approved Gemini model pricing versions. Job cost is calculated from this pinned policy and provider token usage.';
COMMENT ON TABLE cadas_video.ai_authoring_jobs IS
  'Dedicated source-bound AI lesson authoring queue. Never reuse render_jobs for model calls.';
COMMENT ON TABLE cadas_video.ai_authoring_job_attempts IS
  'Per-attempt provider response, token usage, cost, lease and failure history for AI authoring.';
COMMENT ON TABLE cadas_video.ai_authoring_artifacts IS
  'Immutable AI authoring artifact registry. Private assessment URI is never exposed to student roles.';
COMMENT ON FUNCTION cadas_video.claim_ai_authoring_job(text, integer) IS
  'Atomically claims one AI authoring job using FOR UPDATE SKIP LOCKED and a bounded signed-worker lease.';
COMMENT ON FUNCTION cadas_video.finish_ai_authoring_job(uuid,text,boolean,jsonb,integer,bigint,bigint,text,jsonb) IS
  'Finishes, retries, dead-letters, or blocks an AI job for quota/budget while recording provider usage.';
),
  input_usd_per_million_tokens numeric(14,8) NOT NULL CHECK (input_usd_per_million_tokens >= 0),
  output_usd_per_million_tokens numeric(14,8) NOT NULL CHECK (output_usd_per_million_tokens >= 0),
  effective_from timestamptz NOT NULL,
  effective_to timestamptz,
  approved_by uuid NOT NULL REFERENCES cadas_video.users(id),
  created_at timestamptz NOT NULL DEFAULT now(),
  CHECK (effective_to IS NULL OR effective_to > effective_from)
);
ALTER TABLE cadas_video.ai_authoring_pricing_policies ENABLE ROW LEVEL SECURITY;
ALTER TABLE cadas_video.ai_authoring_pricing_policies FORCE ROW LEVEL SECURITY;
GRANT SELECT, INSERT ON cadas_video.ai_authoring_pricing_policies TO cadas_video_ai_worker_fn;
REVOKE ALL ON cadas_video.ai_authoring_pricing_policies FROM PUBLIC;

CREATE OR REPLACE FUNCTION cadas_video.reject_ai_pricing_policy_mutation()
RETURNS trigger
LANGUAGE plpgsql
AS $
BEGIN
  RAISE EXCEPTION 'AI pricing policies are immutable; create a new version instead';
END;
$;
REVOKE ALL ON FUNCTION cadas_video.reject_ai_pricing_policy_mutation() FROM PUBLIC;
CREATE TRIGGER ai_authoring_pricing_policy_immutable
BEFORE UPDATE OR DELETE ON cadas_video.ai_authoring_pricing_policies
FOR EACH ROW EXECUTE FUNCTION cadas_video.reject_ai_pricing_policy_mutation();

CREATE TABLE IF NOT EXISTS cadas_video.ai_authoring_jobs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES cadas_video.projects(id) ON DELETE CASCADE,
  chapter_code text NOT NULL CHECK (chapter_code ~ '^G(04|05|06R|07|08|09R)-M[0-9]{2}$'),
  session_id text NOT NULL CHECK (session_id ~ '^M[0-9]{2}-C[0-9]+-O[123]$'),
  source_fingerprint char(64) NOT NULL CHECK (source_fingerprint ~ '^[a-f0-9]{64}$'),
  prompt_sha256 char(64) NOT NULL CHECK (prompt_sha256 ~ '^[a-f0-9]{64}$'),
  provider text NOT NULL CHECK (provider IN ('google_gemini')),
  model_id text NOT NULL CHECK (model_id ~ '^[A-Za-z0-9._-]{2,120}$'),
  pricing_policy_id text NOT NULL CHECK (length(trim(pricing_policy_id)) BETWEEN 3 AND 120),
  idempotency_key text NOT NULL UNIQUE CHECK (length(idempotency_key) BETWEEN 16 AND 200),
  request_manifest jsonb NOT NULL CHECK (jsonb_typeof(request_manifest) = 'object'),
  result_manifest jsonb CHECK (result_manifest IS NULL OR jsonb_typeof(result_manifest) = 'object'),
  status text NOT NULL DEFAULT 'queued' CHECK (status IN (
    'queued','leased','running','succeeded','failed','cancelled',
    'dead_letter','blocked_budget','blocked_quota'
  )),
  priority integer NOT NULL DEFAULT 100 CHECK (priority BETWEEN 0 AND 1000),
  available_at timestamptz NOT NULL DEFAULT now(),
  attempt integer NOT NULL DEFAULT 0 CHECK (attempt >= 0),
  max_attempts integer NOT NULL DEFAULT 3 CHECK (max_attempts BETWEEN 1 AND 10),
  max_prompt_tokens integer NOT NULL DEFAULT 30000 CHECK (max_prompt_tokens BETWEEN 1 AND 200000),
  max_output_tokens integer NOT NULL DEFAULT 12000 CHECK (max_output_tokens BETWEEN 1 AND 100000),
  prompt_tokens_total bigint NOT NULL DEFAULT 0 CHECK (prompt_tokens_total >= 0),
  output_tokens_total bigint NOT NULL DEFAULT 0 CHECK (output_tokens_total >= 0),
  estimated_cost_total_usd numeric(18,10) NOT NULL DEFAULT 0 CHECK (estimated_cost_total_usd >= 0),
  budget_limit_usd numeric(18,10) NOT NULL CHECK (budget_limit_usd > 0),
  worker_id text,
  lease_expires_at timestamptz,
  heartbeat_at timestamptz,
  created_by uuid NOT NULL REFERENCES cadas_video.users(id),
  created_at timestamptz NOT NULL DEFAULT now(),
  started_at timestamptz,
  finished_at timestamptz,
  error jsonb,
  CHECK ((status IN ('leased','running')) = (worker_id IS NOT NULL AND lease_expires_at IS NOT NULL))
);

CREATE INDEX IF NOT EXISTS idx_ai_authoring_queue
  ON cadas_video.ai_authoring_jobs(priority, available_at, created_at)
  WHERE status IN ('queued','failed');
CREATE INDEX IF NOT EXISTS idx_ai_authoring_project_created
  ON cadas_video.ai_authoring_jobs(project_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_ai_authoring_source
  ON cadas_video.ai_authoring_jobs(chapter_code, session_id, source_fingerprint);

CREATE TABLE IF NOT EXISTS cadas_video.ai_authoring_job_attempts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  ai_authoring_job_id uuid NOT NULL REFERENCES cadas_video.ai_authoring_jobs(id) ON DELETE CASCADE,
  attempt_number integer NOT NULL CHECK (attempt_number > 0),
  worker_id text NOT NULL,
  status text NOT NULL CHECK (status IN (
    'claimed','running','succeeded','failed','lease_expired','quota_blocked','budget_blocked'
  )),
  provider_response_id text,
  prompt_tokens bigint NOT NULL DEFAULT 0 CHECK (prompt_tokens >= 0),
  output_tokens bigint NOT NULL DEFAULT 0 CHECK (output_tokens >= 0),
  estimated_cost_usd numeric(18,10) NOT NULL DEFAULT 0 CHECK (estimated_cost_usd >= 0),
  started_at timestamptz NOT NULL DEFAULT now(),
  heartbeat_at timestamptz,
  finished_at timestamptz,
  error jsonb,
  UNIQUE(ai_authoring_job_id, attempt_number)
);
CREATE INDEX IF NOT EXISTS idx_ai_authoring_attempts_job
  ON cadas_video.ai_authoring_job_attempts(ai_authoring_job_id, attempt_number DESC);

CREATE TABLE IF NOT EXISTS cadas_video.ai_authoring_artifacts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  ai_authoring_job_id uuid NOT NULL REFERENCES cadas_video.ai_authoring_jobs(id) ON DELETE CASCADE,
  artifact_type text NOT NULL CHECK (artifact_type IN (
    'student_lesson','private_assessment','generation_manifest','html_candidate'
  )),
  storage_uri text NOT NULL CHECK (length(trim(storage_uri)) BETWEEN 1 AND 2048),
  sha256 char(64) NOT NULL CHECK (sha256 ~ '^[a-f0-9]{64}$'),
  mime_type text NOT NULL,
  byte_size bigint NOT NULL CHECK (byte_size >= 0),
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb CHECK (jsonb_typeof(metadata) = 'object'),
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(ai_authoring_job_id, artifact_type, sha256)
);
CREATE INDEX IF NOT EXISTS idx_ai_authoring_artifacts_job
  ON cadas_video.ai_authoring_artifacts(ai_authoring_job_id, artifact_type);

-- Application readers can inspect jobs and provenance, but private artifact URIs
-- are visible only to producer/admin/academic-reviewer roles.
ALTER TABLE cadas_video.ai_authoring_jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE cadas_video.ai_authoring_jobs FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS ai_authoring_jobs_member_read ON cadas_video.ai_authoring_jobs;
CREATE POLICY ai_authoring_jobs_member_read ON cadas_video.ai_authoring_jobs FOR SELECT
USING (cadas_video.has_project_role(project_id, ARRAY['producer','administrator','academic_reviewer']));
DROP POLICY IF EXISTS ai_authoring_jobs_worker_read ON cadas_video.ai_authoring_jobs;
CREATE POLICY ai_authoring_jobs_worker_read ON cadas_video.ai_authoring_jobs FOR SELECT
USING (
  worker_id = cadas_video.current_ai_worker_id()
  AND status IN ('leased','running')
  AND lease_expires_at > now()
);

ALTER TABLE cadas_video.ai_authoring_job_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE cadas_video.ai_authoring_job_attempts FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS ai_authoring_attempts_member_read ON cadas_video.ai_authoring_job_attempts;
CREATE POLICY ai_authoring_attempts_member_read ON cadas_video.ai_authoring_job_attempts FOR SELECT
USING (EXISTS (
  SELECT 1 FROM cadas_video.ai_authoring_jobs job
  WHERE job.id = ai_authoring_job_id
    AND cadas_video.has_project_role(job.project_id, ARRAY['producer','administrator','academic_reviewer'])
));
DROP POLICY IF EXISTS ai_authoring_attempts_worker_read ON cadas_video.ai_authoring_job_attempts;
CREATE POLICY ai_authoring_attempts_worker_read ON cadas_video.ai_authoring_job_attempts FOR SELECT
USING (EXISTS (
  SELECT 1 FROM cadas_video.ai_authoring_jobs job
  WHERE job.id = ai_authoring_job_id
    AND job.worker_id = cadas_video.current_ai_worker_id()
    AND job.status IN ('leased','running')
    AND job.lease_expires_at > now()
));

ALTER TABLE cadas_video.ai_authoring_artifacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE cadas_video.ai_authoring_artifacts FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS ai_authoring_artifacts_reviewer_read ON cadas_video.ai_authoring_artifacts;
CREATE POLICY ai_authoring_artifacts_reviewer_read ON cadas_video.ai_authoring_artifacts FOR SELECT
USING (EXISTS (
  SELECT 1 FROM cadas_video.ai_authoring_jobs job
  WHERE job.id = ai_authoring_job_id
    AND cadas_video.has_project_role(job.project_id, ARRAY['producer','administrator','academic_reviewer'])
));
DROP POLICY IF EXISTS ai_authoring_artifacts_worker_read ON cadas_video.ai_authoring_artifacts;
CREATE POLICY ai_authoring_artifacts_worker_read ON cadas_video.ai_authoring_artifacts FOR SELECT
USING (EXISTS (
  SELECT 1 FROM cadas_video.ai_authoring_jobs job
  WHERE job.id = ai_authoring_job_id
    AND job.worker_id = cadas_video.current_ai_worker_id()
    AND job.status IN ('leased','running')
    AND job.lease_expires_at > now()
));
DROP POLICY IF EXISTS ai_authoring_artifacts_worker_insert ON cadas_video.ai_authoring_artifacts;
CREATE POLICY ai_authoring_artifacts_worker_insert ON cadas_video.ai_authoring_artifacts FOR INSERT
WITH CHECK (cadas_video.ai_worker_owns_live_job(ai_authoring_job_id));

GRANT USAGE ON SCHEMA cadas_video TO cadas_video_ai_worker;
GRANT SELECT ON cadas_video.ai_authoring_jobs TO cadas_video_ai_worker;
GRANT SELECT ON cadas_video.ai_authoring_job_attempts TO cadas_video_ai_worker;
GRANT SELECT, INSERT ON cadas_video.ai_authoring_artifacts TO cadas_video_ai_worker;

GRANT USAGE, CREATE ON SCHEMA cadas_video TO cadas_video_ai_worker_fn;
GRANT SELECT ON cadas_video.security_config TO cadas_video_ai_worker_fn;
GRANT SELECT ON cadas_video.projects, cadas_video.project_members, cadas_video.users TO cadas_video_ai_worker_fn;
GRANT SELECT, INSERT, UPDATE ON cadas_video.ai_authoring_jobs TO cadas_video_ai_worker_fn;
GRANT SELECT, INSERT, UPDATE ON cadas_video.ai_authoring_job_attempts TO cadas_video_ai_worker_fn;
GRANT SELECT, INSERT ON cadas_video.ai_authoring_artifacts TO cadas_video_ai_worker_fn;

CREATE OR REPLACE FUNCTION cadas_video.current_ai_worker_id()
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
  IF v_claims->>'audience' <> 'cadas-video-ai-worker'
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

CREATE OR REPLACE FUNCTION cadas_video.ai_worker_owns_live_job(p_job_id uuid)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER
SET search_path = pg_catalog, cadas_video
SET row_security = off
AS $fn$
  SELECT EXISTS (
    SELECT 1 FROM cadas_video.ai_authoring_jobs job
    WHERE job.id = p_job_id
      AND job.worker_id = cadas_video.current_ai_worker_id()
      AND job.status IN ('leased','running')
      AND job.lease_expires_at > now()
  )
$fn$;

CREATE OR REPLACE FUNCTION cadas_video.enqueue_ai_authoring_job(
  p_project_id uuid,
  p_chapter_code text,
  p_session_id text,
  p_source_fingerprint text,
  p_prompt_sha256 text,
  p_provider text,
  p_model_id text,
  p_pricing_policy_id text,
  p_idempotency_key text,
  p_request_manifest jsonb,
  p_budget_limit_usd numeric,
  p_max_prompt_tokens integer DEFAULT 30000,
  p_max_output_tokens integer DEFAULT 12000,
  p_max_attempts integer DEFAULT 3,
  p_priority integer DEFAULT 100
)
RETURNS SETOF cadas_video.ai_authoring_jobs
LANGUAGE plpgsql SECURITY DEFINER
SET search_path = pg_catalog, cadas_video
SET row_security = off
AS $$
DECLARE
  v_user_id uuid;
  v_project_status text;
  v_existing cadas_video.ai_authoring_jobs%ROWTYPE;
BEGIN
  v_user_id := cadas_video.current_app_user_id();
  IF v_user_id IS NULL OR NOT cadas_video.has_project_role(p_project_id, ARRAY['producer','administrator']) THEN
    RAISE EXCEPTION 'producer or administrator project identity required';
  END IF;
  SELECT status INTO v_project_status FROM cadas_video.projects WHERE id = p_project_id;
  IF v_project_status IS DISTINCT FROM 'active' THEN RAISE EXCEPTION 'active project required'; END IF;
  IF p_chapter_code !~ '^G(04|05|06R|07|08|09R)-M[0-9]{2}$'
     OR p_session_id !~ '^M[0-9]{2}-C[0-9]+-O[123]$'
     OR p_source_fingerprint !~ '^[a-f0-9]{64}$'
     OR p_prompt_sha256 !~ '^[a-f0-9]{64}$'
     OR p_provider <> 'google_gemini'
     OR p_model_id !~ '^[A-Za-z0-9._-]{2,120}$'
     OR p_pricing_policy_id IS NULL OR length(trim(p_pricing_policy_id)) NOT BETWEEN 3 AND 120
     OR p_idempotency_key IS NULL OR length(p_idempotency_key) NOT BETWEEN 16 AND 200
     OR p_request_manifest IS NULL OR jsonb_typeof(p_request_manifest) <> 'object'
     OR p_budget_limit_usd IS NULL OR p_budget_limit_usd <= 0
     OR p_max_prompt_tokens NOT BETWEEN 1 AND 200000
     OR p_max_output_tokens NOT BETWEEN 1 AND 100000
     OR p_max_attempts NOT BETWEEN 1 AND 10
     OR p_priority NOT BETWEEN 0 AND 1000 THEN
    RAISE EXCEPTION 'invalid AI authoring job request or budget policy';
  END IF;

  INSERT INTO cadas_video.ai_authoring_jobs (
    project_id, chapter_code, session_id, source_fingerprint, prompt_sha256,
    provider, model_id, pricing_policy_id, idempotency_key, request_manifest,
    budget_limit_usd, max_prompt_tokens, max_output_tokens, max_attempts,
    priority, created_by
  ) VALUES (
    p_project_id, p_chapter_code, p_session_id, p_source_fingerprint, p_prompt_sha256,
    p_provider, p_model_id, p_pricing_policy_id, p_idempotency_key, p_request_manifest,
    p_budget_limit_usd, p_max_prompt_tokens, p_max_output_tokens, p_max_attempts,
    p_priority, v_user_id
  ) ON CONFLICT (idempotency_key) DO NOTHING;

  SELECT * INTO v_existing FROM cadas_video.ai_authoring_jobs WHERE idempotency_key = p_idempotency_key;
  IF NOT FOUND THEN RAISE EXCEPTION 'AI authoring enqueue failed'; END IF;
  IF v_existing.project_id <> p_project_id
     OR v_existing.chapter_code <> p_chapter_code
     OR v_existing.session_id <> p_session_id
     OR v_existing.source_fingerprint <> p_source_fingerprint
     OR v_existing.prompt_sha256 <> p_prompt_sha256
     OR v_existing.provider <> p_provider
     OR v_existing.model_id <> p_model_id
     OR v_existing.pricing_policy_id <> p_pricing_policy_id
     OR v_existing.budget_limit_usd <> p_budget_limit_usd
     OR v_existing.request_manifest <> p_request_manifest THEN
    RAISE EXCEPTION 'idempotency key already belongs to a different AI authoring request';
  END IF;
  RETURN NEXT v_existing;
END;
$$;

CREATE OR REPLACE FUNCTION cadas_video.claim_ai_authoring_job(
  p_worker_id text,
  p_lease_seconds integer DEFAULT 120
)
RETURNS SETOF cadas_video.ai_authoring_jobs
LANGUAGE plpgsql SECURITY DEFINER
SET search_path = pg_catalog, cadas_video, public
SET row_security = off
AS $$
DECLARE v_job cadas_video.ai_authoring_jobs%ROWTYPE;
BEGIN
  IF cadas_video.current_ai_worker_id() IS DISTINCT FROM p_worker_id THEN
    RAISE EXCEPTION 'authenticated AI worker identity required';
  END IF;
  IF p_lease_seconds < 10 OR p_lease_seconds > 3600 THEN
    RAISE EXCEPTION 'lease_seconds must be between 10 and 3600';
  END IF;

  UPDATE cadas_video.ai_authoring_jobs
  SET status = 'dead_letter', worker_id = NULL, lease_expires_at = NULL,
      heartbeat_at = now(), finished_at = now()
  WHERE attempt >= max_attempts
    AND ((status IN ('queued','failed') AND available_at <= now())
      OR (status IN ('leased','running') AND lease_expires_at <= now()));

  UPDATE cadas_video.ai_authoring_jobs
  SET status = 'blocked_budget', worker_id = NULL, lease_expires_at = NULL,
      heartbeat_at = now(), finished_at = now(),
      error = jsonb_build_object('code','AI_BUDGET_EXHAUSTED','message','Accumulated estimated cost reached the job budget.')
  WHERE estimated_cost_total_usd >= budget_limit_usd
    AND status IN ('queued','failed')
    AND available_at <= now();

  WITH candidate AS (
    SELECT id FROM cadas_video.ai_authoring_jobs
    WHERE attempt < max_attempts
      AND estimated_cost_total_usd < budget_limit_usd
      AND ((status IN ('queued','failed') AND available_at <= now())
        OR (status IN ('leased','running') AND lease_expires_at <= now()))
    ORDER BY priority ASC, available_at ASC, created_at ASC
    FOR UPDATE SKIP LOCKED LIMIT 1
  )
  UPDATE cadas_video.ai_authoring_jobs AS job
  SET status = 'leased', worker_id = p_worker_id,
      lease_expires_at = now() + make_interval(secs => p_lease_seconds),
      heartbeat_at = now(), attempt = job.attempt + 1,
      started_at = COALESCE(job.started_at, now()), error = NULL
  FROM candidate WHERE job.id = candidate.id
  RETURNING job.* INTO v_job;
  IF NOT FOUND THEN RETURN; END IF;

  UPDATE cadas_video.ai_authoring_job_attempts
  SET status = 'lease_expired', finished_at = now()
  WHERE ai_authoring_job_id = v_job.id
    AND status IN ('claimed','running')
    AND attempt_number < v_job.attempt;

  INSERT INTO cadas_video.ai_authoring_job_attempts (
    ai_authoring_job_id, attempt_number, worker_id, status, heartbeat_at
  ) VALUES (v_job.id, v_job.attempt, p_worker_id, 'claimed', now());

  RETURN NEXT v_job;
END;
$$;

CREATE OR REPLACE FUNCTION cadas_video.heartbeat_ai_authoring_job(
  p_job_id uuid,
  p_worker_id text,
  p_lease_seconds integer DEFAULT 120
)
RETURNS boolean
LANGUAGE plpgsql SECURITY DEFINER
SET search_path = pg_catalog, cadas_video, public
SET row_security = off
AS $$
DECLARE v_updated_id uuid;
BEGIN
  IF cadas_video.current_ai_worker_id() IS DISTINCT FROM p_worker_id THEN
    RAISE EXCEPTION 'authenticated AI worker identity required';
  END IF;
  IF p_lease_seconds < 10 OR p_lease_seconds > 3600 THEN
    RAISE EXCEPTION 'lease_seconds must be between 10 and 3600';
  END IF;
  UPDATE cadas_video.ai_authoring_jobs
  SET status = 'running', heartbeat_at = now(),
      lease_expires_at = now() + make_interval(secs => p_lease_seconds)
  WHERE id = p_job_id AND worker_id = p_worker_id
    AND status IN ('leased','running') AND lease_expires_at > now()
  RETURNING id INTO v_updated_id;
  IF v_updated_id IS NULL THEN RETURN false; END IF;
  UPDATE cadas_video.ai_authoring_job_attempts
  SET status = 'running', heartbeat_at = now()
  WHERE ai_authoring_job_id = p_job_id AND worker_id = p_worker_id
    AND status IN ('claimed','running');
  RETURN true;
END;
$$;

CREATE OR REPLACE FUNCTION cadas_video.finish_ai_authoring_job(
  p_job_id uuid,
  p_worker_id text,
  p_succeeded boolean,
  p_error jsonb DEFAULT NULL,
  p_retry_delay_seconds integer DEFAULT 30,
  p_prompt_tokens bigint DEFAULT 0,
  p_output_tokens bigint DEFAULT 0,
  p_provider_response_id text DEFAULT NULL,
  p_result_manifest jsonb DEFAULT NULL
)
RETURNS text
LANGUAGE plpgsql SECURITY DEFINER
SET search_path = pg_catalog, cadas_video, public
SET row_security = off
AS $$
DECLARE
  v_job cadas_video.ai_authoring_jobs%ROWTYPE;
  v_policy cadas_video.ai_authoring_pricing_policies%ROWTYPE;
  v_attempt_cost numeric(18,10);
  v_status text;
  v_attempt_status text;
  v_total_cost numeric(18,10);
  v_error jsonb;
BEGIN
  IF cadas_video.current_ai_worker_id() IS DISTINCT FROM p_worker_id THEN
    RAISE EXCEPTION 'authenticated AI worker identity required';
  END IF;
  IF p_retry_delay_seconds < 0 OR p_retry_delay_seconds > 86400
     OR p_prompt_tokens IS NULL OR p_output_tokens IS NULL
     OR p_prompt_tokens < 0 OR p_output_tokens < 0 THEN
    RAISE EXCEPTION 'invalid retry delay or token usage';
  END IF;
  IF p_succeeded AND (p_result_manifest IS NULL OR jsonb_typeof(p_result_manifest) <> 'object') THEN
    RAISE EXCEPTION 'successful AI authoring job requires a result manifest';
  END IF;

  SELECT * INTO v_job FROM cadas_video.ai_authoring_jobs
  WHERE id = p_job_id AND worker_id = p_worker_id
    AND status IN ('leased','running') AND lease_expires_at > now()
  FOR UPDATE;
  IF NOT FOUND THEN RETURN 'lease_lost'; END IF;

  SELECT * INTO v_policy FROM cadas_video.ai_authoring_pricing_policies WHERE id = v_job.pricing_policy_id;
  IF NOT FOUND THEN RAISE EXCEPTION 'pinned AI pricing policy is missing'; END IF;
  v_attempt_cost := round((p_prompt_tokens::numeric * v_policy.input_usd_per_million_tokens + p_output_tokens::numeric * v_policy.output_usd_per_million_tokens) / 1000000, 6);
  v_total_cost := v_job.estimated_cost_total_usd + v_attempt_cost;
  v_error := COALESCE(p_error, '{}'::jsonb);
  IF p_succeeded AND v_total_cost > v_job.budget_limit_usd THEN
    v_status := 'blocked_budget';
    v_attempt_status := 'budget_blocked';
    v_error := jsonb_build_object('code','AI_BUDGET_EXCEEDED','message','Provider completed, but the recorded cost exceeded the approved job budget.');
  ELSIF p_succeeded THEN
    v_status := 'succeeded';
    v_attempt_status := 'succeeded';
    v_error := NULL;
  ELSIF COALESCE(v_error->>'code','') IN ('RESOURCE_EXHAUSTED','QUOTA_EXCEEDED','RATE_LIMIT_EXCEEDED','GEMINI_KEY_POOL_COOLDOWN') THEN
    v_status := 'blocked_quota';
    v_attempt_status := 'quota_blocked';
  ELSIF v_total_cost >= v_job.budget_limit_usd THEN
    v_status := 'blocked_budget';
    v_attempt_status := 'budget_blocked';
  ELSIF v_job.attempt >= v_job.max_attempts THEN
    v_status := 'dead_letter';
    v_attempt_status := 'failed';
  ELSE
    v_status := 'failed';
    v_attempt_status := 'failed';
  END IF;

  UPDATE cadas_video.ai_authoring_jobs
  SET status = v_status,
      prompt_tokens_total = prompt_tokens_total + p_prompt_tokens,
      output_tokens_total = output_tokens_total + p_output_tokens,
      estimated_cost_total_usd = v_total_cost,
      result_manifest = CASE WHEN v_status = 'succeeded' THEN p_result_manifest ELSE NULL END,
      error = CASE WHEN v_status = 'succeeded' THEN NULL ELSE v_error END,
      available_at = CASE WHEN v_status = 'failed'
        THEN now() + make_interval(secs => p_retry_delay_seconds) ELSE available_at END,
      worker_id = NULL, lease_expires_at = NULL, heartbeat_at = now(),
      finished_at = CASE WHEN v_status IN ('succeeded','dead_letter','blocked_budget','blocked_quota') THEN now() ELSE NULL END
  WHERE id = p_job_id;

  UPDATE cadas_video.ai_authoring_job_attempts
  SET status = v_attempt_status,
      provider_response_id = p_provider_response_id,
      prompt_tokens = p_prompt_tokens,
      output_tokens = p_output_tokens,
      pricing_policy_id = v_job.pricing_policy_id,
      estimated_cost_usd = v_attempt_cost,
      finished_at = now(),
      error = CASE WHEN v_attempt_status IN ('succeeded') THEN NULL ELSE v_error END
  WHERE ai_authoring_job_id = p_job_id
    AND worker_id = p_worker_id
    AND status IN ('claimed','running');

  RETURN v_status;
END;
$$;

CREATE OR REPLACE FUNCTION cadas_video.can_read_ai_authoring_job(p_project_id uuid)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER
SET search_path = pg_catalog, cadas_video
SET row_security = off
AS $fn$
  SELECT cadas_video.has_project_role(p_project_id, ARRAY['producer','administrator','academic_reviewer'])
$fn$;

ALTER FUNCTION cadas_video.current_ai_worker_id() OWNER TO cadas_video_ai_worker_fn;
ALTER FUNCTION cadas_video.ai_worker_owns_live_job(uuid) OWNER TO cadas_video_ai_worker_fn;
ALTER FUNCTION cadas_video.enqueue_ai_authoring_job(uuid,text,text,text,text,text,text,text,text,jsonb,numeric,integer,integer,integer,integer) OWNER TO cadas_video_ai_worker_fn;
ALTER FUNCTION cadas_video.claim_ai_authoring_job(text,integer) OWNER TO cadas_video_ai_worker_fn;
ALTER FUNCTION cadas_video.heartbeat_ai_authoring_job(uuid,text,integer) OWNER TO cadas_video_ai_worker_fn;
ALTER FUNCTION cadas_video.finish_ai_authoring_job(uuid,text,boolean,jsonb,integer,bigint,bigint,numeric,text,jsonb) OWNER TO cadas_video_ai_worker_fn;
ALTER FUNCTION cadas_video.can_read_ai_authoring_job(uuid) OWNER TO cadas_video_ai_worker_fn;
REVOKE CREATE ON SCHEMA cadas_video FROM cadas_video_ai_worker_fn;

REVOKE ALL ON FUNCTION cadas_video.current_ai_worker_id() FROM PUBLIC;
REVOKE ALL ON FUNCTION cadas_video.ai_worker_owns_live_job(uuid) FROM PUBLIC;
REVOKE ALL ON FUNCTION cadas_video.claim_ai_authoring_job(text,integer) FROM PUBLIC;
REVOKE ALL ON FUNCTION cadas_video.heartbeat_ai_authoring_job(uuid,text,integer) FROM PUBLIC;
REVOKE ALL ON FUNCTION cadas_video.finish_ai_authoring_job(uuid,text,boolean,jsonb,integer,bigint,bigint,numeric,text,jsonb) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION cadas_video.current_ai_worker_id() TO cadas_video_ai_worker;
GRANT EXECUTE ON FUNCTION cadas_video.ai_worker_owns_live_job(uuid) TO cadas_video_ai_worker;
GRANT EXECUTE ON FUNCTION cadas_video.claim_ai_authoring_job(text,integer) TO cadas_video_ai_worker;
GRANT EXECUTE ON FUNCTION cadas_video.heartbeat_ai_authoring_job(uuid,text,integer) TO cadas_video_ai_worker;
GRANT EXECUTE ON FUNCTION cadas_video.finish_ai_authoring_job(uuid,text,boolean,jsonb,integer,bigint,bigint,numeric,text,jsonb) TO cadas_video_ai_worker;

REVOKE ALL ON FUNCTION cadas_video.enqueue_ai_authoring_job(uuid,text,text,text,text,text,text,text,text,jsonb,numeric,integer,integer,integer,integer) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION cadas_video.enqueue_ai_authoring_job(uuid,text,text,text,text,text,text,text,text,jsonb,numeric,integer,integer,integer,integer) TO PUBLIC;
REVOKE ALL ON FUNCTION cadas_video.can_read_ai_authoring_job(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION cadas_video.can_read_ai_authoring_job(uuid) TO PUBLIC;

COMMENT ON TABLE cadas_video.ai_authoring_jobs IS
  'Dedicated source-bound AI lesson authoring queue. Never reuse render_jobs for model calls.';
COMMENT ON TABLE cadas_video.ai_authoring_job_attempts IS
  'Per-attempt provider response, token usage, cost, lease and failure history for AI authoring.';
COMMENT ON TABLE cadas_video.ai_authoring_artifacts IS
  'Immutable AI authoring artifact registry. Private assessment URI is never exposed to student roles.';
COMMENT ON FUNCTION cadas_video.claim_ai_authoring_job(text, integer) IS
  'Atomically claims one AI authoring job using FOR UPDATE SKIP LOCKED and a bounded signed-worker lease.';
COMMENT ON FUNCTION cadas_video.finish_ai_authoring_job(uuid,text,boolean,jsonb,integer,bigint,bigint,numeric,text,jsonb) IS
  'Finishes, retries, dead-letters, or blocks an AI job for quota/budget while recording provider usage.';
