import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "playwright";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const base = "production/chapters/mathematics/smp/g09r-m02/outputs/ai-generator-pilot";
const svgPath = path.join(root, base, "thumbnail.svg");
const pngPath = path.join(root, base, "thumbnail.png");
const svg = fs.readFileSync(svgPath, "utf8");
const logoMatch = svg.match(/<image\b[^>]*(?:href|xlink:href)="([^"]+)"/);
assert.ok(logoMatch, "thumbnail must include the CADAS logo image");
const logoPath = path.resolve(path.dirname(svgPath), logoMatch[1]);
assert.ok(fs.existsSync(logoPath), "thumbnail logo reference must resolve inside the repository");

const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
  const pageErrors = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  await page.goto(pathToFileURL(svgPath).href, { waitUntil: "load" });
  const dimensions = await page.locator("svg").evaluate((node) => ({
    width: node.viewBox.baseVal.width,
    height: node.viewBox.baseVal.height
  }));
  assert.deepEqual(dimensions, { width: 1280, height: 720 });
  await page.locator("svg").screenshot({ path: pngPath, animations: "disabled" });
  assert.equal(pageErrors.length, 0, pageErrors.join("; "));
} finally {
  await browser.close();
}

const png = fs.readFileSync(pngPath);
assert.equal(png.subarray(0, 8).toString("hex"), "89504e470d0a1a0a", "output must be a PNG");
assert.equal(png.readUInt32BE(16), 1280, "PNG width must be 1280");
assert.equal(png.readUInt32BE(20), 720, "PNG height must be 720");
const result = {
  status: "PASS",
  source: "thumbnail.svg",
  output: "thumbnail.png",
  width: 1280,
  height: 720,
  bytes: png.length,
  sha256: crypto.createHash("sha256").update(png).digest("hex"),
  logoPath: path.relative(root, logoPath)
};
console.log(JSON.stringify(result, null, 2));
