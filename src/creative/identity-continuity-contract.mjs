const HASH = /^[a-f0-9]{64}$/i;
const ENTITY_TYPES = new Set(["character", "environment", "prop"]);
const RIGHTS = new Set(["owned", "licensed", "public_domain", "permission_pending", "unknown"]);
const STATES = new Set(["draft", "candidate", "verified", "owner_approved", "retired"]);
export const IDENTITY_CONTINUITY_SCHEMA_VERSION = "1.0.0";

const required = (v, name, max = 500) => {
  if (typeof v !== "string" || !v.trim() || v.trim().length > max) throw new Error(name + " must be a non-empty string.");
  return v.trim();
};
const strings = (v, name, min = 0, max = 100) => {
  if (!Array.isArray(v) || v.length < min || v.length > max || v.some(x => typeof x !== "string" || !x.trim())) throw new Error(name + " must contain " + min + "–" + max + " strings.");
  return [...new Set(v.map(x => x.trim()))];
};

export function buildIdentityManifest(input) {
  if (!input || typeof input !== "object" || !Array.isArray(input.identities) || !input.identities.length) throw new Error("identityManifest requires identities.");
  const assets = new Map();
  for (const a of input.referenceAssets ?? []) {
    const id = required(a.id, "referenceAsset.id", 160);
    if (assets.has(id)) throw new Error("Duplicate reference asset ID: " + id);
    const uri = required(a.uri, "referenceAsset.uri", 2000);
    if (!/^(https?:\/\/|s3:\/\/|gs:\/\/|file:\/\/|artifact:\/\/)/i.test(uri)) throw new Error("Reference asset " + id + " has an unsupported URI.");
    if (!HASH.test(a.sha256 ?? "")) throw new Error("Reference asset " + id + " has invalid SHA-256.");
    const provenance = required(a.provenance, "referenceAsset.provenance", 1000);
    if (!RIGHTS.has(a.rightsStatus)) throw new Error("Reference asset " + id + " has invalid rightsStatus.");
    assets.set(id, { id, uri, sha256: a.sha256.toLowerCase(), provenance, rightsStatus: a.rightsStatus });
  }
  const ids = new Map();
  const identities = input.identities.map(r => {
    const id = required(r.id, "identity.id", 160);
    if (ids.has(id)) throw new Error("Duplicate identity ID: " + id);
    if (!ENTITY_TYPES.has(r.entityType)) throw new Error("Identity " + id + " has unsupported entityType.");
    if (!Number.isSafeInteger(r.version) || r.version < 1) throw new Error("Identity " + id + " version must be positive.");
    const status = r.status ?? "candidate";
    if (!STATES.has(status)) throw new Error("Identity " + id + " has unsupported status.");
    const canonicalName = required(r.canonicalName, "identity.canonicalName", 160);
    const referenceAssetIds = strings(r.referenceAssetIds ?? [], "referenceAssetIds");
    for (const assetId of referenceAssetIds) {
      if (!assets.has(assetId)) throw new Error("Identity " + id + " references unknown asset " + assetId + ".");
      if (status === "owner_approved" && ["permission_pending", "unknown"].includes(assets.get(assetId).rightsStatus)) throw new Error("Identity " + id + " has unresolved asset rights.");
    }
    const invariants = strings(r.invariants ?? [], "identity.invariants", 1);
    const predecessorId = r.predecessorId == null ? null : required(r.predecessorId, "predecessorId", 160);
    if (status === "owner_approved") {
      required(r.approvedBy, "identity.approvedBy", 160);
      if (typeof r.approvedAt !== "string" || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d+)?Z$/.test(r.approvedAt) || Number.isNaN(Date.parse(r.approvedAt))) throw new Error("Identity " + id + " requires ISO UTC approvedAt.");
      if (!referenceAssetIds.length) throw new Error("Identity " + id + " cannot be approved without reference evidence.");
    }
    const result = {
      id, entityType: r.entityType, canonicalName, version: r.version, status, predecessorId,
      referenceAssetIds, invariants,
      attributes: r.attributes && typeof r.attributes === "object" && !Array.isArray(r.attributes) ? structuredClone(r.attributes) : {},
      approvedBy: status === "owner_approved" ? r.approvedBy.trim() : null,
      approvedAt: status === "owner_approved" ? r.approvedAt : null
    };
    ids.set(id, result);
    return result;
  });
  for (const item of identities) if (item.predecessorId) {
    const prior = ids.get(item.predecessorId);
    if (!prior || prior.entityType !== item.entityType || prior.canonicalName !== item.canonicalName || prior.version >= item.version) throw new Error("Identity " + item.id + " has an invalid predecessor/version chain.");
  }
  return { schemaVersion: IDENTITY_CONTINUITY_SCHEMA_VERSION, referenceAssets: [...assets.values()], identities };
}

export function validateContinuityLedger(input, identityManifest) {
  const errors = [];
  if (!input || !Array.isArray(input.entries)) return { status: "FAIL", errors: ["continuityLedger.entries must be an array."] };
  const manifest = identityManifest?.identities ? identityManifest : buildIdentityManifest(identityManifest);
  const identityIds = new Set(manifest.identities.map(x => x.id));
  const assetIds = new Set(manifest.referenceAssets.map(x => x.id));
  const byKey = new Map();
  let priorEnd = -Infinity;
  for (const e of input.entries) {
    const key = String(e.sceneId ?? "") + "/" + String(e.shotId ?? "");
    if (!e.sceneId || !e.shotId) errors.push("Every continuity entry requires sceneId and shotId.");
    if (byKey.has(key)) errors.push("Duplicate continuity entry " + key + ".");
    byKey.set(key, e);
    const start = Number(e.startSeconds), end = Number(e.endSeconds);
    if (!Number.isFinite(start) || !Number.isFinite(end) || start < 0 || end <= start) errors.push("Continuity entry " + key + " has invalid timing.");
    else {
      if (start < priorEnd) errors.push("Continuity entry " + key + " overlaps or moves backward.");
      priorEnd = end;
    }
    for (const id of e.identityIds ?? []) if (!identityIds.has(id)) errors.push("Unknown identity " + id + " in " + key + ".");
    for (const id of e.referenceAssetIds ?? []) if (!assetIds.has(id)) errors.push("Unknown asset " + id + " in " + key + ".");
    if (!assetIds.has(e.startFrameAssetId)) errors.push("Missing/unknown start frame in " + key + ".");
    if (!assetIds.has(e.endFrameAssetId)) errors.push("Missing/unknown end frame in " + key + ".");
  }
  for (const [key, e] of byKey) if (e.nextEntryKey) {
    const next = byKey.get(e.nextEntryKey);
    if (!next) errors.push("Continuity nextEntryKey " + e.nextEntryKey + " does not exist.");
    else {
      if (e.endFrameAssetId !== next.startFrameAssetId) errors.push("Frame handoff mismatch from " + key + ".");
      if (Number(e.endSeconds) !== Number(next.startSeconds)) errors.push("Timeline gap/overlap from " + key + ".");
    }
  }
  return { status: errors.length ? "FAIL" : "PASS", errors };
}
