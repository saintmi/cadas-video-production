import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const base = "production/chapters/mathematics/smp/g09r-m02/outputs/ai-generator-pilot";
const thumbnail = fs.readFileSync(path.join(root, base, "thumbnail.svg"), "utf8");
const metadata = JSON.parse(fs.readFileSync(path.join(root, base, "youtube-metadata.json"), "utf8"));

describe("G09R-M02 YouTube candidate assets", () => {
  it("uses the required 16:9 thumbnail canvas and CADAS branding", () => {
    expect(thumbnail).toContain('width="1280" height="720"');
    expect(thumbnail).toContain("assets/branding/cadas-logo.png");
    expect(thumbnail).toContain("lescadas.net");
    expect(thumbnail).toContain('fill="#1e2b3a" stroke="none">BELAJAR SAMBIL MENJELAJAH');
  });

  it("keeps all math typography on flat, front-facing panels", () => {
    expect(thumbnail).toContain("20.000 + 5.000x");
    expect(thumbnail).toContain("= 40.000");
    expect(thumbnail).not.toMatch(/rotate\(|skewX\(|skewY\(/);
  });

  it("does not claim that media has been rendered or published", () => {
    expect(metadata.status).toBe("CANDIDATE_NOT_PUBLISHED");
    expect(metadata.media.audio).toBe("NOT_GENERATED");
    expect(metadata.media.video).toBe("NOT_RENDERED");
    expect(metadata.media.publication).toBe("NOT_PUBLISHED");
    expect(metadata.title.length).toBeLessThanOrEqual(100);
  });
});
