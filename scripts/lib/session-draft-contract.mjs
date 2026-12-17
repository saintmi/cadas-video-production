const STUDENT_KEYS = ["schemaVersion", "chapterCode", "sessionId", "title", "learningObjective", "prerequisites", "segments", "practice", "sourceAlignment"];
const SEGMENT_KEYS = ["segmentId", "type", "durationMinutes", "narration", "studentText", "visualDescription"];
const PRACTICE_KEYS = ["guided", "independent", "transfer"];
const ITEM_KEYS = ["itemId", "prompt", "responseType", "hintLadder", "feedback"];
const PRIVATE_KEYS = ["schemaVersion", "chapterCode", "sessionId", "items"];
const PRIVATE_ITEM_KEYS = ["itemId", "expectedAnswer", "acceptedAlternatives", "rubric"];
const ALIGNMENT_KEYS = ["claim", "sourceFile", "section"];
const ALLOWED_SOURCES = new Set([
  "raw-materials.md",
  "thematic-concept.md",
  "references.md",
  "grade-4-9-session-planning.md",
  "G04-SESSION-STUDENT-DELIVERY-MAP.md"
]);
const REQUIRED_O1_SEGMENTS = new Set([
  "concept_explanation", "worked_example", "guided_practice", "independent_practice", "transfer"
]);
const ITEM_ID = /^[A-Z0-9][A-Z0-9._-]{2,100}$/;

function fail(message) {
  const error = new Error(message);
  error.code = "SESSION_DRAFT_SCHEMA_INVALID";
  throw error;
}
function exactKeys(value, allowed, label) {
  if (!value || typeof value !== "object" || Array.isArray(value)) fail(label + " must be an object.");
  const actual = Object.keys(value).sort();
  const expected = [...allowed].sort();
  if (actual.length !== expected.length || actual.some((key, index) => key !== expected[index])) {
    fail(label + " has missing or unexpected fields.");
  }
}
function nonEmpty(value, label, max = 12000) {
  if (typeof value !== "string" || !value.trim() || value.length > max) fail(label + " must be a non-empty string within the length limit.");
  if (/<\/?(?:script|iframe|object|embed|html|body)\b|javascript:/i.test(value)) fail(label + " contains executable or embedded markup.");
}
function stringArray(value, label, min = 1, max = 30) {
  if (!Array.isArray(value) || value.length < min || value.length > max) fail(label + " has an invalid item count.");
  value.forEach((item, index) => nonEmpty(item, label + "[" + index + "]", 1000));
}
function assertNoPrivateFields(value, path = "studentLesson") {
  if (!value || typeof value !== "object") return;
  for (const [key, child] of Object.entries(value)) {
    if (/^(answerKey|correctAnswer|expectedAnswer|acceptedAlternatives|rubric|teacherOnly|privateAssessment|solutionKey)$/i.test(key)) {
      fail(path + " contains a teacher-private field: " + key);
    }
    assertNoPrivateFields(child, path + "." + key);
  }
}

