-- Add a signed-worker budget preflight so an over-budget generation never uploads/registers artifacts.
-- Forward-only; apply to disposable PostgreSQL before any persistent environment.

CREATE OR REPLACE FUNCTION cadas_video.ai_authoring_cost_within_budget(
  p_job_id uuid,p_worker_id text,p_prompt_tokens bigint,p_output_tokens bigint
)
RETURNS boolean
LANGUAGE plpgsql SECURITY DEFINER
SET search_path = pg_catalog, cadas_video
SET row_security = off
AS $$
DECLARE
  v_job cadas_video.ai_authoring_jobs%ROWTYPE;
  v_policy cadas_video.ai_authoring_pricing_policies%ROWTYPE;
  v_cost numeric(18,10);
BEGIN
  IF cadas_video.current_ai_worker_id() IS DISTINCT FROM p_worker_id THEN
    RAISE EXCEPTION 'authenticated AI worker identity required';
  END IF;
  IF p_prompt_tokens IS NULL OR p_output_tokens IS NULL OR p_prompt_tokens<0 OR p_output_tokens<0 THEN
    RAISE EXCEPTION 'non-negative provider token usage is required';
  END IF;
  SELECT * INTO v_job FROM cadas_video.ai_authoring_jobs
  WHERE id=p_job_id AND worker_id=p_worker_id
    AND status IN ('leased','running') AND lease_expires_at>now()
  FOR UPDATE;
  IF NOT FOUND THEN RETURN false; END IF;
  IF p_prompt_tokens>v_job.max_prompt_tokens OR p_output_tokens>v_job.max_output_tokens THEN
    RETURN false;
  END IF;
  SELECT * INTO v_policy FROM cadas_video.ai_authoring_pricing_policies WHERE id=v_job.pricing_policy_id;
  IF NOT FOUND THEN RAISE EXCEPTION 'pinned AI pricing policy is missing'; END IF;
  v_cost := v_job.estimated_cost_total_usd
    + round((p_prompt_tokens::numeric * v_policy.input_usd_per_million_tokens
      + p_output_tokens::numeric * v_policy.output_usd_per_million_tokens)/1000000,10);
  RETURN v_cost<=v_job.budget_limit_usd;
END;
$$;
ALTER FUNCTION cadas_video.ai_authoring_cost_within_budget(uuid,text,bigint,bigint)
  OWNER TO cadas_video_ai_worker_fn;
REVOKE ALL ON FUNCTION cadas_video.ai_authoring_cost_within_budget(uuid,text,bigint,bigint) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION cadas_video.ai_authoring_cost_within_budget(uuid,text,bigint,bigint)
  TO cadas_video_ai_worker;
