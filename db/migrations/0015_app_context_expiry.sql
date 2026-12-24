-- Reject expired signed API contexts while retaining legacy claims without expiresAt.
-- New API tokens should carry an epoch-seconds expiresAt claim; legacy callers remain compatible.
CREATE OR REPLACE FUNCTION cadas_video.current_app_context()
RETURNS jsonb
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
  v_expires_text text;
  v_expires bigint;
BEGIN
  v_payload := current_setting('app.context_payload', true);
  v_signature := current_setting('app.context_signature', true);
  SELECT api_context_secret INTO v_secret
  FROM cadas_video.security_config
  WHERE singleton = true;

  IF v_payload IS NULL OR v_signature IS NULL OR v_secret IS NULL THEN
    RETURN NULL;
  END IF;

  v_expected := encode(public.hmac(convert_to(v_payload, 'UTF8'), v_secret, 'sha256'), 'hex');
  IF v_expected <> v_signature THEN
    RETURN NULL;
  END IF;

  v_claims := v_payload::jsonb;
  IF jsonb_typeof(v_claims) <> 'object' THEN
    RETURN NULL;
  END IF;

  IF v_claims ? 'expiresAt' THEN
    v_expires_text := v_claims->>'expiresAt';
    IF v_expires_text IS NULL OR v_expires_text !~ '^[0-9]{1,12}$' THEN
      RETURN NULL;
    END IF;
    v_expires := v_expires_text::bigint;
    IF v_expires <= extract(epoch FROM clock_timestamp())::bigint THEN
      RETURN NULL;
    END IF;
  END IF;

  RETURN v_claims;
EXCEPTION WHEN OTHERS THEN
  RETURN NULL;
END;
$$;

COMMENT ON FUNCTION cadas_video.current_app_context() IS
  'Returns signed identity claims only when the transaction-local payload has a valid HMAC; expiresAt, when present, must be a future epoch-seconds integer. Legacy claims without expiresAt remain accepted.';
