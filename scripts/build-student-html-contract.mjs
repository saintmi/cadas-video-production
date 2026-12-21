import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const COMPILER_VERSION = "1.0.0";
const ID_PATTERN = /^[A-Z0-9][A-Z0-9-]{2,79}$/;
const sha256 = (value) => createHash("sha256").update(value).digest("hex");
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
}[char]));

function assertExactKeys(value, allowed, label) {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new Error(label + " must be an object");
  }
  const unknown = Object.keys(value).filter((key) => !allowed.includes(key));
  if (unknown.length) throw new Error(label + " contains unsupported fields: " + unknown.join(", "));
}

function requiredText(value, label, max = 12000) {
  if (typeof value !== "string" || !value.trim() || value.length > max) {
    throw new Error(label + " must be a non-empty string within " + max + " characters");
  }
  return value.trim();
}

function validateContract(input) {
  assertExactKeys(input, ["schemaVersion", "chapterCode", "title", "sourceRevision", "competencyCode", "sessions"], "contract");
  if (input.schemaVersion !== "cadas.student-html.v1") throw new Error("Unsupported schemaVersion");
  const chapterCode = requiredText(input.chapterCode, "chapterCode", 32).toUpperCase();
  if (!/^(G0[4-9]|G1[0-2])-M\d{2}$/.test(chapterCode)) throw new Error("Invalid chapterCode");
  const title = requiredText(input.title, "title", 200);
  const sourceRevision = requiredText(input.sourceRevision, "sourceRevision", 200);
  const competencyCode = input.competencyCode === undefined
    ? "MAT-" + chapterCode + "-CORE"
    : requiredText(input.competencyCode, "competencyCode", 120);
  if (!Array.isArray(input.sessions) || input.sessions.length < 1 || input.sessions.length > 100) {
    throw new Error("sessions must contain between 1 and 100 entries");
  }
  const seen = new Set();
  const sessions = input.sessions.map((session, index) => {
    assertExactKeys(session, ["sessionId", "sessionType", "objective", "lessonSections", "tasks"], "sessions[" + index + "]");
    const sessionId = requiredText(session.sessionId, "sessionId", 80);
    if (!ID_PATTERN.test(sessionId) || seen.has(sessionId)) throw new Error("Invalid or duplicate sessionId: " + sessionId);
    seen.add(sessionId);
    const sessionType = requiredText(session.sessionType, "sessionType", 40);
    const objective = requiredText(session.objective, "objective", 1000);
    if (!Array.isArray(session.lessonSections) || session.lessonSections.length < 1 || session.lessonSections.length > 30) {
      throw new Error(sessionId + ": lessonSections must contain 1–30 sections");
    }
    const lessonSections = session.lessonSections.map((section, sectionIndex) => {
      assertExactKeys(section, ["heading", "body"], sessionId + ".lessonSections[" + sectionIndex + "]");
      return {
        heading: requiredText(section.heading, "lesson heading", 200),
        body: requiredText(section.body, "lesson body", 12000),
      };
    });
    assertExactKeys(session.tasks, ["guided", "independent", "transfer"], sessionId + ".tasks");
    const tasks = {};
    for (const key of ["guided", "independent", "transfer"]) {
      assertExactKeys(session.tasks[key], ["prompt", "responseLabel"], sessionId + ".tasks." + key);
      tasks[key] = {
        prompt: requiredText(session.tasks[key].prompt, key + " prompt", 2000),
        responseLabel: requiredText(session.tasks[key].responseLabel, key + " responseLabel", 200),
      };
    }
    return { sessionId, sessionType, objective, lessonSections, tasks };
  });
  return { schemaVersion: input.schemaVersion, chapterCode, title, sourceRevision, competencyCode, sessions };
}

