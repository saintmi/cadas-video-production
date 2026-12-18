import { describe, expect, it } from "vitest";
import { execFileSync } from "node:child_process";
import path from "node:path";

describe("Mathematics content readiness inventory", () => {
  it("includes all Regular and TKA mathematics dossiers without treating file presence as approval", () => {
    const script = path.resolve("scripts/audit-mathematics-content-readiness.mjs");
    const stdout = execFileSync(process.execPath, [script], { encoding: "utf8" });
    const report = JSON.parse(stdout);
    expect(report.summary.total).toBe(70);
    expect(report.byGrade.T6M.chapters).toBe(6);
    expect(report.byGrade.T9M.chapters).toBe(10);
    const t6 = report.chapters.find((chapter) => chapter.code === "T6M-01");
    expect(t6.status).toBe("CONTENT_GAP");
    expect(t6.issues).toContain("RAW_MATERIALS_PLACEHOLDERS");
    expect(t6.reviewGates).toContain("ACADEMIC_REVIEW_PENDING");
  });
});
