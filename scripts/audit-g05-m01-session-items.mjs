import fs from "node:fs";
import path from "node:path";

const sourcePath = path.resolve("production/chapters/mathematics/sd/g05-m01/raw-materials.md");
const source = fs.readFileSync(sourcePath, "utf8");
const questionIds = [...source.matchAll(/^\|\s*(G05-M01-Q\d{3})\s*\|([^|]*)\|([^|]*)\|([^|]*)\|\s*$/gm)]
  .map((match) => ({ id: match[1], prompt: match[2].trim(), answer: match[3].trim(), validator: match[4].trim() }));
const expectedIds = Array.from({ length: 32 }, (_, index) => "G05-M01-Q" + String(index + 1).padStart(3, "0"));
const actualIds = questionIds.map((item) => item.id);
if (JSON.stringify(actualIds) !== JSON.stringify(expectedIds)) {
  throw new Error("G05-M01 question bank must contain exactly Q001–Q032 in canonical order.");
}
if (questionIds.some((item) => !item.prompt || !item.answer || !item.validator)) {
  throw new Error("Every G05-M01 question must have a prompt, reference answer and validator.");
}

const marker = "### Pemetaan item kanonis ke sesi online";
const start = source.indexOf(marker);
if (start < 0) throw new Error("Explicit G05-M01 session item map is missing.");
const section = source.slice(start).split(/\r?\n/).slice(0, 12);
const rows = section.filter((line) => /^\|\s*M01-C1-O[123]\s*\|/.test(line));
const expectedCounts = { "M01-C1-O1": 10, "M01-C1-O2": 12, "M01-C1-O3": 10 };
const mapped = new Map();
for (const row of rows) {
  const cells = row.split("|").slice(1, -1).map((cell) => cell.trim());
  const sessionId = cells[0];
  const expression = cells[1];
  const count = Number(cells[2]);
  const ids = [];
  for (const token of expression.split(",").map((part) => part.trim())) {
    const range = token.match(/^G05-M01-Q(\d{3})[–-]Q?(\d{3})$/);
    const single = token.match(/^G05-M01-Q(\d{3})$/);
    if (range) {
      const first = Number(range[1]);
      const last = Number(range[2]);
      if (last < first) throw new Error("Invalid reversed item range: " + token);
      for (let n = first; n <= last; n++) ids.push("G05-M01-Q" + String(n).padStart(3, "0"));
    } else if (single) {
      ids.push("G05-M01-Q" + single[1]);
    } else {
      throw new Error("Invalid item mapping token for " + sessionId + ": " + token);
    }
  }
  if (ids.length !== count || count !== expectedCounts[sessionId]) {
    throw new Error(sessionId + " maps " + ids.length + " items; expected " + expectedCounts[sessionId] + ".");
  }
  if (new Set(ids).size !== ids.length) throw new Error(sessionId + " contains duplicate item IDs.");
  for (const id of ids) {
    if (!actualIds.includes(id)) throw new Error(sessionId + " references missing item " + id + ".");
    if (mapped.has(id)) throw new Error(id + " is assigned to more than one online session.");
    mapped.set(id, sessionId);
  }
}
if (rows.length !== 3 || mapped.size !== 32) {
  throw new Error("G05-M01 must map all 32 unique candidate items across exactly three online sessions.");
}
process.stdout.write(JSON.stringify({
  status: "PASS_CANDIDATE_SESSION_ITEM_MAP",
  chapterCode: "G05-M01",
  questionCount: questionIds.length,
  sessions: Object.fromEntries(Object.entries(expectedCounts)),
  mappedItems: mapped.size,
  releaseStatus: "DRAFT_ACADEMIC_REVIEW_REQUIRED",
}, null, 2) + "\n");
