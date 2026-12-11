import { z } from "zod";

export const youtubeThemeIds = ["math-chalkboard", "concept-spotlight", "practice-challenge", "general-learning"] as const;

export const youtubeMetadataSchema = z.object({
  title: z.string().trim().min(1).max(100),
  description: z.string().max(5000),
  tags: z.array(z.string().trim().min(1).max(100)).max(30),
  hashtags: z.array(z.string().regex(/^#[\p{L}\p{N}_]+$/u)).max(15),
  categoryId: z.string().regex(/^\d{1,3}$/),
  language: z.string().default("id"),
  playlistTitle: z.string().max(150).optional(),
  chapters: z.array(z.object({
    time: z.string().regex(/^\d{2}:\d{2}(?::\d{2})?$/),
    title: z.string().min(1).max(120)
  })).default([])
}).superRefine((value, context) => {
  const totalCharacters = value.tags.reduce((total, tag) => total + tag.length + (tag.includes(" ") ? 2 : 0), 0) + Math.max(0, value.tags.length - 1);
  if (totalCharacters > 500) {
    context.addIssue({ code: "custom", path: ["tags"], message: "YouTube tags must fit within 500 characters including separators and quoted multi-word tags." });
  }
});
export type YouTubeMetadata = z.infer<typeof youtubeMetadataSchema>;

export const youtubePackageInputSchema = z.object({
  title: z.string().trim().min(2).max(120),
  subject: z.string().trim().min(2).max(80),
  grade: z.string().trim().min(1).max(80),
  series: z.string().trim().min(1).max(100).default("CADAS Belajar"),
  lessonNumber: z.string().max(30).optional(),
  theme: z.enum(youtubeThemeIds).default("math-chalkboard"),
  videoDescription: z.string().trim().min(20).max(10000),
  learningObjectives: z.array(z.string().trim().min(3).max(200)).max(8).default([]),
  keywords: z.array(z.string().trim().min(2).max(40)).max(20).default([]),
  sourceVideo: z.string().optional(),
  durationSeconds: z.number().int().positive().optional(),
  chapters: z.array(z.object({
    seconds: z.number().int().nonnegative(),
    title: z.string().min(1).max(120)
  })).default([]),
  includeWebsite: z.boolean().default(true)
}).superRefine((value, context) => {
  if (value.chapters.length > 0) {
    const ordered = [...value.chapters].sort((a, b) => a.seconds - b.seconds);
    if (ordered.length < 3) {
      context.addIssue({ code: "custom", path: ["chapters"], message: "YouTube chapters require at least three timestamps." });
    }
    if (ordered[0]?.seconds !== 0) {
      context.addIssue({ code: "custom", path: ["chapters"], message: "The first YouTube chapter must begin at 00:00." });
    }
    for (let index = 1; index < ordered.length; index += 1) {
      if (ordered[index].seconds - ordered[index - 1].seconds < 10) {
        context.addIssue({ code: "custom", path: ["chapters", index], message: "YouTube chapters must be at least 10 seconds apart." });
      }
    }
    if (value.durationSeconds && ordered.some((chapter) => chapter.seconds >= value.durationSeconds!)) {
      context.addIssue({ code: "custom", path: ["chapters"], message: "Chapter timestamps must be inside the video duration." });
    }
  }
});
export type YouTubePackageInput = z.infer<typeof youtubePackageInputSchema>;

export function normalizeYouTubeText(value: string): string {
  return value.normalize("NFKC").split("").map((character) => {
    const code = character.codePointAt(0) ?? 0;
    return code <= 0x1f || code === 0x7f || character === "<" || character === ">" ? " " : character;
  }).join("").replace(/\s+/g, " ").trim();
}
function normalizeYouTubeDescription(value: string): string {
  return value.normalize("NFKC").split("").map((character) => {
    const code = character.codePointAt(0) ?? 0;
    if (character === "\n" || character === "\r" || character === "\t") return character;
    return code <= 0x1f || code === 0x7f || character === "<" || character === ">" ? " " : character;
  }).join("").replaceAll("\r\n", "\n").replaceAll("\r", "\n");
}
function buildYouTubeTags(values: string[]): string[] {
  const candidates = unique(values.map(normalizeYouTubeText)).filter((tag) => tag.length <= 100);
  const tags: string[] = [];
  let total = 0;
  for (const tag of candidates) {
    const next = total + (tags.length ? 1 : 0) + tag.length + (tag.includes(" ") ? 2 : 0);
    if (next > 500) continue;
    tags.push(tag);
    total = next;
    if (tags.length === 30) break;
  }
  return tags;
}
function slug(value: string): string {
  return normalizeYouTubeText(value).replace(/[^\p{L}\p{N}]+/gu, "");
}
function unique(items: string[]): string[] {
  return [...new Set(items.map((item) => item.trim()).filter(Boolean))];
}
export function formatYouTubeChapter(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const remainder = safe % 60;
  return hours
    ? [hours, minutes, remainder].map((part) => String(part).padStart(2, "0")).join(":")
    : [minutes, remainder].map((part) => String(part).padStart(2, "0")).join(":");
}

export function buildYouTubeMetadata(inputValue: unknown): YouTubeMetadata {
  const input = youtubePackageInputSchema.parse(inputValue);
  const cleanTitle = normalizeYouTubeText(input.title);
  const title = ((input.lessonNumber ? normalizeYouTubeText(input.lessonNumber) + " · " : "") + cleanTitle + " | CADAS").slice(0, 100);
  const objectives = input.learningObjectives.length
    ? "\n\nTujuan pembelajaran:\n" + input.learningObjectives.map((item) => "• " + normalizeYouTubeText(item)).join("\n")
    : "";
  const chapters = [...input.chapters].sort((a, b) => a.seconds - b.seconds);
  const chapterText = chapters.length
    ? "\n\n" + chapters.map((chapter) => formatYouTubeChapter(chapter.seconds) + " " + normalizeYouTubeText(chapter.title)).join("\n")
    : "";
  const source = input.sourceVideo ? "\n\nVideo pembelajaran: " + normalizeYouTubeText(input.sourceVideo) : "";
  const website = input.includeWebsite ? "\n\nMateri belajar dan latihan: https://lescadas.site" : "";
  const hashtags = unique([
    "#CADAS",
    "#Pendidikan",
    "#" + slug(input.subject),
    ...input.keywords.slice(0, 5).map((keyword) => "#" + slug(keyword))
  ]).filter((tag) => tag !== "#").slice(0, 10);
  const description = [
    cleanTitle, "", normalizeYouTubeDescription(input.videoDescription.trim()), objectives, chapterText, source, website, "", hashtags.join(" ")
  ].join("\n").replace(/\n{3,}/g, "\n\n").trim().slice(0, 5000);
  const tags = buildYouTubeTags([
    "CADAS", "belajar " + input.subject, input.subject, input.grade, input.series, cleanTitle,
    ...input.keywords, "video pembelajaran", "pendidikan Indonesia"
  ]);
  return youtubeMetadataSchema.parse({
    title, description, tags, hashtags, categoryId: "27", language: "id",
    playlistTitle: input.series,
    chapters: chapters.map((chapter) => ({
      time: formatYouTubeChapter(chapter.seconds),
      title: normalizeYouTubeText(chapter.title)
    }))
  });
}
