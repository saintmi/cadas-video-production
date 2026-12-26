export const CREATIVE_DIRECTION_SCHEMA_VERSION: "1.0.0";
export const NARRATIVE_MODES: readonly [
  "CINEMATIC_STORY",
  "WORDLESS_VISUAL_STORY",
  "STORY_WITH_NARRATION",
  "DIRECT_EXPLAINER"
];
export const INSTRUCTIONAL_MODES: readonly [
  "EXPLICIT_2D_EXPLAINER",
  "EXPLICIT_3D_EXPLAINER",
  "VISUAL_DEMONSTRATION",
  "INTERACTIVE_GUIDED_LEARNING"
];

export type CreativeDirection = {
  schemaVersion: "1.0.0";
  visualLanguageRef: {
    refId: string;
    sourceRef: string;
    status: "candidate" | "owner_approved" | "legacy_unverified";
  };
  visualStyleId: string | null;
  narrativeMode: typeof NARRATIVE_MODES[number];
  instructionalMode: typeof INSTRUCTIONAL_MODES[number];
  worldThemeId: string | null;
  legacyPreset: {
    id: string;
    status: "MAPPED" | "UNMAPPED";
    visualStyleId: string | null;
    mappingVersion: string | null;
    mappingSourceRef: string | null;
    fallbackApplied: false;
  } | null;
};

export function resolveLegacyPreset(
  presetId: string,
  mappingRegistry?: Record<string, { status: string; visualStyleId?: string; version?: string; sourceRef?: string }>
): {
  id: string;
  status: "MAPPED" | "UNMAPPED";
  visualStyleId: string | null;
  mappingVersion: string | null;
  mappingSourceRef: string | null;
  fallbackApplied: false;
};

export function buildCreativeDirection(
  input: Record<string, unknown>,
  options?: {
    themeIds?: string[];
    styleRegistry?: Record<string, unknown>;
    legacyPresetMappings?: Record<string, { status: string; visualStyleId?: string; version?: string; sourceRef?: string }>;
  }
): CreativeDirection;
