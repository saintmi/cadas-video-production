import { describe, expect, it } from "vitest";
import { buildSceneArgs, validateRenderJob } from "./render";
import type { RenderJobInput } from "./render";

const job: RenderJobInput = {
  outputPath: "/work/output/out.mp4", width: 1920, height: 1080, fps: 30,
  scenes: [{ id: "s1", imagePath: "/work/assets/slide 1.png", audioPath: "/work/assets/narration.wav", durationMs: 12000 }]
};

describe("FFmpeg renderer command builder", () => {
  it("maps still image and narration as separate streams without shell execution", () => {
    const args = buildSceneArgs(job, job.scenes[0], "/work/tmp/scene.mp4");
    expect(args).toContain("/work/assets/slide 1.png");
    expect(args).toContain("/work/assets/narration.wav");
    expect(args).toContain("libx264");
    expect(args).toContain("aac");
    expect(args).toContain("/work/tmp/scene.mp4");
  });
  it("creates an intentional silent audio stream for non-narrated scenes", () => {
    const scene = { id: "s2", imagePath: "/work/assets/slide.png", durationMs: 5000 };
    const args = buildSceneArgs(job, scene, "/work/tmp/scene.mp4");
    expect(args).toContain("anullsrc=channel_layout=stereo:sample_rate=48000");
  });
  it("does not invoke a shell or interpolate input paths into a command string", () => {
    const args = buildSceneArgs(job, { ...job.scenes[0], imagePath: "/work/slide; touch /tmp/pwned.png" }, "/work/tmp/scene.mp4");
    expect(args).toContain("/work/slide; touch /tmp/pwned.png");
    expect(args.some((value) => value.includes("&&"))).toBe(false);
  });
});

describe("FFmpeg render job input validation", () => {
  it("accepts a valid local render job", () => {
    expect(validateRenderJob(job)).toEqual(job);
  });
  it("rejects remote URLs for render input paths", () => {
    expect(() => validateRenderJob({ ...job, outputPath: "https://example.com/out.mp4" })).toThrow();
    expect(() => validateRenderJob({ ...job, scenes: [{ ...job.scenes[0], imagePath: "https://example.com/slide.png" }] })).toThrow();
  });

  it("rejects paths outside the isolated work root and traversal attempts", () => {
    expect(() => validateRenderJob({ ...job, outputPath: "/tmp/outside.mp4" })).toThrow();
    expect(() => validateRenderJob({ ...job, outputPath: "relative/out.mp4" })).toThrow();
    expect(() => validateRenderJob({ ...job, scenes: [{ ...job.scenes[0], imagePath: "/work/../etc/passwd" }] })).toThrow();
    expect(() => validateRenderJob({ ...job, scenes: [{ ...job.scenes[0], imagePath: "file:///work/slide.png" }] })).toThrow();
  });
});
