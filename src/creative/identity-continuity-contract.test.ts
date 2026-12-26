import { describe, expect, it } from "vitest";
import { buildIdentityManifest, validateContinuityLedger } from "./identity-continuity-contract.mjs";
import type { IdentityRecord, ReferenceAsset } from "./identity-continuity-contract.mjs";
const assets: ReferenceAsset[] = [
 { id:"kuri-ref",uri:"https://assets.example/kuri.png",sha256:"a".repeat(64),provenance:"owner-source:teaser-frame-01",rightsStatus:"owned" },
 { id:"frame-a",uri:"https://assets.example/a.png",sha256:"b".repeat(64),provenance:"fixture",rightsStatus:"owned" },
 { id:"frame-b",uri:"https://assets.example/b.png",sha256:"c".repeat(64),provenance:"fixture",rightsStatus:"owned" }
];
const kuri: IdentityRecord = { id:"kuri",entityType:"character",canonicalName:"KURI",version:1,status:"candidate",referenceAssetIds:["kuri-ref"],invariants:["Keep KURI identifier; do not infer appearance."],attributes:{appearanceStatus:"unverified"} };
describe("identity continuity contract", () => {
 it("keeps KURI as an unverified name anchor", () => { const x=buildIdentityManifest({referenceAssets:assets,identities:[kuri]}); expect(x.identities[0].status).toBe("candidate"); expect(x.identities[0]?.attributes?.appearanceStatus).toBe("unverified"); });
 it("rejects unresolved asset and invalid hash", () => { expect(()=>buildIdentityManifest({referenceAssets:assets,identities:[{...kuri,referenceAssetIds:["missing"]}]})).toThrow(/unknown asset/); expect(()=>buildIdentityManifest({referenceAssets:[{...assets[0],sha256:"bad"}],identities:[kuri]})).toThrow(/SHA-256/); });
 it("requires approver, UTC timestamp and evidence for owner approval", () => { expect(()=>buildIdentityManifest({referenceAssets:assets,identities:[{...kuri,status:"owner_approved",approvedBy:"owner",approvedAt:"2026-12-27T00:00:00Z"}]})).not.toThrow(); expect(()=>buildIdentityManifest({referenceAssets:assets,identities:[{...kuri,status:"owner_approved"}]})).toThrow(/approvedBy/); });
 it("rejects invalid immutable predecessor chains", () => { expect(()=>buildIdentityManifest({referenceAssets:assets,identities:[kuri,{...kuri,id:"kuri-v2",version:2,predecessorId:"missing"}]})).toThrow(/predecessor/); });
 it("validates frame handoff and continuous timing", () => { const m=buildIdentityManifest({referenceAssets:assets,identities:[kuri]}); const ok=validateContinuityLedger({entries:[{sceneId:"S",shotId:"1",startSeconds:0,endSeconds:2,identityIds:["kuri"],startFrameAssetId:"frame-a",endFrameAssetId:"frame-b",nextEntryKey:"S/2"},{sceneId:"S",shotId:"2",startSeconds:2,endSeconds:4,identityIds:["kuri"],startFrameAssetId:"frame-b",endFrameAssetId:"frame-a"}]},m); expect(ok.status).toBe("PASS"); });
});
