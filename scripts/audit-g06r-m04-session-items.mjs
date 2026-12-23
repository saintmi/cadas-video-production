import fs from "node:fs";
import path from "node:path";

const chapter = "G06R-M04";
const sessions = ["M04-C1-O1", "M04-C1-O2", "M04-C1-O3"];
const expectedCounts = [10, 12, 8];
const count = expectedCounts.reduce((sum, value) => sum + value, 0);

function expand(token) {
  const range = token.match(/^G06R-M04-Q([0-9]{3})[–-]Q?([0-9]{3})$/);
  const single = token.match(/^G06R-M04-Q([0-9]{3})$/);
  if (range) {
    const start = Number(range[1]);
    const end = Number(range[2]);
    if (end < start) throw new Error("Reversed range " + token);
    return Array.from({ length: end - start + 1 }, (_, i) =>
      chapter + "-Q" + String(start + i).padStart(3, "0"));
  }
  if (single) return [chapter + "-Q" + single[1]];
  throw new Error("Invalid item token " + token);
}

const file = path.resolve("production/chapters/mathematics/sd/g06r-m04/raw-materials.md");
const source = fs.readFileSync(file, "utf8");
const rows = [...source.matchAll(/^\|\s*(G06R-M04-Q[0-9]{3})\s*\|([^|]*)\|([^|]*)\|([^|]*)\|\s*$/gm)];
const ids = rows.map(row => row[1]);
const expectedIds = Array.from({ length: count }, (_, i) =>
  chapter + "-Q" + String(i + 1).padStart(3, "0"));
if (JSON.stringify(ids) !== JSON.stringify(expectedIds)) {
  throw new Error("Bank must contain contiguous Q001–Q030; found " + ids.length);
}
if (rows.some(row => !row[2].trim() || !row[3].trim() || !row[4].trim())) {
  throw new Error("Empty prompt, answer or validator.");
}
const marker = source.indexOf("Pemetaan kandidat item ke sesi online");
if (marker < 0) throw new Error("Session map missing.");
const found = [];
const assigned = new Map();
for (const line of source.slice(marker).split(/\r?\n/).slice(0, 12)) {
  const cells = line.split("|").slice(1, -1).map(value => value.trim());
  if (cells.length !== 3 || !sessions.includes(cells[0])) continue;
  const session = cells[0];
  const mapped = cells[1].split(",").map(value => value.trim()).filter(Boolean).flatMap(expand);
  const expected = expectedCounts[sessions.indexOf(session)];
  if (mapped.length !== expected || Number(cells[2]) !== expected) {
    throw new Error(session + ": expected " + expected + " mapped items.");
  }
  if (found.includes(session)) throw new Error("Duplicate session " + session);
  found.push(session);
  for (const id of mapped) {
    if (!ids.includes(id)) throw new Error("Unknown item " + id);
    if (assigned.has(id)) throw new Error("Duplicate assignment " + id);
    assigned.set(id, session);
  }
}
if (found.length !== sessions.length || assigned.size !== count ||
    expectedIds.some(id => !assigned.has(id))) {
  throw new Error("Incomplete session coverage: " + assigned.size + "/" + count);
}
process.stdout.write(JSON.stringify({
  status: "PASS_CANDIDATE_SESSION_MAP",
  chapter,
  items: count,
  sessionCounts: Object.fromEntries(sessions.map((session, i) => [session, expectedCounts[i]])),
  uniqueAssignments: true,
  academicStatus: "DRAFT_REVIEW_REQUIRED"
}, null, 2) + "\n");
