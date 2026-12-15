import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright";

const [recordArgument, htmlArgument] = process.argv.slice(2);
if (!recordArgument || !htmlArgument) throw new Error("Usage: node scripts/youtube-html-binding-browser-smoke.mjs <publication-record.json> <student-index.html>");
const record = JSON.parse(await readFile(path.resolve(recordArgument), "utf8"));
const htmlPath = path.resolve(htmlArgument);
const html = await readFile(htmlPath, "utf8");
assert.equal(record.status, "published_verified");
assert.equal(record.privacyStatus, "private", "private test workflow must not use public or unlisted video");
assert.equal(record.sessionId, "M01-C1-O1");
assert.ok(record.videoId && record.watchUrl && record.embedUrl);
assert.ok(html.includes('data-session="M01-C1-O1"'));
const server = createServer((_request, response) => {
  response.writeHead(200, { "content-type": "text/html; charset=utf-8" });
  response.end(html);
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const address = server.address();
if (!address || typeof address === "string") throw new Error("Could not start private YouTube HTML test server");
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("http://127.0.0.1:" + address.port + "/");
  await page.locator("#student-name").fill("Siswa Uji Integrasi");
  await page.locator("#student-class").fill("4A");
  await page.locator("#start-learning").click();
  const session = page.locator('.session[data-session="M01-C1-O1"]');
  const iframe = session.locator("iframe.lesson-youtube");
  await iframe.waitFor({ state: "attached" });
  assert.equal(await iframe.getAttribute("src"), record.embedUrl);
  assert.equal(await session.locator(".youtube-direct-link a").getAttribute("href"), record.watchUrl);
  assert.match(await session.locator(".video-status").innerText(), /Video diputar melalui YouTube/);
  assert.equal(await session.locator(".lesson-video").count(), 0);
  assert.deepEqual(errors, []);
  process.stdout.write(JSON.stringify({ status: "PASS", privacyStatus: record.privacyStatus, sessionId: record.sessionId, videoId: record.videoId, iframeUrl: record.embedUrl, playbackNote: "Iframe binding verified; private-video playback is intentionally not tested as a public student session." }, null, 2) + "\n");
} finally {
  await browser.close();
  await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
}
