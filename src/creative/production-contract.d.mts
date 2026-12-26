export const NUMERIA_MISSION_BEATS: readonly string[];

export function validateProductionPackageContract(pkg: unknown): string[];

export function auditG09R02Arithmetic(pkg: unknown): {
  status: "PASS" | "FAIL";
  missingOverlays: string[];
  arithmetic: {
    distributiveFixedCost: number;
    distributiveUnitCost: number;
    solvedUnits: number;
    substitutionTotal: number;
    expectedTotal: number;
  };
};

export function buildProductionPackageAudit(pkg: unknown): {
  schemaVersion: string;
  packageId: string | null;
  revision: number | null;
  buildStatus: "PASS" | "FAIL";
  deliveryEvidenceStatus: "PASS" | "HOLD";
  checks: {
    creativeContract: { status: "PASS" | "FAIL"; findings: string[] };
    deterministicArithmetic: ReturnType<typeof auditG09R02Arithmetic>;
    deliveryEvidence: { status: "PASS" | "HOLD"; findings: string[] };
  };
  governance: {
    candidateGenerationIsNotBlockedByAcademicApproval: true;
    note: string;
  };
};
