import assert from "node:assert/strict";
import { createServer } from "node:http";
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const root = path.resolve("production/chapters/mathematics/sd");
const pageErrors = [];
const server = createServer((request, response) => {
  const pathname = new URL(request.url ?? "/", "http://127.0.0.1").pathname;
  const sessionMatch = pathname.match(/^\/(g04-m\d{2})\/sessions\/(M\d{2}-C\d-O[123])\.html$/);
  const mediaMatch = pathname.match(/^\/(g04-m\d{2})\/media\/([A-Za-z0-9._-]+\.mp4)$/);
  const match = pathname.match(/^\/(g04-m\d{2})\/index\.html$/);
  if (!match && !sessionMatch && !mediaMatch) { response.writeHead(404); response.end("Not found"); return; }
  const file = mediaMatch
    ? path.join(root, mediaMatch[1], "outputs/student-html/media", mediaMatch[2])
    : sessionMatch
      ? path.join(root, sessionMatch[1], "outputs/student-html/sessions", sessionMatch[2] + ".html")
      : path.join(root, match[1], "outputs/student-html/index.html");
  if (!fs.existsSync(file)) { response.writeHead(404); response.end("Artifact not found"); return; }
  if (mediaMatch) {
    const stat = fs.statSync(file);
    const range = request.headers.range;
    response.setHeader("Accept-Ranges", "bytes");
    response.setHeader("Content-Type", "video/mp4");
    if (range) {
      const parts = /^bytes=(\d+)-(\d*)$/.exec(range);
      if (!parts) { response.writeHead(416); response.end(); return; }
      const start = Number(parts[1]);
      const end = Math.min(parts[2] ? Number(parts[2]) : stat.size - 1, stat.size - 1);
      if (start > end || start >= stat.size) { response.writeHead(416); response.end(); return; }
      response.writeHead(206, { "Content-Range": "bytes " + start + "-" + end + "/" + stat.size, "Content-Length": end - start + 1 });
      fs.createReadStream(file, { start, end }).pipe(response);
      return;
    }
    response.writeHead(200, { "Content-Length": stat.size });
    fs.createReadStream(file).pipe(response);
    return;
  }
  response.writeHead(200, { "content-type": "text/html; charset=utf-8" });
  response.end(fs.readFileSync(file));
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const address = server.address();
if (!address || typeof address === "string") throw new Error("Could not start G04 HTML test server");
const browser = await chromium.launch({ headless: true, ...(process.env.CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.CHROMIUM_EXECUTABLE_PATH } : {}) });

try {
  const page = await browser.newPage();
  page.on("pageerror", (error) => pageErrors.push(error.message));

  async function openChapter(slug, learnerName, learnerClass) {
    await page.goto("http://127.0.0.1:" + address.port + "/" + slug + "/index.html");
    await page.locator("#student-name").fill(learnerName);
    await page.locator("#student-class").fill(learnerClass);
    await page.locator("#start-learning").click();
    await page.locator("#lesson-content").waitFor({ state: "visible" });
  }

  await openChapter("g04-m01", "Siswa Uji", "4A");
  assert.equal(await page.locator(".session[data-session]").count(), 3, "M01 must expose its three online sessions");
  const numeria = page.locator('[data-numeria-scene="G04-M01"]');
  assert.equal(await numeria.count(), 1, "M01 must render its animated Numeria scene");
  assert.equal(await numeria.locator("#numeria-number").innerText(), "3.286");
  assert.equal(await numeria.locator(".numeria-rack:visible").count(), 4, "four-digit numbers must show only four place-value racks");
  assert.equal(await numeria.locator('[data-place-position="ten-thousands"]').isVisible(), false, "ten-thousands rack must be hidden for 3.286");
  await numeria.locator('[data-number="7003"]').click();
  assert.equal(await numeria.locator("#numeria-number").innerText(), "7.003", "selecting an example must update the place-value display");
  assert.equal(await numeria.locator('[data-value="2"]').innerText(), "0", "zero must remain visible in the hundreds place");
  assert.equal(await numeria.locator(".numeria-rack:visible").count(), 4, "7.003 must still show four place-value racks");
  assert.equal(await numeria.locator('[data-place-position="ten-thousands"]').isVisible(), false, "7.003 must not show a leading-zero ten-thousands position");
  assert.equal(await numeria.locator("#numeria-decomp").innerText(), "7.003 = 7.000 + 0 + 0 + 3", "four-digit decomposition must not add a leading-zero ten-thousands term");
  await numeria.locator('[data-compare-choice="5308"]').click();
  assert.match(await numeria.locator("#numeria-compare-result").innerText(), /Belum tepat/);
  await numeria.locator('[data-compare-choice="5380"]').click();
  assert.match(await numeria.locator("#numeria-compare-result").innerText(), /Tepat!/);
  await numeria.locator('[data-number="10000"]').click();
  assert.equal(await numeria.locator("#numeria-number").innerText(), "10.000", "the inclusive upper bound must be selectable");
  assert.equal(await numeria.locator(".numeria-rack:visible").count(), 5, "exactly 10.000 must show five place-value racks");
  assert.equal(await numeria.locator('[data-place-position="ten-thousands"]').isVisible(), true, "ten-thousands rack must appear for 10.000");
  assert.equal(await numeria.locator("#numeria-racks").getAttribute("data-position-count"), "5");
  assert.equal(await numeria.locator('[data-value="0"]').innerText(), "10.000", "10.000 must occupy the ten-thousands place");
  assert.equal(await numeria.locator('[data-digit="4"]').innerText(), "0", "10.000 must retain its ones-place zero");
  assert.equal(await numeria.locator("#numeria-decomp").innerText(), "10.000 = 1 × 10.000 + 0 × 1.000 + 0 × 100 + 0 × 10 + 0 × 1", "10.000 must expose all five digit × place-value contributions");
  await numeria.locator('[data-number="3286"]').click();
  assert.equal(await numeria.locator(".numeria-rack:visible").count(), 4, "returning to a four-digit number must hide the fifth place");
  assert.equal(await numeria.locator('[data-place-position="ten-thousands"]').isVisible(), false);
  const first = page.locator('.session[data-session="M01-C1-O1"]');
  const o1MediaFile = path.join(root, "g04-m01", "outputs/student-html/media/V-G04-M01-C1-O1.mp4");
  if (fs.existsSync(o1MediaFile)) {
    const video = first.locator(".lesson-video");
    await video.waitFor({ state: "visible", timeout: 10000 });
    await page.waitForFunction(() => {
      const element = document.querySelector('.session[data-session="M01-C1-O1"] .lesson-video');
      return element && element.readyState >= 1 && Number.isFinite(element.duration);
    }, null, { timeout: 15000 });
    const duration = await video.evaluate((element) => element.duration);
    assert.ok(duration > 400 && duration < 430, "O1 candidate video duration must match its verified media manifest");
    await video.evaluate((element) => { element.currentTime = 312; });
    await first.locator(".video-checkpoint").waitFor({ state: "visible", timeout: 15000 });
    assert.equal(await video.evaluate((element) => element.paused), true, "video must pause at its mandatory checkpoint");
    await first.locator(".checkpoint-answer").fill("Sembilan ribu lima; dua nol menjaga posisi ratusan dan puluhan.");
    await first.locator(".checkpoint-submit").click();
    await first.locator(".video-checkpoint").waitFor({ state: "hidden" });
    await page.waitForFunction(() => {
      const element = document.querySelector('.session[data-session="M01-C1-O1"] .lesson-video');
      return element && !element.paused;
    }, null, { timeout: 5000 });
    const savedCheckpoint = await page.evaluate(() => {
      const key = Object.keys(localStorage).find((item) => item.includes(":M01-C1-O1:"));
      return key ? JSON.parse(localStorage.getItem(key)) : null;
    });
    assert.ok(savedCheckpoint?.completedCheckpoints?.includes("o1-10-checkpoint"), "checkpoint completion must persist locally");
    assert.match(savedCheckpoint?.answers?.["checkpoint-o1-10-checkpoint"] ?? "", /Sembilan ribu lima/);
    await video.evaluate((element) => { element.pause(); element.dispatchEvent(new Event("ended")); });
  } else {
    await first.locator(".lesson-video").waitFor({ state: "hidden", timeout: 5000 });
    assert.match(await first.locator(".video-status").innerText(), /Siswa dapat mempelajari materi interaktif sebagai fallback/);
    assert.equal(await first.locator(".preview-unlock").isVisible(), true, "missing MP4 must expose a student continuation control");
    assert.match(await first.locator(".preview-unlock").innerText(), /Video belum tersedia/);
    for (const video of await page.locator(".lesson-video").all()) {
      await video.waitFor({ state: "hidden", timeout: 5000 });
    }
  }
  const visualQaDir = path.join(root, "g04-m01", "outputs", "qa");
  fs.mkdirSync(visualQaDir, { recursive: true });
  await page.screenshot({ path: path.join(visualQaDir, "animated-numeria-scene.png"), fullPage: true });
  await page.setViewportSize({ width: 390, height: 844 });
  const mobileMetrics = await page.evaluate(() => ({ width: window.innerWidth, scrollWidth: document.documentElement.scrollWidth }));
  assert.ok(mobileMetrics.scrollWidth <= mobileMetrics.width + 1, "M01 HTML must not overflow horizontally on a mobile viewport");
  assert.equal(await numeria.locator(".numeria-rack:visible").count(), 4, "mobile scanner must show four places for a four-digit number");
  await page.screenshot({ path: path.join(visualQaDir, "animated-numeria-scene-mobile.png"), fullPage: true });
  if (fs.existsSync(o1MediaFile)) await first.locator(".activities").waitFor({ state: "visible" });
  else { await first.locator(".preview-unlock").waitFor({ state: "visible" }); await first.locator(".preview-unlock").click(); }
  const firstGuidedPrompt = await first.locator(".activities .stage").first().locator("p").first().innerText();
  assert.match(firstGuidedPrompt, /Tuliskan cara membaca 6\.004/);
  assert.doesNotMatch(firstGuidedPrompt, /H-G04-M01|G04-M01-D01/);
  assert.match(await first.locator(".feedback").textContent(), /6\.004 dibaca enam ribu empat/);
  await first.locator(".hint-button").nth(0).click();
  assert.equal(await first.locator(".hint-text").nth(0).isVisible(), true, "first staged hint must reveal");
  await first.locator('[data-field="independent"]').fill("Jawaban mandiri");
  await first.locator('[data-field="transfer"]').fill("Jawaban transfer");
  await first.locator(".submit-response").click();
  assert.equal(await first.locator(".feedback").isVisible(), false, "guided feedback must stay hidden until the learner attempts the guided task");
  assert.match(await page.locator("#learner-status").innerText(), /Isi jawaban latihan terbimbing/);
  await first.locator('[data-field="guided"]').fill("Jawaban latihan terbimbing");
  await first.locator('[data-field="independent"]').fill("Jawaban mandiri");
  await first.locator('[data-field="transfer"]').fill("Jawaban transfer");
  await first.locator(".submit-response").click();
  assert.equal(await first.locator(".feedback").isVisible(), true, "explanatory feedback must appear after a non-empty guided attempt");

  const second = page.locator('.session[data-session="M01-C1-O2"]');
  await second.locator(".preview-unlock").click();
  const secondGuidedPrompt = await second.locator(".activities .stage").first().locator("p").first().innerText();
  assert.match(secondGuidedPrompt, /nilai digit angka 5 pada 4\.052/);
  assert.doesNotMatch(secondGuidedPrompt, /H-G04-M01|G04-M01-D02|G04-M01-T04/);
  assert.match(await second.locator(".feedback").textContent(), /nilainya 50/);
  const third = page.locator('.session[data-session="M01-C1-O3"]');
  await third.locator(".preview-unlock").click();
  const thirdGuidedPrompt = await third.locator(".activities .stage").first().locator("p").first().innerText();
  assert.match(thirdGuidedPrompt, /3\.860 paket/);
  assert.doesNotMatch(thirdGuidedPrompt, /H-G04-M01|G04-M01-T03/);
  const thirdFeedback = await third.locator(".feedback").textContent();
  assert.match(thirdFeedback, /3\.860 dibulatkan menjadi 3\.900/);
  assert.doesNotMatch(thirdFeedback, /3\.480|3\.500/);
  await second.locator('[data-field="independent"]').fill("Respons sesi kedua");
  await second.locator(".submit-response").click();

  await page.reload();
  await page.locator("#student-name").fill("Siswa Uji");
  await page.locator("#student-class").fill("4A");
  await page.locator("#start-learning").click();
  const resumedFirst = page.locator('.session[data-session="M01-C1-O1"]');
  if (fs.existsSync(o1MediaFile)) await resumedFirst.locator(".activities").waitFor({ state: "visible" });
  else { await resumedFirst.locator(".preview-unlock").waitFor({ state: "visible" }); await resumedFirst.locator(".preview-unlock").click(); }
  assert.equal(await resumedFirst.locator('[data-field="guided"]').inputValue(), "Jawaban latihan terbimbing", "answers must resume from local storage");
  assert.equal(await resumedFirst.locator(".hint-text").nth(0).isVisible(), true, "revealed hints must resume");
  page.once("dialog", (dialog) => dialog.accept());
  await resumedFirst.locator(".reset-session").click();
  assert.equal(await resumedFirst.locator('[data-field="guided"]').inputValue(), "", "reset must clear the active learner's selected session");

  await page.reload();
  await page.locator("#student-name").fill("Siswa Uji");
  await page.locator("#student-class").fill("4A");
  await page.locator("#start-learning").click();
  const stillSavedSecond = page.locator('.session[data-session="M01-C1-O2"]');
  await stillSavedSecond.locator(".preview-unlock").click();
  assert.equal(await stillSavedSecond.locator('[data-field="independent"]').inputValue(), "Respons sesi kedua", "reset must not clear another session's progress");

  await openChapter("g04-m05", "Siswa Uji B", "4B");
  assert.equal(await page.locator(".session[data-session]").count(), 6, "M05 must expose six online sessions across two cycles");
  assert.equal(await page.locator("body").innerText().then((text) => text.includes("Studio Rasa Numeria")), true, "thematic title must appear in the student HTML");
  let standalonePagesChecked = 0;
  for (let chapterNumber = 1; chapterNumber <= 9; chapterNumber += 1) {
    const slug = "g04-m" + String(chapterNumber).padStart(2, "0");
    const indexPath = path.join(root, slug, "outputs/student-html/session-index.json");
    const sessionIndex = JSON.parse(fs.readFileSync(indexPath, "utf8"));
    for (const item of sessionIndex.sessions) {
      await page.goto("http://127.0.0.1:" + address.port + "/" + slug + "/sessions/" + item.sessionId + ".html?preview=1");
      const cards = page.locator(".session[data-session]");
      assert.equal(await cards.count(), 1, slug + "/" + item.sessionId + " must contain exactly one session card");
      const card = cards.first();
      assert.equal(await card.getAttribute("data-session"), item.sessionId);
      assert.equal(await page.locator('meta[name="cadas-session-id"]').getAttribute("content"), item.sessionId);
      await page.locator("#student-name").fill("Siswa Session Smoke");
      await page.locator("#student-class").fill("4A");
      await page.locator("#start-learning").click();
      await page.locator("#lesson-content").waitFor({ state: "visible" });
      await card.locator(".preview-unlock").waitFor({ state: "visible" });
      await card.locator(".preview-unlock").click();
      await card.locator(".activities").waitFor({ state: "visible" });
      assert.equal(await card.locator(".feedback").isVisible(), false, "feedback starts hidden for " + item.sessionId);
      await card.locator(".submit-response").click();
      assert.equal(await card.locator(".feedback").isVisible(), false, "empty guided attempt must not unlock feedback for " + item.sessionId);
      await card.locator('[data-field="guided"]').fill("Langkah percobaan siswa");
      await card.locator(".submit-response").click();
      assert.equal(await card.locator(".feedback").isVisible(), true, "feedback unlocks after a guided attempt for " + item.sessionId);
      standalonePagesChecked += 1;
    }
  }
  assert.equal(standalonePagesChecked, 36, "all 36 canonical G04 online session pages must be browser-tested");
  assert.deepEqual(pageErrors, [], "G04 integrated HTML must not raise browser runtime errors");
  process.stdout.write("G04 integrated HTML browser smoke PASS: chapter preview, all 36 standalone session pages, guided feedback gate, staged hints, response save/resume, and learner/session-scoped reset.\n");
} finally {
  await browser.close();
  await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
}
