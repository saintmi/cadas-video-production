import { createHash } from "node:crypto";
import { readFile, readdir, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const chapterCodes = Array.from({ length: 9 }, (_, i) => `G04-M${String(i + 1).padStart(2, "0")}`);
const expectedSessions = { "G04-M01": 4, "G04-M02": 8, "G04-M03": 8, "G04-M04": 4, "G04-M05": 8, "G04-M06": 4, "G04-M07": 4, "G04-M08": 4, "G04-M09": 4 };
const sha256 = (value) => createHash("sha256").update(value).digest("hex");
const read = (file) => readFile(file, "utf8");
const failures = [];
const warnings = [];
const chapterEvidence = [];
const sourceHashes = {};
const parseCanonicalRows = (content) => {
  const marker = "## Canonical session map — authoritative 48-session allocation";
  const start = content.indexOf(marker);
  if (start < 0) return null;
  const tail = content.slice(start + marker.length);
  const nextHeading = tail.search(/^## (?!Canonical session map)/m);
  const section = nextHeading >= 0 ? tail.slice(0, nextHeading) : tail;
  return section.split("\n").filter((line) => /^\| M\d{2}-C\d-(?:O[123]|MANUAL) \|/.test(line))
    .map((line) => line.split("|").slice(1, -1).map((cell) => cell.trim()));
};
const hashFile = async (relative) => {
  const value = await read(path.join(root, relative));
  sourceHashes[relative] = sha256(value);
  return value;
};

const sessionPlanPath = "production/curriculum/mathematics/regular/grade-4-9-session-planning.md";
const sessionPlan = await hashFile(sessionPlanPath);
if (!sessionPlan.includes("| **Total** |  | **12** | **48** |")) failures.push("Canonical curriculum session plan does not declare 12 cycles / 48 sessions for Grade 4.");
const architecturePath = "production/chapters/mathematics/sd/g04-shared/G04-SESSION-ARCHITECTURE.md";
const architecture = await hashFile(architecturePath);
if (!architecture.includes("36 online + 12 manual")) failures.push("G04 session architecture is missing the 36 online / 12 manual invariant.");

const deliveryPath = "production/chapters/mathematics/sd/g04-shared/G04-SESSION-DELIVERY-MAP.md";
const studentDeliveryPath = "production/chapters/mathematics/sd/g04-shared/G04-SESSION-STUDENT-DELIVERY-MAP.md";
const delivery = await hashFile(deliveryPath);
const studentDelivery = await hashFile(studentDeliveryPath);
warnings.push("SECURITY RELEASE BLOCKER: the teacher/QA delivery map contains answer keys in this public repository. Keep student release blocked until the repository is made private or teacher keys are moved to private storage.");
const onlineDeliveryRows = delivery.split("\n").filter((line) => /^\| M\d{2}-C\d-O[123] \|/.test(line));
const manualDeliveryRows = delivery.split("\n").filter((line) => /^\| M\d{2}-C\d-MANUAL \|/.test(line));
const studentOnlineRows = studentDelivery.split("\n").filter((line) => /^\| M\d{2}-C\d-O[123] \|/.test(line));
const studentManualRows = studentDelivery.split("\n").filter((line) => /^\| M\d{2}-C\d-MANUAL \|/.test(line));
if (onlineDeliveryRows.length !== 36 || manualDeliveryRows.length !== 12) failures.push(`Teacher delivery map has ${onlineDeliveryRows.length} online and ${manualDeliveryRows.length} manual rows; expected 36/12.`);
if (studentOnlineRows.length !== 36 || studentManualRows.length !== 12) failures.push(`Student delivery map has ${studentOnlineRows.length} online and ${studentManualRows.length} manual rows; expected 36/12.`);
const studentDeliveryHeader = studentDelivery.split("\n").find((line) => line.startsWith("| Session ID |")) ?? "";
if (/Teacher key|Kunci guru/i.test(studentDeliveryHeader)) failures.push("Student-safe delivery map contains a teacher-key column.");
const generator = await hashFile("scripts/build-g04-student-html.mjs");
if (!generator.includes("G04-SESSION-STUDENT-DELIVERY-MAP.md") || generator.includes("G04-SESSION-DELIVERY-MAP.md")) failures.push("Student HTML generator is not isolated to the student-safe delivery map.");

let totals = { sessions: 0, online: 0, manual: 0 };
for (const code of chapterCodes) {
  const slug = code.toLowerCase();
  const base = `production/chapters/mathematics/sd/${slug}`;
  const metadataText = await hashFile(`${base}/chapter.json`);
  const metadata = JSON.parse(metadataText);
  const raw = await hashFile(`${base}/raw-materials.md`);
  const theme = await hashFile(`${base}/thematic-concept.md`);
  const references = await hashFile(`${base}/references.md`);
  const rawRows = parseCanonicalRows(raw);
  const themeRows = parseCanonicalRows(theme);
  const expected = expectedSessions[code];
  if (!rawRows || !themeRows) failures.push(`${code}: missing canonical session map in raw/theme.`);
  else {
    if (rawRows.length !== expected) failures.push(`${code}: raw-materials has ${rawRows.length} sessions; expected ${expected}.`);
    if (themeRows.length !== expected) failures.push(`${code}: thematic-concept has ${themeRows.length} sessions; expected ${expected}.`);
    if (JSON.stringify(rawRows) !== JSON.stringify(themeRows)) failures.push(`${code}: raw/theme session maps differ.`);
    totals.sessions += rawRows.length;
    totals.online += rawRows.filter((row) => row[1]?.startsWith("Online")).length;
    totals.manual += rawRows.filter((row) => row[1]?.startsWith("Manual")).length;
  }
  const expectedCycles = expected / 4;
  const allocation = metadata.sessionArchitecture ?? {};
  if (allocation.cycles !== expectedCycles || allocation.onlineSessions !== expectedCycles * 3 || allocation.manualSessions !== expectedCycles || allocation.totalSessions !== expected) failures.push(`${code}: chapter.json session allocation does not match ${expected} expected sessions.`);
  if (metadata.sourceOfTruth?.commit !== "cfd5aedd94476c491748a7e391342fe54757540e") warnings.push(`${code}: source-of-truth commit differs from the currently pinned G04 source baseline.`);
  if (!/repositori\.kemendikdasmen\.go\.id|kurikulum\.kemendikdasmen\.go\.id/.test(references)) warnings.push(`${code}: references.md does not visibly contain a recognized official Kemendikdasmen source URL; verify source evidence manually.`);
  if (metadata.academicReview?.status !== "APPROVED") warnings.push(`${code}: academic review is ${metadata.academicReview?.status ?? "MISSING"}.`);
  if (metadata.externalAudit?.status !== "PASS") warnings.push(`${code}: external audit is ${metadata.externalAudit?.status ?? "MISSING"}.`);
  if (metadata.ownerReview?.status !== "APPROVED") warnings.push(`${code}: owner review is ${metadata.ownerReview?.status ?? "MISSING"}.`);
  if (metadata.productionStatus === "APPROVED_FOR_FINAL_PRODUCTION" && (metadata.academicReview?.status !== "APPROVED" || metadata.externalAudit?.status !== "PASS" || metadata.ownerReview?.status !== "APPROVED")) failures.push(`${code}: final production status is set without all required approval records.`);
  const publicationDir = path.join(root, base, "outputs/youtube-publications");
  let publicationRecords = [];
  try { publicationRecords = (await readdir(publicationDir)).filter((name) => name.endsWith(".json")); } catch { publicationRecords = []; }
  const expectedOnline = expectedCycles * 3;
  if (publicationRecords.length < expectedOnline) warnings.push(`${code}: ${publicationRecords.length}/${expectedOnline} verified YouTube publication records exist; remaining sessions cannot be considered video-published.`);
  chapterEvidence.push({
    chapterCode: code,
    expectedSessions: expected,
    onlineSessions: expectedCycles * 3,
    manualSessions: expectedCycles,
    productionStatus: metadata.productionStatus ?? "MISSING",
    academicReview: metadata.academicReview?.status ?? "MISSING",
    externalAudit: metadata.externalAudit?.status ?? "MISSING",
    ownerReview: metadata.ownerReview?.status ?? "MISSING",
    publicationRecords: publicationRecords.length
  });
}
if (totals.sessions !== 48 || totals.online !== 36 || totals.manual !== 12) failures.push(`G04 raw/theme totals are ${totals.sessions}/${totals.online}/${totals.manual}; expected 48/36/12.`);

const report = {
  schemaVersion: "1.0.0",
  check: "g04-pilot-preflight",
  generatedAt: new Date().toISOString(),
  result: failures.length ? "FAIL" : "PASS_WITH_RELEASE_GATES_OPEN",
  scope: { chapters: 9, sessions: totals.sessions, online: totals.online, manual: totals.manual },
  chapterEvidence,
  sourceHashes,
  blockers: {
    sourceAndSessionStructure: failures,
    humanAcademicAndOwnerApprovals: warnings,
    teacherAnswerKeyExposure: "Teacher/QA answer keys remain in the public repository; student release is blocked until repository access or key storage is secured.",
    realMediaAndYouTube: "No media or YouTube publication is inferred from this preflight. Each session requires a real render, verified publication record and exact HTML binding."
  }
};
const outputArg = process.argv.indexOf("--output");
if (outputArg >= 0 && process.argv[outputArg + 1]) {
  const outputPath = path.resolve(process.argv[outputArg + 1]);
  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, JSON.stringify(report, null, 2) + "\n");
}
process.stdout.write(JSON.stringify(report, null, 2) + "\n");
if (failures.length) process.exit(1);
