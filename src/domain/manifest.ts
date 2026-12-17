import { z } from "zod";

const visualTemplateSchema = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("title_card"), eyebrow: z.string().max(80).optional(), title: z.string().min(1).max(120), subtitle: z.string().max(180).optional() }),
  z.object({ kind: z.literal("story"), speaker: z.string().min(1).max(60), dialogue: z.string().min(1).max(320), context: z.string().max(180).optional() }),
  z.object({ kind: z.literal("place_value"), title: z.string().min(1).max(120), number: z.string().min(1).max(24), positions: z.array(z.object({ label: z.string().min(1).max(40), digit: z.string().regex(/^\\d$/), value: z.string().min(1).max(40) })).min(4).max(5), note: z.string().max(180).optional() }),
  z.object({ kind: z.literal("decomposition"), title: z.string().min(1).max(120), number: z.string().min(1).max(24), terms: z.array(z.string().min(1).max(32)).min(2).max(6), explanation: z.string().max(180).optional() }),
  z.object({ kind: z.literal("comparison"), title: z.string().min(1).max(120), numbers: z.array(z.string().min(1).max(24)).min(2).max(4), explanation: z.string().min(1).max(220) }),
  z.object({ kind: z.literal("checkpoint"), title: z.string().min(1).max(120), prompt: z.string().min(1).max(220), instruction: z.string().max(180).optional(), options: z.array(z.string().min(1).max(80)).max(6).optional() }),
  z.object({ kind: z.literal("recap"), title: z.string().min(1).max(120), steps: z.array(z.object({ label: z.string().min(1).max(70), description: z.string().min(1).max(140) })).min(2).max(5) })
]);

export const sceneSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  storyBeat: z.enum(["HOOK", "DISCOVER", "EXPLAIN", "GUIDED_MISSION", "CHALLENGE", "REFLECT"]).optional(),
  learningObjective: z.string().min(1),
  startMs: z.number().int().nonnegative(),
  endMs: z.number().int().positive(),
  narrationText: z.string().default(""),
  expectedWordsPerMinute: z.number().positive().default(125),
  pauseMs: z.number().int().nonnegative().default(0),
  canvaPage: z.number().int().positive().optional(),
  canvaAssetId: z.string().optional(),
  visualTemplate: visualTemplateSchema.optional(),
  requiredVisualTerms: z.array(z.string().min(1)).default([]),
  audioAssetId: z.string().optional(),
  checkpoint: z.object({
    id: z.string().min(1),
    prompt: z.string().min(1),
    atMs: z.number().int().nonnegative().optional(),
    maxResponseChars: z.number().int().min(1).max(2000).default(500),
    answerMustRemainHidden: z.boolean().default(true),
    forbiddenAnswerTerms: z.array(z.string().min(1)).default([])
  }).optional()
});

export const assetSchema = z.object({
  id: z.string().min(1),
  kind: z.enum(["canva_page", "audio", "subtitle", "image", "video"]),
  uri: z.string().min(1),
  sha256: z.string().regex(/^[a-f0-9]{64}$/i).optional(),
  version: z.string().min(1).optional(),
  pageNumber: z.number().int().positive().optional(),
  durationMs: z.number().int().positive().optional(),
  width: z.number().int().positive().optional(),
  height: z.number().int().positive().optional(),
  extractedText: z.string().optional(),
  transcript: z.string().optional()
});

export const academicCheckSchema = z.object({
  id: z.string().min(1),
  claim: z.string().min(1),
  sourceReference: z.string().min(1),
  category: z.enum(["definition", "concept", "worked_example", "calculation", "notation", "checkpoint"]),
  decision: z.enum(["pending", "verified", "rejected"]),
  verificationMethod: z.enum(["deterministic", "human", "ai_assisted"]),
  evidence: z.string().optional(),
  reviewerId: z.string().optional()
});

export const lessonExperienceSchema = z.object({
  schemaVersion: z.literal("1.0.0"),
  chapterCode: z.string().min(4).max(20),
  thematicTitle: z.string().min(4).max(64),
  academicSubtitle: z.string().min(5).max(120),
  premise: z.string().min(20).max(320),
  studentRole: z.string().min(3).max(60),
  world: z.string().min(3).max(100),
  hookQuestion: z.string().min(10).max(180),
  visualMotifs: z.array(z.string().min(2).max(48)).min(2).max(8),
  learningObjectives: z.array(z.string().min(3).max(200)).min(1).max(8),
  engagementArc: z.array(z.object({
    stage: z.enum(["HOOK", "DISCOVER", "EXPLAIN", "GUIDED_MISSION", "CHALLENGE", "REFLECT"]),
    purpose: z.string().min(8),
    studentAction: z.string().min(5)
  })).length(6),
  learningDesignRules: z.array(z.string().min(8)).min(5).max(12)
});

export const productionManifestSchema = z.object({
  schemaVersion: z.literal("1.0.0"),
  projectId: z.string().min(1),
  videoId: z.string().min(1),
  title: z.string().min(1),
  lessonExperience: lessonExperienceSchema.optional(),
  learnerLevel: z.string().min(1),
  aspectRatio: z.enum(["16:9", "9:16", "1:1"]),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  sourceRevision: z.string().min(1),
  scriptRevision: z.string().min(1),
  // Production emits candidate artifacts unconditionally; the main app owns all human trial and release decisions.
  candidateDelivery: z.literal("always").default("always"),
  humanApprovalGate: z.literal(false).default(false),
  releaseAuthority: z.literal("cadas-cara-cerdas").default("cadas-cara-cerdas"),
  scenes: z.array(sceneSchema.extend({ academicCheckIds: z.array(z.string().min(1)).min(1) })).min(1),
  academicChecks: z.array(academicCheckSchema).min(1),
  assets: z.array(assetSchema).default([]),
  targetDurationMs: z.number().int().positive().optional()
});

export type ProductionManifest = z.infer<typeof productionManifestSchema>;
export type Finding = {
  code: string;
  severity: "P0" | "P1" | "P2" | "P3";
  message: string;
  sceneId?: string;
  evidence?: Record<string, string | number | boolean>;
  requiresHumanReview?: boolean;
};
export type ValidationReport = {
  status: "PASS" | "FAIL" | "REVIEW";
  findings: Finding[];
  summary: { p0: number; p1: number; p2: number; p3: number };
};
