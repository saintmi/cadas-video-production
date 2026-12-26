export const IDENTITY_CONTINUITY_SCHEMA_VERSION: "1.0.0";
export type IdentityRecord = {
 id: string; entityType: "character" | "environment" | "prop"; canonicalName: string; version: number;
 status?: "draft" | "candidate" | "verified" | "owner_approved" | "retired"; predecessorId?: string | null;
 referenceAssetIds?: string[]; invariants: string[]; attributes?: Record<string, unknown>;
 approvedBy?: string; approvedAt?: string;
};
export type ReferenceAsset = { id: string; uri: string; sha256: string; provenance: string; rightsStatus: "owned" | "licensed" | "public_domain" | "permission_pending" | "unknown" };
export type IdentityManifest = { schemaVersion: "1.0.0"; referenceAssets: ReferenceAsset[]; identities: IdentityRecord[] };
export function buildIdentityManifest(input: { referenceAssets?: ReferenceAsset[]; identities: IdentityRecord[] }): IdentityManifest;
export function validateContinuityLedger(input: { entries: Array<{ sceneId: string; shotId: string; startSeconds: number; endSeconds: number; identityIds?: string[]; referenceAssetIds?: string[]; startFrameAssetId: string; endFrameAssetId: string; nextEntryKey?: string | null }> }, identityManifest: IdentityManifest): { status: "PASS" | "FAIL"; errors: string[] };
