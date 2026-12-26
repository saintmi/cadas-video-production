import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  auditG09R02Arithmetic,
  buildProductionPackageAudit,
  validateProductionPackageContract
} from "./production-contract.mjs";

const packagePath = new URL("../../production/chapters/mathematics/smp/g09r-m02/outputs/ai-generator-pilot/production-package.json", import.meta.url);
const fixture = JSON.parse(readFileSync(packagePath, "utf8"));

describe("CADAS creative production contract", () => {
  it("accepts the G09R-M02 Numeria storyboard structure", () => {
    expect(validateProductionPackageContract(fixture)).toEqual([]);
  });

  it("fails closed when scene order or duration is corrupted", () => {
    const broken = structuredClone(fixture);
    broken.scenes[1].order = 7;
    broken.scenes[2].durationSeconds += 1;
    expect(validateProductionPackageContract(broken).join(" ")).toContain("scene order must be contiguous");
    expect(validateProductionPackageContract(broken).join(" ")).toContain("does not match target");
  });

  it("rejects unresolved reference asset IDs", () => {
    const broken = structuredClone(fixture);
    broken.scenes[0].referenceAssetIds.push("REF-NOT-REGISTERED");
    expect(validateProductionPackageContract(broken).join(" ")).toContain("references unknown asset");
  });

  it("checks distributive and PLSV arithmetic independently", () => {
    expect(auditG09R02Arithmetic(fixture)).toMatchObject({
      status: "PASS",
      arithmetic: {
        distributiveFixedCost: 60000,
        distributiveUnitCost: 15000,
        solvedUnits: 4,
        substitutionTotal: 40000,
        expectedTotal: 40000
      }
    });
  });

  it("keeps candidate build green while reporting missing release evidence as HOLD", () => {
    const report = buildProductionPackageAudit(fixture);
    expect(report.buildStatus).toBe("PASS");
    expect(report.deliveryEvidenceStatus).toBe("HOLD");
    expect(report.governance.candidateGenerationIsNotBlockedByAcademicApproval).toBe(true);
  });

  it("rejects answer leakage into a learner checkpoint", () => {
    const broken = structuredClone(fixture);
    const checkpointScene = broken.scenes.find((scene: { checkpoint?: Record<string, unknown> }) => Boolean(scene.checkpoint));
    if (!checkpointScene?.checkpoint) throw new Error("checkpoint fixture missing");
    checkpointScene.checkpoint.expectedAnswer = "50.000";
    expect(validateProductionPackageContract(broken).join(" ")).toContain("must not embed an answer");
  });
});
