import { describe, expect, it } from "vitest";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { compileStudentHtmlContract } from "../build-student-html-contract.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const contractPath = path.resolve(here, "../../production/chapters/mathematics/sd/g05-m01/student-html-contract.json");

describe("G05-M01 source adapter contract", () => {
  it("preserves the three mapped online session identities and emits student-only HTML", () => {
    const contract = JSON.parse(fs.readFileSync(contractPath, "utf8"));
    expect(contract.chapterCode).toBe("G05-M01");
    expect(contract.competencyCode).toBe("MAT-G05-M01-NUMBER-OPERATIONS");
    expect(contract.sessions.map((session) => session.sessionId)).toEqual([
      "M01-C1-O1", "M01-C1-O2", "M01-C1-O3",
    ]);
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "cadas-g05-m01-"));
    try {
      const manifest = compileStudentHtmlContract(contract, root);
      expect(manifest.count).toBe(3);
      for (const entry of manifest.sessions) {
        const html = fs.readFileSync(path.join(root, entry.file), "utf8");
        expect(html).toContain(entry.sessionId);
        const marker = '<script id="cadas-manifest" type="application/cadas+json">';
        expect(html).toContain(marker);
        const embedded = JSON.parse(html.split(marker)[1].split("</script>")[0]);
        expect(embedded.packageCode).toBe("CADAS-G05-M01-" + entry.sessionId);
        expect(embedded.competencies).toEqual([contract.competencyCode]);
        expect(embedded.questions).toHaveLength(3);
        for (const protocolMessage of ["CADAS_INIT", "CADAS_CHECKPOINT", "CADAS_DRAFTS_SYNC", "CADAS_SUBMISSION", "CADAS_ASSESSMENT_RESULT", "CADAS_EVENT", "question.viewed"]) {
          expect(html).toContain(protocolMessage);
        }
        expect(html).toContain('id="cadas-finish"');
        expect(html).not.toMatch(/jawaban acuan|kunci guru|rubrik guru|validator guru/i);
      }
    } finally {
      fs.rmSync(root, { recursive: true, force: true });
    }
  });
});
