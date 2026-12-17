-- Unknown provider usage must never be retried automatically: a worker can
-- disappear after Gemini accepted a request but before its usage sidecar commits.
ALTER TABLE cadas_video.ai_authoring_jobs
  ADD COLUMN IF NOT EXISTS provider_request_started_at timestamptz;

ALTER TABLE cadas_video.ai_authoring_jobs
  DROP CONSTRAINT IF EXISTS ai_authoring_jobs_status_check;
ALTER TABLE cadas_video.ai_authoring_jobs
  ADD CONSTRAINT ai_authoring_jobs_status_check CHECK (status IN (
    'queued','leased','running','succeeded','failed','cancelled','dead_letter',
    'blocked_budget','blocked_quota','blocked_usage'
  ));

CREATE OR REPLACE FUNCTION cadas_video.mark_ai_authoring_provider_request_started(
  p_job_id uuid,p_worker_id text
)
RETURNS boolean
LANGUAGE plpgsql SECURITY DEFINER
SET search_path = pg_catalog, cadas_video, public SET row_security = off
AS $$
DECLARE v_updated_id uuid;
BEGIN
  IF cadas_video.current_ai_worker_id() IS DISTINCT FROM p_worker_id THEN
    RAISE EXCEPTION 'authenticated AI worker identity required';
  END IF;
  UPDATE cadas_video.ai_authoring_jobs
  SET status='running',provider_request_started_at=COALESCE(provider_request_started_at,now()),
      heartbeat_at=now(),lease_expires_at=now()+interval '120 seconds'
  WHERE id=p_job_id AND worker_id=p_worker_id
    AND status IN ('leased','running') AND lease_expires_at>now()
  RETURNING id INTO v_updated_id;
  IF v_updated_id IS NULL THEN RETURN false; END IF;
  UPDATE cadas_video.ai_authoring_job_attempts
  SET status='running',heartbeat_at=now()
  WHERE ai_authoring_job_id=p_job_id AND worker_id=p_worker_id AND status IN ('claimed','running');
  RETURN true;
END;
$$;

CREATE OR REPLACE FUNCTION cadas_video.claim_ai_authoring_job(p_worker_id text,p_lease_seconds integer DEFAULT 120)
RETURNS SETOF cadas_video.ai_authoring_jobs
LANGUAGE plpgsql SECURITY DEFINER
SET search_path = pg_catalog, cadas_video, public SET row_security = off
AS $$
DECLARE v_job cadas_video.ai_authoring_jobs%ROWTYPE;
BEGIN
  IF cadas_video.current_ai_worker_id() IS DISTINCT FROM p_worker_id THEN RAISE EXCEPTION 'authenticated AI worker identity required'; END IF;
  IF p_lease_seconds IS NULL OR p_lease_seconds<10 OR p_lease_seconds>3600 THEN RAISE EXCEPTION 'lease_seconds must be between 10 and 3600'; END IF;

  -- Once the worker marked a provider request as started, an expired lease is
  -- ambiguous: the provider may have billed even if the response/sidecar was lost.
  -- Quarantine instead of issuing a duplicate paid request.
  UPDATE cadas_video.ai_authoring_jobs
  SET status='blocked_usage',worker_id=NULL,lease_expires_at=NULL,heartbeat_at=now(),finished_at=now(),
      error=jsonb_build_object('code','AI_PROVIDER_USAGE_UNKNOWN',
        'message','Worker lease expired after provider request start; provider may have billed. Reconcile usage before any retry.')
  WHERE status IN ('leased','running') AND lease_expires_at<=now()
    AND provider_request_started_at IS NOT NULL;
  UPDATE cadas_video.ai_authoring_job_attempts a
  SET status='failed',finished_at=now(),
      error=jsonb_build_object('code','AI_PROVIDER_USAGE_UNKNOWN',
        'message','Provider request may have been accepted before worker lease expired.')
  FROM cadas_video.ai_authoring_jobs j
  WHERE a.ai_authoring_job_id=j.id AND j.status='blocked_usage'
    AND a.attempt_number=j.attempt AND a.status IN ('claimed','running');

  UPDATE cadas_video.ai_authoring_jobs SET status='dead_letter',worker_id=NULL,lease_expires_at=NULL,heartbeat_at=now(),finished_at=now()
  WHERE attempt>=max_attempts AND ((status IN ('queued','failed') AND available_at<=now())
    OR (status IN ('leased','running') AND lease_expires_at<=now() AND provider_request_started_at IS NULL));
  UPDATE cadas_video.ai_authoring_job_attempts a SET status='lease_expired',finished_at=now()
  FROM cadas_video.ai_authoring_jobs j
  WHERE a.ai_authoring_job_id=j.id AND j.status='dead_letter'
    AND a.attempt_number=j.attempt AND a.status IN ('claimed','running');

  UPDATE cadas_video.ai_authoring_jobs SET status='blocked_budget',worker_id=NULL,lease_expires_at=NULL,heartbeat_at=now(),finished_at=now(),
    error=jsonb_build_object('code','AI_BUDGET_EXHAUSTED','message','Accumulated estimated cost reached the job budget.')
  WHERE estimated_cost_total_usd>=budget_limit_usd AND status IN ('queued','failed') AND available_at<=now();

  WITH candidate AS (
    SELECT id FROM cadas_video.ai_authoring_jobs
    WHERE attempt<max_attempts AND estimated_cost_total_usd<budget_limit_usd
      AND ((status IN ('queued','failed') AND available_at<=now())
        OR (status IN ('leased','running') AND lease_expires_at<=now() AND provider_request_started_at IS NULL))
    ORDER BY priority,available_at,created_at FOR UPDATE SKIP LOCKED LIMIT 1
  )
  UPDATE cadas_video.ai_authoring_jobs job SET status='leased',worker_id=p_worker_id,
    lease_expires_at=now()+make_interval(secs=>p_lease_seconds),heartbeat_at=now(),
    attempt=job.attempt+1,started_at=COALESCE(job.started_at,now()),
    provider_request_started_at=NULL,error=NULL
  FROM candidate WHERE job.id=candidate.id RETURNING job.* INTO v_job;
  IF NOT FOUND THEN RETURN; END IF;
  UPDATE cadas_video.ai_authoring_job_attempts SET status='lease_expired',finished_at=now()
  WHERE ai_authoring_job_id=v_job.id AND status IN ('claimed','running') AND attempt_number<v_job.attempt;
  INSERT INTO cadas_video.ai_authoring_job_attempts(ai_authoring_job_id,attempt_number,worker_id,pricing_policy_id,status,heartbeat_at)
  VALUES(v_job.id,v_job.attempt,p_worker_id,v_job.pricing_policy_id,'claimed',now());
  RETURN NEXT v_job;
