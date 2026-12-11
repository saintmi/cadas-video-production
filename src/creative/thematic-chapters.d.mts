export type ThematicChapter = {
  chapterCode: string;
  thematicTitle: string;
  academicSubtitle: string;
  premise: string;
  studentRole: string;
  world: string;
  hookQuestion: string;
  visualMotifs: string[];
  visualPreset: string;
  thumbnailTitle: string;
  academicFocus: string[];
  sessionArc: { O1: string; O2: string; O3: string; Manual: string };
};
export const thematicChapterCatalog: Record<string, ThematicChapter>;
