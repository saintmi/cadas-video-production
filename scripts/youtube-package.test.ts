import { afterEach, describe, expect, it } from "vitest";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import sharp from "sharp";

const root = process.cwd();
const sample = path.join(root, "examples/youtube-g07-m04.json");
const m01Sample = path.join(root, "production/chapters/mathematics/sd/g04-m01/outputs/sessions/M01-C1-O1/youtube-package/input-snapshot.json");

describe("YouTube publishing CLI artifacts", () => {
  let output = "";
  let autoOutput = "";
  afterEach(async () => {
    if (output) await rm(output, { recursive: true, force: true });
    output = "";
    if (autoOutput) await rm(autoOutput, { recursive: true, force: true });
    autoOutput = "";
  });

  it("creates branded 1280x720 PNG and complete metadata package offline", async () => {
    output = await mkdtemp(path.join(os.tmpdir(), "cadas-youtube-"));
    const run = spawnSync(process.execPath, ["scripts/youtube-package.mjs", sample, output], {
      cwd: root, encoding: "utf8"
    });
    expect(run.status, run.stderr).toBe(0);

    const imagePath = path.join(output, "youtube-thumbnail.png");
    const image = await sharp(imagePath).metadata();
    expect(image.format).toBe("png");
    expect(image.width).toBe(1280);
    expect(image.height).toBe(720);

    const report = JSON.parse(await readFile(path.join(output, "youtube-package-report.json"), "utf8")) as {
      status: string; theme: string; thumbnail: { sha256: string; width: number; height: number }; metadataFiles: string[];
    };
    expect(report.status).toBe("prepared_not_published");
    expect(report.theme).toBe("adventure-quest");
    expect(report.thumbnail.sha256).toMatch(/^[a-f0-9]{64}$/);
    expect(report.thumbnail.width).toBe(1280);
    expect(report.thumbnail.height).toBe(720);
    expect(report.metadataFiles).toContain("youtube-upload-checklist.json");
    const checklist = JSON.parse(await readFile(path.join(output, "youtube-upload-checklist.json"), "utf8")) as {
      status: string; audience: { selected: string | null }; visibility: { selected: string };
      alteredOrSyntheticContentDisclosure: { selected: string | null };
    };
    expect(checklist.status).toBe("requires_operator_review");
    expect(checklist.audience.selected).toBeNull();
    expect(checklist.visibility.selected).toBe("private");
    expect(checklist.alteredOrSyntheticContentDisclosure.selected).toBeNull();

    const metadata = JSON.parse(await readFile(path.join(output, "youtube-metadata.json"), "utf8")) as {
      title: string; description: string; tags: string[]; chapters: { time: string }[];
    };
    expect(metadata.title).toContain("Laboratorium Kode Aljabar");
    expect(metadata.description).toContain("Misi cerita:");
    expect(metadata.description).toContain("Bentuk Aljabar dan Persamaan Linear");
    const creativeBrief = JSON.parse(await readFile(path.join(output, "creative-brief.json"), "utf8")) as { thematicTitle: string; engagementArc: { stage: string }[] };
    expect(creativeBrief.thematicTitle).toBe("Laboratorium Kode Aljabar");
    expect(creativeBrief.engagementArc.map((item) => item.stage)).toContain("GUIDED_MISSION");
    const storyboard = JSON.parse(await readFile(path.join(output, "lesson-storyboard.json"), "utf8")) as { sessionArc: { O1: string; O2: string; O3: string } };
    expect(storyboard.sessionArc.O1).toContain("Bentuk aljabar");
    expect(storyboard.sessionArc.O2).toContain("Guided Practice");
    expect(storyboard.sessionArc.O3).toContain("Apply & Reason");
    expect(metadata.description).toContain("Tujuan pembelajaran");
    expect(metadata.tags).toContain("Matematika");
    expect(metadata.chapters[1]?.time).toBe("00:18");
    const weightedTagLength = metadata.tags.reduce((total, tag) => total + tag.length + (tag.includes(" ") ? 2 : 0), 0) + Math.max(0, metadata.tags.length - 1);
    expect(weightedTagLength).toBeLessThanOrEqual(500);
  });


  it("routes official chapter packages into the permanent chapter dossier by default", async () => {
    const input = JSON.parse(await readFile(sample, "utf8")) as Record<string, unknown>;
    input.outputArtifactId = "ci-test";
    const inputPath = path.join(os.tmpdir(), "cadas-g07-m04-ci-test.json");
    await (await import("node:fs/promises")).writeFile(inputPath, JSON.stringify(input));
    autoOutput = path.join(root, "production/chapters/mathematics/smp/g07-m04/outputs/ci-test");
    const run = spawnSync(process.execPath, ["scripts/youtube-package.mjs", inputPath], { cwd: root, encoding: "utf8" });
    expect(run.status, run.stderr).toBe(0);
    const themeReference = JSON.parse(await readFile(path.join(autoOutput, "theme-reference.json"), "utf8")) as { id: string; adaptationBySubject: { mathematics: string } };
    expect(themeReference.id).toBe("mission-lab-investigation");
    expect(themeReference.adaptationBySubject.mathematics).toContain("persamaan");
    const provenance = JSON.parse(await readFile(path.join(autoOutput, "chapter-provenance.json"), "utf8")) as {
      chapterCode: string; canonicalTitle: string; thematicTitleStatus: string; reusableThemeId: string;
    };
    expect(provenance.chapterCode).toBe("G07-M04");
    expect(provenance.canonicalTitle).toBe("Bentuk Aljabar dan Persamaan Linear");
    expect(provenance.thematicTitleStatus).toBe("PROPOSED_NOT_CURRICULUM_APPROVED");
    expect(provenance.reusableThemeId).toBe("mission-lab-investigation");
    const report = JSON.parse(await readFile(path.join(autoOutput, "youtube-package-report.json"), "utf8")) as {
      chapterCode: string; sourceOfTruth: { repository: string; ref: string };
    };
    expect(report.chapterCode).toBe("G07-M04");
    expect(report.sourceOfTruth.repository).toBe("saintmi/cadas-cara-cerdas");
    expect(await readFile(path.join(autoOutput, "input-snapshot.json"), "utf8")).toContain("G07-M04");
  });

  it("sanitizes public description and includes a source video link safely", async () => {
    output = await mkdtemp(path.join(os.tmpdir(), "cadas-youtube-public-text-"));
    const input = JSON.parse(await readFile(sample, "utf8")) as Record<string, unknown>;
    input.videoDescription = "Pelajari <variabel> dan koefisien.\\nPerhatikan contoh berikut.";
    input.sourceVideo = "https://lescadas.site/lessons/bentuk-aljabar";
    const inputPath = path.join(output, "input.json");
    await (await import("node:fs/promises")).writeFile(inputPath, JSON.stringify(input));
    const run = spawnSync(process.execPath, ["scripts/youtube-package.mjs", inputPath, path.join(output, "package")], {
      cwd: root, encoding: "utf8"
    });
    expect(run.status, run.stderr).toBe(0);
    const metadata = JSON.parse(await readFile(path.join(output, "package/youtube-metadata.json"), "utf8")) as { description: string };
    expect(metadata.description).not.toMatch(/[<>]/);
    expect(metadata.description).toContain("Video pembelajaran: https://lescadas.site/lessons/bentuk-aljabar");
    expect(metadata.description).toContain("Perhatikan contoh berikut.");
  });

  it.each(["concept-spotlight", "practice-challenge", "general-learning"])(
    "generates the %s visual preset", async (theme) => {
      output = await mkdtemp(path.join(os.tmpdir(), "cadas-youtube-theme-"));
      const input = JSON.parse(await readFile(sample, "utf8")) as Record<string, unknown>;
      input.theme = theme;
      const inputPath = path.join(output, "input.json");
      await (await import("node:fs/promises")).writeFile(inputPath, JSON.stringify(input));
      const run = spawnSync(process.execPath, ["scripts/youtube-package.mjs", inputPath, path.join(output, "package")], {
        cwd: root, encoding: "utf8"
      });
      expect(run.status, run.stderr).toBe(0);
      const report = JSON.parse(await readFile(path.join(output, "package/youtube-package-report.json"), "utf8")) as { theme: string };
      expect(report.theme).toBe(theme);
    }
  );

  it("rejects malformed public metadata and invalid chapter timestamps", async () => {
    output = await mkdtemp(path.join(os.tmpdir(), "cadas-youtube-invalid-input-"));
    const input = JSON.parse(await readFile(sample, "utf8")) as Record<string, unknown>;
    input.sourceVideo = "javascript:alert(1)";
    const inputPath = path.join(output, "input.json");
    await (await import("node:fs/promises")).writeFile(inputPath, JSON.stringify(input));
    const run = spawnSync(process.execPath, ["scripts/youtube-package.mjs", inputPath, path.join(output, "package")], {
      cwd: root, encoding: "utf8"
    });
    expect(run.status).not.toBe(0);
    expect(run.stderr).toContain("sourceVideo must use HTTP(S)");
  });

  it("rejects chapter entries with invalid seconds or missing titles", async () => {
    output = await mkdtemp(path.join(os.tmpdir(), "cadas-youtube-invalid-chapters-"));
    const input = JSON.parse(await readFile(sample, "utf8")) as Record<string, unknown>;
    input.chapters = [{ seconds: -1, title: "Invalid" }];
    const inputPath = path.join(output, "input.json");
    await (await import("node:fs/promises")).writeFile(inputPath, JSON.stringify(input));
    const run = spawnSync(process.execPath, ["scripts/youtube-package.mjs", inputPath, path.join(output, "package")], {
      cwd: root, encoding: "utf8"
    });
    expect(run.status).not.toBe(0);
    expect(run.stderr).toContain("Each chapter needs");
  });

  it("rejects an unknown theme instead of silently falling back", async () => {
    output = await mkdtemp(path.join(os.tmpdir(), "cadas-youtube-invalid-"));
    const input = JSON.parse(await readFile(sample, "utf8")) as Record<string, unknown>;
    input.theme = "unapproved-brand";
    const inputPath = path.join(output, "input.json");
    await (await import("node:fs/promises")).writeFile(inputPath, JSON.stringify(input));
    const run = spawnSync(process.execPath, ["scripts/youtube-package.mjs", inputPath, path.join(output, "package")], {
      cwd: root, encoding: "utf8"
    });
    expect(run.status).not.toBe(0);
    expect(run.stderr).toContain("Unknown theme preset");
  });

  it("registers G04-M01 chapter provenance and reusable theme", async () => {
    output = await mkdtemp(path.join(os.tmpdir(), "cadas-youtube-g04-m01-"));
    const run = spawnSync(process.execPath, ["scripts/youtube-package.mjs", m01Sample, output], { cwd: root, encoding: "utf8" });
    expect(run.status, run.stderr).toBe(0);
    const report = JSON.parse(await readFile(path.join(output, "youtube-package-report.json"), "utf8")) as {
      chapterCode: string; canonicalTitle: string; thematicTitleStatus: string; reusableThemeId: string;
      sourceOfTruth: { repository: string; ref: string; paths: string[] };
    };
    expect(report.chapterCode).toBe("G04-M01");
    expect(report.canonicalTitle).toBe("Bilangan cacah sampai 10.000");
    expect(report.thematicTitleStatus).toBe("PROPOSED");
    expect(report.reusableThemeId).toBe("mission-lab-investigation");
    expect(report.sourceOfTruth.repository).toBe("saintmi/cadas-cara-cerdas");
    expect(report.sourceOfTruth.paths.length).toBeGreaterThanOrEqual(2);
    const generatedMetadata = JSON.parse(await readFile(path.join(output, "youtube-metadata.json"), "utf8")) as { title: string };
    expect(generatedMetadata.title).toBe("G04-M01 · Sesi 1 dari 3 · Kode yang Salah Rak — Membaca Bilangan sampai 10.000 | CADAS");
    const provenance = JSON.parse(await readFile(path.join(output, "chapter-provenance.json"), "utf8")) as { chapterCode: string; reusableThemeId: string };
    expect(provenance.chapterCode).toBe("G04-M01");
    expect(provenance.reusableThemeId).toBe("mission-lab-investigation");
    const sessionTitles: Record<string, string> = {
      "M01-C1-O2": "G04-M01 · Sesi 2 dari 3 · Nilai di Balik Digit — Nilai Tempat, Komposisi dan Dekomposisi | CADAS",
      "M01-C1-O3": "G04-M01 · Sesi 3 dari 3 · Gerbang Duel Kode — Membandingkan, Mengurutkan dan Mengestimasi | CADAS"
    };
    for (const [session, expectedTitle] of Object.entries(sessionTitles)) {
      const sessionOutput = await mkdtemp(path.join(os.tmpdir(), `cadas-youtube-${session}-`));
      try {
        const sessionRun = spawnSync(process.execPath, ["scripts/youtube-package.mjs", path.join(root, `production/chapters/mathematics/sd/g04-m01/outputs/sessions/${session}/youtube-package/input-snapshot.json`), sessionOutput], { cwd: root, encoding: "utf8" });
        expect(sessionRun.status, sessionRun.stderr).toBe(0);
        const sessionMetadata = JSON.parse(await readFile(path.join(sessionOutput, "youtube-metadata.json"), "utf8")) as { title: string };
        expect(sessionMetadata.title, `${session} must preserve its committed session title`).toBe(expectedTitle);
      } finally {
        await rm(sessionOutput, { recursive: true, force: true });
      }
    }
  });

});
