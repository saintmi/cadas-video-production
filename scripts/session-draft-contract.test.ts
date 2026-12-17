import { describe, expect, it } from "vitest";
import { validateSessionDraft } from "./lib/session-draft-contract.mjs";

function validDraft() {
  const item = (itemId) => ({
    itemId,
    prompt: "Baca bilangan 6.080 dan jelaskan fungsi nol.",
    responseType: "constructed_response",
    hintLadder: ["Perhatikan posisi digit.", "Cari posisi yang bernilai nol.", "Baca dari kiri ke kanan."],
    feedback: "Nol menjaga posisi digit berikutnya."
  });
  return {
    schemaVersion: "1.0.0",
    studentLesson: {
      schemaVersion: "1.0.0",
      chapterCode: "G04-M01",
      sessionId: "M01-C1-O1",
      title: "Misi Membaca Kode Arsip",
      learningObjective: "Membaca bilangan sampai 10.000 dan menjelaskan fungsi nol.",
      prerequisites: ["Membaca bilangan sampai 1.000."],
      segments: ["hook", "objective", "concept_explanation", "worked_example", "guided_practice", "independent_practice", "transfer", "reflection"].map((type, index) => ({
        segmentId: "SEG-" + index,
        type,
        durationMinutes: 2,
        narration: "Nara menjelaskan posisi digit dengan contoh yang benar.",
        studentText: "Perhatikan posisi digit dan jelaskan alasanmu.",
        visualDescription: "Tabel nilai tempat dengan label yang jelas."
      })),
      practice: {
        guided: [item("G04-M01-C1-O1-G01")],
        independent: [item("G04-M01-C1-O1-IP01")],
        transfer: [item("G04-M01-C1-O1-TR01")]
      },
      sourceAlignment: [
        { claim: "Bilangan 10.000 memakai lima posisi.", sourceFile: "raw-materials.md", section: "2.B Nilai tempat" },
        { claim: "Siswa berlatih membaca bilangan dengan nol.", sourceFile: "G04-SESSION-STUDENT-DELIVERY-MAP.md", section: "M01-C1-O1" },
        { claim: "O1 adalah sesi penjelasan konsep.", sourceFile: "grade-4-9-session-planning.md", section: "1.1 Sesi pertama setiap bab" }
      ]
    },
    privateAssessment: {
      schemaVersion: "1.0.0",
      chapterCode: "G04-M01",
      sessionId: "M01-C1-O1",
      items: ["G04-M01-C1-O1-G01", "G04-M01-C1-O1-IP01", "G04-M01-C1-O1-TR01"].map((itemId) => ({
        itemId,
        expectedAnswer: "Jawaban sesuai nilai tempat dan mempertahankan nol pada posisi yang benar.",
        acceptedAlternatives: ["Penjelasan ekuivalen yang benar."],
        rubric: "Nilai ketepatan membaca dan alasan nilai tempat."
      }))
    }
  };
}

describe("G04 AI session draft contract", () => {
  it("accepts a source-linked O1 draft and keeps student/private assessment payloads separate", () => {
    const result = validateSessionDraft(validDraft(), { chapterCode: "G04-M01", sessionId: "M01-C1-O1" });
    expect(result).toMatchObject({
      chapterCode: "G04-M01",
      sessionId: "M01-C1-O1",
      segmentCount: 8,
      practiceItemCount: 3,
      privateAssessmentItemCount: 3,
      estimatedDurationMinutes: 16
    });
  });

  it("rejects a chapter/session identity mismatch", () => {
    expect(() => validateSessionDraft(validDraft(), { chapterCode: "G04-M02", sessionId: "M01-C1-O1" }))
      .toThrow(/identity does not match/);
  });

  it("rejects missing O1 explanation or worked-example stages", () => {
    const draft = validDraft();
    draft.studentLesson.segments = draft.studentLesson.segments.filter((segment) => segment.type !== "concept_explanation");
    expect(() => validateSessionDraft(draft, { chapterCode: "G04-M01", sessionId: "M01-C1-O1" }))
      .toThrow(/O1 must include concept_explanation/);
  });

  it("rejects answer keys or teacher-private fields in student content", () => {
    const draft = validDraft();
    draft.studentLesson.practice.independent[0].correctAnswer = "6.080";
    expect(() => validateSessionDraft(draft, { chapterCode: "G04-M01", sessionId: "M01-C1-O1" }))
      .toThrow(/unexpected fields|teacher-private field/);
  });

  it("rejects missing private assessment coverage for a student practice item", () => {
    const draft = validDraft();
    draft.privateAssessment.items.pop();
    expect(() => validateSessionDraft(draft, { chapterCode: "G04-M01", sessionId: "M01-C1-O1" }))
      .toThrow(/Every student practice item must have a matching private assessment record/);
  });

  it("rejects private assessment records that do not map to a student item", () => {
    const draft = validDraft();
    draft.privateAssessment.items[0].itemId = "UNRELATED-ITEM";
    expect(() => validateSessionDraft(draft, { chapterCode: "G04-M01", sessionId: "M01-C1-O1" }))
      .toThrow(/uniquely match/);
  });

  it("rejects unapproved source files and executable markup", () => {
    const draft = validDraft();
    draft.studentLesson.sourceAlignment[0].sourceFile = "random-webpage.md";
    expect(() => validateSessionDraft(draft, { chapterCode: "G04-M01", sessionId: "M01-C1-O1" }))
      .toThrow(/unapproved source file/);
    const unsafe = validDraft();
    unsafe.studentLesson.segments[0].studentText = "<script>alert(1)</script>";
    expect(() => validateSessionDraft(unsafe, { chapterCode: "G04-M01", sessionId: "M01-C1-O1" }))
      .toThrow(/executable or embedded markup/);
  });

  it("rejects lesson duration above the 60-minute ceiling", () => {
    const draft = validDraft();
    draft.studentLesson.segments.forEach((segment) => { segment.durationMinutes = 10; });
    expect(() => validateSessionDraft(draft, { chapterCode: "G04-M01", sessionId: "M01-C1-O1" }))
      .toThrow(/must not exceed 60 minutes/);
  });
});
