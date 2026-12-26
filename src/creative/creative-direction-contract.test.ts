import { describe, expect, it } from "vitest";
import {
  buildCreativeDirection,
  resolveLegacyPreset
} from "./creative-direction-contract.mjs";

const numeriaDirection = {
  visualLanguageRef: {
    refId: "numeria-2d-pixel-adventure",
    sourceRef: "Canva:DAHc6B9rq0M",
    status: "candidate"
  },
  narrativeMode: "WORDLESS_VISUAL_STORY",
  instructionalMode: "EXPLICIT_2D_EXPLAINER",
  worldThemeId: "cadas-kota-numeria",
  legacyPresetId: "adventure-quest"
};

describe("layered creative direction contract", () => {
  it("keeps visual language, narrative, instruction and world as separate axes", () => {
    const result = buildCreativeDirection(numeriaDirection);

    expect(result.visualLanguageRef.refId).toBe("numeria-2d-pixel-adventure");
    expect(result.narrativeMode).toBe("WORDLESS_VISUAL_STORY");
    expect(result.instructionalMode).toBe("EXPLICIT_2D_EXPLAINER");
    expect(result.worldThemeId).toBe("cadas-kota-numeria");
    expect(result.legacyPreset).toEqual({
      id: "adventure-quest",
      status: "UNMAPPED",
      visualStyleId: null,
      mappingVersion: null,
      mappingSourceRef: null,
      fallbackApplied: false
    });
  });

  it("does not infer a visual style from an unmapped legacy preset", () => {
    expect(resolveLegacyPreset("adventure-quest")).toEqual({
      id: "adventure-quest",
      status: "UNMAPPED",
      visualStyleId: null,
      mappingVersion: null,
      mappingSourceRef: null,
      fallbackApplied: false
    });
  });

  it("accepts a legacy preset only when an explicit mapping is supplied", () => {
    const result = buildCreativeDirection({
      ...numeriaDirection,
      visualStyleId: "style-verified-001",
      legacyPresetStatus: "MAPPED"
    }, {
      styleRegistry: { "style-verified-001": { status: "legacy_unverified" } },
      legacyPresetMappings: {
        "adventure-quest": {
          status: "MAPPED",
          visualStyleId: "style-verified-001",
          version: "1.0.0",
          sourceRef: "test-fixture:approved-style-map"
        }
      }
    });

    const legacyPreset = result.legacyPreset;
    expect(legacyPreset).not.toBeNull();
    expect(result.visualStyleId).toBe("style-verified-001");
    expect(legacyPreset!.status).toBe("MAPPED");
    expect(legacyPreset!.fallbackApplied).toBe(false);
    expect(legacyPreset!.mappingVersion).toBe("1.0.0");
  });

  it("rejects a world/theme ID that does not exist", () => {
    expect(() => buildCreativeDirection({
      ...numeriaDirection,
      worldThemeId: "invented-world"
    })).toThrow(/registered theme/);
  });

  it("rejects an unresolved style ID instead of silently substituting one", () => {
    expect(() => buildCreativeDirection({
      ...numeriaDirection,
      visualStyleId: "unknown-style"
    })).toThrow(/unresolved/);
  });

  it("rejects narrative and instructional modes outside the contract", () => {
    expect(() => buildCreativeDirection({
      ...numeriaDirection,
      narrativeMode: "CINEMATIC_PIXEL_ART"
    })).toThrow(/narrativeMode/);

    expect(() => buildCreativeDirection({
      ...numeriaDirection,
      instructionalMode: "GAME_ONLY"
    })).toThrow(/instructionalMode/);
  });

  it("rejects a declared mapped preset when its exact mapping is missing", () => {
    expect(() => buildCreativeDirection({
      ...numeriaDirection,
      legacyPresetStatus: "MAPPED"
    })).toThrow(/status conflicts with the supplied mapping/);
  });
});
