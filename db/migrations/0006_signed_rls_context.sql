-- Prevent callers from forging transaction-local identity GUCs.
CREATE EXTENSION IF NOT EXISTS pgcrypto WITH SCHEMA public;

CREATE TABLE IF NOT EXISTS cadas_video.security_config (
  singleton boolean PRIMARY KEY DEFAULT true CHECK (singleton),
  api_context_secret bytea NOT NULL CHECK (octet_length(api_context_secret) >= 32),
  updated_at timestamptz NOT NULL DEFAULT now()
);
REVOKE ALL ON cadas_video.security_config FROM PUBLIC;

CREATE OR REPLACE FUNCTION cadas_video.current_app_context()
RETURNS jsonb
LANGUAGE plpgsql STABLE SECURITY DEFINER
SET search_path = pg_catalog, cadas_video, public
SET row_security = off
AS $$
DECLARE v_payload text; v_signature text; v_secret bytea; v_expected text;
BEGIN
  v_payload := current_setting('app.context_payload', true);
  v_signature := current_setting('app.context_signature', true);
  SELECT api_context_secret INTO v_secret FROM cadas_video.security_config WHERE singleton=true;
  IF v_payload IS NULL OR v_signature IS NULL OR v_secret IS NULL THEN RETURN NULL; END IF;
  v_expected := encode(public.hmac(convert_to(v_payload, 'UTF8'), v_secret, 'sha256'), 'hex');
  IF v_expected <> v_signature THEN RETURN NULL; END IF;
  RETURN v_payload::jsonb;
EXCEPTION WHEN OTHERS THEN RETURN NULL;
END;
$$;

CREATE OR REPLACE FUNCTION cadas_video.current_app_user_id()
RETURNS uuid LANGUAGE plpgsql STABLE SECURITY DEFINER
SET search_path = pg_catalog, cadas_video SET row_security = off
AS $$
DECLARE v_user_id text;
BEGIN
  v_user_id := cadas_video.current_app_context()->>'userId';
  IF v_user_id IS NULL OR v_user_id = '' THEN RETURN NULL; END IF;
  RETURN v_user_id::uuid;
EXCEPTION WHEN OTHERS THEN RETURN NULL;
END;
$$;

CREATE OR REPLACE FUNCTION cadas_video.current_app_identity_issuer()
RETURNS text LANGUAGE sql STABLE SECURITY DEFINER
SET search_path = pg_catalog, cadas_video SET row_security = off
AS $$ SELECT cadas_video.current_app_context()->>'issuer' $$;

CREATE OR REPLACE FUNCTION cadas_video.current_app_identity_subject()
RETURNS text LANGUAGE sql STABLE SECURITY DEFINER
SET search_path = pg_catalog, cadas_video SET row_security = off
AS $$ SELECT cadas_video.current_app_context()->>'subject' $$;

CREATE OR REPLACE FUNCTION cadas_video.current_platform_admin()
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER
SET search_path = pg_catalog, cadas_video SET row_security = off
AS $$ SELECT COALESCE((cadas_video.current_app_context()->>'platformAdmin')::boolean, false) $$;

DROP POLICY IF EXISTS users_self_read ON cadas_video.users;
CREATE POLICY users_self_read ON cadas_video.users FOR SELECT USING (
  identity_issuer = cadas_video.current_app_identity_issuer()
  AND identity_subject = cadas_video.current_app_identity_subject()
);
DROP POLICY IF EXISTS projects_platform_create ON cadas_video.projects;
CREATE POLICY projects_platform_create ON cadas_video.projects FOR INSERT
  WITH CHECK (cadas_video.current_platform_admin());
DROP POLICY IF EXISTS project_members_platform_manage ON cadas_video.project_members;
CREATE POLICY project_members_platform_manage ON cadas_video.project_members FOR INSERT
  WITH CHECK (cadas_video.current_platform_admin());
DROP POLICY IF EXISTS artifacts_worker_insert ON cadas_video.artifacts;

COMMENT ON TABLE cadas_video.security_config IS
  'Contains the HMAC key used to authenticate transaction-local API identity context; never grant runtime roles access.';
COMMENT ON FUNCTION cadas_video.current_app_context() IS
  'Returns identity claims only when the transaction-local payload has a valid HMAC from the private security_config secret.';
