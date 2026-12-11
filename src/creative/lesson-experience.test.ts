import { describe, expect, it } from "vitest";
import { buildLessonExperience } from "./lesson-experience.mjs";
import { thematicChapterCatalog } from "./thematic-chapters.mjs";

describe("thematic lesson experience", () => {
  it("turns the G07-M04 theme into a student engagement arc without hiding the math", () => {
    const chapter = thematicChapterCatalog["G07-M04"];
    const result = buildLessonExperience({
      ...chapter,
      learningObjectives: [
        "Mengidentifikasi variabel, koefisien, dan konstanta",
        "Mengenali dan menyederhanakan suku sejenis"
      ]
    });
    expect(result.thematicTitle).toBe("Laboratorium Kode Aljabar");\n    expect(result.reusableThemeId).toBe("mission-lab-investigation");\n    expect(result.thematicTitleStatus).toBe("PROPOSED_NOT_CURRICULUM_APPROVED");
    expect(result.reusableThemeId).toBe("mission-lab-investigation");
    expect(result.thematicTitleStatus).toBe("PROPOSED_NOT_CURRICULUM_APPROVED");
    expect(result.academicSubtitle).toBe("Bentuk Aljabar dan Persamaan Linear");
    expect(result.engagementArc.map((item) => item.stage)).toEqual([
      "HOOK", "DISCOVER", "EXPLAIN", "GUIDED_MISSION", "CHALLENGE", "REFLECT"
    ]);
    expect(result.learningDesignRules.join(" ")).toContain("matematika tetap menjadi pusat");
  });

  it("rejects vague or incomplete story briefs", () => {
    expect(() => buildLessonExperience({
      chapterCode: "G07-M04", thematicTitle: "Seru", academicSubtitle: "Aljabar",
      premise: "Petualangan", studentRole: "Anak", world: "Lab",
      hookQuestion: "Apa?", visualMotifs: ["robot"], learningObjectives: ["Belajar"]
    })).toThrow();
  });
});
