-- Allow idempotent artifact de-duplication without exposing other jobs' artifacts.
GRANT SELECT ON cadas_video.artifacts TO cadas_video_worker;

DROP POLICY IF EXISTS artifacts_worker_read ON cadas_video.artifacts;
CREATE POLICY artifacts_worker_read ON cadas_video.artifacts FOR SELECT
USING (
  render_job_id IS NOT NULL
  AND EXISTS (
    SELECT 1
    FROM cadas_video.render_jobs job
    WHERE job.id = artifacts.render_job_id
      AND job.video_id = artifacts.video_id
      AND job.manifest_version_id = artifacts.manifest_version_id
      AND job.worker_id = cadas_video.current_worker_id()
      AND job.status IN ('leased','running')
      AND job.lease_expires_at > now()
  )
);
