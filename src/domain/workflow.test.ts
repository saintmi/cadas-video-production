import { describe, expect, it } from "vitest";
import { transitionVideo, type WorkflowEvidence, type ReviewerDecision } from "./workflow";

const hash = "a".repeat(64);
const validEvidence: WorkflowEvidence = {
  manifestHash: hash,
  preRender: { status: "PASS", manifestHash: hash },
  previewApprovalHash: hash,
  artifactHash: "b".repeat(64),
  postRender: { status: "PASS", manifestHash: hash, artifactHash: "b".repeat(64) }
};
const academic: ReviewerDecision = { decision: "approved", reviewerId: "academic-1", artifactHash: "b".repeat(64) };
const production: ReviewerDecision = { decision: "approved", reviewerId: "producer-1", artifactHash: "b".repeat(64) };

describe("video lifecycle gate enforcement", () => {
  it("blocks full render before preview approval", () => {
    expect(transitionVideo("preview_ready", "queue_full_render", { manifestHash: hash }).ok).toBe(false);
  });
  it("blocks stale pre-render validation for changed manifest", () => {
    const result = transitionVideo("validating", "validation_pass", { ...validEvidence, manifestHash: "c".repeat(64) });
    expect(result.ok).toBe(false);
  });
  it("requires exact preview hash before full render", () => {
    expect(transitionVideo("ready_for_full_render", "queue_full_render", { ...validEvidence, previewApprovalHash: "c".repeat(64) }).ok).toBe(false);
  });
  it("requires post-render PASS bound to actual artifact", () => {
    expect(transitionVideo("post_auditing", "post_audit_pass", { ...validEvidence, postRender: { status: "PASS", manifestHash: hash, artifactHash: "c".repeat(64) } }).ok).toBe(false);
  });
  it("requires two distinct approval records before release", () => {
    const first = transitionVideo("awaiting_approval", "approve_academic", validEvidence, academic);
    expect(first.ok).toBe(true);
    if (!first.ok) return;
    expect(first.status).toBe("awaiting_approval");
    const second = transitionVideo(first.status, "approve_production", first.evidence, production);
    expect(second.ok).toBe(true);
    if (!second.ok) return;
    expect(second.status).toBe("approved");
    const released = transitionVideo(second.status, "release", second.evidence);
    expect(released.ok).toBe(true);
    if (released.ok) expect(released.status).toBe("released");
  });
  it("rejects reviewer approval for a different MP4 checksum", () => {
    expect(transitionVideo("awaiting_approval", "approve_academic", validEvidence, { ...academic, artifactHash: "c".repeat(64) }).ok).toBe(false);
  });

  it("does not allow one reviewer to satisfy both approval gates", () => {
    const first = transitionVideo("awaiting_approval", "approve_academic", validEvidence, academic);
    if (!first.ok) throw new Error(first.error);
    const sameReviewer = transitionVideo(first.status, "approve_production", first.evidence, { ...production, reviewerId: academic.reviewerId });
    expect(sameReviewer.ok).toBe(false);
  });
});
