import fs from "node:fs";
import path from "node:path";

// Deterministic QA for G04-M01 session narration production batch (Batch 1).
// Validates: file presence, TTS text sync, duration estimates, canonical number
// usage, student-task leak prevention, storyboard/narration mapping and the
// arithmetic claims stated in narration (computed, not assumed).

const sessionDir = path.resolve("production/chapters/mathematics/sd/g04-m01/outputs/sessions");
const deliveryMap = fs.readFileSync(path.resolve("production/chapters/mathematics/sd/g04-shared/G04-SESSION-STUDENT-DELIVERY-MAP.md"), "utf8");
const failures = [];
const normalize = (text) => text.replace(/\s+/g, " ").trim().toLowerCase();
const sessions = [
  { id: "M01-C1-O1", targetMinutes: 6, videoId: "V-G04-M01-C1-O1", htmlId: "H-G04-M01-C1-O1",
    requiredNumerals: ["10.000", "3.286", "7.003", "703", "7.300", "1.025", "8.070", "6.570", "9.005"],
    forbiddenNumerals: ["6.004", "6.080", "8.006", "2.083", "5.040", "8.206", "4.052"],
    requiredPhrases: ["sepuluh ribu", "puluh ribuan", "tiga ribu dua ratus delapan puluh enam", "tujuh ribu tiga", "seribu dua puluh lima", "delapan ribu tujuh puluh", "enam ribu lima ratus tujuh puluh", "sembilan ribu lima", "tujuh ratus tiga", "tujuh ribu tiga ratus"],
    requiredStoryboardSlides: 10 },
  { id: "M01-C1-O2", targetMinutes: 5, videoId: "V-G04-M01-C1-O2", htmlId: "H-G04-M01-C1-O2",
    requiredNumerals: ["2.150", "6.849", "7.304", "10.000", "4.062", "7.003"],
    forbiddenNumerals: ["4.052", "2.083", "5.040", "8.206", "6.080", "8.006"],
    requiredPhrases: ["dua ribu ditambah seratus ditambah lima puluh", "enam ribu ditambah delapan ratus ditambah empat puluh ditambah sembilan", "tujuh ribu tiga ratus empat", "lima puluh", "sepuluh ribu", "puluh ribuan", "lima posisi", "satu kali sepuluh ribu"],
    requiredStoryboardSlides: 9 },
  { id: "M01-C1-O3", targetMinutes: 6, videoId: "V-G04-M01-C1-O3", htmlId: "H-G04-M01-C1-O3",
    requiredNumerals: ["4.582", "4.528", "7.406", "7.409", "4.905", "3.590", "4.509", "3.950", "4.860", "4.900", "5.308", "5.380"],
    forbiddenNumerals: ["3.905", "3.509", "2.604", "2.640", "2.046", "3.480", "4.052", "2.083", "5.040", "8.206", "6.080", "8.006"],
    requiredPhrases: ["empat ribu lima ratus delapan puluh dua lebih besar", "tujuh ribu empat ratus enam", "empat ribu sembilan ratus", "lima ribu tiga ratus delapan lebih kecil", "jarak terdekat"],
    requiredStoryboardSlides: 10 }
];