export function validateSessionDraft(data, { chapterCode, sessionId } = {}) {
  if (!/^G04-M0[1-9]$/.test(chapterCode ?? "")) fail("Pilot only accepts canonical G04 chapter codes.");
  if (!/^M\d{2}-C\d-O[123]$/.test(sessionId ?? "")) fail("A canonical online session ID is required.");
  if (!data || typeof data !== "object" || Array.isArray(data)) fail("Model response must be an object.");
  exactKeys(data, ["schemaVersion", "studentLesson", "privateAssessment"], "response");
  if (data.schemaVersion !== "1.0.0") fail("Unsupported response schema version.");
  const student = data.studentLesson;
  exactKeys(student, STUDENT_KEYS, "studentLesson");
  if (student.schemaVersion !== "1.0.0" || student.chapterCode !== chapterCode || student.sessionId !== sessionId) {
    fail("Student lesson identity does not match the requested chapter/session.");
  }
  nonEmpty(student.title, "studentLesson.title", 180);
  nonEmpty(student.learningObjective, "studentLesson.learningObjective", 1200);
  stringArray(student.prerequisites, "studentLesson.prerequisites", 1, 12);
  if (!Array.isArray(student.segments) || student.segments.length < 5 || student.segments.length > 16) fail("studentLesson.segments must contain 5–16 instructional segments.");
  const segmentIds = new Set();
  const segmentTypes = new Set();
  let totalMinutes = 0;
  for (const [index, segment] of student.segments.entries()) {
    exactKeys(segment, SEGMENT_KEYS, "studentLesson.segments[" + index + "]");
    if (!/^[A-Z0-9._-]{3,100}$/.test(segment.segmentId) || segmentIds.has(segment.segmentId)) fail("Segment IDs must be valid and unique.");
    segmentIds.add(segment.segmentId);
    if (!["hook", "objective", "concept_explanation", "worked_example", "guided_practice", "independent_practice", "transfer", "reflection"].includes(segment.type)) fail("Unsupported instructional segment type.");
    segmentTypes.add(segment.type);
    if (!Number.isInteger(segment.durationMinutes) || segment.durationMinutes < 1 || segment.durationMinutes > 20) fail("Segment duration must be 1–20 whole minutes.");
    totalMinutes += segment.durationMinutes;
    nonEmpty(segment.narration, "segment.narration", 5000);
    nonEmpty(segment.studentText, "segment.studentText", 5000);
    nonEmpty(segment.visualDescription, "segment.visualDescription", 2000);
  }
  if (totalMinutes > 60) fail("A single online lesson must not exceed 60 minutes.");
  if (sessionId.endsWith("-O1")) {
    for (const type of REQUIRED_O1_SEGMENTS) if (!segmentTypes.has(type)) fail("O1 must include " + type + ".");
  }
  exactKeys(student.practice, PRACTICE_KEYS, "studentLesson.practice");
  const publicItemIds = new Set();
  for (const group of PRACTICE_KEYS) {
    const items = student.practice[group];
    if (!Array.isArray(items) || items.length < 1 || items.length > 12) fail("practice." + group + " must contain 1–12 items.");
    for (const [index, item] of items.entries()) {
      exactKeys(item, ITEM_KEYS, "practice." + group + "[" + index + "]");
      if (!ITEM_ID.test(item.itemId) || publicItemIds.has(item.itemId)) fail("Practice item IDs must be valid and unique.");
      publicItemIds.add(item.itemId);
      nonEmpty(item.prompt, "practice item prompt", 3000);
      if (!["numeric", "short_text", "ordered_steps", "multiple_choice", "constructed_response"].includes(item.responseType)) fail("Unsupported practice response type.");
      if (!Array.isArray(item.hintLadder) || item.hintLadder.length !== 3) fail("Every practice item must have exactly three hints.");
      item.hintLadder.forEach((hint, hintIndex) => nonEmpty(hint, "hintLadder[" + hintIndex + "]", 1000));
      nonEmpty(item.feedback, "practice item feedback", 1500);
    }
  }
  if (!Array.isArray(student.sourceAlignment) || student.sourceAlignment.length < 3 || student.sourceAlignment.length > 20) fail("sourceAlignment must contain 3–20 evidence links.");
  for (const [index, alignment] of student.sourceAlignment.entries()) {
    exactKeys(alignment, ALIGNMENT_KEYS, "sourceAlignment[" + index + "]");
    nonEmpty(alignment.claim, "sourceAlignment.claim", 1000);
    nonEmpty(alignment.section, "sourceAlignment.section", 300);
    if (!ALLOWED_SOURCES.has(alignment.sourceFile)) fail("sourceAlignment references an unapproved source file.");
  }
  assertNoPrivateFields(student);
  const privatePayload = data.privateAssessment;
  exactKeys(privatePayload, PRIVATE_KEYS, "privateAssessment");
  if (privatePayload.schemaVersion !== "1.0.0" || privatePayload.chapterCode !== chapterCode || privatePayload.sessionId !== sessionId) {
    fail("Private assessment identity does not match the requested chapter/session.");
  }
  if (!Array.isArray(privatePayload.items) || privatePayload.items.length < 1 || privatePayload.items.length > 36) fail("privateAssessment.items must contain 1–36 items.");
  const privateIds = new Set();
  for (const [index, item] of privatePayload.items.entries()) {
    exactKeys(item, PRIVATE_ITEM_KEYS, "privateAssessment.items[" + index + "]");
    if (!ITEM_ID.test(item.itemId) || privateIds.has(item.itemId) || !publicItemIds.has(item.itemId)) fail("Private assessment IDs must uniquely match a student practice item.");
    privateIds.add(item.itemId);
    nonEmpty(item.expectedAnswer, "privateAssessment.expectedAnswer", 3000);
    if (!Array.isArray(item.acceptedAlternatives) || item.acceptedAlternatives.length > 12) fail("acceptedAlternatives must be an array of at most 12 strings.");
    item.acceptedAlternatives.forEach((answer, answerIndex) => nonEmpty(answer, "acceptedAlternatives[" + answerIndex + "]", 1000));
    nonEmpty(item.rubric, "privateAssessment.rubric", 2000);
  }
  if (privateIds.size !== publicItemIds.size) fail("Every student practice item must have a matching private assessment record.");
  return {
    chapterCode,
    sessionId,
    segmentCount: student.segments.length,
    practiceItemCount: publicItemIds.size,
    privateAssessmentItemCount: privatePayload.items.length,
    estimatedDurationMinutes: totalMinutes
  };
}
