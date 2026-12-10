import { chromium } from "playwright";
import { createServer } from "node:http";
import { createReadStream } from "node:fs";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import os from "node:os";
import path from "node:path";
import { buildPlayerPackage } from "../dist-player/src/player/build.js";

function ensure(condition, message) { if (!condition) throw new Error(message); }
async function main() {
  const root = await mkdtemp(path.join(os.tmpdir(), "cadas-player-browser-"));
  const outputDir = path.join(root, "package");
  const videoPath = path.join(root, "source.webm");
  let browser;
  let server;
  try {
    const ffmpeg = spawnSync("ffmpeg", [
      "-hide_banner","-loglevel","error","-f","lavfi","-i","color=c=blue:s=640x360:d=3",
      "-an","-c:v","libvpx","-deadline","realtime","-cpu-used","8","-b:v","300k","-y",videoPath
    ], { encoding: "utf8" });
    ensure(ffmpeg.status === 0, "FFmpeg could not create the browser fixture: " + ffmpeg.stderr);
    server = createServer((request, response) => {
      const pathname = new URL(request.url || "/", "http://127.0.0.1").pathname;
      const name = pathname === "/" ? "parent.html" : path.basename(pathname);
      const allowed = new Set(["parent.html","index.html","player.js","player-data.js","player.css","lesson.json","player-config.json","lesson.mp4","lesson.webm"]);
      if (!allowed.has(name)) { response.writeHead(404).end(); return; }
      const types = { "html":"text/html","js":"text/javascript","css":"text/css","json":"application/json","mp4":"video/mp4","webm":"video/webm" };
      const extension = name.split(".").pop();
      response.setHeader("content-type", types[extension] || "application/octet-stream");
      const stream = createReadStream(path.join(outputDir, name));
      stream.on("error", () => { if (!response.headersSent) response.writeHead(404); response.end(); });
      stream.pipe(response);
    });
    await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
    const address = server.address();
    ensure(address && typeof address !== "string", "Static server failed to bind.");
    const origin = "http://127.0.0.1:" + address.port;
    const manifest = {
      schemaVersion:"1.0.0", projectId:"G07-M04", videoId:"G07-M04-PLAYER-SMOKE", title:"Bentuk Aljabar",
      learnerLevel:"SMP Kelas 7", aspectRatio:"16:9", width:640, height:360,
      sourceRevision:"browser-smoke-v1", scriptRevision:"browser-smoke-v1", targetDurationMs:3000,
      assets:[],
      academicChecks:[{id:"claim-1",claim:"Variabel menyatakan nilai yang belum diketahui.",sourceReference:"ci#1",category:"definition",decision:"verified",verificationMethod:"human",evidence:"Fixture CI",reviewerId:"ci"}],
      scenes:[{id:"scene-1",title:"Checkpoint",learningObjective:"Memahami variabel",startMs:0,endMs:3000,narrationText:"",expectedWordsPerMinute:125,pauseMs:0,canvaPage:1,requiredVisualTerms:[],academicCheckIds:["claim-1"],checkpoint:{id:"cp-1",prompt:"Apa arti variabel?",atMs:800,maxResponseChars:300,answerMustRemainHidden:true,forbiddenAnswerTerms:[]}}]
    };
    await buildPlayerPackage({ manifest, videoPath, outputDir, parentOrigin:origin });
    await writeFile(path.join(outputDir,"parent.html"), '<!doctype html><meta charset="utf-8"><script>window.cadasMessages=[];window.addEventListener("message",e=>{if(e.origin===location.origin)window.cadasMessages.push(e.data)});</script><iframe id="player" src="/index.html" style="width:100%;height:900px;border:0"></iframe>');
    browser = await chromium.launch({ headless:true, args:["--no-sandbox"] });
    const page = await browser.newPage();
    page.on("console", (message) => { if (message.type() === "error") process.stderr.write("BROWSER CONSOLE: " + message.text() + "\n"); });
    page.on("pageerror", (error) => process.stderr.write("BROWSER PAGE ERROR: " + error.message + "\n"));
    await page.goto(origin + "/parent.html");
    const frame = page.frameLocator("#player");
    await frame.locator("#student-name").fill("Siswa Uji");
    await frame.locator("#student-class").fill("7A");
    await frame.locator("#start-button").click();
    try {
      await frame.locator("#checkpoint-panel").waitFor({ state:"visible", timeout:15000 });
    } catch (error) {
      const debug = await frame.locator("body").evaluate(() => ({ lesson: window.CADAS_LESSON, status: document.getElementById("status")?.textContent, video: (() => { const v = document.getElementById("lesson-video"); return v ? { src: v.getAttribute("src"), currentSrc: v.currentSrc, readyState: v.readyState, networkState: v.networkState, paused: v.paused, currentTime: v.currentTime, duration: v.duration, error: v.error?.message } : null; })() }));
      process.stderr.write("PLAYER DEBUG: " + JSON.stringify(debug) + "\n");
      throw error;
    }
    const paused = await frame.locator("#lesson-video").evaluate((element) => element.paused);
    ensure(paused, "Video must pause at the checkpoint.");
    await frame.locator("#checkpoint-answer").fill("Variabel adalah lambang untuk nilai yang belum diketahui.");
    await frame.locator("#submit-answer").click();
    await frame.locator("#checkpoint-panel").waitFor({ state:"hidden" });
    await page.waitForFunction(() => window.cadasMessages.some((item) => item.type === "CADAS_VIDEO_CHECKPOINT_ANSWER"), null, { timeout:5000 });
    const parentMessage = await page.evaluate(() => window.cadasMessages.find((item) => item.type === "CADAS_VIDEO_CHECKPOINT_ANSWER"));
    ensure(parentMessage.payload.checkpointId === "cp-1" && parentMessage.payload.answer.includes("Variabel"), "Parent must receive the checkpoint answer at the configured origin.");
    const progress = await frame.locator("body").evaluate(() => {
      const key = Object.keys(localStorage).find((item) => item.startsWith("cadas-video-progress:"));
      return key ? JSON.parse(localStorage.getItem(key)) : null;
    });
    ensure(progress && progress.answers["cp-1"], "Checkpoint response must be saved locally.");
    await frame.locator("#reset-button").click();
    const reset = await frame.locator("body").evaluate(() => {
      const key = Object.keys(localStorage).find((item) => item.startsWith("cadas-video-progress:"));
      return key ? JSON.parse(localStorage.getItem(key)) : null;
    });
    ensure(reset && Object.keys(reset.answers).length === 0, "Reset must clear only the active student's progress.");
    process.stdout.write(JSON.stringify({ status:"PASS", checkpointPaused:paused, localProgress:true, parentMessage:true, activeStudentReset:true }) + "\n");
  } finally {
    if (browser) await browser.close();
    if (server?.listening) await new Promise((resolve) => server.close(resolve));
    await rm(root, { recursive:true, force:true });
  }
}
main().catch((error) => { process.stderr.write((error instanceof Error ? error.message : String(error)) + "\n"); process.exitCode=1; });
