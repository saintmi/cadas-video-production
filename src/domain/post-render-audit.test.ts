import { describe, expect, it } from "vitest";
import { auditRenderedMedia, type PostRenderAuditInput } from "./post-render-audit";

const clean: PostRenderAuditInput = {
  expectedWidth: 1920,
  expectedHeight: 1080,
  expectedDurationMs: 120000,
  probe: { format: { duration: "120.0" }, streams: [
    { codec_type: "video", codec_name: "h264", width: 1920, height: 1080 },
    { codec_type: "audio", codec_name: "aac", sample_rate: "48000", channels: 2 }
  ] },
  fullDecodeSucceeded: true,
  blackFrameCount: 0,
  frozenFrameCount: 0,
  audioPeakDbfs: -1.2,
  audioSilenceRatio: 0.02
};

describe("post-render audit rules", () => {
  it("passes a clean decoded MP4 probe", () => expect(auditRenderedMedia(clean).status).toBe("PASS"));
  it("blocks missing video stream and failed full decode", () => {
    const input = structuredClone(clean);
    input.probe.streams = input.probe.streams?.filter((stream) => stream.codec_type !== "video");
    input.fullDecodeSucceeded = false;
    const report = auditRenderedMedia(input);
    expect(report.status).toBe("FAIL");
    expect(report.findings.some((finding) => finding.severity === "P0")).toBe(true);
  });
  it("blocks wrong resolution and duration", () => {
    const input = structuredClone(clean);
    input.probe.streams![0].width = 1280;
    input.probe.format!.duration = "90";
    const report = auditRenderedMedia(input);
    expect(report.findings.some((finding) => finding.code === "POSTRENDER_RESOLUTION_MISMATCH")).toBe(true);
    expect(report.findings.some((finding) => finding.code === "POSTRENDER_DURATION_MISMATCH")).toBe(true);
  });
  it("blocks black frames and audio clipping", () => {
    const report = auditRenderedMedia({ ...clean, blackFrameCount: 1, audioPeakDbfs: 0 });
    expect(report.findings.some((finding) => finding.code === "POSTRENDER_BLACK_FRAMES")).toBe(true);
    expect(report.findings.some((finding) => finding.code === "POSTRENDER_AUDIO_CLIPPING_RISK")).toBe(true);
  });
  it("flags excessive silence as blocking P2", () => {
    const report = auditRenderedMedia({ ...clean, audioSilenceRatio: 0.4 });
    expect(report.status).toBe("FAIL");
    expect(report.findings.some((finding) => finding.code === "POSTRENDER_EXCESSIVE_SILENCE")).toBe(true);
  });
});
