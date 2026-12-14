export type VideoLifecycle =
  | "draft" | "prepared" | "validating" | "validation_failed"
  | "preview_queued" | "preview_rendering" | "preview_ready" | "preview_rejected"
  | "ready_for_full_render" | "render_queued" | "rendering" | "render_failed" | "rendered"
  | "post_auditing" | "post_audit_failed" | "awaiting_approval" | "approved" | "released" | "cancelled";

export type GateReport = { status: "PASS" | "FAIL" | "REVIEW"; manifestHash: string; artifactHash?: string };
export type ReviewerDecision = { decision: "approved" | "rejected"; reviewerId: string; artifactHash: string };
export type WorkflowEvidence = {
  manifestHash?: string;
  preRender?: GateReport;
  previewApprovalHash?: string;
  artifactHash?: string;
  postRender?: GateReport;
  academicApproval?: ReviewerDecision;
  productionApproval?: ReviewerDecision;
};
export type WorkflowAction =
  | "prepare" | "start_validation" | "validation_pass" | "validation_fail"
  | "queue_preview" | "start_preview" | "preview_ready" | "approve_preview" | "reject_preview"
  | "queue_full_render" | "start_render" | "render_complete" | "start_post_audit"
  | "post_audit_pass" | "post_audit_fail" | "approve_academic" | "approve_production" | "release";

export type WorkflowResult = { ok: true; status: VideoLifecycle; evidence: WorkflowEvidence } | { ok: false; error: string };

export function transitionVideo(status: VideoLifecycle, action: WorkflowAction, evidence: WorkflowEvidence, decision?: ReviewerDecision): WorkflowResult {
  const fail = (error: string): WorkflowResult => ({ ok: false, error });
  const ok = (next: VideoLifecycle, nextEvidence = evidence): WorkflowResult => ({ ok: true, status: next, evidence: nextEvidence });

  switch (action) {
    case "prepare": return status === "draft" ? ok("prepared") : fail("Only draft videos can be prepared.");
    case "start_validation": return status === "prepared" ? ok("validating") : fail("Validation can start only from prepared.");
    case "validation_pass":
      if (status !== "validating") return fail("Pre-render validation is not running.");
      if (evidence.preRender?.status !== "PASS" || !evidence.manifestHash || evidence.preRender.manifestHash !== evidence.manifestHash) return fail("A PASS report bound to the current manifest hash is required.");
      return ok("preview_queued");
    case "validation_fail":
      if (status !== "validating") return fail("Pre-render validation is not running.");
      return evidence.preRender?.status === "FAIL" ? ok("validation_failed") : fail("A FAIL pre-render report is required.");
    case "queue_preview": return status === "preview_queued" ? ok("preview_queued") : fail("Preview is not ready to queue.");
    case "start_preview": return status === "preview_queued" ? ok("preview_rendering") : fail("Preview job is not queued.");
    case "preview_ready": return status === "preview_rendering" ? ok("preview_ready") : fail("Preview is not rendering.");
    case "approve_preview":
      if (status !== "preview_ready") return fail("Preview must be ready before approval.");
      if (!evidence.manifestHash || evidence.previewApprovalHash !== evidence.manifestHash) return fail("Preview approval must match the current manifest hash.");
      return ok("ready_for_full_render");
    case "reject_preview": return status === "preview_ready" ? ok("preview_rejected") : fail("Only a ready preview can be rejected.");
    case "queue_full_render":
      if (status !== "ready_for_full_render") return fail("Full render is blocked until preview approval.");
      if (!evidence.manifestHash || evidence.previewApprovalHash !== evidence.manifestHash) return fail("Preview approval is stale.");
      return ok("render_queued");
    case "start_render": return status === "render_queued" ? ok("rendering") : fail("Full render is not queued.");
    case "render_complete":
      if (status !== "rendering" || !evidence.artifactHash) return fail("A completed render with an artifact hash is required.");
      return ok("rendered");
    case "start_post_audit": return status === "rendered" ? ok("post_auditing") : fail("Only rendered artifacts can be audited.");
    case "post_audit_pass":
      if (status !== "post_auditing") return fail("Post-render audit is not running.");
      if (evidence.postRender?.status !== "PASS" || !evidence.artifactHash || evidence.postRender.artifactHash !== evidence.artifactHash) return fail("A PASS audit bound to the exact artifact hash is required.");
      return ok("awaiting_approval");
    case "post_audit_fail":
      if (status !== "post_auditing" || evidence.postRender?.status !== "FAIL") return fail("A FAIL post-render report is required.");
      return ok("post_audit_failed");
    case "approve_academic":
    case "approve_production": {
      if (status !== "awaiting_approval" || !decision || decision.decision !== "approved" || !decision.reviewerId || !evidence.artifactHash || decision.artifactHash !== evidence.artifactHash) return fail("Approval must be explicit and bound to the current artifact hash.");
      const nextEvidence = action === "approve_academic" ? { ...evidence, academicApproval: decision } : { ...evidence, productionApproval: decision };
      const academicOk = nextEvidence.academicApproval?.decision === "approved" && nextEvidence.academicApproval.artifactHash === evidence.artifactHash;
      const productionOk = nextEvidence.productionApproval?.decision === "approved" && nextEvidence.productionApproval.artifactHash === evidence.artifactHash;
      if (academicOk && productionOk && nextEvidence.academicApproval?.reviewerId === nextEvidence.productionApproval?.reviewerId) {
        return fail("Academic and production approvals must be performed by different reviewers.");
      }
      return ok(academicOk && productionOk ? "approved" : "awaiting_approval", nextEvidence);
    }
    case "release":
      if (status !== "approved" || !evidence.artifactHash || evidence.academicApproval?.artifactHash !== evidence.artifactHash || evidence.productionApproval?.artifactHash !== evidence.artifactHash) return fail("Release requires both approvals for the exact current artifact.");
      return ok("released");
    default: return fail("Unsupported workflow action.");
  }
}
