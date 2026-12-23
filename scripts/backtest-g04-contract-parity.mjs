import { createHash } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { compileStudentHtmlContract } from "./build-student-html-contract.mjs";

const root = path.resolve("production/chapters/mathematics/sd");
const sharedTeacherMarkers = /(?:jawaban acuan|kunci guru|rubrik guru|validator guru)/i;
const sha256 = (value) => createHash("sha256").update(value).digest("hex");
const decodeHtml = (value) => value
  .replace(/&amp;/g, "&")
  .replace(/&lt;/g, "<")
  .replace(/&gt;/g, ">")
  .replace(/&quot;/g, '"')
  .replace(/&#39;/g, "'");

function capture(html, pattern, label, sessionId) {
  const match = html.match(pattern);
  if (!match?.[1]?.trim()) throw new Error(sessionId + ": missing " + label + " in established G04 HTML");
  return decodeHtml(match[1].trim());
}

function canonicalOnlineIds(raw) {
  const marker = "## Canonical session map — authoritative 48-session allocation";
  const start = raw.indexOf(marker);
  if (start < 0) throw new Error("G04 canonical session map is missing");
  return raw.slice(start + marker.length).split(/\r?\n/)
    .filter((line) => /^\| M\d{2}-C\d-O[123] \|/.test(line))
    .map((line) => line.split("|")[1].trim());
}

const chapters = Array.from({ length: 9 }, (_, index) => "G04-M" + String(index + 1).padStart(2, "0"));
const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "cadas-g04-contract-parity-"));
const evidence = [];

try {
  for (const chapterCode of chapters) {
    const chapterDir = path.join(root, chapterCode.toLowerCase());
    const metadata = JSON.parse(fs.readFileSync(path.join(chapterDir, "chapter.json"), "utf8"));
    const raw = fs.readFileSync(path.join(chapterDir, "raw-materials.md"), "utf8");
    const theme = fs.readFileSync(path.join(chapterDir, "thematic-concept.md"), "utf8");
    const outputDir = path.join(chapterDir, "outputs/student-html");
    const indexPath = path.join(outputDir, "session-index.json");
    if (!fs.existsSync(indexPath)) throw new Error(chapterCode + ": established G04 session-index.json is missing");
    const index = JSON.parse(fs.readFileSync(indexPath, "utf8"));
    const expectedIds = canonicalOnlineIds(raw);
    const actualIds = (index.sessions ?? []).map((entry) => entry.sessionId);
    if (index.chapterCode !== chapterCode || index.count !== expectedIds.length ||
        JSON.stringify(actualIds) !== JSON.stringify(expectedIds)) {
      throw new Error(chapterCode + ": established G04 session inventory differs from canonical online allocation");
    }

    const sessions = [];
    for (const entry of index.sessions) {
      const htmlPath = path.join(outputDir, entry.path);
      const html = fs.readFileSync(htmlPath, "utf8");
      if (!html.includes('name="cadas-session-id" content="' + entry.sessionId + '"')) {
        throw new Error(entry.sessionId + ": established HTML identity meta is missing");
      }
      const article = html.match(/<article class="session" data-session="([^"]+)">([\s\S]*?)<\/article>/);
      if (!article || article[1] !== entry.sessionId) throw new Error(entry.sessionId + ": session article identity mismatch");
      if (sharedTeacherMarkers.test(html)) throw new Error(entry.sessionId + ": teacher-only marker detected in established student HTML");

      const objective = capture(article[2], /<p><strong>Tujuan belajar:<\/strong>\s*([\s\S]*?)<\/p>/, "objective", entry.sessionId);
      const lesson = capture(html, /<pre class="material">([\s\S]*?)<\/pre>/, "student lesson material", entry.sessionId);
      const guided = capture(article[2], /<div class="stage"><h3>Latihan terbimbing<\/h3><p>([\s\S]*?)<\/p>/, "guided prompt", entry.sessionId);
      const independent = capture(article[2], /<div class="stage"><h3>Latihan mandiri[^<]*<\/h3><p>([\s\S]*?)<\/p>/, "independent prompt", entry.sessionId);
      const transfer = capture(article[2], /<div class="stage"><h3>Tantangan transfer[^<]*<\/h3><p>([\s\S]*?)<\/p>/, "transfer prompt", entry.sessionId);
      sessions.push({
        sessionId: entry.sessionId,
        sessionType: "Online",
        objective,
        lessonSections: [{ heading: "Materi inti", body: lesson }],
        tasks: {
          guided: { prompt: guided, responseLabel: "Jawaban dan langkah berpikirmu" },
          independent: { prompt: independent, responseLabel: "Jawaban dan cara kerja" },
          transfer: { prompt: transfer, responseLabel: "Jawaban, alasan, dan satuan bila diperlukan" },
        },
      });
    }

    const sourceRevision = "raw-materials+theme:sha256:" + sha256(raw + "\n" + theme);
    const contract = {
      schemaVersion: "cadas.student-html.v1",
      chapterCode,
      title: metadata.canonicalTitle,
      sourceRevision,
      sessions,
    };
    const compiledDir = path.join(scratch, chapterCode);
    const manifest = compileStudentHtmlContract(contract, compiledDir);
    const compiledIds = manifest.sessions.map((entry) => entry.sessionId);
    if (manifest.count !== expectedIds.length || JSON.stringify(compiledIds) !== JSON.stringify(expectedIds)) {
      throw new Error(chapterCode + ": chapter-neutral compiler changed canonical G04 session inventory");
    }

    for (let i = 0; i < manifest.sessions.length; i++) {
      const entry = manifest.sessions[i];
      const compiledHtml = fs.readFileSync(path.join(compiledDir, entry.file), "utf8");
      const source = sessions[i];
      for (const value of [source.objective, source.tasks.guided.prompt, source.tasks.independent.prompt, source.tasks.transfer.prompt]) {
        const escaped = value.replace(/[&<>"']/g, (char) => ({
          "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
        })[char]);
        if (!compiledHtml.includes(escaped)) throw new Error(entry.sessionId + ": compiler lost a source objective/task prompt");
      }
      if (sharedTeacherMarkers.test(compiledHtml)) throw new Error(entry.sessionId + ": teacher-only marker entered generic student HTML");
    }
    evidence.push({ chapterCode, sessionCount: manifest.count, sessionIds: compiledIds, sourceSha256: manifest.sourceSha256 });
  }
  const total = evidence.reduce((sum, item) => sum + item.sessionCount, 0);
  if (total !== 36) throw new Error("Expected 36 canonical G04 online sessions, compiled " + total);
  process.stdout.write(JSON.stringify({
    status: "PASS_G04_SEMANTIC_CONTRACT_PARITY",
    canonicalOnlineSessions: total,
    chapters: evidence,
    boundary: "Semantic content/inventory parity only; the established G04 player remains the production release builder.",
  }, null, 2) + "\n");
} finally {
  fs.rmSync(scratch, { recursive: true, force: true });
}
