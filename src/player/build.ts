import { createReadStream } from "node:fs";
import { copyFile, mkdir, readFile, stat, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";
import { productionManifestSchema } from "../domain/manifest.js";

export type PlayerPackageOptions = {
  manifest: unknown;
  videoPath: string;
  outputDir: string;
  parentOrigin?: string;
};
export type PlayerPackageResult = { outputDir: string; videoSha256: string; checkpointCount: number; durationMs: number };

const indexHtml = "<!doctype html>\n<html lang=\"id\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n  <meta name=\"referrer\" content=\"no-referrer\">\n  <title>CADAS Video Player</title>\n  <link rel=\"stylesheet\" href=\"./player.css\">\n</head>\n<body>\n  <main class=\"shell\">\n    <header><span class=\"brand\">CADAS VIDEO</span><span id=\"progress-label\">Belum dimulai</span></header>\n    <h1 id=\"lesson-title\">Video pembelajaran</h1>\n    <section id=\"identity-panel\" class=\"panel\">\n      <h2>Identitas siswa</h2>\n      <label>Nama<input id=\"student-name\" maxlength=\"100\" autocomplete=\"name\" required></label>\n      <label>Kelas<input id=\"student-class\" maxlength=\"60\" required></label>\n      <button id=\"start-button\">Mulai belajar</button>\n      <p class=\"hint\">Kemajuan dan jawaban checkpoint disimpan pada perangkat ini.</p>\n    </section>\n    <section id=\"player-panel\" hidden>\n      <video id=\"lesson-video\" controls playsinline preload=\"metadata\"></video>\n      <div class=\"progress\"><span id=\"progress-bar\"></span></div>\n      <p id=\"progress-detail\" class=\"hint\"></p>\n      <section id=\"checkpoint-panel\" class=\"panel checkpoint\" hidden>\n        <span class=\"eyebrow\">CHECKPOINT PEMAHAMAN</span>\n        <h2 id=\"checkpoint-prompt\"></h2>\n        <label>Jawabanmu<textarea id=\"checkpoint-answer\" rows=\"4\" maxlength=\"500\"></textarea></label>\n        <p id=\"checkpoint-error\" class=\"error\" role=\"alert\"></p>\n        <button id=\"submit-answer\">Kirim jawaban dan lanjutkan</button>\n        <p class=\"hint\">Video dijeda sampai jawaban diisi. Jawaban benar tidak ditampilkan di paket ini.</p>\n      </section>\n      <div class=\"actions\"><button id=\"reset-button\" class=\"secondary\">Reset progres siswa ini</button></div>\n    </section>\n    <p id=\"status\" class=\"status\" role=\"status\"></p>\n  </main>\n  <script src=\"./player-data.js\" defer></script>\n  <script src=\"./player.js\" defer></script>\n</body>\n</html>\n";
const playerCss = ":root{font-family:system-ui,-apple-system,Segoe UI,sans-serif;color:#182230;background:#f3f5f7}*{box-sizing:border-box}body{margin:0;padding:24px}.shell{max-width:960px;margin:auto}header{display:flex;justify-content:space-between;align-items:center;margin-bottom:20px}.brand,.eyebrow{font-size:12px;font-weight:800;letter-spacing:.12em;color:#536274}.panel{background:white;border:1px solid #d8dee6;border-radius:14px;padding:22px;margin:18px 0}h1{font-size:clamp(24px,4vw,36px)}h2{font-size:20px}label{display:block;font-weight:650;margin:14px 0}input,textarea{display:block;width:100%;margin-top:7px;padding:12px;border:1px solid #bac4d0;border-radius:8px;font:inherit}button{border:0;border-radius:8px;padding:12px 18px;background:#174d78;color:white;font:inherit;font-weight:700;cursor:pointer}button.secondary{background:#e8edf2;color:#243446}video{width:100%;max-height:70vh;background:#000;border-radius:12px}.progress{height:8px;background:#dfe5eb;border-radius:8px;overflow:hidden;margin-top:14px}.progress span{display:block;height:100%;width:0;background:#237c69}.checkpoint{border:2px solid #237c69}.hint{color:#627184;font-size:14px}.error{color:#a32626}.status{min-height:24px}.actions{display:flex;justify-content:flex-end;margin-top:14px}[hidden]{display:none!important}";
const playerJs = "\"use strict\";\n(async function () {\n  const $ = (id) => document.getElementById(id);\n  const manifest = window.CADAS_LESSON;\n  const config = window.CADAS_PLAYER_CONFIG || {};\n  const video = $(\"lesson-video\");\n  const checkpoints = [...manifest.checkpoints].sort((a,b) => a.atMs-b.atMs);\n  $(\"lesson-title\").textContent = manifest.title;\n  video.src = \"./\" + manifest.videoFileName;\n  let stateKey = \"\";\n  let state = null;\n  let activeCheckpoint = null;\n  let lastSavedSecond = -1;\n\n  function blankState() { return { answers: {}, lastTime: 0, completed: false, updatedAt: new Date().toISOString() }; }\n  function save() {\n    if (!state || !stateKey) return;\n    state.updatedAt = new Date().toISOString();\n    try { localStorage.setItem(stateKey, JSON.stringify(state)); } catch (_) { $(\"status\").textContent = \"Penyimpanan lokal tidak tersedia; progres hanya tersimpan selama halaman terbuka.\"; }\n    updateProgress();\n    notify(\"CADAS_VIDEO_PROGRESS\", { videoId: manifest.videoId, answered: Object.keys(state.answers).length, total: checkpoints.length, lastTime: state.lastTime, completed: state.completed });\n  }\n  function notify(type, payload) {\n    if (config.parentOrigin && window.parent !== window) {\n      window.parent.postMessage({ type, payload }, config.parentOrigin);\n    }\n  }\n  function nextCheckpoint() { return checkpoints.find((item) => !state.answers[item.id]); }\n  function updateProgress() {\n    const answered = Object.keys(state.answers).length;\n    const percent = checkpoints.length ? Math.round(answered/checkpoints.length*100) : 0;\n    $(\"progress-bar\").style.width = percent + \"%\";\n    $(\"progress-label\").textContent = checkpoints.length ? percent + \"% checkpoint\" : \"Video\";\n    $(\"progress-detail\").textContent = checkpoints.length ? answered + \" dari \" + checkpoints.length + \" checkpoint dijawab.\" : \"Tidak ada checkpoint pada video ini.\";\n  }\n  function showCheckpoint(checkpoint) {\n    activeCheckpoint = checkpoint;\n    video.pause();\n    video.currentTime = checkpoint.atMs / 1000;\n    $(\"checkpoint-prompt\").textContent = checkpoint.prompt;\n    $(\"checkpoint-answer\").value = \"\";\n    $(\"checkpoint-answer\").maxLength = checkpoint.maxResponseChars;\n    $(\"checkpoint-error\").textContent = \"\";\n    $(\"checkpoint-panel\").hidden = false;\n    $(\"checkpoint-answer\").focus();\n    notify(\"CADAS_VIDEO_CHECKPOINT_REQUIRED\", { videoId: manifest.videoId, checkpointId: checkpoint.id, atMs: checkpoint.atMs });\n  }\n\n  $(\"start-button\").addEventListener(\"click\", () => {\n    const name = $(\"student-name\").value.trim();\n    const learnerClass = $(\"student-class\").value.trim();\n    if (!name || !learnerClass) { $(\"status\").textContent = \"Nama dan kelas wajib diisi.\"; return; }\n    stateKey = \"cadas-video-progress:\" + manifest.videoId + \":\" + encodeURIComponent(name) + \":\" + encodeURIComponent(learnerClass);\n    try { state = JSON.parse(localStorage.getItem(stateKey) || \"null\") || blankState(); } catch (_) { state = blankState(); }\n    $(\"identity-panel\").hidden = true;\n    $(\"player-panel\").hidden = false;\n    updateProgress();\n    const pending = nextCheckpoint();\n    const resumeTime = Number(state.lastTime) || 0;\n    if (resumeTime > 0) {\n      const seekToResume = () => { video.currentTime = pending ? Math.min(resumeTime, pending.atMs/1000) : resumeTime; };\n      if (video.readyState >= 1) seekToResume();\n      else video.addEventListener(\"loadedmetadata\", seekToResume, { once: true });\n    }\n    $(\"status\").textContent = \"Progres dimuat untuk \" + name + \" · \" + learnerClass + \".\";\n    notify(\"CADAS_VIDEO_STARTED\", { videoId: manifest.videoId, learnerClass });\n    video.play().catch(() => { $(\"status\").textContent = \"Tekan Play untuk memulai video.\"; });\n  });\n\n  video.addEventListener(\"timeupdate\", () => {\n    if (!state) return;\n    const pending = nextCheckpoint();\n    if (pending && video.currentTime*1000 >= pending.atMs) { showCheckpoint(pending); return; }\n    const second = Math.floor(video.currentTime);\n    if (second !== lastSavedSecond && second % 5 === 0) {\n      lastSavedSecond = second;\n      state.lastTime = video.currentTime;\n      save();\n    }\n  });\n  video.addEventListener(\"seeking\", () => {\n    if (!state) return;\n    const pending = nextCheckpoint();\n    if (pending && video.currentTime*1000 > pending.atMs+150) {\n      video.currentTime = pending.atMs/1000;\n    }\n  });\n  $(\"submit-answer\").addEventListener(\"click\", () => {\n    if (!activeCheckpoint || !state) return;\n    const answer = $(\"checkpoint-answer\").value.trim();\n    if (!answer) { $(\"checkpoint-error\").textContent = \"Tuliskan jawaban sebelum melanjutkan.\"; return; }\n    state.answers[activeCheckpoint.id] = { text: answer.slice(0,activeCheckpoint.maxResponseChars), submittedAt: new Date().toISOString() };\n    state.lastTime = activeCheckpoint.atMs/1000;\n    const saved = activeCheckpoint;\n    activeCheckpoint = null;\n    $(\"checkpoint-panel\").hidden = true;\n    save();\n    notify(\"CADAS_VIDEO_CHECKPOINT_ANSWER\", { videoId: manifest.videoId, checkpointId: saved.id, answer });\n    video.play().catch(() => { $(\"status\").textContent = \"Tekan Play untuk melanjutkan video.\"; });\n  });\n  video.addEventListener(\"ended\", () => {\n    if (!state) return;\n    state.completed = checkpoints.every((item) => Boolean(state.answers[item.id]));\n    state.lastTime = video.duration || manifest.durationMs/1000;\n    save();\n    if (state.completed) {\n      $(\"status\").textContent = \"Video selesai. Semua checkpoint telah dijawab.\";\n      notify(\"CADAS_VIDEO_COMPLETED\", { videoId: manifest.videoId, completed: true });\n    } else {\n      $(\"status\").textContent = \"Video berakhir, tetapi masih ada checkpoint yang belum dijawab.\";\n    }\n  });\n  $(\"reset-button\").addEventListener(\"click\", () => {\n    if (!stateKey) return;\n    try { localStorage.removeItem(stateKey); } catch (_) {}\n    state = blankState();\n    activeCheckpoint = null;\n    $(\"checkpoint-panel\").hidden = true;\n    video.pause();\n    video.currentTime = 0;\n    lastSavedSecond = -1;\n    save();\n    $(\"status\").textContent = \"Progres untuk siswa dan kelas yang sedang aktif telah direset.\";\n  });\n})().catch((error) => {\n  const status = document.getElementById(\"status\");\n  if (status) status.textContent = error instanceof Error ? error.message : String(error);\n});\n";

async function sha256File(filePath: string): Promise<string> {
  const hash = createHash("sha256");
  await new Promise<void>((resolve, reject) => {
    const stream = createReadStream(filePath);
    stream.on("data", (chunk) => hash.update(chunk));
    stream.once("error", reject);
    stream.once("end", resolve);
  });
  return hash.digest("hex");
}

export async function buildPlayerPackage(options: PlayerPackageOptions): Promise<PlayerPackageResult> {
  const manifest = productionManifestSchema.parse(options.manifest);
  const videoInfo = await stat(options.videoPath);
  if (!videoInfo.isFile() || videoInfo.size === 0) throw new Error("Video artifact must be a non-empty regular file.");
  const videoExtension = path.extname(options.videoPath).toLowerCase();
  if (videoExtension !== ".mp4" && videoExtension !== ".webm") throw new Error("Student player supports MP4 or WebM video artifacts.");
  const videoFileName = "lesson" + videoExtension;
  const videoSha256 = await sha256File(options.videoPath);
  const checkpoints = manifest.scenes.flatMap((scene) => {
    if (!scene.checkpoint) return [];
    if (!scene.checkpoint.answerMustRemainHidden) throw new Error("Student package cannot contain exposed checkpoint answers.");
    const atMs = scene.checkpoint.atMs ?? scene.endMs;
    if (atMs < scene.startMs || atMs > scene.endMs) throw new Error("Checkpoint time must be within its scene.");
    return [{ id: scene.checkpoint.id, prompt: scene.checkpoint.prompt, atMs, maxResponseChars: scene.checkpoint.maxResponseChars }];
  }).sort((a,b) => a.atMs-b.atMs);
  const ids = new Set<string>();
  for (const checkpoint of checkpoints) {
    if (ids.has(checkpoint.id)) throw new Error("Checkpoint IDs must be unique.");
    ids.add(checkpoint.id);
  }
  let parentOrigin: string | null = null;
  if (options.parentOrigin) {
    const parsed = new URL(options.parentOrigin);
    if (!["https:","http:"].includes(parsed.protocol) || parsed.origin === "null") throw new Error("Parent origin must be an HTTP(S) origin.");
    parentOrigin = parsed.origin;
  }
  const durationMs = manifest.targetDurationMs ?? Math.max(...manifest.scenes.map((scene) => scene.endMs));
  const publicManifest = {
    schemaVersion: "1.0.0",
    videoId: manifest.videoId,
    title: manifest.title,
    learnerLevel: manifest.learnerLevel,
    width: manifest.width,
    height: manifest.height,
    durationMs,
    videoFileName,
    videoSha256,
    checkpoints
  };
  const outputDir = path.resolve(options.outputDir);
  await mkdir(outputDir, { recursive: true });
  await copyFile(options.videoPath, path.join(outputDir, videoFileName));
  await writeFile(path.join(outputDir, "lesson.json"), JSON.stringify(publicManifest, null, 2) + "\n", "utf8");
  await writeFile(path.join(outputDir, "player-config.json"), JSON.stringify({ parentOrigin }, null, 2) + "\n", "utf8");
  await writeFile(path.join(outputDir, "player-data.js"), "window.CADAS_LESSON = " + JSON.stringify(publicManifest) + ";\nwindow.CADAS_PLAYER_CONFIG = " + JSON.stringify({ parentOrigin }) + ";\n", "utf8");
  await writeFile(path.join(outputDir, "index.html"), indexHtml, "utf8");
  await writeFile(path.join(outputDir, "player.css"), playerCss, "utf8");
  await writeFile(path.join(outputDir, "player.js"), playerJs, "utf8");
  return { outputDir, videoSha256, checkpointCount: checkpoints.length, durationMs };
}

export async function buildPlayerPackageFromFiles(manifestPath: string, videoPath: string, outputDir: string, parentOrigin?: string) {
  const manifest = JSON.parse(await readFile(manifestPath, "utf8")) as unknown;
  return buildPlayerPackage({ manifest, videoPath, outputDir, parentOrigin });
}
