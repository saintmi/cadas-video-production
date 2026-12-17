import { describe, expect, it } from "vitest";
import { validateManifest } from "./validator";
import type { ProductionManifest } from "./manifest";

const base: ProductionManifest = {
  schemaVersion: "1.0.0",
  projectId: "pilot",
  videoId: "v1",
  title: "Bentuk Aljabar",
  learnerLevel: "SMP 7",
  aspectRatio: "16:9",
  width: 1920,
  height: 1080,
  sourceRevision: "s1",
  scriptRevision: "t1",
  candidateDelivery: "always",
  humanApprovalGate: false,
  releaseAuthority: "cadas-cara-cerdas",
  targetDurationMs: 12000,
  assets: [{ id: "a1", kind: "audio", uri: "blob://a1", durationMs: 9000, transcript: "Perhatikan bentuk aljabar berikut." }, { id: "page-1", kind: "canva_page", uri: "blob://page-1", pageNumber: 1, sha256: "a".repeat(64) }],
  academicChecks: [{ id: "check-1", claim: "Variabel menyatakan nilai yang belum diketahui.", sourceReference: "lesson-source#concept-1", category: "definition", decision: "verified", verificationMethod: "human", evidence: "Ditinjau terhadap sumber pembelajaran.", reviewerId: "academic-reviewer-1" }],
  scenes: [{
    id: "s1", title: "Contoh", learningObjective: "Mengenali variabel",
    startMs: 0, endMs: 12000, narrationText: "Perhatikan bentuk aljabar berikut.",
    expectedWordsPerMinute: 125, pauseMs: 0, requiredVisualTerms: [], academicCheckIds: ["check-1"], canvaPage: 1, canvaAssetId: "page-1", audioAssetId: "a1"
  }]
};

