import { describe, expect, it } from "vitest";
import { buildYouTubeMetadata } from "./youtube-metadata";

const sample = {
  title: "Bentuk Aljabar", subject: "Matematika", grade: "SMP Kelas 7",
  series: "CADAS Matematika SMP", lessonNumber: "G07-M04",
  videoDescription: "Pelajari variabel, koefisien, konstanta, dan cara mengenali bentuk aljabar melalui contoh sederhana.",
  learningObjectives: ["Mengidentifikasi variabel", "Membedakan koefisien dan konstanta"],
  keywords: ["variabel", "koefisien", "konstanta"],
  chapters: [{ seconds: 0, title: "Pembukaan" }, { seconds: 93, title: "Mengenal variabel" }, { seconds: 180, title: "Contoh bentuk aljabar" }],
  includeWebsite: true
};
describe("YouTube metadata", () => {
  it("creates Indonesian metadata and chapter timestamps within upload field limits", () => {
    const result = buildYouTubeMetadata(sample);
    expect(result.title).toBe("G07-M04 · Bentuk Aljabar | CADAS");
    expect(result.title.length).toBeLessThanOrEqual(100);
    expect(result.categoryId).toBe("27");
    expect(result.language).toBe("id");
    expect(result.tags).toContain("Matematika");
    expect(result.chapters[1].time).toBe("01:33");
    expect(result.description).toContain("lescadas.site");
  });
  it("normalizes untrusted whitespace and de-duplicates tags", () => {
    const result = buildYouTubeMetadata({ ...sample, title: "  Bentuk\nAljabar ", keywords: ["variabel", "variabel"] });
    expect(result.title).toBe("G07-M04 · Bentuk Aljabar | CADAS");
    expect(result.tags.filter((tag) => tag === "variabel")).toHaveLength(1);
  });
  it("rejects oversized subjects and metadata", () => {
    expect(() => buildYouTubeMetadata({ ...sample, subject: "M".repeat(81) })).toThrow();
  });
  it("caps public description and tag list", () => {
    const result = buildYouTubeMetadata({ ...sample, videoDescription: "Belajar. ".repeat(600) });
    expect(result.title.length).toBeLessThanOrEqual(100);
    expect(result.description.length).toBeLessThanOrEqual(5000);
    expect(result.tags.length).toBeLessThanOrEqual(30);
  });
  it("keeps YouTube tags inside the 500-character weighted budget", () => {
    const result = buildYouTubeMetadata({
      ...sample,
      keywords: Array.from({ length: 20 }, (_, index) => "kata kunci pendidikan " + index)
    });
    const weightedLength = result.tags.reduce((total, tag) => total + tag.length + (tag.includes(" ") ? 2 : 0), 0) + Math.max(0, result.tags.length - 1);
    expect(weightedLength).toBeLessThanOrEqual(500);
    expect(result.tags.every((tag) => tag.length <= 100)).toBe(true);
  });
  it("removes invalid angle brackets from public metadata without corrupting line breaks", () => {
    const result = buildYouTubeMetadata({
      ...sample,
      title: "Bentuk <Aljabar>",
      videoDescription: "Pelajari <variabel> dan koefisien.\\nContoh kedua ada di bawah."
    });
    expect(result.title).not.toMatch(/[<>]/);
    expect(result.description).not.toMatch(/[<>]/);
    expect(result.description).toContain("Contoh kedua");
  });
  it("rejects manual chapters that do not satisfy YouTube chapter requirements", () => {
    expect(() => buildYouTubeMetadata({ ...sample, chapters: [{ seconds: 10, title: "Awal" }, { seconds: 30, title: "Lanjut" }] })).toThrow();
  });
});
