import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const htmlPath = path.join(root, "production/chapters/mathematics/smp/g09r-m02/outputs/ai-generator-pilot/student-preview.html");
const html = fs.readFileSync(htmlPath, "utf8");
const server = http.createServer((_request, response) => {
  response.writeHead(200, { "content-type": "text/html; charset=utf-8" });
  response.end(html);
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const address = server.address();
const browser = await chromium.launch({ headless: true });

try {
  const page = await browser.newPage();
  await page.goto("http://127.0.0.1:" + address.port, { waitUntil: "domcontentloaded" });
  assert.equal(await page.locator("#scene-progress").innerText(), "1 / 7");
  for (let step = 0; step < 6; step += 1) await page.locator("#scene-next").click();
  assert.equal(await page.locator("#scene-progress").innerText(), "7 / 7");
  assert.equal(await page.locator("#checkpoint").isVisible(), true);
  assert.equal(await page.locator("#checkpoint-solution").isVisible(), false);
  await page.locator("#checkpoint-answer").fill("50000");
  await page.locator("#checkpoint-submit").click();
  assert.match(await page.locator("#checkpoint-feedback").innerText(), /Tepat/);
  assert.equal(await page.locator("#checkpoint-solution").isVisible(), false);
  await page.locator("#show-solution").click();
  assert.match(await page.locator("#checkpoint-solution").innerText(), /50\.000/);
  await page.reload();
  assert.equal(await page.locator("#scene-progress").innerText(), "7 / 7");
  assert.equal(await page.locator("#checkpoint-solution").isVisible(), true);
  await page.locator("#reset-progress").click();
  assert.equal(await page.locator("#scene-progress").innerText(), "1 / 7");
  console.log("G09R-M02 student preview Chromium smoke PASS: scene navigation, checkpoint concealment, feedback, local persistence and reset.");
} finally {
  await browser.close();
  await new Promise((resolve) => server.close(resolve));
}
