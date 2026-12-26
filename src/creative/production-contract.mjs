export const NUMERIA_MISSION_BEATS = Object.freeze([
  "HOOK",
  "EXPLORATION",
  "CONCEPT",
  "DEMONSTRATION",
  "CHECKPOINT",
  "CONSEQUENCE",
  "TRANSFER",
  "REWARD"
]);

const REQUIRED_SCENE_FIELDS = [
  "sceneId",
  "order",
  "missionBeat",
  "purpose",
  "learningObjective",
  "academicConcept",
  "storyAction",
  "learnerReasoning",
  "narration",
  "visualPrompt",
  "negativePrompt",
  "durationSeconds",
  "referenceAssetIds",
  "deterministicOverlays",
  "continuityNotes",
  "qaAssertions"
];

const nonEmpty = (value) => typeof value === "string" && value.trim().length > 0;

export function validateProductionPackageContract(pkg) {
  const errors = [];
  if (!pkg || typeof pkg !== "object" || Array.isArray(pkg)) {
    return ["package must be an object"];
  }

  if (!nonEmpty(pkg.packageId)) errors.push("packageId is required");
  if (!Array.isArray(pkg.scenes) || pkg.scenes.length === 0) {
    errors.push("scenes must contain at least one scene");
    return errors;
  }

  const objectives = new Set(pkg.lesson?.learningObjectives ?? []);
  const assets = new Set((pkg.referenceAssets ?? []).map((asset) => asset?.assetId).filter(nonEmpty));
  const ids = new Set();
  let duration = 0;

  pkg.scenes.forEach((scene, index) => {
    for (const field of REQUIRED_SCENE_FIELDS) {
      if (scene?.[field] === undefined || scene?.[field] === null) {
        errors.push(`scenes[${index}].${field} is required`);
      }
    }

    if (nonEmpty(scene?.sceneId)) {
      if (ids.has(scene.sceneId)) errors.push(`duplicate sceneId: ${scene.sceneId}`);
      ids.add(scene.sceneId);
    }
    if (scene?.order !== index + 1) {
      errors.push(`scene order must be contiguous: expected ${index + 1}, received ${scene?.order}`);
    }
    if (!NUMERIA_MISSION_BEATS.includes(scene?.missionBeat)) {
      errors.push(`scene ${scene?.sceneId ?? index + 1} has unsupported missionBeat`);
    }
    if (!nonEmpty(scene?.learningObjective) || !objectives.has(scene.learningObjective)) {
      errors.push(`scene ${scene?.sceneId ?? index + 1} must trace to a lesson.learningObjectives entry`);
    }
    for (const field of ["purpose", "academicConcept", "storyAction", "learnerReasoning", "narration", "visualPrompt", "negativePrompt"]) {
      if (!nonEmpty(scene?.[field])) errors.push(`scene ${scene?.sceneId ?? index + 1}.${field} must be non-empty`);
    }
    if (!Number.isFinite(scene?.durationSeconds) || scene.durationSeconds <= 0) {
      errors.push(`scene ${scene?.sceneId ?? index + 1} durationSeconds must be positive`);
    } else {
      duration += scene.durationSeconds;
    }
    if (!Array.isArray(scene?.referenceAssetIds)) {
      errors.push(`scene ${scene?.sceneId ?? index + 1} referenceAssetIds must be an array`);
    } else {
      for (const assetId of scene.referenceAssetIds) {
        if (!assets.has(assetId)) errors.push(`scene ${scene.sceneId} references unknown asset ${assetId}`);
      }
    }
    if (!Array.isArray(scene?.deterministicOverlays)) {
      errors.push(`scene ${scene?.sceneId ?? index + 1} deterministicOverlays must be an array`);
    } else if (scene.deterministicOverlays.length > 0 && scene.deterministicOverlayRequired !== true) {
      errors.push(`scene ${scene.sceneId} has overlays but deterministicOverlayRequired is not true`);
    }
    for (const field of ["continuityNotes", "qaAssertions"]) {
      if (!Array.isArray(scene?.[field]) || scene[field].some((entry) => !nonEmpty(entry))) {
        errors.push(`scene ${scene?.sceneId ?? index + 1} ${field} must be a non-empty-string array`);
      }
    }
    if (scene?.checkpoint) {
      if (!nonEmpty(scene.checkpoint.question)) errors.push(`scene ${scene.sceneId} checkpoint.question is required`);
      if (!nonEmpty(scene.checkpoint.responseType)) errors.push(`scene ${scene.sceneId} checkpoint.responseType is required`);
      if (scene.checkpoint.revealAfterSubmission !== true) {
        errors.push(`scene ${scene.sceneId} checkpoint must reveal feedback only after submission`);
      }
      if ("answer" in scene.checkpoint || "expectedAnswer" in scene.checkpoint) {
        errors.push(`scene ${scene.sceneId} checkpoint must not embed an answer in the student-facing prompt`);
      }
    }
  });

  if (Number.isFinite(pkg.output?.targetDurationSeconds) && duration !== pkg.output.targetDurationSeconds) {
    errors.push(`scene duration total ${duration}s does not match target ${pkg.output.targetDurationSeconds}s`);
  }
  if (pkg.theme?.id === "cadas-kota-numeria" && pkg.theme?.role !== "world_layer_not_style") {
    errors.push("Kota Numeria must remain a world/theme layer, not a visual style");
  }
  if (pkg.style?.fallbackStyleId === "3d_educational_explainer" && pkg.style?.automaticFallback === true) {
    errors.push("3D must not be selected as an automatic fallback without a learning-objective decision");
  }
  return errors;
}

