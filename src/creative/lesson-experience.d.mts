export type LessonExperience = {
  creativeDirection?: import("./creative-direction-contract.mjs").CreativeDirection;
  schemaVersion: "1.0.0";
  chapterCode: string;
  reusableThemeId?: string | null;
  thematicTitleStatus?: string;
  thematicTitle: string;
  academicSubtitle: string;
  premise: string;
  studentRole: string;
  world: string;
  hookQuestion: string;
  visualMotifs: string[];
  learningObjectives: string[];
  engagementArc: { stage: string; purpose: string; studentAction: string }[];
  learningDesignRules: string[];
};
export function buildLessonExperience(input: Record<string, unknown> & {
  chapterCode: string;
  thematicTitle: string;
  academicSubtitle: string;
  premise: string;
  studentRole: string;
  world: string;
  hookQuestion: string;
  visualMotifs: string[];
  learningObjectives: string[];
}): LessonExperience;