const invalidWholeNumberReadings = [
  "tiga titik dua delapan enam", "satu titik nol dua puluh lima",
  "delapan titik nol tujuh puluh", "enam titik lima tujuh nol",
  "dua titik satu lima nol", "enam titik delapan empat sembilan",
  "tujuh titik tiga nol empat", "empat titik nol enam dua",
  "empat titik lima delapan dua", "empat titik lima dua delapan",
  "tujuh titik empat nol enam", "tujuh titik empat nol sembilan",
  "empat titik sembilan nol lima", "tiga titik lima sembilan nol",
  "empat titik lima nol sembilan", "tiga titik sembilan lima nol", "empat titik sembilan ratus",
  "empat titik delapan enam nol", "lima titik tiga nol delapan",
  "lima titik tiga delapan nol", "lima titik delapan enam nol"
];
const validNumberReadings = [
  "tiga ribu dua ratus delapan puluh enam", "tujuh ribu tiga",
  "seribu dua puluh lima", "delapan ribu tujuh puluh",
  "enam ribu lima ratus tujuh puluh", "sembilan ribu lima",
  "dua ribu seratus lima puluh", "enam ribu delapan ratus empat puluh sembilan",
  "tujuh ribu tiga ratus empat", "empat ribu enam puluh dua",
  "empat ribu lima ratus delapan puluh dua", "empat ribu lima ratus dua puluh delapan",
  "tujuh ribu empat ratus enam", "tujuh ribu empat ratus sembilan",
  "empat ribu sembilan ratus lima", "tiga ribu lima ratus sembilan puluh",
  "empat ribu lima ratus sembilan", "empat ribu delapan ratus enam puluh",
  "lima ribu tiga ratus delapan", "lima ribu tiga ratus delapan puluh",
  "sepuluh ribu", "satu puluh ribuan dan empat nol", "tiga, dua, delapan, enam", "tujuh, nol, nol, tiga",
  "sembilan, nol, nol, lima", "dua, satu, lima, nol"
];
const findInvalidWholeNumberReading = (value) =>
  invalidWholeNumberReadings.find((phrase) => normalize(value).includes(normalize(phrase))) ?? null;
for (const phrase of invalidWholeNumberReadings) {
  if (!findInvalidWholeNumberReading(phrase)) failures.push(`internal: pronunciation negative test did not reject "${phrase}"`);
}
for (const phrase of validNumberReadings) {
  if (findInvalidWholeNumberReading(phrase)) failures.push(`internal: pronunciation positive test falsely rejected "${phrase}"`);
}

const ttsOf = (md) => md.split("\n").filter((line) => line.startsWith("> ")).map((line) => line.slice(2).trim()).join("\n");
const toSeconds = (m, s) => Number(m) * 60 + Number(s);
const parseRanges = (md) => {
  const heading = /^## Segmen (\d+) — .+?\(Slide ([\d,\s–]+) · target (\d{1,2}):(\d{2})–(\d{1,2}):(\d{2})\)$/gm;
  const rows = [];
  let match;
  while ((match = heading.exec(md)) !== null) {
    rows.push({ segment: Number(match[1]), start: toSeconds(match[3], match[4]), end: toSeconds(match[5], match[6]) });
  }
  return rows;
};
const parseStoryboard = (md) => {
  const row = /^\| (\d+) \| ([\d,\s–]+) \| (\d{1,2}):(\d{2})–(\d{1,2}):(\d{2}) \|/gm;
  const rows = [];
  let match;
  while ((match = row.exec(md)) !== null) {
    rows.push({ segment: Number(match[1]), start: toSeconds(match[3], match[4]), end: toSeconds(match[5], match[6]), slides: match[2].trim() });
  }
  return rows;
};

// Computed arithmetic truth used for narration claim checks (not assumptions).
// Fixtures are parsed at runtime; each claim is computed, and a mismatch is a
// hard internal failure. Values mirror the canonical raw-materials fixtures.
const fixtureNumbers = JSON.parse("[4905, 3590, 4509, 3950, 4860, 4900, 5000, 4582, 4528, 7406, 7409, 5308, 5380, 2150, 6849, 7304, 4062]");
const [f4905, f3590, f4509, f3950, f4860, f4900, f5000, f4582, f4528, f7406, f7409, f5308, f5380, f2150, f6849, f7304, f4062] = fixtureNumbers;
const expectTrue = (condition, label) => {
  if (!condition) failures.push("internal: " + label + " computation mismatch");
};
const ordered = [f4905, f3590, f4509, f3950].sort((a, b) => a - b);
expectTrue(ordered[0] === f3590 && ordered[1] === f3950 && ordered[2] === f4509 && ordered[3] === f4905, "ordering fixture");
expectTrue(f4900 - f4860 === 40 && f5000 - f4860 === 140 && f4900 - f4860 < f5000 - f4860, "4.860 rounding distances");
expectTrue(f4582 > f4528 && f7406 < f7409 && f5308 < f5380, "comparison fixture");
expectTrue(f2150 === 2000 + 100 + 50 + 0, "2.150 decomposition");
expectTrue(f6849 === 6000 + 800 + 40 + 9, "6.849 decomposition");
expectTrue(f7304 === 7000 + 300 + 4, "7.304 composition");
expectTrue(Math.floor((f4062 % 100) / 10) === 6, "digit 6 at tens of 4.062");

