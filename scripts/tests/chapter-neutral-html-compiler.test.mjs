import { describe, expect, it } from "vitest";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { compileStudentHtmlContract } from "../build-student-html-contract.mjs";

const fixture = () => ({
  schemaVersion: "cadas.student-html.v1",
  chapterCode: "G05-M01",
  title: "Bilangan dan operasi",
  sourceRevision: "fixture-r1",
  competencyCode: "MAT-G05-M01-NUMBER-OPERATIONS",
  sessions: [{
    sessionId: "M01-C1-O1",
    sessionType: "Online",
    objective: "Siswa membaca dan membandingkan bilangan.",
    lessonSections: [{ heading: "Nilai tempat", body: "Setiap digit memiliki nilai sesuai posisinya." }],
    tasks: {
      guided: { prompt: "Tuliskan 608.045 dengan kata-kata.", responseLabel: "Jawaban dan langkah berpikir" },
      independent: { prompt: "Bandingkan 509.090 dan 509.900.", responseLabel: "Jawaban" },
      transfer: { prompt: "Buat contoh bilangan lain.", responseLabel: "Alasan" },
    },
  }],
});

describe("chapter-neutral student HTML compiler", () => {
  it("compiles deterministic student HTML and content-hash manifest", () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "cadas-html-contract-"));
    try {
      const first = compileStudentHtmlContract(fixture(), path.join(root, "first"));
      const second = compileStudentHtmlContract(fixture(), path.join(root, "second"));
      expect(first.sourceSha256).toBe(second.sourceSha256);
      expect(first.sessions[0].contentSha256).toBe(second.sessions[0].contentSha256);
      const html = fs.readFileSync(path.join(root, "first", first.sessions[0].file), "utf8");
      expect(html).toMatch(/cadas-session-id/);
      expect(html).toMatch(/id="cadas-manifest" type="application\/cadas\+json"/);
      const embedded = JSON.parse(html.match(/<script id="cadas-manifest" type="application\/cadas\+json">([\s\S]*?)<\/script>/)[1]);
      expect(embedded).toMatchObject({ schemaVersion: "1.0", packageCode: "CADAS-G05-M01-M01-C1-O1", version: "1.0.0", packageType: "core_learning", competencies: ["MAT-G05-M01-NUMBER-OPERATIONS"] });
      expect(embedded.questions.map((question) => question.id)).toEqual(["QREG1", "QREG2", "QREG3"]);
      for (const protocolMessage of ["CADAS_INIT", "CADAS_CHECKPOINT", "CADAS_DRAFTS_SYNC", "CADAS_SUBMISSION", "CADAS_ASSESSMENT_RESULT", "CADAS_EVENT", "question.viewed"]) {
        expect(html).toContain(protocolMessage);
      }
      expect(html).toContain('id="cadas-finish"');
      expect(html).toContain('aria-live="polite"');
      expect(html).toMatch(/M01-C1-O1/);
      expect(html).not.toMatch(/jawaban acuan|kunci guru|rubrik guru/i);
    } finally {
      fs.rmSync(root, { recursive: true, force: true });
    }
  });

  it("provides a deterministic competency fallback for generic chapter contracts", () => {
    const input = fixture();
    delete input.competencyCode;
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "cadas-html-contract-"));
    try {
      const manifest = compileStudentHtmlContract(input, root);
      const html = fs.readFileSync(path.join(root, "sessions", "M01-C1-O1.html"), "utf8");
      const marker = '<script id="cadas-manifest" type="application/cadas+json">';
      const embedded = JSON.parse(html.split(marker)[1].split("</script>")[0]);
      expect(embedded.competencies).toEqual(["MAT-G05-M01-CORE"]);
      expect(manifest.count).toBe(1);
    } finally {
      fs.rmSync(root, { recursive: true, force: true });
    }
  });

  it("fails closed when a teacher-only or unknown field enters the student contract", () => {
    const input = fixture();
    input.sessions[0].answerKey = "42";
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "cadas-html-contract-"));
    try {
      expect(() => compileStudentHtmlContract(input, root)).toThrow(/unsupported fields: answerKey/);
    } finally {
      fs.rmSync(root, { recursive: true, force: true });
    }
  });

  it("rejects duplicate session identities", () => {
    const input = fixture();
    input.sessions.push({ ...input.sessions[0] });
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "cadas-html-contract-"));
    try {
      expect(() => compileStudentHtmlContract(input, root)).toThrow(/Invalid or duplicate sessionId/);
    } finally {
      fs.rmSync(root, { recursive: true, force: true });
    }
  });
});