const playerBridgeScript = String.raw`(() => {
  const taskToQuestion = { guided: "QREG1", independent: "QREG2", transfer: "QREG3" };
  let trustedParentOrigin = null;
  let checkpointTimer = null;
  let initialized = false;
  const submittedQuestionIds = new Set();
  const status = document.getElementById("cadas-player-status");
  const finish = document.getElementById("cadas-finish");
  const readDrafts = () => {
    const drafts = {};
    for (const [task, questionId] of Object.entries(taskToQuestion)) {
      const field = document.querySelector('textarea[name="' + task + '"]');
      if (field) drafts[questionId] = { text: field.value };
    }
    return drafts;
  };
  const send = (message) => {
    if (trustedParentOrigin) window.parent.postMessage(message, trustedParentOrigin);
  };
  const applyDrafts = (drafts) => {
    if (!drafts || typeof drafts !== "object") return;
    for (const [task, questionId] of Object.entries(taskToQuestion)) {
      const field = document.querySelector('textarea[name="' + task + '"]');
      const draft = drafts[questionId];
      if (field && draft && typeof draft.text === "string") field.value = draft.text;
    }
  };
  window.addEventListener("message", (event) => {
    if (event.source !== window.parent || !event.origin || event.origin === "null") return;
    const message = event.data;
    if (!message || typeof message !== "object") return;
    if (message.type === "CADAS_INIT") {
      trustedParentOrigin = event.origin;
      initialized = true;
      applyDrafts(message.resumeState && message.resumeState.drafts);
      const answers = message.resumeState && Array.isArray(message.resumeState.answers) ? message.resumeState.answers : [];
      for (const answer of answers) {
        if (answer && typeof answer.question_id === "string") {
          submittedQuestionIds.add(answer.question_id);
          const task = Object.keys(taskToQuestion).find(key => taskToQuestion[key] === answer.question_id);
          const field = task ? document.querySelector('textarea[name="' + task + '"]') : null;
          if (field && answer.response && typeof answer.response.text === "string") field.value = answer.response.text;
        }
      }
      if (finish && Object.values(taskToQuestion).every(questionId => submittedQuestionIds.has(questionId))) finish.disabled = true;
      if (status) status.textContent = "Materi terhubung. Progres tersimpan otomatis.";
      return;
    }
    if (event.origin !== trustedParentOrigin) return;
    if (message.type === "CADAS_DRAFTS_SYNC") {
      applyDrafts(message.drafts);
    } else if (message.type === "CADAS_ASSESSMENT_RESULT") {
      if (typeof message.questionId === "string") submittedQuestionIds.add(message.questionId);
      if (status) status.textContent = "Jawaban diterima. Menunggu pemeriksaan guru.";
      if (finish && Object.values(taskToQuestion).every(questionId => submittedQuestionIds.has(questionId))) finish.disabled = true;
    }
  });
  const viewedQuestions = new Set<string>();
  const sendQuestionViewed = (field: HTMLTextAreaElement) => {
    if (!initialized) return;
    const questionId = taskToQuestion[field.name];
    if (typeof questionId !== "string" || viewedQuestions.has(questionId)) return;
    viewedQuestions.add(questionId);
    send({
      type: "CADAS_EVENT",
      eventType: "question.viewed",
      payload: { questionId },
    });
  };
  for (const field of document.querySelectorAll("textarea[name]")) {
    field.addEventListener("focusin", () => sendQuestionViewed(field));
    field.addEventListener("click", () => sendQuestionViewed(field));
    field.addEventListener("input", () => {
      if (!initialized) return;
      if (checkpointTimer) clearTimeout(checkpointTimer);
      checkpointTimer = setTimeout(() => {
        send({ type: "CADAS_CHECKPOINT", drafts: readDrafts() });
        if (status) status.textContent = "Menyimpan progres…";
      }, 350);
    });
  }
  if (finish) finish.addEventListener("click", () => {
    if (!initialized || finish.disabled) return;
    if (checkpointTimer) clearTimeout(checkpointTimer);
    const drafts = readDrafts();
    send({ type: "CADAS_CHECKPOINT", drafts });
    for (const [task, questionId] of Object.entries(taskToQuestion)) {
      if (!submittedQuestionIds.has(questionId)) {
        send({ type: "CADAS_SUBMISSION", questionId, response: { text: drafts[questionId].text } });
        submittedQuestionIds.add(questionId);
      }
    }
    finish.disabled = true;
    if (status) status.textContent = "Jawaban dikirim untuk pemeriksaan guru.";
  });
})();`;
function renderSession(chapter, session) {
  const canonicalManifest = {
    schemaVersion: "1.0",
    packageCode: "CADAS-" + chapter.chapterCode + "-" + session.sessionId,
    version: "1.0.0",
    packageType: "core_learning",
    competencies: [chapter.competencyCode],
    questions: [
      { id: "QREG1", responseType: "long_text", prompt: session.tasks.guided.prompt },
      { id: "QREG2", responseType: "long_text", prompt: session.tasks.independent.prompt },
      { id: "QREG3", responseType: "long_text", prompt: session.tasks.transfer.prompt },
    ],
  };
  const manifestJson = JSON.stringify(canonicalManifest).replace(/</g, "\\u003c");
  const sections = session.lessonSections.map((section) =>
    '<section><h2>' + escapeHtml(section.heading) + '</h2><p>' + escapeHtml(section.body).replace(/\n/g, "<br>") + "</p></section>"
  ).join("\n");
  const task = (key, title) => '<section class="task"><h2>' + title + '</h2><p>' +
    escapeHtml(session.tasks[key].prompt) + '</p><label>' + escapeHtml(session.tasks[key].responseLabel) +
    '<textarea name="' + key + '" rows="4" maxlength="4000"></textarea></label></section>';
  return '<!doctype html>\n<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<meta name="cadas-chapter-code" content="' + escapeHtml(chapter.chapterCode) + '">' +
    '<meta name="cadas-session-id" content="' + escapeHtml(session.sessionId) + '">' +
    '<title>' + escapeHtml(chapter.title) + ' — ' + escapeHtml(session.sessionId) + '</title>' +
    '<style>body{font:16px/1.6 system-ui,sans-serif;max-width:860px;margin:2rem auto;padding:0 1rem;color:#18212b}section{margin:1.5rem 0;padding:1rem;border:1px solid #d8dee6;border-radius:12px}textarea{display:block;width:100%;box-sizing:border-box;margin-top:.5rem;padding:.7rem}</style>' +
    '</head><body><header><p>' + escapeHtml(chapter.chapterCode) + ' · ' + escapeHtml(session.sessionType) +
    '</p><h1>' + escapeHtml(chapter.title) + '</h1><h2>' + escapeHtml(session.sessionId) + '</h2><p>' +
    escapeHtml(session.objective) + '</p></header>' + sections + task("guided", "Latihan terbimbing") +
    task("independent", "Latihan mandiri") + task("transfer", "Tantangan transfer") +
    '<section class="player-controls"><p id="cadas-player-status" role="status" aria-live="polite">Menunggu koneksi ke CADAS…</p>' +
    '<button id="cadas-finish" type="button">Kirim jawaban untuk review guru</button></section>' +
    '<script id="cadas-manifest" type="application/cadas+json">' + manifestJson + '</script>' +
    '<script>' + playerBridgeScript + '</script></body></html>\n';
}