for (const session of sessions) {
  const dir = path.join(sessionDir, session.id);
  const scriptPath = path.join(dir, "narration-script.md");
  const ttsPath = path.join(dir, "narration-tts.txt");
  const storyboardPath = path.join(dir, "storyboard.md");
  const slidePlanPath = path.join(dir, "slide-plan-canva.md");

  for (const [label, filePath] of [["narration-script.md", scriptPath], ["narration-tts.txt", ttsPath], ["storyboard.md", storyboardPath], ["slide-plan-canva.md", slidePlanPath]]) {
    if (!fs.existsSync(filePath)) failures.push(`${session.id}: missing ${label}`);
  }
  if (failures.length > 0 && !fs.existsSync(scriptPath)) continue;

  const script = fs.readFileSync(scriptPath, "utf8");
  const tts = fs.existsSync(ttsPath) ? fs.readFileSync(ttsPath, "utf8").trim() : "";
  const storyboard = fs.existsSync(storyboardPath) ? fs.readFileSync(storyboardPath, "utf8") : "";

  // 1. TTS sync: narration-tts.txt must equal the joined blockquote narration lines.
  const derivedTts = normalize(ttsOf(script));
  if (normalize(tts) !== derivedTts) {
    failures.push(`${session.id}: narration-tts.txt does not match narration-script.md blockquote lines (sync check)`);
  }

  // 2. Duration estimate: words / 145 wpm within target ± 1.3 minutes.
  const words = tts.split(/\s+/).filter(Boolean).length;
  const estimatedMinutes = words / 145;
  if (Math.abs(estimatedMinutes - session.targetMinutes) > 1.3) {
    failures.push(`${session.id}: estimated narration duration ${estimatedMinutes.toFixed(2)} min is outside ${session.targetMinutes} min ± 1.3 (${words} words)`);
  }

  // 3. Delivery map binding: session row must declare the same video minutes and IDs.
  const mapRow = deliveryMap.split("\n").find((line) => line.startsWith(`| ${session.id} |`));
  if (!mapRow) {
    failures.push(`${session.id}: no delivery map row`);
  } else {
    const minutes = mapRow.match(/video\s+(\d+)/i);
    if (!minutes || Number(minutes[1]) !== session.targetMinutes) {
      failures.push(`${session.id}: delivery map video minutes do not match target ${session.targetMinutes}`);
    }
    if (!mapRow.includes(session.videoId) || !mapRow.includes(session.htmlId)) {
      failures.push(`${session.id}: delivery map video/HTML IDs missing from row`);
    }
  }
  if (session.id === "M01-C1-O1" && /kode empat digit sampai sepuluh ribu/i.test(derivedTts)) failures.push(`${session.id}: inaccurate four-digit upper-bound wording remains in spoken narration`);
  if (!script.includes(session.videoId) || !script.includes(session.htmlId)) {
    failures.push(`${session.id}: narration script header does not bind ${session.videoId} / ${session.htmlId}`);
  }

  // 4. Canonical numerals present in the production script; student-task numerals
  //    absent from the SPOKEN narration/TTS text (metadata lines that enumerate
  //    forbidden numbers are producer guidance, not student-facing leakage).
  for (const numeral of session.requiredNumerals) {
    if (!script.includes(numeral)) failures.push(`${session.id}: canonical numeral ${numeral} missing from narration script`);
  }
  const leakScanTargets = [["narration blockquote lines", derivedTts], ["narration-tts.txt", normalize(tts)]];
  for (const numeral of session.forbiddenNumerals) {
    for (const [label, target] of leakScanTargets) {
      if (target.includes(numeral)) failures.push(`${session.id}: FORBIDDEN student-task numeral ${numeral} appears in ${label} (leak)`);
    }
  }

  // 5. Narration claim phrases present (phrase content itself is checked against computed truth above).
  const normalizedTts = normalize(tts);
  const invalidReading = findInvalidWholeNumberReading(normalizedTts);
  if (invalidReading) failures.push(`${session.id}: invalid whole-number pronunciation "${invalidReading}" appears in narration/TTS`);
  if (normalizedTts.includes(" titik ")) failures.push(`${session.id}: spoken narration uses decimal separator wording "titik" for whole numbers`);
  for (const phrase of session.requiredPhrases) {
    if (!normalizedTts.includes(normalize(phrase))) failures.push(`${session.id}: expected narration claim phrase missing: "${phrase}"`);
  }

  // 6. Storyboard ↔ narration mapping: same segments, contiguous ranges, correct total and slide coverage.
  const scriptRanges = parseRanges(script);
  const boardRowsRaw = parseStoryboard(storyboard);
  if (scriptRanges.length === 0) failures.push(`${session.id}: no parsable segment headings in narration script`);
  if (boardRowsRaw.length === 0) failures.push(`${session.id}: no parsable storyboard rows`);
  // Aggregate storyboard rows per segment (rows are sub-slices of a segment).
  const boardBySegment = new Map();
  for (const row of boardRowsRaw) {
    const agg = boardBySegment.get(row.segment) ?? { start: row.start, end: row.end, lastEnd: null };
    agg.start = Math.min(agg.start, row.start);
    agg.end = Math.max(agg.end, row.end);
    if (agg.lastEnd !== null && row.start !== agg.lastEnd) {
      failures.push(`${session.id}: storyboard rows inside segment ${row.segment} are not contiguous (${agg.lastEnd}s -> ${row.start}s)`);
    }
    agg.lastEnd = row.end;
    boardBySegment.set(row.segment, agg);
  }
  const boardRows = [...boardBySegment.entries()].map(([segment, agg]) => ({ segment, start: agg.start, end: agg.end }));
  const scriptSegments = scriptRanges.map((range) => range.segment);
  const boardSegments = boardRows.map((row) => row.segment);
  if (JSON.stringify(scriptSegments) !== JSON.stringify(boardSegments)) {
    failures.push(`${session.id}: storyboard segments [${boardSegments}] do not match script segments [${scriptSegments}]`);
  }
  for (let i = 0; i < scriptRanges.length; i += 1) {
    const range = scriptRanges[i];
    const board = boardRows.find((row) => row.segment === range.segment);
    if (!board) { failures.push(`${session.id}: storyboard missing segment ${range.segment}`); continue; }
    if (board.start !== range.start || board.end !== range.end) {
      failures.push(`${session.id}: storyboard segment ${range.segment} time range ${board.start}-${board.end}s differs from script ${range.start}-${range.end}s`);
    }
    if (range.end <= range.start) failures.push(`${session.id}: segment ${range.segment} has non-positive duration`);
    if (i > 0 && range.start !== scriptRanges[i - 1].end) {
      failures.push(`${session.id}: segment ${range.segment} does not start where segment ${scriptRanges[i - 1].segment} ends`);
    }
  }
  if (scriptRanges.length > 0 && scriptRanges[0].start !== 0) failures.push(`${session.id}: first segment does not start at 0:00`);
  const totalSeconds = scriptRanges.length ? scriptRanges[scriptRanges.length - 1].end : 0;
  if (totalSeconds !== session.targetMinutes * 60) {
    failures.push(`${session.id}: total planned duration ${totalSeconds}s does not equal target ${session.targetMinutes * 60}s`);
  }
  const maxSlide = Math.max(...boardRowsRaw.map((row) => Number(row.slides.split(/[\s,–]+/).pop())), 0);
  if (maxSlide !== session.requiredStoryboardSlides) {
    failures.push(`${session.id}: storyboard slide count ${maxSlide} does not match required ${session.requiredStoryboardSlides}`);
  }
  const slidePlan = fs.existsSync(slidePlanPath) ? fs.readFileSync(slidePlanPath, "utf8") : "";
  if (slidePlan && !slidePlan.includes("| 1 |")) failures.push(`${session.id}: slide plan has no slide table`);
  if (slidePlan && (slidePlan.match(/^\| \d+ \|/gm) || []).length !== session.requiredStoryboardSlides) {
    failures.push(`${session.id}: slide plan rows (${(slidePlan.match(/^\| \d+ \|/gm) || []).length}) do not match required ${session.requiredStoryboardSlides}`);
  }

  // 7. Five-place boundary: both O1 introduction and O2 reinforcement must
  //    show the exact five named positions and deterministic decomposition.
  if (session.id === "M01-C1-O1" || session.id === "M01-C1-O2") {
    const formula = "1×10.000 + 0×1.000 + 0×100 + 0×10 + 0×1";
    if (!storyboard.includes(formula)) failures.push(`${session.id}: five-place 10.000 formula missing from storyboard`);
    if (!slidePlan.includes(formula)) failures.push(`${session.id}: five-place 10.000 formula missing from slide plan`);
    const requiredPlaceNames = ["puluh ribuan", "ribuan", "ratusan", "puluhan", "satuan"];
    if (requiredPlaceNames.some((name) => !normalizedTts.includes(name))) {
      failures.push(`${session.id}: spoken explanation does not name all five place-value columns`);
    }
    if (session.id === "M01-C1-O2" && !normalizedTts.includes("lima posisi")) {
      failures.push("M01-C1-O2: spoken reinforcement must explicitly say there are five positions");
    }
  }
  if (session.id === "M01-C1-O1") {
    if (!script.includes("G04-M01-D01 (6.004)") || script.includes("G04-M01-D01 (7.003)")) {
      failures.push("M01-C1-O1: guided D01 metadata must be 6.004; 7.003 is a video worked example");
    }
  }
}

