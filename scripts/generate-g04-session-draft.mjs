import { createHash, randomUUID } from "node:crypto";
import { link, mkdir, readFile, realpath, stat, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { generateGeminiJson } from "./lib/gemini-client.mjs";
import { normalizeGeminiUsage } from "./lib/gemini-usage.mjs";
import { validateSessionDraft } from "./lib/session-draft-contract.mjs";

const chapterCode = (process.argv[2] ?? "").toUpperCase();
const sessionId = (process.argv[3] ?? "").toUpperCase();
if (chapterCode !== "G04-M01" || !/^M\d{2}-C\d-O1$/.test(sessionId)) {
  throw new Error("Usage: npm run ai:g04:session-draft -- G04-M01 M01-C1-O1 (G04 O1 pilot only).");
}
const env = process.env;
if (!env.GEMINI_CREDENTIALS_JSON && !env.GEMINI_API_KEYS_JSON && !env.GEMINI_API_KEYS && !env.GEMINI_API_KEY) {
  throw new Error("AI authoring is BLOCKED: configure an owner-authorized server-side Gemini credential. No draft was written.");
}
const repoRoot = process.cwd();
const privateRootValue = env.CADAS_PRIVATE_ASSESSMENT_DIR?.trim();
if (!privateRootValue) {
  throw new Error("AI authoring is BLOCKED: CADAS_PRIVATE_ASSESSMENT_DIR must point to a protected directory outside the public repository.");
}
const privateRootCandidate = path.resolve(privateRootValue);
const candidateRelative = path.relative(repoRoot, privateRootCandidate);
if (candidateRelative === "" || (candidateRelative !== ".." && !candidateRelative.startsWith(".." + path.sep))) {
  throw new Error("CADAS_PRIVATE_ASSESSMENT_DIR must be outside the repository working tree.");
}
await mkdir(privateRootCandidate, { recursive: true, mode: 0o700 });
const privateRoot = await realpath(privateRootCandidate);
const privateRootRelative = path.relative(repoRoot, privateRoot);
if (privateRootRelative === "" || (privateRootRelative !== ".." && !privateRootRelative.startsWith(".." + path.sep))) {
  throw new Error("CADAS_PRIVATE_ASSESSMENT_DIR resolves inside the repository working tree.");
}
const privateRootMode = (await stat(privateRoot)).mode;
if ((privateRootMode & 0o077) !== 0) {
  throw new Error("CADAS_PRIVATE_ASSESSMENT_DIR must not grant group/other access; create it with permissions 0700.");
}
const model = env.GEMINI_MODEL_ID ?? "gemini-3.8-flash";
const root = path.resolve("production/chapters/mathematics/sd", chapterCode.toLowerCase());
const files = {
  metadata: path.join(root, "chapter.json"),
  references: path.join(root, "references.md"),
  rawMaterials: path.join(root, "raw-materials.md"),
  thematicConcept: path.join(root, "thematic-concept.md"),
  deliveryMap: path.resolve("production/chapters/mathematics/sd/g04-shared/G04-SESSION-STUDENT-DELIVERY-MAP.md"),
  curriculum: path.resolve("production/curriculum/mathematics/regular/grade-4-9-session-planning.md"),
  academicStandard: path.resolve("production/standards/ACADEMIC-CONTENT-STANDARD.md"),
  prompt: path.resolve("prompts/ai/session-draft-g04-v1.md")
};
const source = Object.fromEntries(await Promise.all(Object.entries(files).map(async ([key, file]) => [key, await readFile(file, "utf8")])));
const metadata = JSON.parse(source.metadata);
const privateSourceMarkers = [
  "**Item terbuka untuk Teacher Test",
  "**Contoh kerja tambahan untuk latihan dan regresi aritmetika**",
  "**Keamanan materi guru:**"
];
const privateMarkerOffsets = privateSourceMarkers.map((marker) => source.rawMaterials.indexOf(marker)).filter((index) => index >= 0);
const studentRawMaterials = source.rawMaterials.slice(0, privateMarkerOffsets.length ? Math.min(...privateMarkerOffsets) : source.rawMaterials.length);
const deprecatedThemeMarker = "## 8. Peta sesi historis";
const deprecatedThemeOffset = source.thematicConcept.indexOf(deprecatedThemeMarker);
const studentThematicConcept = deprecatedThemeOffset >= 0 ? source.thematicConcept.slice(0, deprecatedThemeOffset) : source.thematicConcept;
if (!studentThematicConcept.includes("## 7. Art direction")) {
  throw new Error("Student thematic concept excerpt is incomplete; refusing to invoke the model.");
}
if (!studentRawMaterials.includes("### A. Membaca dan menulis bilangan") || !studentRawMaterials.includes("### E. Estimasi dan kewajaran")) {
  throw new Error("Student-only raw-materials excerpt is incomplete; refusing to invoke the model.");
}
if (metadata.chapterCode !== chapterCode || metadata.program !== "Reguler") throw new Error("Chapter metadata does not identify the requested Regular Mathematics chapter.");
const sessionRows = source.deliveryMap.split(/\r?\n/).filter((line) => line.startsWith("| " + sessionId + " |"));
if (sessionRows.length !== 1) throw new Error("Expected exactly one canonical delivery-map row for " + sessionId + ".");
const regularPlanningSection = source.curriculum.split("## 2. Chapter Session Planning")[1]?.split(/\r?\n## /)[0] ?? "";
const planningSection = regularPlanningSection.split(/\r?\n/).filter((line) => line.startsWith("| " + chapterCode + " |"));
if (planningSection.length !== 1) throw new Error("Expected exactly one canonical curriculum planning row for " + chapterCode + ".");
const sha256 = (value) => createHash("sha256").update(value).digest("hex");
const sourceSnapshot = {
  chapterCode,
  sessionId,
  chapterMetadata: source.metadata,
  references: source.references,
  rawMaterials: source.rawMaterials,
  thematicConcept: source.thematicConcept,
  canonicalCurriculumRow: planningSection[0],
  deliveryMapRow: sessionRows[0],
  academicStandard: source.academicStandard
};
const sourceFingerprint = sha256(JSON.stringify(sourceSnapshot));
const expectedSourceFingerprint = process.argv[4];
if (expectedSourceFingerprint && expectedSourceFingerprint !== sourceFingerprint) {
  throw new Error("Pinned source fingerprint mismatch; refusing provider invocation.");
}
const prompt = [
  "DRAFT ONE ONLINE SESSION. Do not modify canonical source files.",
  "Requested chapter: " + chapterCode,
  "Requested session: " + sessionId,
  "Source fingerprint: " + sourceFingerprint,
  "IMPORTANT STATUS: " + (metadata.productionStatus ?? "UNKNOWN") + ". This is draft generation only; no academic approval is implied.",
  "CHAPTER METADATA:\n" + source.metadata,
  "CANONICAL CURRICULUM ROW:\n" + planningSection[0],
  "DELIVERY MAP ROW:\n" + sessionRows[0],
  "REFERENCES:\n" + source.references,
  "STUDENT-ONLY RAW MATERIALS EXCERPT (teacher-only sections excluded):\n" + studentRawMaterials,
  "THEMATIC CONCEPT (deprecated historical session map excluded):\n" + studentThematicConcept,
  "ACADEMIC CONTENT STANDARD:\n" + source.academicStandard,
  "Return exactly the JSON contract in the system instruction. Do not omit any required field."
].join("\n\n---\n\n");
const promptTokenCeiling = Number(env.AI_MAX_PROMPT_TOKENS ?? 30000);
const outputTokenCeiling = Number(env.AI_MAX_OUTPUT_TOKENS ?? 12000);
if (prompt.length > promptTokenCeiling * 4) throw new Error("Prompt exceeds the conservative character ceiling; split/review source input before provider invocation.");
const usageSidecarValue = env.CADAS_AI_USAGE_SIDECAR?.trim();
let usageSidecar = null;
if (usageSidecarValue) {
  usageSidecar = path.resolve(usageSidecarValue);
  const usageRelative = path.relative(repoRoot, usageSidecar);
  if (usageRelative === "" || (usageRelative !== ".." && !usageRelative.startsWith(".." + path.sep))) {
    throw new Error("CADAS_AI_USAGE_SIDECAR must be outside the repository working tree.");
  }
}
async function persistProviderUsage(provider) {
  let normalizedUsage = null;
  let normalizationError = null;
  try { normalizedUsage = normalizeGeminiUsage(provider.usage); }
  catch (error) { normalizationError = String(error?.message ?? error).slice(0, 500); }
  if (usageSidecar) {
    const record = {
      model: provider.model ?? model,
      responseId: provider.responseId ?? null,
      usage: provider.usage && normalizedUsage ? { ...provider.usage, ...normalizedUsage } : provider.usage ?? null,
      normalizedUsage,
      normalizationError,
      attempts: provider.attempts ?? 0,
      keySlot: provider.keySlot ?? null,
      quotaProjectId: provider.quotaProjectId ?? null,
      providerResponseReceived: provider.providerResponseReceived ?? true,
      providerError: provider.error ? {
        code: provider.error.code ?? "GEMINI_PROVIDER_RESPONSE_ERROR",
        message: String(provider.error.message ?? provider.error).slice(0, 500)
      } : null
    };
    await writeFile(usageSidecar, JSON.stringify(record) + "\n", { flag: "wx", mode: 0o600 });
  }
  return { normalizedUsage, normalizationError };
}
let result;
try {
  result = await generateGeminiJson({
    model,
    systemInstruction: source.prompt,
    prompt,
    timeoutMs: Number(env.GEMINI_TIMEOUT_MS ?? 120000),
    maxAttempts: Math.min(5, Math.max(1, Number(env.GEMINI_MAX_ATTEMPTS ?? 3))),
    retryTimeouts: false
  });
} catch (error) {
  if (error?.providerResponseReceived) {
    try {
      const persisted = await persistProviderUsage({ ...error, error });
      if (persisted.normalizationError) error.usageNormalizationError = persisted.normalizationError;
    } catch (sidecarError) {
      error.usageSidecarWriteError = String(sidecarError?.message ?? sidecarError).slice(0, 500);
      process.stderr.write(JSON.stringify({
        event: "ai_authoring.usage_sidecar_write_failed",
        responseId: error.responseId ?? null,
        usage: error.usage ?? null,
        error: error.usageSidecarWriteError
      }) + "\\n");
    }
  } else if (error?.requestMayHaveBeenAccepted === true && usageSidecar) {
    // The provider may have accepted and billed the request before the client
    // timed out. Persist an explicit unknown-usage marker and never auto-retry.
    await writeFile(usageSidecar, JSON.stringify({
      model,
      responseId: null,
      usage: null,
      normalizedUsage: null,
      normalizationError: "Gemini request timed out after dispatch; provider usage was not received.",
      providerResponseReceived: false,
      requestMayHaveBeenAccepted: true,
      providerError: { code: String(error.code ?? "GEMINI_TRANSPORT_UNKNOWN"), message: String(error.message ?? error).slice(0, 500) }
    }) + "\\n", { flag: "wx", mode: 0o600 });
  }
  throw error;
}
const persistedUsage = await persistProviderUsage(result);
const normalizedUsage = persistedUsage.normalizedUsage;
if (!normalizedUsage) {
  const error = new Error("Gemini usage could not be reconciled; refusing to publish an unmetered draft.");
  error.code = "GEMINI_USAGE_RECONCILIATION_REQUIRED";
  error.providerResponseReceived = true;
  error.responseId = result.responseId;
  throw error;
}
const validation = validateSessionDraft(result.data, { chapterCode, sessionId });
const sourceFileText = {
  "raw-materials.md": studentRawMaterials,
  "thematic-concept.md": studentThematicConcept,
  "references.md": source.references,
  "grade-4-9-session-planning.md": source.curriculum,
  "G04-SESSION-STUDENT-DELIVERY-MAP.md": source.deliveryMap
};
for (const alignment of result.data.studentLesson.sourceAlignment) {
  if (!sourceFileText[alignment.sourceFile]?.includes(alignment.section)) {
    throw new Error("Source alignment section is not present in the pinned source file: " + alignment.sourceFile + " :: " + alignment.section);
  }
}
const usage = normalizedUsage;
if (usage.promptTokenCount > promptTokenCeiling || usage.billableOutputTokenCount > outputTokenCeiling) {
  throw new Error("AI token ceiling exceeded, including thinking tokens; refusing to save the generated draft.");
}
const studentText = JSON.stringify(result.data.studentLesson, null, 2) + "\n";
const privateText = JSON.stringify(result.data.privateAssessment, null, 2) + "\n";
const privateAssessmentSha256 = sha256(privateText);
const outputFingerprint = sha256(studentText + "\0" + privateText);
const outputDir = path.resolve(root, "outputs/ai-drafts", sessionId, sourceFingerprint.slice(0, 16) + "-" + outputFingerprint.slice(0, 16));
const privateFileName = sourceFingerprint.slice(0, 16) + "-" + outputFingerprint.slice(0, 16) + ".json";
let generatedAt = new Date().toISOString();
try {
  const priorManifest = JSON.parse(await readFile(path.join(outputDir, "generation-manifest.json"), "utf8"));
  if (priorManifest.sourceFingerprint !== sourceFingerprint || priorManifest.outputFingerprint !== outputFingerprint) {
    throw new Error("Existing content-addressed draft directory has mismatched fingerprints; refusing overwrite.");
  }
  generatedAt = priorManifest.generatedAt;
} catch (error) {
  if (error?.code !== "ENOENT") throw error;
}
const manifest = {
  schemaVersion: "1.0.0",
  status: "DRAFT_TECHNICAL_VALIDATION_ONLY_NOT_ACADEMIC_APPROVED",
  chapterCode,
  sessionId,
  sourceFingerprint,
  outputFingerprint,
  sourceFiles: Object.fromEntries(Object.entries(source).map(([key, value]) => [key, sha256(value)])),
  prompt: { id: "cadas.math.session-draft.g04.v1", path: "prompts/ai/session-draft-g04-v1.md", sha256: sha256(source.prompt) },
  model: { provider: "Google Gemini Developer API", id: result.model, responseId: result.responseId, keySlot: result.keySlot, quotaProjectId: result.quotaProjectId, accountAlias: result.accountAlias },
  usage: { ...usage, estimatedCostUsd: null, costPolicy: "NOT_CONFIGURED_FOR_PRODUCTION" },
  attempts: result.attempts,
  validation,
  generatedAt,
  artifacts: {
    studentLesson: "student-lesson.json",
    privateAssessment: { storage: "EXTERNAL_PRIVATE_DIRECTORY", fileName: privateFileName, sha256: privateAssessmentSha256 }
  },
  approval: { academic: "PENDING", owner: "PENDING", externalAudit: "NOT_RUN" }
};

async function writeImmutable(target, content) {
  await mkdir(path.dirname(target), { recursive: true });
  const temp = target + ".tmp-" + process.pid + "-" + randomUUID();
  await writeFile(temp, content, { flag: "wx", mode: 0o600 });
  try {
    await link(temp, target);
  } catch (error) {
    if (error?.code !== "EEXIST") throw error;
    const existing = await readFile(target, "utf8");
    if (existing !== content) throw new Error("Immutable AI draft artifact already exists with different content; refusing overwrite: " + path.basename(target));
  } finally {
    await unlink(temp).catch(() => {});
  }
}
await writeImmutable(path.join(privateRoot, chapterCode, sessionId, privateFileName), privateText);
await writeImmutable(path.join(outputDir, "student-lesson.json"), studentText);
await writeImmutable(path.join(outputDir, "generation-manifest.json"), JSON.stringify(manifest, null, 2) + "\n");
process.stdout.write(JSON.stringify({
  status: manifest.status,
  chapterCode,
  sessionId,
  outputDir: path.relative(repoRoot, outputDir),
  sourceFingerprint,
  outputFingerprint,
  validation,
  model: result.model,
  usage: manifest.usage,
  attempts: result.attempts,
  privateAssessmentStorage: "EXTERNAL_PRIVATE_DIRECTORY"
}, null, 2) + "\n");
