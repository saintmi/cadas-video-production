import type { Finding, ValidationReport } from "./manifest.js";

export type ProbeStream = {
  codec_type?: string;
  codec_name?: string;
  width?: number;
  height?: number;
  sample_rate?: string;
  channels?: number;
};
export type PostRenderAuditInput = {
  expectedWidth: number;
  expectedHeight: number;
  expectedDurationMs: number;
  probe: { format?: { duration?: string }; streams?: ProbeStream[] };
  fullDecodeSucceeded: boolean;
  blackFrameCount?: number;
  frozenFrameCount?: number;
  audioPeakDbfs?: number;
  audioSilenceRatio?: number;
};

export function auditRenderedMedia(input: PostRenderAuditInput): ValidationReport {
  const findings: Finding[] = [];
  const streams = input.probe.streams ?? [];
  const video = streams.find((stream) => stream.codec_type === "video");
  const audio = streams.find((stream) => stream.codec_type === "audio");
  const actualDurationMs = Number(input.probe.format?.duration) * 1000;

  if (!video) findings.push({ code: "POSTRENDER_VIDEO_STREAM_MISSING", severity: "P0", message: "File hasil render tidak memiliki video stream." });
  if (!audio) findings.push({ code: "POSTRENDER_AUDIO_STREAM_MISSING", severity: "P1", message: "File hasil render tidak memiliki audio stream." });
  if (!input.fullDecodeSucceeded) findings.push({ code: "POSTRENDER_DECODE_FAILED", severity: "P0", message: "Video gagal didekode sampai akhir." });

  if (video && (video.width !== input.expectedWidth || video.height !== input.expectedHeight)) {
    findings.push({ code: "POSTRENDER_RESOLUTION_MISMATCH", severity: "P1", message: "Resolusi MP4 tidak sesuai profil render." });
  }

  if (!Number.isFinite(actualDurationMs) || Math.abs(actualDurationMs - input.expectedDurationMs) > Math.max(1000, input.expectedDurationMs * 0.02)) {
    findings.push({
      code: "POSTRENDER_DURATION_MISMATCH",
      severity: "P1",
      message: "Durasi MP4 berbeda dari durasi manifest di luar toleransi.",
      evidence: { expectedDurationMs: input.expectedDurationMs, actualDurationMs: Number.isFinite(actualDurationMs) ? Math.round(actualDurationMs) : 0 }
    });
  }

  if ((input.blackFrameCount ?? 0) > 0) {
    findings.push({ code: "POSTRENDER_BLACK_FRAMES", severity: "P1", message: "Audit frame menemukan frame hitam yang tidak dideklarasikan.", evidence: { count: input.blackFrameCount ?? 0 } });
  }
  if ((input.frozenFrameCount ?? 0) > 2) {
    findings.push({ code: "POSTRENDER_FROZEN_FRAMES", severity: "P1", message: "Audit frame menemukan rangkaian frame beku yang mencurigakan.", evidence: { count: input.frozenFrameCount ?? 0 } });
  }
  if (input.audioPeakDbfs !== undefined && input.audioPeakDbfs >= -0.1) {
    findings.push({ code: "POSTRENDER_AUDIO_CLIPPING_RISK", severity: "P1", message: "Peak audio mendekati atau mencapai 0 dBFS.", evidence: { peakDbfs: input.audioPeakDbfs } });
  }
  if ((input.audioSilenceRatio ?? 0) > 0.25) {
    findings.push({ code: "POSTRENDER_EXCESSIVE_SILENCE", severity: "P2", message: "Proporsi audio hening melebihi 25%; perlu audit jeda dan kehilangan narasi.", evidence: { silenceRatio: input.audioSilenceRatio ?? 0 } });
  }

  const summary = {
    p0: findings.filter((finding) => finding.severity === "P0").length,
    p1: findings.filter((finding) => finding.severity === "P1").length,
    p2: findings.filter((finding) => finding.severity === "P2").length,
    p3: findings.filter((finding) => finding.severity === "P3").length
  };
  return {
    status: findings.some((finding) => ["P0", "P1", "P2"].includes(finding.severity)) ? "FAIL" : findings.length ? "REVIEW" : "PASS",
    findings,
    summary
  };
}
