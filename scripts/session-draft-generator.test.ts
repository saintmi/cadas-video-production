import { spawnSync } from "node:child_process";
import path from "node:path";
import { describe, expect, it } from "vitest";

describe("G04 AI session draft CLI", () => {
  it("fails closed before provider access when no authorized credential is configured", () => {
    const env = { ...process.env };
    delete env.GEMINI_CREDENTIALS_JSON;
    delete env.GEMINI_API_KEYS_JSON;
    delete env.GEMINI_API_KEYS;
    delete env.GEMINI_API_KEY;
    const result = spawnSync(process.execPath, [
      "scripts/generate-g04-session-draft.mjs",
      "G04-M01",
      "M01-C1-O1"
    ], { encoding: "utf8", env });
    expect(result.status).not.toBe(0);
    expect(result.stderr).toContain("AI authoring is BLOCKED");
    expect(result.stderr).toContain("No draft was written");
  });

  it("requires a separate private assessment directory before any provider request", () => {
    const env = { ...process.env };
    delete env.GEMINI_CREDENTIALS_JSON;
    delete env.GEMINI_API_KEYS_JSON;
    delete env.GEMINI_API_KEYS;
    env.GEMINI_API_KEY = "x".repeat(32);
    delete env.CADAS_PRIVATE_ASSESSMENT_DIR;
    const result = spawnSync(process.execPath, [
      "scripts/generate-g04-session-draft.mjs",
      "G04-M01",
      "M01-C1-O1"
    ], { encoding: "utf8", env });
    expect(result.status).not.toBe(0);
    expect(result.stderr).toContain("CADAS_PRIVATE_ASSESSMENT_DIR");
    expect(result.stderr).toContain("outside the public repository");
  });

  it("rejects a private assessment directory inside the repository", () => {
    const env = { ...process.env };
    delete env.GEMINI_CREDENTIALS_JSON;
    delete env.GEMINI_API_KEYS_JSON;
    delete env.GEMINI_API_KEYS;
    env.GEMINI_API_KEY = "x".repeat(32);
    env.CADAS_PRIVATE_ASSESSMENT_DIR = path.resolve(".cadas-runtime/private-assessments");
    const result = spawnSync(process.execPath, [
      "scripts/generate-g04-session-draft.mjs",
      "G04-M01",
      "M01-C1-O1"
    ], { encoding: "utf8", env });
    expect(result.status).not.toBe(0);
    expect(result.stderr).toContain("must be outside the repository working tree");
  });

  it("rejects non-O1 sessions until the first authoring vertical slice is accepted", () => {
    const env = { ...process.env };
    delete env.GEMINI_CREDENTIALS_JSON;
    delete env.GEMINI_API_KEYS_JSON;
    delete env.GEMINI_API_KEYS;
    delete env.GEMINI_API_KEY;
    const result = spawnSync(process.execPath, [
      "scripts/generate-g04-session-draft.mjs",
      "G04-M01",
      "M01-C1-O2"
    ], { encoding: "utf8", env });
    expect(result.status).not.toBe(0);
    expect(result.stderr).toContain("Usage:");
  });
});