END;
$$;

CREATE OR REPLACE FUNCTION cadas_video.finish_ai_authoring_job(
  p_job_id uuid,p_worker_id text,p_succeeded boolean,p_error jsonb DEFAULT NULL,
  p_retry_delay_seconds integer DEFAULT 30,p_prompt_tokens bigint DEFAULT 0,
  p_output_tokens bigint DEFAULT 0,p_provider_response_id text DEFAULT NULL,p_result_manifest jsonb DEFAULT NULL
)
RETURNS text
LANGUAGE plpgsql SECURITY DEFINER
SET search_path = pg_catalog, cadas_video, public SET row_security = off
AS $$
DECLARE v_job cadas_video.ai_authoring_jobs%ROWTYPE; v_policy cadas_video.ai_authoring_pricing_policies%ROWTYPE;
        v_attempt_cost numeric(18,10); v_total_cost numeric(18,10); v_token_ceiling_exceeded boolean;
        v_status text; v_attempt_status text; v_error jsonb;
BEGIN
  IF cadas_video.current_ai_worker_id() IS DISTINCT FROM p_worker_id THEN RAISE EXCEPTION 'authenticated AI worker identity required'; END IF;
  IF p_succeeded IS NULL OR p_retry_delay_seconds IS NULL OR p_retry_delay_seconds<0 OR p_retry_delay_seconds>86400
     OR p_prompt_tokens IS NULL OR p_output_tokens IS NULL OR p_prompt_tokens<0 OR p_output_tokens<0
     OR (p_error IS NOT NULL AND jsonb_typeof(p_error)<>'object') THEN
    RAISE EXCEPTION 'invalid retry delay, token usage, or error payload';
  END IF;
  IF p_succeeded AND (p_result_manifest IS NULL OR jsonb_typeof(p_result_manifest)<>'object') THEN
    RAISE EXCEPTION 'successful AI authoring job requires a result manifest';
  END IF;
  SELECT * INTO v_job FROM cadas_video.ai_authoring_jobs
  WHERE id=p_job_id AND worker_id=p_worker_id AND status IN ('leased','running') AND lease_expires_at>now()
  FOR UPDATE;
  IF NOT FOUND THEN RETURN 'lease_lost'; END IF;
  SELECT * INTO v_policy FROM cadas_video.ai_authoring_pricing_policies WHERE id=v_job.pricing_policy_id;
  IF NOT FOUND THEN RAISE EXCEPTION 'pinned AI pricing policy is missing'; END IF;
  v_attempt_cost := round((p_prompt_tokens::numeric * v_policy.input_usd_per_million_tokens + p_output_tokens::numeric * v_policy.output_usd_per_million_tokens)/1000000,10);
  v_total_cost := v_job.estimated_cost_total_usd+v_attempt_cost;
  v_token_ceiling_exceeded := p_prompt_tokens>v_job.max_prompt_tokens OR p_output_tokens>v_job.max_output_tokens;
  v_error := COALESCE(p_error,'{}'::jsonb);
  IF p_succeeded AND v_token_ceiling_exceeded THEN
    v_status:='blocked_budget'; v_attempt_status:='budget_blocked';
    v_error:=jsonb_build_object('code','AI_TOKEN_CEILING_EXCEEDED','message','Provider usage exceeded the job token ceiling; generated output is withheld.');
  ELSIF p_succeeded AND v_total_cost>v_job.budget_limit_usd THEN
    v_status:='blocked_budget'; v_attempt_status:='budget_blocked';
    v_error:=jsonb_build_object('code','AI_BUDGET_EXCEEDED','message','Provider completed, but recorded cost exceeded the approved job budget.');
  ELSIF p_succeeded AND (p_prompt_tokens=0 OR p_output_tokens=0 OR COALESCE(trim(p_provider_response_id),'')='') THEN
    RAISE EXCEPTION 'successful AI authoring job requires nonzero provider usage and a response id';
  ELSIF p_succeeded THEN
    v_status:='succeeded'; v_attempt_status:='succeeded'; v_error:=NULL;
  ELSIF COALESCE(v_error->>'code','') IN ('GEMINI_USAGE_RECONCILIATION_REQUIRED','GEMINI_REQUEST_TIMEOUT','AI_PROVIDER_USAGE_UNKNOWN') THEN
    v_status:='blocked_usage'; v_attempt_status:='failed';
  ELSIF COALESCE(v_error->>'code','') IN ('RESOURCE_EXHAUSTED','QUOTA_EXCEEDED','RATE_LIMIT_EXCEEDED','GEMINI_KEY_POOL_COOLDOWN') THEN
    v_status:='blocked_quota'; v_attempt_status:='quota_blocked';
  ELSIF v_total_cost>=v_job.budget_limit_usd THEN
    v_status:='blocked_budget'; v_attempt_status:='budget_blocked';
  ELSIF v_job.attempt>=v_job.max_attempts THEN
    v_status:='dead_letter'; v_attempt_status:='failed';
  ELSE
    v_status:='failed'; v_attempt_status:='failed';
  END IF;
  UPDATE cadas_video.ai_authoring_jobs SET status=v_status,
    prompt_tokens_total=prompt_tokens_total+p_prompt_tokens,
    output_tokens_total=output_tokens_total+p_output_tokens,
    estimated_cost_total_usd=v_total_cost,
    result_manifest=CASE WHEN v_status='succeeded' THEN p_result_manifest ELSE NULL END,
    error=CASE WHEN v_status='succeeded' THEN NULL ELSE v_error END,
    available_at=CASE WHEN v_status='failed' THEN now()+make_interval(secs=>p_retry_delay_seconds) ELSE available_at END,
    worker_id=NULL,lease_expires_at=NULL,heartbeat_at=now(),
    finished_at=CASE WHEN v_status IN ('succeeded','dead_letter','blocked_budget','blocked_quota','blocked_usage') THEN now() ELSE NULL END
  WHERE id=p_job_id;
  UPDATE cadas_video.ai_authoring_job_attempts SET status=v_attempt_status,
    provider_response_id=p_provider_response_id,prompt_tokens=p_prompt_tokens,output_tokens=p_output_tokens,
    pricing_policy_id=v_job.pricing_policy_id,estimated_cost_usd=v_attempt_cost,finished_at=now(),
    error=CASE WHEN v_attempt_status='succeeded' THEN NULL ELSE v_error END
  WHERE ai_authoring_job_id=p_job_id AND worker_id=p_worker_id AND status IN ('claimed','running');
  RETURN v_status;