export function auditG09R02Arithmetic(pkg) {
  const overlays = (pkg?.scenes ?? []).flatMap((scene) => scene.deterministicOverlays ?? []);
  const required = [
    "20.000 + 5.000x",
    "3(20.000 + 5.000x) = 60.000 + 15.000x",
    "20.000 + 5.000x = 40.000",
    "5.000x = 20.000",
    "x = 4",
    "Cek: 20.000 + 5.000(4) = 40.000"
  ];
  const missing = required.filter((formula) => !overlays.includes(formula));
  const calculateScenario = (fixedCost, unitCost, packageCount, budget, units) => ({
    distributiveFixedCost: fixedCost * packageCount,
    distributiveUnitCost: unitCost * packageCount,
    solvedUnits: (budget - fixedCost) / unitCost,
    substitutionTotal: fixedCost + unitCost * units,
    expectedTotal: budget
  });
  const arithmetic = calculateScenario(20_000, 5_000, 3, 40_000, 4);
  const arithmeticPass =
    arithmetic.distributiveFixedCost === 60_000 &&
    arithmetic.distributiveUnitCost === 15_000 &&
    arithmetic.solvedUnits === 4 &&
    arithmetic.substitutionTotal === arithmetic.expectedTotal;
  return {
    status: missing.length === 0 && arithmeticPass ? "PASS" : "FAIL",
    missingOverlays: missing,
    arithmetic
  };
}

export function buildProductionPackageAudit(pkg) {
  const errors = validateProductionPackageContract(pkg);
  const arithmetic = auditG09R02Arithmetic(pkg);
  if (arithmetic.status === "FAIL") errors.push("G09R-M02 deterministic arithmetic/overlay assertions failed");

  const holds = [];
  if (pkg?.status === "candidate") holds.push("Candidate package has not been promoted to a validated media package.");
  if (pkg?.style?.registryResolution !== "CONFIRMED") {
    holds.push("Canonical CADAS eight-style registry source is not yet reconciled; retain the instructional mode without inventing a registry mapping.");
  }
  const assets = pkg?.referenceAssets ?? [];
  if (assets.length === 0 || assets.some((asset) => !asset.uri || !/^[a-f0-9]{64}$/i.test(asset.sha256 ?? ""))) {
    holds.push("Reference assets do not yet have committed file URIs and verified SHA-256 hashes.");
  }
  if (!pkg?.mediaEvidence?.audio?.uri || !pkg?.mediaEvidence?.audio?.sha256) {
    holds.push("Measured narration/audio artifact and checksum are not attached.");
  }
  if (!pkg?.mediaEvidence?.video?.uri || !pkg?.mediaEvidence?.video?.sha256) {
    holds.push("Rendered MP4 and checksum are not attached.");
  }
  if (pkg?.output?.captionsRequired && !pkg?.mediaEvidence?.captions?.verified) {
    holds.push("Caption file and measured audio synchronization are not verified.");
  }
  if (!pkg?.mediaEvidence?.studentPlayerE2E?.passed) {
    holds.push("Student Player package/browser E2E evidence is not attached.");
  }

  return {
    schemaVersion: "1.0.0",
    packageId: pkg?.packageId ?? null,
    revision: pkg?.revision ?? null,
    buildStatus: errors.length === 0 ? "PASS" : "FAIL",
    deliveryEvidenceStatus: holds.length === 0 ? "PASS" : "HOLD",
    checks: {
      creativeContract: { status: errors.length === 0 ? "PASS" : "FAIL", findings: errors },
      deterministicArithmetic: arithmetic,
      deliveryEvidence: { status: holds.length === 0 ? "PASS" : "HOLD", findings: holds }
    },
    governance: {
      candidateGenerationIsNotBlockedByAcademicApproval: true,
      note: "Academic disposition remains visible to the CADAS app workflow; this technical audit does not introduce a teacher/student approval gate."
    }
  };
}