describe("pre-render deterministic validator", () => {
  it("passes a valid manifest", () => expect(validateManifest(base).status).toBe("PASS"));

  it("preserves P0/P1 academic findings without making human sign-off a candidate-generation gate", () => {
    const rejected = structuredClone(base);
    rejected.academicChecks[0].decision = "rejected";
    const rejectedReport = validateManifest(rejected);
    expect(rejectedReport.status).toBe("FAIL");
    expect(rejectedReport.findings.some((finding) => finding.code === "ACADEMIC_CLAIM_REJECTED" && finding.severity === "P0")).toBe(true);

    const pending = structuredClone(base);
    pending.academicChecks[0].decision = "pending";
    const pendingReport = validateManifest(pending);
    expect(pendingReport.status).toBe("FAIL");
    expect(pendingReport.findings.some((finding) => finding.code === "ACADEMIC_CLAIM_UNVERIFIED" && finding.severity === "P1")).toBe(true);
  });


  it("accepts a complete thematic learning experience attached to the production manifest", () => {
    const manifest = structuredClone(base);
    manifest.lessonExperience = {
      schemaVersion: "1.0.0",
      chapterCode: "G07-M04",
      thematicTitle: "Laboratorium Kode Aljabar",
      academicSubtitle: "Bentuk Aljabar dan Persamaan Linear",
      premise: "Siswa membantu teknisi memperbaiki kode sistem energi yang rusak.",
      studentRole: "Analis Kode Junior",
      world: "Laboratorium teknologi CADAS",
      hookQuestion: "Bagaimana dua kode berbeda dapat memiliki nilai yang sama?",
      visualMotifs: ["panel kode", "kartu variabel", "timbangan persamaan"],
      learningObjectives: ["Mengidentifikasi variabel dan koefisien"],
      engagementArc: ["HOOK", "DISCOVER", "EXPLAIN", "GUIDED_MISSION", "CHALLENGE", "REFLECT"].map(stage => ({
        stage: stage as "HOOK" | "DISCOVER" | "EXPLAIN" | "GUIDED_MISSION" | "CHALLENGE" | "REFLECT",
        purpose: "Membangun pemahaman matematika secara bertahap.",
        studentAction: "Mencoba dan menjelaskan strategi."
      })),
      learningDesignRules: [
        "Cerita membuka rasa ingin tahu dan matematika tetap menjadi pusat.",
        "Konsep dijelaskan secara eksplisit sebelum tantangan.",
        "Setiap angka berasal dari sumber soal tervalidasi.",
        "Hint menjelaskan langkah berpikir siswa.",
        "Kesulitan meningkat secara bertahap dan memberi kesempatan mencoba ulang."
      ]
    };
    manifest.scenes[0].storyBeat = "EXPLAIN";
    expect(validateManifest(manifest).status).toBe("PASS");
  });

  it("rejects a thematic brief that omits the academic subtitle", () => {
    const manifest = structuredClone(base);
    manifest.lessonExperience = {
      schemaVersion: "1.0.0",
      chapterCode: "G07-M04",
      thematicTitle: "Laboratorium Kode Aljabar",
      premise: "Siswa membantu teknisi memperbaiki kode sistem energi yang rusak.",
      studentRole: "Analis Kode Junior",
      world: "Laboratorium teknologi CADAS",
      hookQuestion: "Bagaimana dua kode berbeda dapat memiliki nilai yang sama?",
      visualMotifs: ["panel kode", "kartu variabel"],
      learningObjectives: ["Mengidentifikasi variabel dan koefisien"],
      engagementArc: [],
      learningDesignRules: []
    } as never;
    expect(validateManifest(manifest).status).toBe("FAIL");
  });

  it("blocks narration exceeding scene duration", () => {
    const manifest = structuredClone(base);
    manifest.scenes[0].endMs = 2000;
    manifest.targetDurationMs = 2000;
    manifest.scenes[0].narrationText = Array(100).fill("narasi").join(" ");
    const result = validateManifest(manifest);
    expect(result.status).toBe("FAIL");
    expect(result.findings.some((finding) => finding.code === "NARRATION_EXCEEDS_SCENE_SLOT")).toBe(true);
  });

  it("blocks missing Canva mapping", () => {
    const manifest = structuredClone(base);
    manifest.scenes[0].canvaPage = undefined;
    expect(validateManifest(manifest).findings.some((finding) => finding.code === "SCENE_MISSING_CANVA_PAGE")).toBe(true);
  });

  it("blocks checkpoint answer leakage policy", () => {
    const manifest = structuredClone(base);
    manifest.scenes[0].checkpoint = { id: "cp1", prompt: "Sederhanakan", maxResponseChars: 500, answerMustRemainHidden: false, forbiddenAnswerTerms: [] };
    const result = validateManifest(manifest);
    expect(result.status).toBe("FAIL");
    expect(result.findings.some((finding) => finding.severity === "P0")).toBe(true);
  });

  it("blocks overlapping scenes", () => {
    const manifest = structuredClone(base);
    manifest.targetDurationMs = 20000;
    manifest.scenes.push({ ...base.scenes[0], id: "s2", title: "Lanjutan", canvaPage: 2, startMs: 1000, endMs: 20000 });
    expect(validateManifest(manifest).findings.some((finding) => finding.code === "SCENE_TIME_OVERLAP")).toBe(true);
  });

  it("blocks output ratio mismatch", () => {
    expect(validateManifest({ ...base, width: 1080, height: 1920 }).findings.some((finding) => finding.code === "OUTPUT_ASPECT_RATIO_MISMATCH")).toBe(true);
  });

  it("blocks malformed input", () => expect(validateManifest({ title: "broken" }).status).toBe("FAIL"));

  it("blocks actual audio duration exceeding scene slot", () => {
    const manifest = structuredClone(base);
    manifest.assets[0].durationMs = 15000;
    expect(validateManifest(manifest).findings.some((finding) => finding.code === "AUDIO_EXCEEDS_SCENE_SLOT")).toBe(true);
  });

  it("blocks audio transcript materially diverging from script", () => {
    const manifest = structuredClone(base);
    manifest.assets[0].transcript = "Hari ini kita belajar pecahan sederhana";
    expect(validateManifest(manifest).findings.some((finding) => finding.code === "AUDIO_SCRIPT_MISMATCH")).toBe(true);
  });

  it("blocks Canva page content missing required visual terms", () => {
    const manifest = structuredClone(base);
    manifest.assets.push({ id: "page-1", kind: "canva_page", uri: "blob://page-1", pageNumber: 1, extractedText: "Variabel dan konstanta" });
    manifest.scenes[0].canvaAssetId = "page-1";
    manifest.scenes[0].requiredVisualTerms = ["koefisien", "konstanta"];
    expect(validateManifest(manifest).findings.some((finding) => finding.code === "CANVA_REQUIRED_TERMS_MISSING")).toBe(true);
  });

  it("requires review when Canva OCR evidence is missing", () => {
    const manifest = structuredClone(base);
    manifest.scenes[0].requiredVisualTerms = ["variabel"];
    expect(validateManifest(manifest).status).toBe("FAIL");
  });

  it("blocks checkpoint answer text leaked into narration, slide OCR, or transcript", () => {
    const manifest = structuredClone(base);
    manifest.assets[0].transcript = "Jawabannya adalah 6a.";
    manifest.assets.push({ id: "page-1", kind: "canva_page", uri: "blob://page-1", pageNumber: 1, extractedText: "Contoh jawaban 6a" });
    manifest.scenes[0].canvaAssetId = "page-1";
    manifest.scenes[0].checkpoint = { id: "cp-leak", prompt: "Sederhanakan bentuk aljabar.", maxResponseChars: 500, answerMustRemainHidden: true, forbiddenAnswerTerms: ["6a"] };
    const result = validateManifest(manifest);
    expect(result.findings.some((finding) => finding.code === "CHECKPOINT_ANSWER_LEAK_DETECTED" && finding.severity === "P0")).toBe(true);
  });
  it("accepts a trusted template scene without Canva while checking its visual text", () => {
    const manifest = structuredClone(base);
    manifest.scenes[0].canvaPage = undefined;
    manifest.scenes[0].canvaAssetId = undefined;
    manifest.scenes[0].visualTemplate = { kind: "place_value", title: "Nilai tempat", number: "10.000", positions: [
      { label: "Puluh ribuan", digit: "1", value: "10.000" }, { label: "Ribuan", digit: "0", value: "0" },
      { label: "Ratusan", digit: "0", value: "0" }, { label: "Puluhan", digit: "0", value: "0" },
      { label: "Satuan", digit: "0", value: "0" }
    ] };
    manifest.scenes[0].requiredVisualTerms = ["Puluh ribuan", "10.000"];
    expect(validateManifest(manifest).status).toBe("PASS");
    manifest.scenes[0].requiredVisualTerms = ["koefisien"];
    expect(validateManifest(manifest).findings.some(finding => finding.code === "TEMPLATE_REQUIRED_TERMS_MISSING")).toBe(true);
  });

  it("rejects a scene that mixes Canva and template visual sources", () => {
    const manifest = structuredClone(base);
    manifest.scenes[0].visualTemplate = { kind: "title_card", title: "Bentuk Aljabar" };
    expect(validateManifest(manifest).findings.some(finding => finding.code === "SCENE_VISUAL_SOURCE_CONFLICT")).toBe(true);
  });

  it("detects checkpoint answer leakage from a deterministic template", () => {
    const manifest = structuredClone(base);
    manifest.scenes[0].visualTemplate = { kind: "checkpoint", title: "Latihan", prompt: "Jawab 6a", instruction: "Jawaban: 6a" };
    manifest.scenes[0].canvaAssetId = undefined;
    manifest.scenes[0].canvaPage = undefined;
    manifest.scenes[0].checkpoint = { id: "cp-template", prompt: "Sederhanakan", maxResponseChars: 500, answerMustRemainHidden: true, forbiddenAnswerTerms: ["6a"] };
    expect(validateManifest(manifest).findings.some(finding => finding.code === "CHECKPOINT_ANSWER_LEAK_DETECTED" && finding.severity === "P0")).toBe(true);
  });

});
