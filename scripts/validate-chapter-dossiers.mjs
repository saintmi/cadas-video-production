import fs from "node:fs";
import path from "node:path";

const root = path.resolve("production/chapters");
const registryPath = path.join(root, "CHAPTER-REGISTRY.md");
const failures = [];
const dossiers = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    if (entry.name === "_template") continue;
    const full = path.join(dir, entry.name);
    const manifest = path.join(full, "chapter.json");
    if (fs.existsSync(manifest)) dossiers.push(full);
    else walk(full);
  }
}

walk(root);
for (const dir of dossiers) {
  const rel = path.relative(root, dir).split(path.sep).join("/");
  const required = ["references.md", "raw-materials.md", "thematic-concept.md", "README.md"];
  for (const file of required) {
    if (!fs.existsSync(path.join(dir, file))) failures.push(`${rel}: missing ${file}`);
  }
  let chapter;
  try {
    chapter = JSON.parse(fs.readFileSync(path.join(dir, "chapter.json"), "utf8"));
  } catch (error) {
    failures.push(`${rel}: invalid chapter.json (${error.message})`);
    continue;
  }
  const docs = chapter.workingDocuments;
  if (docs?.references !== "references.md" || docs?.rawMaterials !== "raw-materials.md" || docs?.thematicConcept !== "thematic-concept.md") {
    failures.push(`${rel}: workingDocuments must map the three canonical files`);
  }
  const rawPath = path.join(dir, "raw-materials.md");
  const themePath = path.join(dir, "thematic-concept.md");
  if (!fs.existsSync(rawPath) || !fs.existsSync(themePath)) continue;
  const raw = fs.readFileSync(rawPath, "utf8");
  const theme = fs.readFileSync(themePath, "utf8");
  if (!/Cara Cepat CADAS/i.test(raw) && rel.startsWith("mathematics/")) {
    failures.push(`${rel}: Mathematics raw-materials must contain Cara Cepat CADAS section`);
  }
  if (!/video/i.test(theme) || !/sesi/i.test(theme)) {
    failures.push(`${rel}: thematic-concept must specify video and session delivery`);
  }
  if (!chapter.sourceOfTruth?.repository || !chapter.sourceOfTruth?.commit || !chapter.sourceOfTruth?.mappingPath && !chapter.sourceOfTruth?.paths?.length) {
    failures.push(`${rel}: sourceOfTruth must include repository, commit and source path(s)`);
  }
}

if (!fs.existsSync(registryPath)) failures.push("missing production/chapters/CHAPTER-REGISTRY.md");
else if (!fs.readFileSync(registryPath, "utf8").includes(`Total`)) failures.push("chapter registry summary missing");

if (dossiers.length !== 78) failures.push(`expected 78 mapped chapter dossiers, found ${dossiers.length}`);

if (failures.length) {
  console.error("Chapter dossier validation FAILED:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}
console.log(`Chapter dossier validation PASS: ${dossiers.length} dossiers; three working documents present; Mathematics Cara Cepat sections enforced.`);
