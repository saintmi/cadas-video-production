import { buildCreativeDirection } from "./creative-direction-contract.mjs";
import { validateContinuityLedger } from "./identity-continuity-contract.mjs";
const HASH = /^[a-f0-9]{64}$/i;
const BEATS = new Set(["HOOK", "EXPLORATION", "CONCEPT", "DEMONSTRATION", "CHECKPOINT", "CONSEQUENCE", "TRANSFER", "REWARD"]);
export const STORYBOARD_SCHEMA_VERSION = "1.0.0";
const required = (v, field) => { if (typeof v !== "string" || !v.trim()) throw new Error(field + " must be a non-empty string."); return v.trim(); };

export function compileStandaloneVideoPrompt(shot, scene, identityManifest) {
  const ids = shot.identityIds ?? scene.identityIds ?? [];
  const locks = identityManifest.identities.filter(x => ids.includes(x.id)).map(x => ({
    identityId: x.id, entityType: x.entityType, canonicalName: x.canonicalName, version: x.version, status: x.status, invariants: x.invariants
  }));
  return {
    schemaVersion: STORYBOARD_SCHEMA_VERSION, promptType: "CADAS_STANDALONE_VIDEO_SHOT",
    clipId: shot.shotId, sceneId: scene.sceneId, durationSeconds: shot.endSeconds - shot.startSeconds,
    timeline: { startSeconds: shot.startSeconds, endSeconds: shot.endSeconds },
    visualDirection: { composition: shot.composition, camera: shot.camera, action: shot.action, positivePrompt: shot.positivePrompt, negativePrompt: shot.negativePrompt },
    identityLocks: locks, referenceFrames: { first: shot.startFrame, last: shot.endFrame },
    continuity: { fromPrevious: shot.continuityFromPrevious ?? null, toNext: shot.continuityToNext ?? null, screenDirection: shot.screenDirection ?? null, geography: shot.geography ?? null },
    educationalGuardrails: { learningObjective: scene.learningObjective, academicConcept: scene.academicConcept, learnerReasoning: scene.learnerReasoning, deterministicOverlays: scene.deterministicOverlays ?? [], checkpoint: scene.checkpoint ?? null, generatedMediaMustNotInventOrAlterAcademicContent: true },
    audio: shot.audio ?? scene.audio ?? { narration: "none", soundEffects: [], music: "none" }
  };
}

