import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildProductionPackageAudit } from "../src/creative/production-contract.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const packagePath = path.join(root, "production/chapters/mathematics/smp/g09r-m02/outputs/ai-generator-pilot/production-package.json");
const reportPath = path.join(root, "production/chapters/mathematics/smp/g09r-m02/outputs/ai-generator-pilot/production-package-audit.json");

const pkg = JSON.parse(fs.readFileSync(packagePath, "utf8"));
const report = buildProductionPackageAudit(pkg);
fs.writeFileSync(reportPath, `${JSON.stringify(report, null, 2)}\n`);

console.log(JSON.stringify({
  packageId: report.packageId,
  buildStatus: report.buildStatus,
  deliveryEvidenceStatus: report.deliveryEvidenceStatus,
  reportPath: path.relative(root, reportPath),
  checks: report.checks
}, null, 2));

if (report.buildStatus === "FAIL") process.exitCode = 1;
