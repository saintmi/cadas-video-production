import { describe, expect, it } from "vitest";
import { parseDetectionEvidence } from "./audit";

describe("FFmpeg post-render evidence parser", () => {
  it("counts black and frozen detections and calculates silence ratio", () => {
    const evidence = parseDetectionEvidence([
      "[blackdetect] black_start:0 black_end:0.5 black_duration:0.5",
      "[freezedetect] freeze_start:2 freeze_duration:1",
      "[silencedetect] silence_start:4 silence_duration:2",
      "[silencedetect] silence_start:8 silence_duration:1",
      "[Parsed_volumedetect] max_volume: -1.5 dB"
    ].join("\n"), 10);
    expect(evidence.blackFrameCount).toBe(1);
    expect(evidence.frozenFrameCount).toBe(1);
    expect(evidence.audioSilenceRatio).toBe(0.3);
    expect(evidence.audioPeakDbfs).toBe(-1.5);
  });

  it("does not invent audio metrics when detection data is absent", () => {
    const evidence = parseDetectionEvidence("", 0);
    expect(evidence.audioPeakDbfs).toBeUndefined();
    expect(evidence.audioSilenceRatio).toBeUndefined();
    expect(evidence.blackFrameCount).toBe(0);
  });

  it("caps computed silence ratio at one", () => {
    expect(parseDetectionEvidence("silence_duration:12", 10).audioSilenceRatio).toBe(1);
  });
});
