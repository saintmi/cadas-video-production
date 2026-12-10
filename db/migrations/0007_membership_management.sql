-- Provision OIDC identities and manage project-scoped membership safely.
DROP POLICY IF EXISTS users_platform_admin_read ON cadas_video.users;
CREATE POLICY users_platform_admin_read ON cadas_video.users FOR SELECT
  USING (cadas_video.current_platform_admin());
DROP POLICY IF EXISTS users_platform_admin_insert ON cadas_video.users;
CREATE POLICY users_platform_admin_insert ON cadas_video.users FOR INSERT
  WITH CHECK (cadas_video.current_platform_admin());
DROP POLICY IF EXISTS users_platform_admin_update ON cadas_video.users;
CREATE POLICY users_platform_admin_update ON cadas_video.users FOR UPDATE
  USING (cadas_video.current_platform_admin())
  WITH CHECK (cadas_video.current_platform_admin());

DROP POLICY IF EXISTS project_members_self_read ON cadas_video.project_members;
DROP POLICY IF EXISTS project_members_self_or_admin_read ON cadas_video.project_members;
CREATE POLICY project_members_self_or_admin_read ON cadas_video.project_members FOR SELECT
  USING (
    user_id = cadas_video.current_app_user_id()
    OR cadas_video.has_project_role(project_id, ARRAY['administrator'])
  );

DROP POLICY IF EXISTS project_members_platform_manage ON cadas_video.project_members;
DROP POLICY IF EXISTS project_members_admin_insert ON cadas_video.project_members;
CREATE POLICY project_members_admin_insert ON cadas_video.project_members FOR INSERT
  WITH CHECK (
    cadas_video.current_platform_admin()
    OR cadas_video.has_project_role(project_id, ARRAY['administrator'])
  );

DROP POLICY IF EXISTS project_members_admin_delete ON cadas_video.project_members;
CREATE POLICY project_members_admin_delete ON cadas_video.project_members FOR DELETE
  USING (
    cadas_video.current_platform_admin()
    OR cadas_video.has_project_role(project_id, ARRAY['administrator'])
  );

COMMENT ON POLICY project_members_admin_insert ON cadas_video.project_members IS
  'Only a platform administrator or administrator of the same project may grant memberships.';
COMMENT ON POLICY project_members_admin_delete ON cadas_video.project_members IS
  'Only a platform administrator or administrator of the same project may revoke memberships.';