export function validateStoryboardPackage(input, identityManifest) {
  const errors = [];
  try {
    if (!input || !Array.isArray(input.scenes) || !input.scenes.length) throw new Error("storyboard.scenes must contain at least one scene.");
    if (!identityManifest?.identities || !identityManifest?.referenceAssets) throw new Error("A validated identityManifest is required.");
    const assets = new Map(identityManifest.referenceAssets.map(x => [x.id, x]));
    const identities = new Set(identityManifest.identities.map(x => x.id));
    const sceneIds = input.scenes.map(x => x.sceneId);
    if (new Set(sceneIds).size !== sceneIds.length) errors.push("sceneId values must be unique.");
    let sceneOrder = 1, priorSceneEnd = null;
    const ledgerEntries = [];
    for (const scene of input.scenes) {
      required(scene.sceneId, "scene.sceneId");
      if (scene.order !== sceneOrder++) errors.push("Scene " + scene.sceneId + " order must be contiguous.");
      if (!BEATS.has(scene.missionBeat)) errors.push("Scene " + scene.sceneId + " has unsupported missionBeat.");
      for (const f of ["learningObjective", "academicConcept", "storyAction", "learnerReasoning"]) required(scene[f], "scene." + f);
      if (!Array.isArray(scene.shots) || !scene.shots.length || scene.shots.length > 12) { errors.push("Scene " + scene.sceneId + " must have 1–12 shots."); continue; }
      const shotIds = scene.shots.map(x => x.shotId);
      if (new Set(shotIds).size !== shotIds.length) errors.push("Shot IDs must be unique within " + scene.sceneId + ".");
      let order = 1, first = null, endOfScene = null;
      for (const shot of scene.shots) {
        required(shot.shotId, "shot.shotId");
        if (shot.order !== order++) errors.push("Shot " + shot.shotId + " order must be contiguous.");
        const start = Number(shot.startSeconds), end = Number(shot.endSeconds);
        if (!Number.isFinite(start) || !Number.isFinite(end) || start < 0 || end <= start) { errors.push("Shot " + shot.shotId + " has invalid timing."); continue; }
        if (endOfScene !== null && start !== endOfScene) errors.push("Shot timeline gap/overlap before " + shot.shotId + ".");
        if (first === null) first = start;
        endOfScene = end;
        for (const f of ["camera", "composition", "action", "positivePrompt", "negativePrompt"]) required(shot[f], "shot." + f);
        for (const f of ["startFrame", "endFrame"]) {
          const frame = shot[f], asset = frame && assets.get(frame.assetId);
          if (!asset) errors.push("Shot " + shot.shotId + " " + f + " does not resolve to a manifest asset.");
          else if (!HASH.test(frame.sha256 ?? "") || asset.sha256 !== frame.sha256.toLowerCase()) errors.push("Shot " + shot.shotId + " " + f + " SHA-256 mismatch.");
        }
        const ids = shot.identityIds ?? scene.identityIds ?? [];
        for (const id of ids) if (!identities.has(id)) errors.push("Shot " + shot.shotId + " references unknown identity " + id + ".");
        ledgerEntries.push({ sceneId: scene.sceneId, shotId: shot.shotId, startSeconds: start, endSeconds: end, identityIds: ids, referenceAssetIds: [shot.startFrame?.assetId, shot.endFrame?.assetId].filter(Boolean), startFrameAssetId: shot.startFrame?.assetId, endFrameAssetId: shot.endFrame?.assetId, nextEntryKey: shot.nextShotId ? scene.sceneId + "/" + shot.nextShotId : null });
      }
      if (first !== null && Number.isFinite(scene.durationSeconds) && Math.abs(endOfScene - first - scene.durationSeconds) > 0.001) errors.push("Scene " + scene.sceneId + " durationSeconds does not match shot timeline.");
      if (priorSceneEnd !== null && first !== null && first < priorSceneEnd) errors.push("Scene " + scene.sceneId + " overlaps previous scene.");
      if (endOfScene !== null) priorSceneEnd = endOfScene;
      if (scene.deterministicOverlays != null && !Array.isArray(scene.deterministicOverlays)) errors.push("Scene deterministicOverlays must be an array.");
      if (scene.checkpoint?.answer && scene.checkpoint.answerVisibleBeforeResponse === true) errors.push("Scene " + scene.sceneId + " leaks checkpoint answer before response.");
      if (scene.creativeDirection) try { buildCreativeDirection(scene.creativeDirection); } catch (e) { errors.push("Scene creativeDirection: " + e.message); }
    }
    const continuity = validateContinuityLedger(input.continuityLedger ?? { entries: ledgerEntries }, identityManifest);
    errors.push(...continuity.errors);
    if (input.actualAudioDurationSeconds != null && input.expectedAudioDurationSeconds != null && Math.abs(input.actualAudioDurationSeconds - input.expectedAudioDurationSeconds) > 0.25) errors.push("Measured audio duration differs by more than 250 ms.");
  } catch (e) { errors.push(e.message); }
  return { status: errors.length ? "FAIL" : "PASS", errors };
}

export function buildStoryboardPackage(input, identityManifest) {
  const validation = validateStoryboardPackage(input, identityManifest);
  if (validation.status !== "PASS") throw new Error("Storyboard validation failed: " + validation.errors.join(" | "));
  return {
    schemaVersion: STORYBOARD_SCHEMA_VERSION, storyboardId: required(input.storyboardId, "storyboardId"),
    creativeDirection: input.creativeDirection ? buildCreativeDirection(input.creativeDirection) : null,
    scenes: input.scenes.map(scene => ({ ...scene, shots: scene.shots.map(shot => ({ ...shot, standalonePrompt: compileStandaloneVideoPrompt(shot, scene, identityManifest) })) })),
    continuityLedger: input.continuityLedger ?? null, validation
  };
}
