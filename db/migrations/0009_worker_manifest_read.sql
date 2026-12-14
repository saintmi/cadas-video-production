-- Allow a worker to read only the immutable manifest attached to its active lease.
-- The worker role remains NOBYPASSRLS; no broad manifest-table bypass is granted.
DROP POLICY IF EXISTS manifests_worker_read ON cadas_video.manifest_versions;
CREATE POLICY manifests_worker_read ON cadas_video.manifest_versions FOR SELECT
USING (
  EXISTS (
    SELECT 1
    FROM cadas_video.render_jobs job
    WHERE job.manifest_version_id = manifest_versions.id
      AND job.video_id = manifest_versions.video_id
      AND job.worker_id = cadas_video.current_worker_id()
      AND job.status IN ('leased','running')
      AND job.lease_expires_at > now()
  )
);
