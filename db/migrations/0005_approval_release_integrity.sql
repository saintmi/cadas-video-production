-- Bind approvals and release records to the exact artifact and enforce reviewer separation.
CREATE OR REPLACE FUNCTION cadas_video.enforce_approval_integrity()
RETURNS trigger LANGUAGE plpgsql
SET search_path = pg_catalog, cadas_video
AS $$
BEGIN
  IF NEW.artifact_id IS NULL THEN
    RAISE EXCEPTION 'approval requires an artifact_id';
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM cadas_video.artifacts a
    WHERE a.id=NEW.artifact_id AND a.video_id=NEW.video_id
      AND a.manifest_version_id=NEW.manifest_version_id
      AND (
        (NEW.approval_type='preview' AND a.kind IN ('scene_preview','sequence_preview'))
        OR (NEW.approval_type IN ('academic','production','release') AND a.kind='mp4')
      )
  ) THEN
    RAISE EXCEPTION 'approval artifact does not match video, manifest, and approval type';
  END IF;
  IF NEW.decision='approved' AND NEW.approval_type IN ('academic','production') AND EXISTS (
    SELECT 1 FROM cadas_video.approvals prior
    WHERE prior.id IS DISTINCT FROM NEW.id
      AND prior.video_id=NEW.video_id
      AND prior.manifest_version_id=NEW.manifest_version_id
      AND prior.artifact_id=NEW.artifact_id
      AND prior.decision='approved'
      AND prior.approval_type IN ('academic','production')
      AND prior.approval_type <> NEW.approval_type
      AND prior.reviewer_id=NEW.reviewer_id
  ) THEN
    RAISE EXCEPTION 'academic and production approvals must have distinct reviewers';
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS approvals_integrity_guard ON cadas_video.approvals;
CREATE TRIGGER approvals_integrity_guard
BEFORE INSERT OR UPDATE ON cadas_video.approvals
FOR EACH ROW EXECUTE FUNCTION cadas_video.enforce_approval_integrity();

CREATE OR REPLACE FUNCTION cadas_video.enforce_release_integrity()
RETURNS trigger LANGUAGE plpgsql
SET search_path = pg_catalog, cadas_video
AS $$
DECLARE
  v_manifest_hash char(64);
  v_artifact_hash char(64);
BEGIN
  SELECT manifest_sha256 INTO v_manifest_hash
  FROM cadas_video.manifest_versions
  WHERE id=NEW.manifest_version_id AND video_id=NEW.video_id;
  SELECT sha256 INTO v_artifact_hash
  FROM cadas_video.artifacts
  WHERE id=NEW.artifact_id AND video_id=NEW.video_id
    AND manifest_version_id=NEW.manifest_version_id AND kind='mp4';
  IF v_manifest_hash IS NULL OR v_artifact_hash IS NULL
    OR NEW.manifest_sha256 <> v_manifest_hash
    OR NEW.artifact_sha256 <> v_artifact_hash THEN
    RAISE EXCEPTION 'release hashes must match the exact stored manifest and MP4 artifact';
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM cadas_video.approvals a
    WHERE a.video_id=NEW.video_id AND a.manifest_version_id=NEW.manifest_version_id
      AND a.artifact_id=NEW.artifact_id AND a.approval_type='academic' AND a.decision='approved'
  ) OR NOT EXISTS (
    SELECT 1 FROM cadas_video.approvals a
    WHERE a.video_id=NEW.video_id AND a.manifest_version_id=NEW.manifest_version_id
      AND a.artifact_id=NEW.artifact_id AND a.approval_type='production' AND a.decision='approved'
  ) THEN
    RAISE EXCEPTION 'release requires academic and production approvals for the exact MP4';
  END IF;
  IF EXISTS (
    SELECT 1 FROM cadas_video.approvals academic
    JOIN cadas_video.approvals production
      ON production.video_id=academic.video_id
      AND production.manifest_version_id=academic.manifest_version_id
      AND production.artifact_id=academic.artifact_id
    WHERE academic.video_id=NEW.video_id
      AND academic.manifest_version_id=NEW.manifest_version_id
      AND academic.artifact_id=NEW.artifact_id
      AND academic.approval_type='academic' AND academic.decision='approved'
      AND production.approval_type='production' AND production.decision='approved'
      AND academic.reviewer_id=production.reviewer_id
  ) THEN
    RAISE EXCEPTION 'release reviewers must be distinct';
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS releases_integrity_guard ON cadas_video.releases;
CREATE TRIGGER releases_integrity_guard
BEFORE INSERT OR UPDATE ON cadas_video.releases
FOR EACH ROW EXECUTE FUNCTION cadas_video.enforce_release_integrity();

DROP POLICY IF EXISTS audit_events_member_read ON cadas_video.audit_events;
CREATE POLICY audit_events_member_read ON cadas_video.audit_events FOR SELECT
  USING (video_id IS NOT NULL AND EXISTS (SELECT 1 FROM cadas_video.videos v WHERE v.id=video_id));

COMMENT ON FUNCTION cadas_video.enforce_approval_integrity() IS
  'Rejects approvals detached from the exact artifact and prevents one reviewer from approving both academic and production gates.';
COMMENT ON FUNCTION cadas_video.enforce_release_integrity() IS
  'Recomputes release linkage against stored manifest/artifact hashes and requires distinct academic/production approvals.';