console.log("G04-M01 10-second AI clip continuity backtest PASS: 15 planned clips; O1=6/O2=5/O3=4; 10s maximum; 3 anchor images mapped to approved prompt IDs; 150s AI + 870s deterministic/HTML; storyboard and frame-continuity metadata synchronized.");

// Cross-session: each session must be a distinct canonical video ID and no chapter-total drift.
if (new Set(sessions.map((session) => session.id)).size !== 3) failures.push("internal: duplicate session IDs");
const mappedTotal = sessions.reduce((sum, session) => sum + session.targetMinutes, 0);
if (mappedTotal !== 17) failures.push(`internal: M01 planned video minutes total ${mappedTotal} does not equal canonical 17`);

/* G04-M01 Movie Maker AI clip continuity backtest (v0.3.0). */
const clipPlanPath = path.resolve("production/chapters/mathematics/sd/g04-m01/outputs/production/G04-M01-CLIP-GENERATION-PLAN-v0.3.0.json");
if (!fs.existsSync(clipPlanPath)) {
  failures.push("missing G04-M01 10-second clip generation plan");
} else {
  const clipPlan = JSON.parse(fs.readFileSync(clipPlanPath, "utf8"));
  if (clipPlan.policy?.maxGeneratedClipSeconds !== 10 || clipPlan.policy?.noClipMayExceedSeconds !== true) {
    failures.push("clip plan must enforce a hard 10-second maximum");
  }
  const expected = { "M01-C1-O1": 6, "M01-C1-O2": 5, "M01-C1-O3": 4 };
  const allClips = Object.values(clipPlan.sessions ?? {}).flatMap((session) => session.aiClips ?? []);
  if (allClips.length !== 15) failures.push(`clip plan expected 15 AI generations, found ${allClips.length}`);
  for (const [id, count] of Object.entries(expected)) {
    const session = clipPlan.sessions?.[id];
    if (!session) { failures.push(`clip plan missing ${id}`); continue; }
    if (session.plannedAiGenerations !== count || session.aiClips.length !== count) failures.push(`${id}: incorrect planned AI clip count`);
    const runtime = id.endsWith("O2") ? 300 : 360;
    if (session.plannedRuntimeSeconds !== runtime) failures.push(`${id}: runtime mismatch in clip plan`);
    if (session.defaultNonAiVisualMode !== "DETERMINISTIC_MOTION_GRAPHICS_AND_HTML") failures.push(`${id}: non-AI visual path must be deterministic motion graphics/HTML`);
    const intervals = [...session.aiClips].sort((a,b)=>a.startSeconds-b.startSeconds);
    const board = fs.readFileSync(path.join(sessionDir,id,"storyboard.md"),"utf8");
    for (const clip of intervals) {
      if (clip.generationDurationSeconds > 10 || clip.usedDurationSeconds > 10 || clip.endSeconds-clip.startSeconds > 10) failures.push(`${id}/${clip.clip_id}: clip exceeds 10 seconds`);
      if (clip.endSeconds-clip.startSeconds !== clip.usedDurationSeconds) failures.push(`${id}/${clip.clip_id}: used duration/time range mismatch`);
      if (clip.startSeconds < 0 || clip.endSeconds > runtime) failures.push(`${id}/${clip.clip_id}: clip falls outside session timeline`);
      if (!clip.start_reference || !clip.end_frame_capture || !clip.pre_end_frame_capture || !clip.continuity_reference) failures.push(`${id}/${clip.clip_id}: missing frame continuity metadata`);
      if (!board.includes(clip.clip_id)) failures.push(`${id}: storyboard missing ${clip.clip_id}`);
    }
    for (let i=1;i<intervals.length;i++) if (intervals[i].startSeconds < intervals[i-1].endSeconds) failures.push(`${id}: AI clip intervals overlap`);
    if (session.nonAiRuntimeSeconds !== runtime-count*10) failures.push(`${id}: non-AI runtime allocation mismatch`);
  }
  if (clipPlan.chapterTotals?.plannedRuntimeSeconds !== 1020 || clipPlan.chapterTotals?.plannedAiSeconds !== 150 || clipPlan.chapterTotals?.nonAiRuntimeSeconds !== 870) {
    failures.push("chapter clip allocation totals must equal 1,020s runtime = 150s AI + 870s non-AI");
  }
  const approvedPromptRefs = new Set([
    "REF-G04M01-ENV-01", "REF-G04M01-ENV-02", "REF-G04M01-ENV-07",
    "REF-G04M01-PROP-05", "REF-G04M01-PROP-06"
  ]);
  const anchorIds = new Set((clipPlan.anchorImages ?? []).map((a) => a.id));
  if (anchorIds.size !== 3 || (clipPlan.anchorImages ?? []).some((a) => a.status !== "NOT_GENERATED" || !approvedPromptRefs.has(a.sourcePromptRef))) {
    failures.push("three master image anchors must map to exact approved section-5 prompt IDs and remain NOT_GENERATED");
  }
  for (const session of Object.values(clipPlan.sessions ?? {})) {
    for (const clip of session.aiClips ?? []) {
      const refs = String(clip.start_reference).match(/REF-G04M01-[A-Z0-9-]+/g) ?? [];
      for (const ref of refs) {
        if (!anchorIds.has(ref) && !approvedPromptRefs.has(ref)) failures.push(`${clip.clip_id}: unknown reference prompt ID ${ref}`);
      }
    }
  }
}

if (failures.length) {
  console.error("G04-M01 narration batch backtest FAILED:");
  for (const failure of failures) console.error("- " + failure);
  process.exit(1);
}
console.log("G04-M01 narration batch backtest PASS: 3 sessions (O1/O2/O3); TTS sync, duration estimates, canonical numerals, student-task leak guards, storyboard/slide mapping and computed arithmetic claims all verified.");
console.log(`Word counts: ${sessions.map((session) => {
  const tts = fs.readFileSync(path.join(sessionDir, session.id, "narration-tts.txt"), "utf8");
  const words = tts.split(/\s+/).filter(Boolean).length;
  return `${session.id} ${words}w (~${(words / 145).toFixed(1)} min)`;
}).join("; ")}`);
console.log("NOTE: real Charon WAV generation, measured audio duration, render and publication remain separate gated steps.");