END;
$$;

ALTER FUNCTION cadas_video.mark_ai_authoring_provider_request_started(uuid,text) OWNER TO cadas_video_ai_worker_fn;
ALTER FUNCTION cadas_video.claim_ai_authoring_job(text,integer) OWNER TO cadas_video_ai_worker_fn;
ALTER FUNCTION cadas_video.finish_ai_authoring_job(uuid,text,boolean,jsonb,integer,bigint,bigint,text,jsonb) OWNER TO cadas_video_ai_worker_fn;
REVOKE ALL ON FUNCTION cadas_video.mark_ai_authoring_provider_request_started(uuid,text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION cadas_video.mark_ai_authoring_provider_request_started(uuid,text) TO cadas_video_ai_worker;
REVOKE ALL ON FUNCTION cadas_video.claim_ai_authoring_job(text,integer) FROM PUBLIC;
REVOKE ALL ON FUNCTION cadas_video.finish_ai_authoring_job(uuid,text,boolean,jsonb,integer,bigint,bigint,text,jsonb) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION cadas_video.claim_ai_authoring_job(text,integer) TO cadas_video_ai_worker;
GRANT EXECUTE ON FUNCTION cadas_video.finish_ai_authoring_job(uuid,text,boolean,jsonb,integer,bigint,bigint,text,jsonb) TO cadas_video_ai_worker;
