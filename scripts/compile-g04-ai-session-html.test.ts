import { describe, expect, it } from "vitest";
import { compileStudentHtml } from "./compile-g04-ai-session-html.mjs";
import { validateSessionDraft } from "./lib/session-draft-contract.mjs";

function fixture() {
  const groups = ["guided", "independent", "transfer"];
  const studentLesson = {
    schemaVersion:"1.0.0", chapterCode:"G04-M01", sessionId:"M01-C1-O1",
    title:"Bilangan & nilai tempat <uji>",
    learningObjective:"Siswa membaca bilangan sampai 10.000 dan menjelaskan posisi nol.",
    prerequisites:["Membaca bilangan sampai 1.000"],
    segments:["concept_explanation","worked_example","guided_practice","independent_practice","transfer"].map((type,index)=>({
      segmentId:"SEG-"+index, type, durationMinutes:5,
      narration:"Perhatikan nilai tempat pada bilangan 6.080.",
      studentText:"6.080 memiliki 0 pada ratusan dan 8 pada puluhan.",
      visualDescription:"Tabel nilai tempat ribuan, ratusan, puluhan, satuan."
    })),
    practice:Object.fromEntries(groups.map(group=>[group,[{
      itemId:"G04-M01-"+group.toUpperCase(),
      prompt:"Tuliskan cara membaca 6.080 & jelaskan posisi nol.",
      responseType:"constructed_response",
      hintLadder:["Susun pada tabel nilai tempat.","Perhatikan kolom yang berisi nol.","Baca digit dari kiri ke kanan."],
      feedback:"Nol mempertahankan posisi digit."
    }]])),
    sourceAlignment:[
      {claim:"Membaca bilangan",sourceFile:"raw-materials.md",section:"### A. Membaca"},
      {claim:"Nilai tempat",sourceFile:"raw-materials.md",section:"### B. Nilai tempat"},
      {claim:"Tujuan sesi",sourceFile:"G04-SESSION-STUDENT-DELIVERY-MAP.md",section:"M01-C1-O1"}
    ]
  };
  const privateAssessment = {
    schemaVersion:"1.0.0",chapterCode:"G04-M01",sessionId:"M01-C1-O1",
    items:groups.map(group=>({
      itemId:"G04-M01-"+group.toUpperCase(),
      expectedAnswer:"SECRET-ANSWER-DO-NOT-LEAK",
      acceptedAlternatives:[],
      rubric:"SECRET-PRIVATE-RUBRIC"
    }))
  };
  const validation=validateSessionDraft({schemaVersion:"1.0.0",studentLesson,privateAssessment},{chapterCode:"G04-M01",sessionId:"M01-C1-O1"});
  return {studentLesson,privateAssessment,validation};
}

describe("G04 AI student HTML candidate compiler", () => {
  it("renders student lesson and never embeds private assessment data", () => {
    const {studentLesson,privateAssessment}=fixture();
    const {html,practiceCount,segmentCount,durationMinutes}=compileStudentHtml({
      studentLesson,privateAssessment,chapterCode:"G04-M01",sessionId:"M01-C1-O1",sourceFingerprint:"a".repeat(64)
    });
    expect(practiceCount).toBe(3);
    expect(segmentCount).toBe(5);
    expect(durationMinutes).toBe(25);
    expect(html).toContain("Bilangan &amp; nilai tempat &lt;uji&gt;");
    expect(html).toContain("Tuliskan cara membaca 6.080 &amp; jelaskan posisi nol.");
    expect(html).not.toContain(privateAssessment.items[0].expectedAnswer);
    expect(html).not.toContain("SECRET-PRIVATE-RUBRIC");
    expect(html).not.toContain("privateAssessment");
    expect(html).toContain("localStorage");
    expect(html).toContain("CADAS_AI_DRAFT_PROGRESS");
  });

  it("rejects a student lesson addressed to a different session", () => {
    const {studentLesson,privateAssessment}=fixture();
    expect(() => compileStudentHtml({
      studentLesson,privateAssessment,chapterCode:"G04-M01",sessionId:"M01-C1-O2",sourceFingerprint:"b".repeat(64)
    })).toThrow("identity does not match");
  });
});
