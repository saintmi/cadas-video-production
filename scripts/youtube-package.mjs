import { createHash } from "node:crypto";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { buildLessonExperience } from "../src/creative/lesson-experience.mjs";
import { thematicChapterCatalog } from "../src/creative/thematic-chapters.mjs";
import { resolveChapterOutputPath } from "../src/creative/chapter-storage.mjs";
import { reusableThemeLibrary } from "../src/creative/theme-library.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const [inputArgument, outputArgument] = process.argv.slice(2);
if (!inputArgument) {
  process.stderr.write("Usage: npm run youtube:build -- <input.json> [output-directory]\n");
  process.exit(2);
}
const inputPath = path.resolve(inputArgument);
const input = JSON.parse(await readFile(inputPath, "utf8"));
if (!input || typeof input !== "object" || Array.isArray(input)) throw new Error("YouTube input must be a JSON object.");
const requireText = (value, label, min, max) => {
  if (typeof value !== "string" || value.trim().length < min || value.trim().length > max) {
    throw new Error(label + " must be " + min + "\u2013" + max + " characters.");
  }
};
requireText(input.title, "title", 2, 120);
requireText(input.subject, "subject", 2, 80);
requireText(input.grade, "grade", 1, 80);
requireText(input.videoDescription, "videoDescription", 20, 10000);
if (input.series !== undefined) requireText(input.series, "series", 1, 150);
if (input.lessonNumber !== undefined) requireText(input.lessonNumber, "lessonNumber", 1, 30);
if (input.durationSeconds !== undefined && (!Number.isSafeInteger(input.durationSeconds) || input.durationSeconds <= 0)) {
  throw new Error("durationSeconds must be a positive integer.");
}
if (input.sourceVideo !== undefined) {
  let source;
  try { source = new URL(input.sourceVideo); } catch { throw new Error("sourceVideo must be a valid public HTTP(S) URL."); }
  if (!["http:", "https:"].includes(source.protocol)) throw new Error("sourceVideo must use HTTP(S).");
}
if (input.learningObjectives !== undefined && (!Array.isArray(input.learningObjectives) || input.learningObjectives.length > 8 || input.learningObjectives.some((item) => typeof item !== "string" || item.trim().length < 3 || item.trim().length > 200))) {
  throw new Error("learningObjectives must contain at most 8 strings of 3\u2013200 characters.");
}
if (input.keywords !== undefined && (!Array.isArray(input.keywords) || input.keywords.length > 20 || input.keywords.some((item) => typeof item !== "string" || item.trim().length < 2 || item.trim().length > 40))) {
  throw new Error("keywords must contain at most 20 strings of 2\u201340 characters.");
}
if (input.chapters !== undefined && !Array.isArray(input.chapters)) throw new Error("chapters must be an array.");
const presets = {
  "adventure-quest": { bg: "#0b2c58", panel: "#124a82", accent: "#ffd43b", text: "#ffffff", label: "MISI MATEMATIKA" },
  "math-chalkboard": { bg: "#101b2a", panel: "#1b2b40", accent: "#f2c94c", text: "#f7f4e9", label: "MATEMATIKA" },
  "concept-spotlight": { bg: "#101f35", panel: "#173b53", accent: "#62d5c3", text: "#f4f7fb", label: "KONSEP INTI" },
  "practice-challenge": { bg: "#251a36", panel: "#402650", accent: "#ffba69", text: "#fff5e9", label: "LATIHAN SOAL" },
  "general-learning": { bg: "#13263b", panel: "#1e4052", accent: "#8ac6ff", text: "#f7fbff", label: "CADAS BELAJAR" }
};
const registeredChapter = input.chapterCode ? thematicChapterCatalog[input.chapterCode] : undefined;
if (input.chapterCode && !registeredChapter) throw new Error("Unknown chapterCode; register its chapter dossier before generating official chapter outputs.");
const chapterBrief = input.creativeBrief ?? registeredChapter;
const outputDir = outputArgument ? path.resolve(outputArgument) : registeredChapter ? resolveChapterOutputPath(root, { code: registeredChapter.chapterCode, directory: registeredChapter.directory }, input.outputArtifactId ?? "youtube-package") : null;
if (!outputDir) throw new Error("An output directory is required when no registered chapterCode is provided.");
const experience = chapterBrief ? buildLessonExperience({ ...chapterBrief, learningObjectives: input.learningObjectives }) : null;
const themeReference = registeredChapter?.reusableThemeId ? reusableThemeLibrary[registeredChapter.reusableThemeId] : null;
if (registeredChapter?.reusableThemeId && !themeReference) throw new Error("Unknown reusableThemeId in chapter registry.");
const themeId = input.theme ?? chapterBrief?.visualPreset ?? "math-chalkboard";
const theme = presets[themeId];
if (!theme) throw new Error("Unknown theme preset: " + themeId);
const clean = (value) => String(value ?? "").normalize("NFKC").split("").map((character) => {
  const code = character.codePointAt(0) ?? 0;
  return code <= 0x1f || code === 0x7f || character === "<" || character === ">" ? " " : character;
}).join("").replace(/\s+/g, " ").trim();
const cleanDescription = (value) => String(value ?? "").normalize("NFKC").split("").map((character) => {
  if (character === "\n" || character === "\r" || character === "\t") return character;
  const code = character.codePointAt(0) ?? 0;
  return code <= 0x1f || code === 0x7f || character === "<" || character === ">" ? " " : character;
}).join("").replaceAll("\r\n", "\n").replaceAll("\r", "\n");
function wrapTitle(value) {
  const words = value.split(/\s+/);
  const lines = [];
  let line = "";
  for (const word of words) {
    const next = line ? line + " " + word : word;
    if (next.length > 22 && line) { lines.push(line); line = word; }
    else line = next;
  }
  if (line) lines.push(line);
  if (lines.length > 3) {
    lines.length = 3;
    lines[2] = lines[2].slice(0, 19).trimEnd() + "\u2026";
  }
  return lines;
}
const escapeXml = (value) => clean(value).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&apos;");
const title = clean(input.useSessionTitle === true ? input.title : (experience?.thematicTitle ?? input.title));
const academicSubtitle = clean(input.useSessionTitle === true ? (input.academicSubtitle ?? experience?.academicSubtitle ?? input.title) : (experience?.academicSubtitle ?? input.academicSubtitle ?? input.title));
const subject = clean(input.subject).toUpperCase();
const grade = clean(input.grade).toUpperCase();
if (title.length < 2 || title.length > 120 || subject.length < 2 || subject.length > 80 || grade.length > 80) throw new Error("Title, subject or grade is outside its accepted length.");
await mkdir(outputDir,{recursive:true});
const titleFontSize = 58;
const titleLines = wrapTitle(title);
const rawChapters = input.chapters ?? [];
if (rawChapters.some((chapter) => !chapter || !Number.isSafeInteger(chapter.seconds) || chapter.seconds < 0 || typeof chapter.title !== "string" || chapter.title.trim().length < 1 || chapter.title.trim().length > 120)) {
  throw new Error("Each chapter needs a non-negative integer seconds value and a 1\u2013120 character title.");
}
const chapterData = [...rawChapters].sort((a,b)=>a.seconds-b.seconds);
if (chapterData.length > 0) {
  if (chapterData.length < 3) throw new Error("YouTube chapters require at least three timestamps.");
  if (chapterData[0].seconds !== 0) throw new Error("The first YouTube chapter must begin at 00:00.");
  for (let index = 1; index < chapterData.length; index += 1) {
    if (chapterData[index].seconds - chapterData[index - 1].seconds < 10) throw new Error("YouTube chapters must be at least 10 seconds apart.");
  }
  if (input.durationSeconds && chapterData.some((chapter) => chapter.seconds >= input.durationSeconds)) throw new Error("Chapter timestamps must be inside the video duration.");
}
// Optional chapter-appropriate illustration: the decorative math object must match
// the chapter's actual mathematics (fail-closed validation; defaults keep the
// historical algebra board for backward compatibility with registered chapters).
const boardLines = input.illustrationBoardLines === undefined ? ["3x + 2x", "= 5x"] : input.illustrationBoardLines;
const tileTexts = input.illustrationTiles === undefined ? [{ text: "x" }, { text: "2x" }] : input.illustrationTiles;
if (!Array.isArray(boardLines) || boardLines.length !== 2 || boardLines.some((line) => typeof line !== "string" || clean(line).length < 1 || clean(line).length > 16)) {
  throw new Error("illustrationBoardLines must be an array of exactly two strings of 1\u201316 characters.");
}
if (!Array.isArray(tileTexts) || tileTexts.length !== 2 || tileTexts.some((tile) => !tile || typeof tile.text !== "string" || clean(tile.text).length < 1 || clean(tile.text).length > 4)) {
  throw new Error("illustrationTiles must be an array of exactly two objects with 1\u20134 character text values.");
}
const boardFontSize = (value) => (value.length > 12 ? 20 : value.length > 9 ? 26 : 34);
const svg = `<svg width="1280" height="720" viewBox="0 0 1280 720" xmlns="http://www.w3.org/2000/svg">
<defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="${theme.bg}"/><stop offset="1" stop-color="#07111f"/></linearGradient><pattern id="grid" width="36" height="36" patternUnits="userSpaceOnUse"><path d="M36 0H0V36" fill="none" stroke="#ffffff" stroke-opacity=".045"/></pattern></defs>
<rect width="1280" height="720" fill="url(#bg)"/><rect width="1280" height="720" fill="url(#grid)"/>
<path d="M0 530 Q320 455 610 555 T1280 500 V720 H0Z" fill="${theme.panel}" opacity=".42"/>
<rect x="72" y="64" width="1136" height="592" rx="34" fill="${theme.panel}" opacity=".34" stroke="#ffffff" stroke-opacity=".2"/>
<rect x="106" y="102" width="310" height="50" rx="25" fill="${theme.accent}"/>
<text x="261" y="135" font-family="Arial,sans-serif" font-weight="700" font-size="22" text-anchor="middle" fill="#101827">${escapeXml(theme.label)}</text>
<text x="106" y="230" font-family="Arial,sans-serif" font-weight="700" font-size="27" fill="${theme.text}" opacity=".85">${escapeXml(subject)} \u00b7 ${escapeXml(grade)}</text>
<text x="106" y="320" font-family="Arial,sans-serif" font-weight="800" font-size="${titleFontSize}" fill="${theme.text}">${titleLines.map((line,index)=>`<tspan x="106" dy="${index===0?0:64}">${escapeXml(line)}</tspan>`).join("")}</text>
<text x="106" y="500" font-family="Arial,sans-serif" font-weight="700" font-size="29" fill="${theme.accent}">${escapeXml(academicSubtitle)}</text>
<rect x="106" y="568" width="500" height="5" rx="2" fill="${theme.accent}"/>
<text x="106" y="620" font-family="Arial,sans-serif" font-size="23" letter-spacing="4" fill="${theme.text}" opacity=".86">BELAJAR CERDAS \u00b7 BERSAMA CADAS</text>
<g transform="translate(820 290)">
 <circle cx="170" cy="150" r="145" fill="${theme.accent}" opacity=".13"/>
 <rect x="62" y="42" width="235" height="190" rx="26" fill="#09213e" stroke="${theme.accent}" stroke-width="8"/>
 <rect x="84" y="65" width="190" height="142" rx="16" fill="#0e3d70"/>
 <text x="179" y="112" text-anchor="middle" font-family="Arial,sans-serif" font-size="${boardFontSize(clean(boardLines[0]))}" font-weight="800" fill="#ffffff">${escapeXml(boardLines[0])}</text>
 <text x="179" y="158" text-anchor="middle" font-family="Arial,sans-serif" font-size="${Math.min(31, boardFontSize(clean(boardLines[1])))}" font-weight="800" fill="${theme.accent}">${escapeXml(boardLines[1])}</text>
 <circle cx="179" cy="18" r="22" fill="${theme.accent}"/>
 <path d="M179 0V-28 M150 244h58" stroke="${theme.accent}" stroke-width="12" stroke-linecap="round"/>
 <rect x="0" y="270" width="112" height="70" rx="18" fill="#ef476f" stroke="#ffffff" stroke-width="5"/>
 <text x="56" y="316" text-anchor="middle" font-family="Arial,sans-serif" font-size="34" font-weight="800" fill="#ffffff">${escapeXml(tileTexts[0].text)}</text>
 <rect x="220" y="270" width="112" height="70" rx="18" fill="#12b8d5" stroke="#ffffff" stroke-width="5"/>
 <text x="276" y="316" text-anchor="middle" font-family="Arial,sans-serif" font-size="34" font-weight="800" fill="#ffffff">${escapeXml(tileTexts[1].text)}</text>
 <path d="M112 305h108" stroke="#ffffff" stroke-width="8" stroke-dasharray="12 10"/>
</g></svg>`;
const logoPath = path.join(root,"assets/branding/cadas-logo.png");
const logo = await sharp(logoPath).resize({width:180,height:180,fit:"inside"}).png().toBuffer();
const thumbnailBuffer = await sharp(Buffer.from(svg)).composite([{input:logo,left:1010,top:100}]).png().toBuffer();
const thumbnailPath = path.join(outputDir,"youtube-thumbnail.png");
await writeFile(thumbnailPath,thumbnailBuffer);
const cleanTitle = clean(input.useSessionTitle === true ? input.title : (experience?.thematicTitle ?? input.title));
const tagSlug = (value) => clean(value).replace(/[^\p{L}\p{N}]+/gu,"");
const timecode = (seconds) => {
  const value=Math.max(0,Math.floor(seconds)), h=Math.floor(value/3600), m=Math.floor(value%3600/60), s=value%60;
  return h ? [h,m,s].map(part=>String(part).padStart(2,"0")).join(":") : [m,s].map(part=>String(part).padStart(2,"0")).join(":");
};
const tagCandidates=[...new Set(["CADAS","belajar "+clean(input.subject),clean(input.subject),clean(input.grade),clean(input.series ?? "CADAS Belajar"),cleanTitle,academicSubtitle,...(experience?.academicFocus ?? []),...(input.keywords ?? []).map(clean),"video pembelajaran","pendidikan Indonesia"].map(tag=>tag.slice(0,100)).filter(Boolean))];
const tags=[];
let tagCharacters=0;
for(const tag of tagCandidates){
 const next=tagCharacters+(tags.length?1:0)+tag.length+(tag.includes(" ")?2:0);
 if(next>500) continue;
 tags.push(tag);
 tagCharacters=next;
 if(tags.length===30) break;
}
const hashtags=[...new Set(["#CADAS","#Pendidikan","#"+tagSlug(input.subject),...(input.keywords ?? []).slice(0,5).map(item=>"#"+tagSlug(item))])].filter(item=>item!=="#").slice(0,10);
const objectiveText=(input.learningObjectives ?? []).length ? "\n\nTujuan pembelajaran:\n"+input.learningObjectives.map(item=>"\u2022 "+clean(item)).join("\n") : "";
const chapterText=chapterData.length ? "\n\n"+chapterData.map(item=>timecode(item.seconds)+" "+clean(item.title)).join("\n") : "";
const source=input.sourceVideo ? "\n\nVideo pembelajaran: "+clean(input.sourceVideo) : "";
const website=input.includeWebsite===false ? "" : "\n\nMateri belajar dan latihan: https://lescadas.site";
const storyText=experience ? "\n\nMisi cerita: "+experience.premise+"\nPeranmu: "+experience.studentRole+". Dunia misi: "+experience.world+".\nPertanyaan pembuka: "+experience.hookQuestion+"\n\nMateri matematika: "+experience.academicSubtitle : "";
const description=[cleanTitle,experience ? experience.academicSubtitle : "",cleanDescription(input.videoDescription).trim(),storyText,objectiveText,chapterText,source,website,"",hashtags.join(" ")].join("\n").replace(/\n{3,}/g,"\n\n").trim().slice(0,5000);
// Session-specific packages (useSessionTitle === true) carry the owner-approved
// per-session framing, so their own academicSubtitle wins over the chapter-level
// one in the public title; regeneration must reproduce committed titles exactly.
const publicAcademicSubtitle = clean(input.useSessionTitle === true ? (input.academicSubtitle ?? experience?.academicSubtitle ?? "") : (experience?.academicSubtitle ?? input.academicSubtitle ?? ""));
const metadata={
  title:((clean(input.lessonNumber) ? clean(input.lessonNumber)+" \u00b7 " : "")+cleanTitle+(publicAcademicSubtitle ? " \u2014 "+publicAcademicSubtitle : "")+" | CADAS").slice(0,100),
  description,tags,hashtags,categoryId:"27",language:"id",
  playlistTitle:clean(input.series ?? "CADAS Belajar"),
  chapters:chapterData.map(item=>({time:timecode(item.seconds),title:clean(item.title)}))
};
const sha256=createHash("sha256").update(thumbnailBuffer).digest("hex");
if (themeReference) await writeFile(path.join(outputDir,"theme-reference.json"),JSON.stringify(themeReference,null,2)+"\n");
if (experience) {
  await writeFile(path.join(outputDir,"creative-brief.json"),JSON.stringify(experience,null,2)+"\n");
  await writeFile(path.join(outputDir,"lesson-storyboard.json"),JSON.stringify({
    chapterCode: experience.chapterCode,
    title: experience.thematicTitle,
    academicSubtitle: experience.academicSubtitle,
    beats: experience.engagementArc,
    sessionArc: chapterBrief.sessionArc,
    visualMotifs: experience.visualMotifs,
    reusableThemeId: experience.reusableThemeId,
    themeReference
  },null,2)+"\n");
}
await writeFile(path.join(outputDir,"youtube-metadata.json"),JSON.stringify(metadata,null,2)+"\n");
await writeFile(path.join(outputDir,"youtube-title.txt"),metadata.title+"\n");
await writeFile(path.join(outputDir,"youtube-description.txt"),metadata.description+"\n");
await writeFile(path.join(outputDir,"youtube-tags.csv"),"tag\n"+tags.map(tag=>'"'+tag.replace(/"/g,'""')+'"').join("\n")+"\n");
const uploadChecklist = {
  status: "requires_operator_review",
  audience: { selected: null, allowed: ["made_for_kids", "not_made_for_kids"], required: true, note: "Choose based on the intended audience and applicable policy; do not infer solely from school grade." },
  visibility: { selected: "private", requiredReviewBeforePublic: true },
  alteredOrSyntheticContentDisclosure: { selected: null, allowed: ["yes", "no"], required: true, note: "Review whether realistic altered or synthetic content requires disclosure." },
  paidPromotionDisclosure: { selected: null, allowed: ["yes", "no"], required: true },
  license: { selected: null, allowed: ["standard_youtube_license", "creative_commons"], required: true, note: "Confirm ownership and permission for all visual, audio and third-party assets." },
  captions: { status: "verify_indonesian_captions" },
  thumbnail: { status: "review_readability_and_branding" },
  academicAccuracy: { status: "human_approval_required" },
  linksAndDescription: { status: "review_all_public_links_and_claims" },
  playlist: { suggestion: metadata.playlistTitle, action: "select_existing_or_create_manually" }
};
await writeFile(path.join(outputDir,"youtube-upload-checklist.json"),JSON.stringify(uploadChecklist,null,2)+"\n");
await writeFile(path.join(outputDir,"input-snapshot.json"),JSON.stringify(input,null,2)+"\n");
if (registeredChapter) {
  await writeFile(path.join(outputDir,"chapter-provenance.json"),JSON.stringify({
    chapterCode: registeredChapter.chapterCode,
    canonicalTitle: registeredChapter.canonicalTitle,
    thematicTitle: registeredChapter.thematicTitle,
    thematicTitleStatus: registeredChapter.thematicTitleStatus,
    reusableThemeId: registeredChapter.reusableThemeId,
    sourceOfTruth: registeredChapter.sourceOfTruth,
    inputSnapshot: "input-snapshot.json"
  },null,2)+"\n");
}
await writeFile(path.join(outputDir,"youtube-package-report.json"),JSON.stringify({
 status:"prepared_not_published",chapterCode: registeredChapter?.chapterCode ?? null,
 canonicalTitle: registeredChapter?.canonicalTitle ?? null,
 thematicTitleStatus: registeredChapter?.thematicTitleStatus ?? null,
 reusableThemeId: registeredChapter?.reusableThemeId ?? null,
 sourceOfTruth: registeredChapter?.sourceOfTruth ?? null,
 theme:themeId,thumbnail:{file:"youtube-thumbnail.png",width:1280,height:720,mimeType:"image/png",sha256},
 metadataFiles:["youtube-metadata.json","youtube-title.txt","youtube-description.txt","youtube-tags.csv","youtube-upload-checklist.json","input-snapshot.json",...(themeReference?["theme-reference.json"]:[]),...(registeredChapter?["chapter-provenance.json"]:[]),...(experience?["creative-brief.json","lesson-storyboard.json"]:[])]
},null,2)+"\n");
process.stdout.write(JSON.stringify({outputDir,thumbnailPath,sha256,title:metadata.title,tagCount:tags.length,chapters:metadata.chapters.length})+"\n");
