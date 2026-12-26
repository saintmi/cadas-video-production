import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildStudentPreviewHtml } from "../src/creative/student-preview.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const packagePath = path.join(root, "production/chapters/mathematics/smp/g09r-m02/outputs/ai-generator-pilot/production-package.json");
const outputPath = path.join(root, "production/chapters/mathematics/smp/g09r-m02/outputs/ai-generator-pilot/student-preview.html");
const html = buildStudentPreviewHtml(JSON.parse(fs.readFileSync(packagePath, "utf8")));

if (process.argv.includes("--check")) {
  if (!fs.existsSync(outputPath) || fs.readFileSync(outputPath, "utf8") !== html) {
    console.error("G09R-M02 student preview is stale. Run npm run pilot:g09r-m02:html and commit the regenerated file.");
    process.exitCode = 1;
  } else {
    console.log("G09R-M02 student HTML preview reproducibility PASS.");
  }
} else {
  fs.writeFileSync(outputPath, html);
  console.log("Generated " + path.relative(root, outputPath));
}
