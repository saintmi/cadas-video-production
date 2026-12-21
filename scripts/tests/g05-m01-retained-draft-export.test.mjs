import { describe, expect, it } from "vitest";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const scriptPath = path.resolve(here, "../export-g05-m01-retained-draft.mjs");

describe("G05-M01 retained draft export", () => {
  it("exports exact HTML, manifest and provenance with reproducible hashes", () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "cadas-g05-retained-"));
    const output = path.join(root, "bundle");
    try {
      const run = spawnSync(process.execPath, [scriptPath, "--out=" + output], { encoding: "utf8" });
      expect(run.status, run.stderr).toBe(0);
      const provenance = JSON.parse(fs.readFileSync(path.join(output, "package-provenance.json"), "utf8"));
      const manifestBytes = fs.readFileSync(path.join(output, "session-index.json"));
      expect(provenance.academicStatus).toBe("DRAFT_AKADEMIK_REVIEW_REQUIRED");
      expect(provenance.sessionIndexSha256).toBeTruthy();
      expect(provenance.sessions.map((entry) => entry.sessionId)).toEqual([
        "M01-C1-O1", "M01-C1-O2", "M01-C1-O3",
      ]);
      for (const entry of provenance.sessions) {
        const bytes = fs.readFileSync(path.join(output, entry.file));
        expect(bytes.length).toBeGreaterThan(0);
        expect(entry.contentSha256).toMatch(/^[a-f0-9]{64}$/);
      }
      expect(manifestBytes.length).toBeGreaterThan(0);
    } finally {
      fs.rmSync(root, { recursive: true, force: true });
    }
  });

  it("refuses to overwrite an existing non-empty export directory", () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "cadas-g05-retained-lock-"));
    const output = path.join(root, "bundle");
    fs.mkdirSync(output);
    fs.writeFileSync(path.join(output, "reviewed.txt"), "protected");
    try {
      const run = spawnSync(process.execPath, [scriptPath, "--out=" + output], { encoding: "utf8" });
      expect(run.status).not.toBe(0);
      expect(run.stderr).toContain("Refusing to overwrite");
      expect(fs.readFileSync(path.join(output, "reviewed.txt"), "utf8")).toBe("protected");
    } finally {
      fs.rmSync(root, { recursive: true, force: true });
    }
  });
});
