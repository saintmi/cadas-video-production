-- Enforce project-scoped authorization in PostgreSQL as a second boundary.
CREATE OR REPLACE FUNCTION cadas_video.current_app_user_id()
RETURNS uuid LANGUAGE sql STABLE
AS $$ SELECT NULLIF(current_setting('app.user_id', true), '')::uuid $$;

CREATE OR REPLACE FUNCTION cadas_video.has_project_role(p_project_id uuid, p_roles text[])
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER
SET search_path = pg_catalog, cadas_video SET row_security = off
AS $$
  SELECT EXISTS (
    SELECT 1 FROM cadas_video.project_members pm
    WHERE pm.project_id = p_project_id
      AND pm.user_id = cadas_video.current_app_user_id()
      AND pm.role = ANY(p_roles)
  )
$$;

ALTER TABLE cadas_video.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE cadas_video.users FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS users_self_read ON cadas_video.users;
CREATE POLICY users_self_read ON cadas_video.users FOR SELECT USING (
  identity_issuer = current_setting('app.identity_issuer', true)
  AND identity_subject = current_setting('app.identity_subject', true)
);

ALTER TABLE cadas_video.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE cadas_video.projects FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS projects_member_read ON cadas_video.projects;
CREATE POLICY projects_member_read ON cadas_video.projects FOR SELECT USING (
  cadas_video.has_project_role(id, ARRAY['producer','academic_reviewer','production_reviewer','administrator','consumer'])
);
DROP POLICY IF EXISTS projects_platform_create ON cadas_video.projects;
CREATE POLICY projects_platform_create ON cadas_video.projects FOR INSERT
  WITH CHECK (current_setting('app.platform_admin', true) = 'true');

ALTER TABLE cadas_video.project_members ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS project_members_self_read ON cadas_video.project_members;
CREATE POLICY project_members_self_read ON cadas_video.project_members FOR SELECT
  USING (user_id = cadas_video.current_app_user_id());
DROP POLICY IF EXISTS project_members_platform_manage ON cadas_video.project_members;
CREATE POLICY project_members_platform_manage ON cadas_video.project_members FOR INSERT
  WITH CHECK (current_setting('app.platform_admin', true) = 'true');

ALTER TABLE cadas_video.videos ENABLE ROW LEVEL SECURITY;
ALTER TABLE cadas_video.videos FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS videos_member_read ON cadas_video.videos;
CREATE POLICY videos_member_read ON cadas_video.videos FOR SELECT USING (
  cadas_video.has_project_role(project_id, ARRAY['producer','academic_reviewer','production_reviewer','administrator','consumer'])
);
DROP POLICY IF EXISTS videos_producer_insert ON cadas_video.videos;
CREATE POLICY videos_producer_insert ON cadas_video.videos FOR INSERT
  WITH CHECK (cadas_video.has_project_role(project_id, ARRAY['producer','administrator']));
DROP POLICY IF EXISTS videos_producer_update ON cadas_video.videos;
CREATE POLICY videos_producer_update ON cadas_video.videos FOR UPDATE
  USING (cadas_video.has_project_role(project_id, ARRAY['producer','administrator']))
  WITH CHECK (cadas_video.has_project_role(project_id, ARRAY['producer','administrator']));

ALTER TABLE cadas_video.manifest_versions ENABLE ROW LEVEL SECURITY;
ALTER TABLE cadas_video.manifest_versions FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS manifests_member_read ON cadas_video.manifest_versions;
CREATE POLICY manifests_member_read ON cadas_video.manifest_versions FOR SELECT
  USING (EXISTS (SELECT 1 FROM cadas_video.videos v WHERE v.id=video_id));
DROP POLICY IF EXISTS manifests_producer_insert ON cadas_video.manifest_versions;
CREATE POLICY manifests_producer_insert ON cadas_video.manifest_versions FOR INSERT
  WITH CHECK (EXISTS (SELECT 1 FROM cadas_video.videos v WHERE v.id=video_id AND cadas_video.has_project_role(v.project_id, ARRAY['producer','administrator'])));

ALTER TABLE cadas_video.assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE cadas_video.assets FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS assets_member_read ON cadas_video.assets;
CREATE POLICY assets_member_read ON cadas_video.assets FOR SELECT
  USING (EXISTS (SELECT 1 FROM cadas_video.videos v WHERE v.id=video_id));
DROP POLICY IF EXISTS assets_producer_insert ON cadas_video.assets;
CREATE POLICY assets_producer_insert ON cadas_video.assets FOR INSERT
  WITH CHECK (EXISTS (SELECT 1 FROM cadas_video.videos v WHERE v.id=video_id AND cadas_video.has_project_role(v.project_id, ARRAY['producer','administrator'])));

