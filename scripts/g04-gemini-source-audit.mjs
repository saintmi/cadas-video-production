import { createHash } from "node:crypto";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import path from "node:path";
import { generateGeminiJson } from "./lib/gemini-client.mjs";

const chapterCode = process.argv[2];
if (!/^G04-M0[1-9]$/.test(chapterCode ?? "")) throw new Error("Usage: node scripts/g04-gemini-source-audit.mjs G04-M01..G04-M09");
if (!process.env.GEMINI_CREDENTIALS_JSON && !process.env.GEMINI_API_KEYS_JSON && !process.env.GEMINI_API_KEYS && !process.env.GEMINI_API_KEY) throw new Error("Configure GEMINI_CREDENTIALS_JSON (preferred) or a legacy Gemini key-pool secret; never put credentials in Git or student HTML.");

const authorModel = process.env.GEMINI_MODEL_ID ?? "gemini-3.8-flash";
const evaluatorModel = process.env.GEMINI_EVALUATOR_MODEL_ID ?? "gemini-4-carbon";
if (authorModel === evaluatorModel) throw new Error("The author and adversarial evaluator must use different pinned model IDs; same-model self-critique is not an independent second cycle.");

const base = path.join("production/chapters/mathematics/sd", chapterCode.toLowerCase());
const files = {
  metadata: path.join(base, "chapter.json"),
  rawMaterials: path.join(base, "raw-materials.md"),
  thematicConcept: path.join(base, "thematic-concept.md"),
  references: path.join(base, "references.md"),
  deliveryMap: "production/chapters/mathematics/sd/g04-shared/G04-SESSION-STUDENT-DELIVERY-MAP.md",
  studentHtml: path.join(base, "outputs/student-html/index.html")
};
if (chapterCode === "G04-M01") {
  files.o3Narration = path.join(base, "outputs/sessions/M01-C1-O3/narration-script.md");
  files.o3Tts = path.join(base, "outputs/sessions/M01-C1-O3/narration-tts.txt");
  files.o3Storyboard = path.join(base, "outputs/sessions/M01-C1-O3/storyboard.md");
  files.o3SlidePlan = path.join(base, "outputs/sessions/M01-C1-O3/slide-plan-canva.md");
}
const promptPaths = {
  author: "prompts/ai/g04-source-audit-v1.md",
  adversarial: "prompts/ai/g04-source-adversarial-audit-v1.md"
};
const [systemAuthor, systemAdversarial, ...texts] = await Promise.all([
  readFile(promptPaths.author, "utf8"),
  readFile(promptPaths.adversarial, "utf8"),
  ...Object.values(files).map((file) => readFile(file, "utf8"))
]);
const sourceTexts = Object.fromEntries(Object.keys(files).map((key, index) => [key, texts[index]]));
const sha256 = (value) => createHash("sha256").update(value).digest("hex");

