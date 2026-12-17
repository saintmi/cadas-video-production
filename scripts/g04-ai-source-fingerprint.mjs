import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";

const chapterCode=(process.argv[2]??"G04-M01").toUpperCase();
const sessionId=(process.argv[3]??"").toUpperCase();
if(chapterCode!=="G04-M01"||!/^M01-C[1-9]-O1$/.test(sessionId)){
  throw new Error("Usage: node scripts/g04-ai-source-fingerprint.mjs G04-M01 M01-C1-O1");
}
const root=path.resolve("production/chapters/mathematics/sd",chapterCode.toLowerCase());
const files={
  metadata:path.join(root,"chapter.json"),
  references:path.join(root,"references.md"),
  rawMaterials:path.join(root,"raw-materials.md"),
  thematicConcept:path.join(root,"thematic-concept.md"),
  deliveryMap:path.resolve("production/chapters/mathematics/sd/g04-shared/G04-SESSION-STUDENT-DELIVERY-MAP.md"),
  curriculum:path.resolve("production/curriculum/mathematics/regular/grade-4-9-session-planning.md"),
  academicStandard:path.resolve("production/standards/ACADEMIC-CONTENT-STANDARD.md"),
  prompt:path.resolve("prompts/ai/session-draft-g04-v1.md")
};
const source=Object.fromEntries(await Promise.all(Object.entries(files).map(async([k,v])=>[k,await readFile(v,"utf8")])));
const metadata=JSON.parse(source.metadata);
if(metadata.chapterCode!==chapterCode||metadata.program!=="Reguler")throw new Error("Requested chapter is not the canonical Regular Mathematics dossier.");
const deliveryRows=source.deliveryMap.split(/\r?\n/).filter(line=>line.startsWith("| "+sessionId+" |"));
const regularPlanningSection=source.curriculum.split("## 2. Chapter Session Planning")[1]?.split(/\r?\n## /)[0]??"";
const curriculumRows=regularPlanningSection.split(/\r?\n/).filter(line=>line.startsWith("| "+chapterCode+" |"));
if(deliveryRows.length!==1||curriculumRows.length!==1)throw new Error("Canonical delivery/curriculum mapping is missing or ambiguous.");
const snapshot={
  chapterCode,sessionId,chapterMetadata:source.metadata,references:source.references,
  rawMaterials:source.rawMaterials,thematicConcept:source.thematicConcept,
  canonicalCurriculumRow:curriculumRows[0],deliveryMapRow:deliveryRows[0],academicStandard:source.academicStandard
};
const hash=value=>createHash("sha256").update(value).digest("hex");
process.stdout.write(JSON.stringify({
  chapterCode,sessionId,sourceFingerprint:hash(JSON.stringify(snapshot)),
  promptSha256:hash(source.prompt),modelId:process.env.GEMINI_MODEL_ID??"gemini-3.8-flash",
  status:"SOURCE_PIN_ONLY_NO_PROVIDER_CALL"
},null,2)+"\n");
