-- Allow the worker to read only the pre-render validation attached to its active lease.
GRANT SELECT ON cadas_video.validation_runs TO cadas_video_worker;

DROP POLICY IF EXISTS validation_worker_read ON cadas_video.validation_runs;
CREATE POLICY validation_worker_read ON cadas_video.validation_runs FOR SELECT
USING (
  EXISTS (
    SELECT 1
    FROM cadas_video.render_jobs job
    WHERE job.validation_run_id = validation_runs.id
      AND job.video_id = validation_runs.video_id
      AND job.manifest_version_id = validation_runs.manifest_version_id
      AND job.worker_id = cadas_video.current_worker_id()
      AND job.status IN ('leased','running')
      AND job.lease_expires_at > now()
  )
);