export function compileStudentHtmlContract(input, outputDir) {
  const contract = validateContract(input);
  const sourceCanonical = JSON.stringify(contract);
  const sourceSha256 = sha256(sourceCanonical);
  const sessionsDir = path.join(outputDir, "sessions");
  fs.mkdirSync(sessionsDir, { recursive: true });
  const entries = [];
  for (const session of contract.sessions) {
    const html = renderSession(contract, session);
    const contentSha256 = sha256(html);
    const fileName = session.sessionId + ".html";
    fs.writeFileSync(path.join(sessionsDir, fileName), html, "utf8");
    entries.push({ sessionId: session.sessionId, file: "sessions/" + fileName, contentSha256 });
  }
  const manifest = {
    schemaVersion: "cadas.student-html-manifest.v1",
    compilerVersion: COMPILER_VERSION,
    chapterCode: contract.chapterCode,
    title: contract.title,
    sourceRevision: contract.sourceRevision,
    sourceSha256,
    count: entries.length,
    sessions: entries,
  };
  fs.writeFileSync(path.join(outputDir, "session-index.json"), JSON.stringify(manifest, null, 2) + "\n", "utf8");
  return manifest;
}

function parseArgs(args) {
  const values = {};
  for (const arg of args) {
    const match = /^--(input|out)=(.+)$/.exec(arg);
    if (!match) throw new Error("Usage: node scripts/build-student-html-contract.mjs --input=contract.json --out=output-directory");
    values[match[1]] = match[2];
  }
  if (!values.input || !values.out) throw new Error("Both --input and --out are required");
  return values;
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))) {
  try {
    const args = parseArgs(process.argv.slice(2));
    const input = JSON.parse(fs.readFileSync(args.input, "utf8"));
    const manifest = compileStudentHtmlContract(input, args.out);
    process.stdout.write(JSON.stringify({ status: "PASS", ...manifest }, null, 2) + "\n");
  } catch (error) {
    process.stderr.write(String(error?.stack ?? error) + "\n");
    process.exitCode = 1;
  }
}