ALTER TABLE cadas_video.validation_runs ENABLE ROW LEVEL SECURITY;
ALTER TABLE cadas_video.validation_runs FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS validation_member_read ON cadas_video.validation_runs;
CREATE POLICY validation_member_read ON cadas_video.validation_runs FOR SELECT
  USING (EXISTS (SELECT 1 FROM cadas_video.videos v WHERE v.id=video_id));
DROP POLICY IF EXISTS validation_insert ON cadas_video.validation_runs;
CREATE POLICY validation_insert ON cadas_video.validation_runs FOR INSERT
  WITH CHECK (EXISTS (SELECT 1 FROM cadas_video.videos v WHERE v.id=video_id AND cadas_video.has_project_role(v.project_id, ARRAY['producer','administrator','academic_reviewer','production_reviewer'])));

ALTER TABLE cadas_video.render_jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE cadas_video.render_jobs FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS render_jobs_member_read ON cadas_video.render_jobs;
CREATE POLICY render_jobs_member_read ON cadas_video.render_jobs FOR SELECT
  USING (EXISTS (SELECT 1 FROM cadas_video.videos v WHERE v.id=video_id AND cadas_video.has_project_role(v.project_id, ARRAY['producer','administrator','academic_reviewer','production_reviewer'])));
DROP POLICY IF EXISTS render_jobs_producer_insert ON cadas_video.render_jobs;
CREATE POLICY render_jobs_producer_insert ON cadas_video.render_jobs FOR INSERT
  WITH CHECK (EXISTS (SELECT 1 FROM cadas_video.videos v WHERE v.id=video_id AND cadas_video.has_project_role(v.project_id, ARRAY['producer','administrator'])));

ALTER TABLE cadas_video.artifacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE cadas_video.artifacts FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS artifacts_member_read ON cadas_video.artifacts;
CREATE POLICY artifacts_member_read ON cadas_video.artifacts FOR SELECT
  USING (EXISTS (SELECT 1 FROM cadas_video.videos v WHERE v.id=video_id));
DROP POLICY IF EXISTS artifacts_worker_insert ON cadas_video.artifacts;
CREATE POLICY artifacts_worker_insert ON cadas_video.artifacts FOR INSERT
  WITH CHECK (current_setting('app.worker_identity', true) = 'true');

ALTER TABLE cadas_video.approvals ENABLE ROW LEVEL SECURITY;
ALTER TABLE cadas_video.approvals FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS approvals_member_read ON cadas_video.approvals;
CREATE POLICY approvals_member_read ON cadas_video.approvals FOR SELECT
  USING (EXISTS (SELECT 1 FROM cadas_video.videos v WHERE v.id=video_id));
DROP POLICY IF EXISTS approvals_reviewer_insert ON cadas_video.approvals;
CREATE POLICY approvals_reviewer_insert ON cadas_video.approvals FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM cadas_video.videos v WHERE v.id=video_id AND (
    (approval_type='academic' AND cadas_video.has_project_role(v.project_id, ARRAY['academic_reviewer','administrator']))
    OR (approval_type IN ('preview','production','release') AND cadas_video.has_project_role(v.project_id, ARRAY['production_reviewer','administrator']))
  ))
  AND reviewer_id = cadas_video.current_app_user_id()::text
);

ALTER TABLE cadas_video.audit_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE cadas_video.audit_events FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS audit_events_member_read ON cadas_video.audit_events;
CREATE POLICY audit_events_member_read ON cadas_video.audit_events FOR SELECT
  USING (video_id IS NULL OR EXISTS (SELECT 1 FROM cadas_video.videos v WHERE v.id=video_id));
DROP POLICY IF EXISTS audit_events_member_insert ON cadas_video.audit_events;
CREATE POLICY audit_events_member_insert ON cadas_video.audit_events FOR INSERT
  WITH CHECK (actor_id = cadas_video.current_app_user_id()::text);

ALTER TABLE cadas_video.releases ENABLE ROW LEVEL SECURITY;
ALTER TABLE cadas_video.releases FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS releases_member_read ON cadas_video.releases;
CREATE POLICY releases_member_read ON cadas_video.releases FOR SELECT
  USING (EXISTS (SELECT 1 FROM cadas_video.videos v WHERE v.id=video_id));
DROP POLICY IF EXISTS releases_reviewer_insert ON cadas_video.releases;
CREATE POLICY releases_reviewer_insert ON cadas_video.releases FOR INSERT WITH CHECK (
  released_by = cadas_video.current_app_user_id()
  AND EXISTS (SELECT 1 FROM cadas_video.videos v WHERE v.id=video_id AND cadas_video.has_project_role(v.project_id, ARRAY['administrator']))
);
