import { reusableThemeLibrary } from "./theme-library.mjs";

export const CREATIVE_DIRECTION_SCHEMA_VERSION = "1.0.0";

export const NARRATIVE_MODES = Object.freeze([
  "CINEMATIC_STORY",
  "WORDLESS_VISUAL_STORY",
  "STORY_WITH_NARRATION",
  "DIRECT_EXPLAINER"
]);

export const INSTRUCTIONAL_MODES = Object.freeze([
  "EXPLICIT_2D_EXPLAINER",
  "EXPLICIT_3D_EXPLAINER",
  "VISUAL_DEMONSTRATION",
  "INTERACTIVE_GUIDED_LEARNING"
]);

const VISUAL_LANGUAGE_STATUSES = new Set([
  "candidate",
  "owner_approved",
  "legacy_unverified"
]);

const requiredText = (value, field, max = 160) => {
  if (typeof value !== "string" || value.trim().length < 2 || value.trim().length > max) {
    throw new Error(`creativeDirection.${field} must be 2–${max} characters.`);
  }
  return value.trim();
};

const requireEnum = (value, allowed, field) => {
  if (!allowed.includes(value)) {
    throw new Error(`creativeDirection.${field} is not a supported value.`);
  }
  return value;
};

export function resolveLegacyPreset(presetId, mappingRegistry = {}) {
  const id = requiredText(presetId, "legacyPresetId", 120);
  const mapping = mappingRegistry[id];

  if (!mapping) {
    return {
      id,
      status: "UNMAPPED",
      visualStyleId: null,
      mappingVersion: null,
      mappingSourceRef: null,
      fallbackApplied: false
    };
  }

  if (mapping.status !== "MAPPED" || typeof mapping.visualStyleId !== "string" ||
      mapping.visualStyleId.trim().length === 0 || typeof mapping.version !== "string" ||
      mapping.version.trim().length === 0 || typeof mapping.sourceRef !== "string" ||
      mapping.sourceRef.trim().length === 0) {
    return {
      id,
      status: "UNMAPPED",
      visualStyleId: null,
      mappingVersion: null,
      mappingSourceRef: null,
      fallbackApplied: false
    };
  }

  return {
    id,
    status: "MAPPED",
    visualStyleId: mapping.visualStyleId,
    mappingVersion: mapping.version,
    mappingSourceRef: mapping.sourceRef,
    fallbackApplied: false
  };
}

export function buildCreativeDirection(input, options = {}) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new Error("creativeDirection must be an object.");
  }

  const visualLanguageRef = input.visualLanguageRef;
  if (!visualLanguageRef || typeof visualLanguageRef !== "object" ||
      Array.isArray(visualLanguageRef)) {
    throw new Error("creativeDirection.visualLanguageRef must be an object.");
  }

  const visualLanguageId = requiredText(visualLanguageRef.refId, "visualLanguageRef.refId", 120);
  const visualLanguageSource = requiredText(
    visualLanguageRef.sourceRef,
    "visualLanguageRef.sourceRef",
    300
  );
  const visualLanguageStatus = requireEnum(
    visualLanguageRef.status,
    [...VISUAL_LANGUAGE_STATUSES],
    "visualLanguageRef.status"
  );

  const narrativeMode = requireEnum(input.narrativeMode, NARRATIVE_MODES, "narrativeMode");
  const instructionalMode = requireEnum(
    input.instructionalMode,
    INSTRUCTIONAL_MODES,
    "instructionalMode"
  );

  const knownThemeIds = options.themeIds ?? Object.keys(reusableThemeLibrary);
  const worldThemeId = input.worldThemeId ?? null;
  if (worldThemeId !== null &&
      (typeof worldThemeId !== "string" || !knownThemeIds.includes(worldThemeId))) {
    throw new Error("creativeDirection.worldThemeId must resolve to a registered theme.");
  }

  const styleRegistry = options.styleRegistry ?? {};
  const visualStyleId = input.visualStyleId ?? null;
  if (visualStyleId !== null &&
      (typeof visualStyleId !== "string" || !Object.hasOwn(styleRegistry, visualStyleId))) {
    throw new Error("creativeDirection.visualStyleId is unresolved; do not infer or fallback.");
  }

  const legacyPresetId = input.legacyPresetId ?? null;
  let legacyPreset = null;
  if (legacyPresetId !== null) {
    legacyPreset = resolveLegacyPreset(legacyPresetId, options.legacyPresetMappings ?? {});
    if (input.legacyPresetStatus !== undefined &&
        !["MAPPED", "UNMAPPED"].includes(input.legacyPresetStatus)) {
      throw new Error("creativeDirection.legacyPresetStatus must be MAPPED or UNMAPPED.");
    }
    if (legacyPreset.status === "MAPPED" && legacyPreset.visualStyleId !== visualStyleId) {
      throw new Error("creativeDirection legacy preset mapping must resolve explicitly to visualStyleId.");
    }
    if (input.legacyPresetStatus === "MAPPED" && legacyPreset.status !== "MAPPED") {
      throw new Error("creativeDirection legacy preset status conflicts with the supplied mapping.");
    }
    if (input.legacyPresetStatus === "UNMAPPED" && legacyPreset.status !== "UNMAPPED") {
      throw new Error("creativeDirection legacy preset status conflicts with the supplied mapping.");
    }
  }

  return {
    schemaVersion: CREATIVE_DIRECTION_SCHEMA_VERSION,
    visualLanguageRef: {
      refId: visualLanguageId,
      sourceRef: visualLanguageSource,
      status: visualLanguageStatus
    },
    visualStyleId,
    narrativeMode,
    instructionalMode,
    worldThemeId,
    legacyPreset
  };
}
