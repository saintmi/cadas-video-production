-- YouTube OAuth connection and one-time state persistence.
-- Apply through the normal reviewed migration process; never run against production
-- until the operator has backed up the target database and approved migration.

CREATE TABLE IF NOT EXISTS cadas_video.youtube_oauth_states (
  nonce_hash char(64) PRIMARY KEY,
  actor_user_id uuid NOT NULL REFERENCES cadas_video.users(id) ON DELETE CASCADE,
  identity_issuer text NOT NULL,
  identity_subject text NOT NULL,
  expires_at timestamptz NOT NULL,
  consumed_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  CHECK (expires_at > created_at)
);

CREATE INDEX IF NOT EXISTS idx_youtube_oauth_states_expiry
  ON cadas_video.youtube_oauth_states(expires_at);

CREATE TABLE IF NOT EXISTS cadas_video.youtube_connections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_user_id uuid NOT NULL REFERENCES cadas_video.users(id) ON DELETE CASCADE,
  channel_id text NOT NULL,
  channel_title text,
  refresh_token_envelope text,
  token_key_version smallint NOT NULL DEFAULT 1 CHECK (token_key_version > 0),
  connected_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  disconnected_at timestamptz,
  UNIQUE(owner_user_id),
  CHECK (length(channel_id) BETWEEN 10 AND 64),
  CHECK ((disconnected_at IS NULL AND refresh_token_envelope IS NOT NULL) OR disconnected_at IS NOT NULL)
);

ALTER TABLE cadas_video.youtube_oauth_states ENABLE ROW LEVEL SECURITY;
ALTER TABLE cadas_video.youtube_oauth_states FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS youtube_oauth_states_owner_select ON cadas_video.youtube_oauth_states;
CREATE POLICY youtube_oauth_states_owner_select ON cadas_video.youtube_oauth_states
  FOR SELECT USING (actor_user_id = cadas_video.current_app_user_id());
DROP POLICY IF EXISTS youtube_oauth_states_owner_insert ON cadas_video.youtube_oauth_states;
CREATE POLICY youtube_oauth_states_owner_insert ON cadas_video.youtube_oauth_states
  FOR INSERT WITH CHECK (
    actor_user_id = cadas_video.current_app_user_id()
    AND identity_issuer = cadas_video.current_app_identity_issuer()
    AND identity_subject = cadas_video.current_app_identity_subject()
  );
DROP POLICY IF EXISTS youtube_oauth_states_owner_update ON cadas_video.youtube_oauth_states;
CREATE POLICY youtube_oauth_states_owner_update ON cadas_video.youtube_oauth_states
  FOR UPDATE USING (actor_user_id = cadas_video.current_app_user_id())
  WITH CHECK (actor_user_id = cadas_video.current_app_user_id());
DROP POLICY IF EXISTS youtube_oauth_states_owner_delete ON cadas_video.youtube_oauth_states;
CREATE POLICY youtube_oauth_states_owner_delete ON cadas_video.youtube_oauth_states
  FOR DELETE USING (actor_user_id = cadas_video.current_app_user_id());

ALTER TABLE cadas_video.youtube_connections ENABLE ROW LEVEL SECURITY;
ALTER TABLE cadas_video.youtube_connections FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS youtube_connections_owner_select ON cadas_video.youtube_connections;
CREATE POLICY youtube_connections_owner_select ON cadas_video.youtube_connections
  FOR SELECT USING (owner_user_id = cadas_video.current_app_user_id());
DROP POLICY IF EXISTS youtube_connections_owner_insert ON cadas_video.youtube_connections;
CREATE POLICY youtube_connections_owner_insert ON cadas_video.youtube_connections
  FOR INSERT WITH CHECK (owner_user_id = cadas_video.current_app_user_id());
DROP POLICY IF EXISTS youtube_connections_owner_update ON cadas_video.youtube_connections;
CREATE POLICY youtube_connections_owner_update ON cadas_video.youtube_connections
  FOR UPDATE USING (owner_user_id = cadas_video.current_app_user_id())
  WITH CHECK (owner_user_id = cadas_video.current_app_user_id());

COMMENT ON COLUMN cadas_video.youtube_connections.refresh_token_envelope IS
  'AES-256-GCM envelope only. Encryption key is held in server environment and never stored in this database.';


-- Grant only the operations required by the RLS-protected runtime API.
DO $grant$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname='cadas_video_runtime') THEN
    EXECUTE 'GRANT SELECT, INSERT, UPDATE, DELETE ON cadas_video.youtube_oauth_states TO cadas_video_runtime';
    EXECUTE 'GRANT SELECT, INSERT, UPDATE ON cadas_video.youtube_connections TO cadas_video_runtime';
  END IF;
END
$grant$;