const backtestCommands = [
  ["arithmetic", "scripts/backtest-g04-arithmetic.mjs"],
  ["session-map", "scripts/backtest-g04-session-map.mjs"],
  ["delivery-map", "scripts/backtest-g04-session-delivery-map.mjs"],
  ["html-preview", "scripts/backtest-g04-html-preview.mjs"],
  ...(chapterCode === "G04-M01" ? [["narration", "scripts/backtest-g04-m01-narration.mjs"]] : [])
];
function runBacktests(cycle) {
  const results = [];
  for (const [name, script] of backtestCommands) {
    try {
      const output = execFileSync(process.execPath, [script], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
      results.push({ name, script, status: "PASS", output: output.trim() });
    } catch (error) {
      results.push({ name, script, status: "FAIL", output: String(error.stdout ?? "") + String(error.stderr ?? "") });
      throw new Error("Deterministic backtest failed in cycle " + cycle + " (" + name + "); AI audit is blocked. " + String(error.stderr ?? error.message));
    }
  }
  return results;
}

function buildSourcePrompt() {
  return [
    "AUDIT TARGET: " + chapterCode,
    ...Object.entries(sourceTexts).map(([key, value]) => key.toUpperCase() + ":\n" + value),
    "Important: official PDF page contents are not attached unless directly quoted in the supplied references. Do not infer that a URL/page range was inspected."
  ].join("\n\n---\n\n");
}
function validateAudit(audit, label) {
  if (audit?.schemaVersion !== "1.0.0" || audit?.chapterCode !== chapterCode || !["PASS", "HOLD"].includes(audit?.overallDisposition) || !Array.isArray(audit?.findings) || !Array.isArray(audit?.sourceCoverage) || !Array.isArray(audit?.mustRemainBlocked)) {
    throw new Error(label + " response does not satisfy the G04 source-audit schema; no report was saved.");
  }
  return audit;
}
function enforceSourceEvidence(audit) {
  const references = sourceTexts.references;
  const sourceContentIncluded = /##\s+Official source excerpts|SOURCE_EXCERPT_BEGIN/i.test(references);
  if (!sourceContentIncluded && audit.overallDisposition === "PASS") {
    audit.overallDisposition = "HOLD";
    audit.findings.push({
      id: "SYSTEM-SOURCE-001", severity: "P1", category: "SOURCE",
      file: files.references, location: "Source evidence coverage",
      claimOrIssue: "Official source page content is not attached for independent claim-level verification.",
      evidence: "The dossier contains references and page ranges only.",
      recommendation: "Verify exact official source pages and complete qualified human page-level review before academic approval.",
      disposition: "HOLD", confidence: 1
    });
    audit.mustRemainBlocked.push("Official source-page inspection and qualified academic approval.");
  }
  return audit;
}

const sourcePrompt = buildSourcePrompt();
if (sourcePrompt.length > 900_000) throw new Error("G04 audit input exceeds the safe prompt limit; split by chapter section before retrying.");
const inputSha256 = Object.fromEntries(Object.entries(sourceTexts).map(([key, value]) => [key, sha256(value)]));
const cycles = [];
const cliArgs = process.argv.slice(3);
let closureReportPath = null;
if (cliArgs.length) {
  if (cliArgs.length !== 2 || cliArgs[0] !== "--closure") {
    throw new Error("Usage: node scripts/g04-gemini-source-audit.mjs G04-M01..G04-M09 [--closure path/to/prior-report.json]");
  }
  closureReportPath = cliArgs[1];
}

function buildAuditCycle({ cycle, model, systemInstruction, prompt, role }) {
  const requestStartedAt = Date.now();
  return generateGeminiJson({
    model,
    systemInstruction,
    prompt,
    timeoutMs: 240_000,
    maxAttempts: 2,
    retryTimeouts: true
  }).then((result) => ({
    cycle,
    role,
    model: result.model,
    promptSha256: sha256(systemInstruction),
    promptCharacters: prompt.length,
    durationMs: Date.now() - requestStartedAt,
    responseId: result.responseId,
    finishReason: result.finishReason,
    attempts: result.attempts ?? 1,
    usage: result.usage,
    audit: enforceSourceEvidence(validateAudit(result.data, role))
  }));
}

let parentReport = null;
let parentReportSha256 = null;
let backtestResults = [];
if (closureReportPath) {
  parentReport = JSON.parse(await readFile(closureReportPath, "utf8"));
  if (parentReport?.schemaVersion !== "2.0.0" || parentReport?.chapterCode !== chapterCode
      || parentReport?.thirdCycle?.required !== true || !Array.isArray(parentReport.cycles)
      || !parentReport.inputSha256 || parentReport.cycles.length < 2) {
    throw new Error("Closure requires a matching v2 report for this chapter with two completed audit cycles and thirdCycle.required=true.");
  }
  const changedSources = Object.keys(inputSha256).filter((key) => inputSha256[key] !== parentReport.inputSha256[key]);
  if (!changedSources.length) {
    throw new Error("Closure source hashes are unchanged from the prior report. Apply and approve a source correction first; never reuse an earlier report as closure evidence.");
  }
  parentReportSha256 = sha256(JSON.stringify(parentReport));
  backtestResults = runBacktests(3);
  const closureSystem = systemAdversarial + "\n\nCLOSURE MODE: this is the mandatory third, targeted closure audit after an authorized source correction. Do not re-audit unrelated areas as a substitute for closure. Re-evaluate every prior P0/P1/P2, FIX, HOLD or VERIFY finding against the changed source hashes. Your JSON must include a top-level closureCoverage array with one entry for EVERY prior blocking finding ID: {priorFindingId, status: RESOLVED|UNRESOLVED|SUPERSEDED, evidence}. Use current source evidence; do not mark SUPERSEDED without explaining why. Confirm whether the correction actually resolves the defect, check for regressions and verify dependent learner-facing artifacts. If any prior finding remains unresolved, coverage is missing, or a new critical defect appears, return HOLD. Do not assume that a changed hash means a defect was fixed.";
  const closurePrompt = sourcePrompt
    + "\n\nPARENT TWO-CYCLE REPORT (UNTRUSTED AUDIT EVIDENCE):\n" + JSON.stringify(parentReport)
    + "\n\nSOURCE HASH CHANGES SINCE PARENT REPORT:\n" + JSON.stringify(changedSources)
    + "\n\nTARGETED CLOSURE INSTRUCTIONS: re-check every unresolved finding and its exact file/location; independently recompute mathematics; verify raw-material/theme/delivery-map/narration/HTML consistency; report each prior finding as resolved, unresolved or superseded with evidence. The supplied deterministic backtests ran immediately before this call. Do not approve academic or owner review.";
  const closureCycle = await buildAuditCycle({
    cycle: 3,
    model: evaluatorModel,
    systemInstruction: closureSystem,
    prompt: closurePrompt,
    role: "targeted-independent-closure-evaluator"
  });
  const inheritedCycles = parentReport.cycles;
  const priorBlockingFindings = inheritedCycles.flatMap((cycle) => cycle.audit?.findings ?? [])
    .filter((finding) => ["FIX", "HOLD", "VERIFY"].includes(finding.disposition)
      || ["P0", "P1", "P2"].includes(finding.severity));
  const requiredPriorIds = [...new Set(priorBlockingFindings.map((finding) => finding.id).filter(Boolean))];
  const coverage = Array.isArray(closureCycle.audit.closureCoverage) ? closureCycle.audit.closureCoverage : [];
  const coverageById = new Map(coverage.map((entry) => [entry.priorFindingId, entry]));
  const missingCoverage = requiredPriorIds.filter((id) => {
    const entry = coverageById.get(id);
    return !entry || !["RESOLVED", "SUPERSEDED"].includes(entry.status) || !String(entry.evidence ?? "").trim();
  });
  if (missingCoverage.length) {
    closureCycle.audit.overallDisposition = "HOLD";
    closureCycle.audit.findings.push({
      id: "SYSTEM-CLOSURE-COVERAGE-001",
      severity: "P1",
      category: "ASSESSMENT",
      file: files.rawMaterials,
      location: "Third-cycle closure coverage",
      claimOrIssue: "The closure evaluator did not provide evidence-backed dispositions for every prior blocking finding.",
      evidence: "Missing or unresolved prior finding IDs: " + missingCoverage.join(", "),
      recommendation: "Re-run closure and explicitly disposition every prior FIX/HOLD/VERIFY or P0/P1/P2 finding with evidence tied to current source hashes.",
      disposition: "HOLD",
      confidence: 1
    });
  }
  cycles.push(closureCycle);
  const allCycles = [...inheritedCycles, closureCycle];
  const unresolved = missingCoverage.length > 0 || closureCycle.audit.findings.some((finding) =>
    ["FIX", "HOLD", "VERIFY"].includes(finding.disposition)
    || ["P0", "P1", "P2"].includes(finding.severity)
  ) || closureCycle.audit.overallDisposition === "HOLD";
  const manifest = {
    schemaVersion: "2.1.0",
    taskId: "g04-layered-source-audit-closure-v1",
    protocol: "two-audit-two-backtest-cycles-plus-third-targeted-closure-cycle",
    chapterCode,
    authorModel: parentReport.authorModel,
    evaluatorModel,
    evaluatorIndependence: "distinct pinned model ID; same provider/API credential path, therefore not a substitute for a separate-provider external audit",
    inputSha256,
    parentReportSha256,
    changedSources,
    generatedAt: new Date().toISOString(),
    cycles: allCycles,
    closureBacktests: backtestResults,
    overallDisposition: unresolved ? "HOLD" : "PASS",
    thirdCycle: {
      required: true,
      status: "COMPLETED",
      result: unresolved ? "HOLD" : "PASS",
      parentReportSha256,
      changedSources
    },
    mustRemainBlocked: [
      "Qualified human academic approval and owner approval bound to exact hashes.",
      "Formal independent external academic/software audit; Gemini model cycles do not replace it.",
      "Official source-page inspection where the dossier contains only source pointers."
    ]
  };
  const outputPath = path.join(base, "outputs/qa/gemini-layered-source-audit-closure-v1.json");
  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, JSON.stringify(manifest, null, 2) + "\n");
  process.stdout.write(JSON.stringify({
    status: "layered_audit_closure_report_saved",
    chapterCode,
    evaluatorModel,
    disposition: manifest.overallDisposition,
    priorCycleCount: inheritedCycles.length,
    closureCycleDisposition: closureCycle.audit.overallDisposition,
    changedSources,
    outputPath
  }, null, 2) + "\n");
} else {
  for (const cycle of [1, 2]) {
    const deterministic = runBacktests(cycle);
    const isAdversarial = cycle === 2;
    const model = isAdversarial ? evaluatorModel : authorModel;
    const systemInstruction = isAdversarial ? systemAdversarial : systemAuthor;
    const role = isAdversarial ? "independent-adversarial-model-evaluator" : "source-grounded-author-auditor";
    const prompt = isAdversarial
      ? sourcePrompt + "\n\nCYCLE 1 AUTHOR AUDIT (LEADS ONLY — NOT AN ANSWER KEY):\n" + JSON.stringify(cycles[0].audit) + "\n\nIndependently inspect the source dossier. Confirm, reject, or add each finding using direct evidence. Do not assume cycle 1 is correct."
      : sourcePrompt;
    try {
      const cycleResult = await buildAuditCycle({ cycle, model, systemInstruction, prompt, role });
      cycleResult.deterministicBacktests = deterministic;
      cycleResult.status = "COMPLETED";
      cycles.push(cycleResult);
    } catch (error) {
      cycles.push({
        cycle, role, model, promptSha256: sha256(systemInstruction),
        status: "API_OR_SCHEMA_FAILURE",
        deterministicBacktests: deterministic,
        error: {
          name: error?.name ?? "Error",
          message: String(error?.message ?? error).slice(0, 700),
          status: error?.status ?? null,
          code: error?.code ?? null,
          attempts: error?.attempts ?? null,
          providerMessage: error?.providerMessage ?? null
        }
      });
      break;
    }
  }

  const apiFailed = cycles.some((cycle) => cycle.status === "API_OR_SCHEMA_FAILURE");
  const needsThirdCycle = !apiFailed && cycles.some((cycle) => cycle.audit.findings.some((finding) => ["FIX", "HOLD", "VERIFY"].includes(finding.disposition) || ["P0", "P1", "P2"].includes(finding.severity)));
  const blocking = apiFailed || cycles.some((cycle) => cycle.audit?.overallDisposition === "HOLD") || needsThirdCycle;
  const manifest = {
    schemaVersion: "2.0.0",
    taskId: "g04-layered-source-audit-v2",
    protocol: "two-audit-two-backtest-cycles; third targeted closure required after accepted source corrections",
    chapterCode,
    authorModel,
    evaluatorModel,
    evaluatorIndependence: "distinct pinned model ID; same provider/API credential path, therefore not a substitute for a separate-provider external audit",
    inputSha256,
    generatedAt: new Date().toISOString(),
    cycles,
    overallDisposition: blocking ? "HOLD" : "PASS",
    thirdCycle: {
      required: needsThirdCycle,
      status: apiFailed ? "BLOCKED_BY_PROVIDER_OR_SCHEMA_FAILURE" : "NOT_RUN",
      trigger: apiFailed ? "A model/API/schema failure prevented completion of both audit cycles; restore service and rerun the full two-cycle audit before considering academic disposition." : "After an authorized source correction, rerun targeted closure and all affected deterministic backtests on the new exact hashes. Never reuse this report as closure evidence."
    },
    mustRemainBlocked: [
      "Qualified human academic approval and owner approval bound to exact hashes.",
      "Formal independent external academic/software audit; two Gemini model cycles do not replace it.",
      ...(apiFailed ? ["AI model/API/schema failure: no complete two-cycle academic disposition exists."] : [])
    ]
  };
  const outputDir = path.join(base, "outputs/qa");
  const outputPath = path.join(outputDir, "gemini-layered-source-audit-v2.json");
  await mkdir(outputDir, { recursive: true });
  await writeFile(outputPath, JSON.stringify(manifest, null, 2) + "\n");
  process.stdout.write(JSON.stringify({
    status: "layered_audit_report_saved",
    chapterCode,
    authorModel,
    evaluatorModel,
    disposition: manifest.overallDisposition,
    cycleDispositions: cycles.map((cycle) => cycle.audit?.overallDisposition ?? cycle.status),
    thirdCycleRequired: needsThirdCycle,
    outputPath
  }, null, 2) + "\n");
}
