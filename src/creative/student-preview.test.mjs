import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { buildStudentPreviewHtml } from "./student-preview.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const base = "production/chapters/mathematics/smp/g09r-m02/outputs/ai-generator-pilot";
const pkg = JSON.parse(fs.readFileSync(path.join(root, base, "production-package.json"), "utf8"));
const preview = fs.readFileSync(path.join(root, base, "student-preview.html"), "utf8");

describe("G09R-M02 Numeria student preview", () => {
  it("is reproducibly compiled from the canonical production package", () => {
    expect(buildStudentPreviewHtml(pkg)).toBe(preview);
  });

  it("keeps the checkpoint answer concealed until submission", () => {
    expect(preview).toContain('id="checkpoint-solution" hidden');
    expect(preview).toContain("showSolution = true");
    const promptSection = preview.match(/<section class="checkpoint"[\s\S]*?<\/section>/)?.[0] ?? "";
    expect(promptSection).not.toContain("50.000");
  });

  it("saves local progress and exposes accessible feedback", () => {
    expect(preview).toContain("localStorage");
    expect(preview).toContain('aria-live="polite"');
    expect(preview).toContain('id="reset-progress"');
  });

  it("does not invent KURI/DIGI appearances or embed generated-media URLs", () => {
    expect(preview).not.toContain("KURI");
    expect(preview).not.toContain("DIGI");
    expect(preview).not.toMatch(/<(?:img|video|audio|iframe)\\b[^>]*\\bsrc=/i);
  });
});
