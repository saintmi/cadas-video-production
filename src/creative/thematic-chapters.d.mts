export type ThematicChapter = {
  chapterCode: string; directory: string; subject: string; program: string; level: string;
  grade: number; semester: number; canonicalTitle: string; thematicTitle: string;
  thematicTitleStatus: string; academicSubtitle: string; reusableThemeId: string;
  premise: string; studentRole: string; world: string; hookQuestion: string;
  visualMotifs: string[]; visualPreset: string; thumbnailTitle: string;
  academicFocus: string[]; sourceOfTruth: { repository: string; ref: string; paths: string[] };
  sessionArc: Record<string, string>; scopeExclusions: string[];
};
export const thematicChapterCatalog: Record<string, ThematicChapter>;
