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
    const result = buildYouTubeMetadata({ ...sample, videoDescription: "Belajar. ".repeat(4000) });
    expect(result.title.length).toBeLessThanOrEqual(100);
    expect(result.description.length).toBeLessThanOrEqual(5000);
    expect(result.tags.length).toBeLessThanOrEqual(30);
  });
});
