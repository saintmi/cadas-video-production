import fs from "node:fs";
import path from "node:path";

const root = path.resolve("production/chapters/mathematics/sd");
const contents = new Map();
for (let index = 1; index <= 9; index += 1) {
  const chapter = `g04-m${String(index).padStart(2, "0")}`;
  contents.set(chapter, fs.readFileSync(path.join(root, chapter, "raw-materials.md"), "utf8"));
}

const quotient = (dividend, divisor) => ({
  quotient: Math.floor(dividend / divisor),
  remainder: dividend % divisor,
});
const checks = [
  { chapter: "g04-m01", label: "10,000 five-place decomposition", evidence: ["1 × 10.000 + 0 × 1.000 + 0 × 100 + 0 × 10 + 0 × 1"], actual: 1 * 10000 + 0 * 1000 + 0 * 100 + 0 * 10 + 0 * 1, expected: 10000 },
  { chapter: "g04-m01", label: "10,000 five-place decomposition", evidence: ["1 × 10.000 + 0 × 1.000 + 0 × 100 + 0 × 10 + 0 × 1"], actual: 1 * 10000 + 0 * 1000 + 0 * 100 + 0 * 10 + 0 * 1, expected: 10000 },
  { chapter: "g04-m01", label: "round 4,860 to nearest hundred", evidence: ["4.860", "4.800", "4.900"], actual: Math.round(4860 / 100) * 100, expected: 4900 },
  { chapter: "g04-m01", label: "read 8,070", evidence: ["8.070"], actual: 8000 + 70, expected: 8070 },
  { chapter: "g04-m01", label: "digit value 6 in 4,062", evidence: ["4.062"], actual: 6 * 10, expected: 60 },
  { chapter: "g04-m01", label: "compare 5,308 and 5,380", evidence: ["5.308", "5.380"], actual: 5308 < 5380, expected: true },
  { chapter: "g04-m01", label: "read 9,005", evidence: ["9.005"], actual: 9000 + 5, expected: 9005 },
  { chapter: "g04-m01", label: "decompose 7,304", evidence: ["7.304"], actual: 7000 + 300 + 4, expected: 7304 },
  { chapter: "g04-m01", label: "round 7,940 to nearest hundred", evidence: ["7.940", "7.900"], actual: Math.round(7940 / 100) * 100, expected: 7900 },
  { chapter: "g04-m01", label: "read 7,040", evidence: ["7.040"], actual: 7000 + 40, expected: 7040 },
  { chapter: "g04-m01", label: "compare 6,307 and 6,370", evidence: ["6.307", "6.370"], actual: 6307 < 6370, expected: true },
  { chapter: "g04-m01", label: "equivalent decomposition 4,052", evidence: ["4.052", "4.000 + 40 + 12"], actual: 4000 + 40 + 12, expected: 4052 },
  { chapter: "g04-m01", label: "round midpoint 4,850 to nearest hundred", evidence: ["4.850 ke ratusan terdekat menjadi 4.900"], actual: Math.round(4850 / 100) * 100, expected: 4900 },
  { chapter: "g04-m01", label: "round midpoint 3,855 to nearest ten", evidence: ["3.855 ke puluhan"], actual: Math.round(3855 / 10) * 10, expected: 3860 },
  { chapter: "g04-m01", label: "compare different digit lengths", evidence: ["987 < 1.003"], actual: 987 < 1003, expected: true },
  { chapter: "g04-m01", label: "internal/final zero comparison 7,003 < 7,030", evidence: ["7.003 vs 7.030"], actual: 7003 < 7030, expected: true },
  { chapter: "g04-m01", label: "internal/final zero comparison 5,600 > 5,060", evidence: ["5.600 vs 5.060"], actual: 5600 > 5060, expected: true },
  { chapter: "g04-m01", label: "same-prefix comparison 4,582 > 4,528", evidence: ["4.582 vs 4.528"], actual: 4582 > 4528, expected: true },
  { chapter: "g04-m01", label: "same-prefix comparison 6,849 < 6,894", evidence: ["6.849 vs 6.894"], actual: 6849 < 6894, expected: true },
  { chapter: "g04-m01", label: "ascending order with shared prefixes", evidence: ["4.905, 3.590, 4.509, 3.950"], actual: [4905,3590,4509,3950].sort((a, b) => a - b), expected: [3590,3950,4509,4905] },
  { chapter: "g04-m02", label: "248 + 135", evidence: ["248 + 135 = 383"], actual: 248 + 135, expected: 383 },
  { chapter: "g04-m02", label: "326 + 142", evidence: ["326+142"], actual: 326 + 142, expected: 468 },
  { chapter: "g04-m02", label: "402 - 178", evidence: ["402−178"], actual: 402 - 178, expected: 224 },
  { chapter: "g04-m02", label: "704 - 281", evidence: ["704−281"], actual: 704 - 281, expected: 423 },
  { chapter: "g04-m02", label: "503 - 198", evidence: ["503−198 = 305"], actual: 503 - 198, expected: 305 },
  { chapter: "g04-m02", label: "700 - 299", evidence: ["700−299"], actual: 700 - 299, expected: 401 },
  { chapter: "g04-m02", label: "199 + 36", evidence: ["199+36 = 200+36−1 = 235"], actual: 199 + 36, expected: 235 },
  { chapter: "g04-m02", label: "298 + 47", evidence: ["298+47"], actual: 298 + 47, expected: 345 },
  { chapter: "g04-m02", label: "602 - 298", evidence: ["602−298 = 602−300+2 = 304"], actual: 602 - 298, expected: 304 },
  { chapter: "g04-m02", label: "701 - 398", evidence: ["701−398"], actual: 701 - 398, expected: 303 },
  { chapter: "g04-m02", label: "286 + 147 - 95", evidence: ["286+147−95 = 338"], actual: 286 + 147 - 95, expected: 338 },
  { chapter: "g04-m02", label: "425 + 138 - 267", evidence: ["425+138−267 = 296"], actual: 425 + 138 - 267, expected: 296 },
  { chapter: "g04-m03", label: "4 groups of 6", evidence: ["4×6=24"], actual: 4 * 6, expected: 24 },
  { chapter: "g04-m03", label: "3 groups of 8", evidence: ["3×8=24"], actual: 3 * 8, expected: 24 },
  { chapter: "g04-m03", label: "5 groups of 4", evidence: ["5×4=20"], actual: 5 * 4, expected: 20 },
  { chapter: "g04-m03", label: "6 groups of 7", evidence: ["6×7=42"], actual: 6 * 7, expected: 42 },
  { chapter: "g04-m03", label: "24 divided by 4", evidence: ["24 benda dibagi rata ke 4 anak"], actual: quotient(24, 4), expected: { quotient: 6, remainder: 0 } },
  { chapter: "g04-m03", label: "28 divided by 4", evidence: ["28 benda dibagi rata kepada 4 anak"], actual: quotient(28, 4), expected: { quotient: 7, remainder: 0 } },
  { chapter: "g04-m03", label: "26 divided by 6", evidence: ["26÷6 = 4 sisa 2"], actual: quotient(26, 6), expected: { quotient: 4, remainder: 2 } },
  { chapter: "g04-m03", label: "45 divided by 6", evidence: ["45÷6 = 7 bus penuh sisa 3"], actual: quotient(45, 6), expected: { quotient: 7, remainder: 3 } },
  { chapter: "g04-m03", label: "38 students need buses of 6", evidence: ["38 siswa, bus maksimal 6 siswa"], actual: Math.ceil(38 / 6), expected: 7 },
  { chapter: "g04-m04", label: "30 divided by 6", evidence: ["30÷6=5"], actual: 30 / 6, expected: 5 },
  { chapter: "g04-m04", label: "4 times 7", evidence: ["4×7=28"], actual: 4 * 7, expected: 28 },
  { chapter: "g04-m04", label: "first five positive multiples of 6", evidence: ["6,12,18,24,30"], actual: [6, 12, 18, 24, 30], expected: [6, 12, 18, 24, 30] },
  { chapter: "g04-m04", label: "additive pattern 4,9,14", evidence: ["19,24"], actual: [4 + 5, 14 + 5, 19 + 5], expected: [9, 19, 24] },
  { chapter: "g04-m04", label: "pattern 7,11,15", evidence: ["19,23"], actual: [7 + 4, 15 + 4, 19 + 4], expected: [11, 19, 23] },
  { chapter: "g04-m04", label: "38 + missing number = 60", evidence: ["38+22=60"], actual: 60 - 38, expected: 22 },
  { chapter: "g04-m04", label: "missing number - 9 = 17", evidence: ["26−9=17"], actual: 17 + 9, expected: 26 },
  { chapter: "g04-m05", label: "same-denominator comparison 5/8 > 3/8", evidence: ["5/8 dan 3/8"], actual: 5 / 8 > 3 / 8, expected: true },
  { chapter: "g04-m05", label: "same-denominator comparison 4/7 > 2/7", evidence: ["4/7 dan 2/7"], actual: 4 / 7 > 2 / 7, expected: true },
  { chapter: "g04-m05", label: "1/2 = 4/8", evidence: ["1/2 = 2/4 = 4/8"], actual: 1 / 2 === 4 / 8, expected: true },
  { chapter: "g04-m05", label: "1/3 = 2/6", evidence: ["1/3 = __/6", "2/6"], actual: 1 / 3 === 2 / 6, expected: true },
  { chapter: "g04-m05", label: "2/4 = 3/6", evidence: ["2/4", "3/6"], actual: 2 / 4 === 3 / 6, expected: true },
  { chapter: "g04-m05", label: "25/100 = 0.25", evidence: ["25/100", "0,25"], actual: 25 / 100, expected: 0.25 },
  { chapter: "g04-m05", label: "50/100 = 0.50", evidence: ["50/100", "0,50"], actual: 50 / 100, expected: 0.5 },
  { chapter: "g04-m05", label: "75/100 = 0.75", evidence: ["75/100", "0,75", "75%"], actual: 75 / 100, expected: 0.75 },
  { chapter: "g04-m06", label: "3 m to cm", evidence: ["3 m = 300 cm"], actual: 3 * 100, expected: 300 },
  { chapter: "g04-m06", label: "5 m to cm", evidence: ["5×100=500 cm"], actual: 5 * 100, expected: 500 },
  { chapter: "g04-m06", label: "2 kg 300 g to g", evidence: ["2 kg 300 g = 2.300 g"], actual: 2 * 1000 + 300, expected: 2300 },
  { chapter: "g04-m06", label: "1 kg 450 g to g", evidence: ["1.000+450=1.450 g"], actual: 1000 + 450, expected: 1450 },
  { chapter: "g04-m06", label: "3 layers of 4 cubes", evidence: ["3 lapisan × 4 kubus =12"], actual: 3 * 4, expected: 12 },
  { chapter: "g04-m06", label: "2 layers of 6 cubes", evidence: ["2 lapisan × 6 kubus=12"], actual: 2 * 6, expected: 12 },
  { chapter: "g04-m08", label: "table data range", evidence: ["Cerita 8, Sains 5, Komik 7, Puisi 3"], actual: 8 - 3, expected: 5 },
  { chapter: "g04-m08", label: "pictogram four icons of three", evidence: ["4×3=12 buku"], actual: 4 * 3, expected: 12 },
  { chapter: "g04-m08", label: "bar chart difference 6 and 4", evidence: ["batang 6 dibanding 4"], actual: 6 - 4, expected: 2 },
  { chapter: "g04-m09", label: "248 + 175 - 96", evidence: ["248+175−96=327"], actual: 248 + 175 - 96, expected: 327 },
  { chapter: "g04-m09", label: "shortage against 350 target", evidence: ["350−327=23"], actual: 350 - 327, expected: 23 },
  { chapter: "g04-m09", label: "2 m tape cut by 25 cm", evidence: ["200÷25=8"], actual: quotient(200, 25), expected: { quotient: 8, remainder: 0 } },
  { chapter: "g04-m09", label: "garden tile comparison", evidence: ["petak A 18 ubin"], actual: 18 - 12, expected: 6 },
  { chapter: "g04-m09", label: "half of 20", evidence: ["1/2 memilih sepak bola (=10)"], actual: 20 / 2, expected: 10 },
  { chapter: "g04-m09", label: "quarter of 20", evidence: ["1/4 memilih bulu tangkis (=5)"], actual: 20 / 4, expected: 5 },
  { chapter: "g04-m09", label: "difference between fraction groups of 20", evidence: ["selisih 5 siswa"], actual: 10 - 5, expected: 5 },
  { chapter: "g04-m09", label: "29 pencils in packs of 6", evidence: ["29=4×6+5"], actual: quotient(29, 6), expected: { quotient: 4, remainder: 5 } },
  { chapter: "g04-m09", label: "shortage for 5 packs", evidence: ["5×6=30"], actual: 30 - 29, expected: 1 },
  { chapter: "g04-m09", label: "210 cm cut by 25 cm", evidence: ["210 cm ÷ 25 cm = 8 potong penuh, sisa 10 cm"], actual: quotient(210, 25), expected: { quotient: 8, remainder: 10 } },
  { chapter: "g04-m09", label: "315 - 128 + 47", evidence: ["315−128+47=234"], actual: 315 - 128 + 47, expected: 234 },
  { chapter: "g04-m09", label: "shortage against 250 target", evidence: ["target 250, jadi kekurangan 16"], actual: 250 - 234, expected: 16 },
  { chapter: "g04-m09", label: "3 m cut by 40 cm", evidence: ["300=7×40+20"], actual: quotient(300, 40), expected: { quotient: 7, remainder: 20 } },
  { chapter: "g04-m09", label: "three quarters of 24", evidence: ["3/4 dari 24=18"], actual: 24 * 3 / 4, expected: 18 },
  { chapter: "g04-m09", label: "one quarter of 24", evidence: ["1/4 dari 24=6"], actual: 24 / 4, expected: 6 },
  { chapter: "g04-m09", label: "fraction comparison difference", evidence: ["selisih 12 orang"], actual: 18 - 6, expected: 12 },
  { chapter: "g04-m09", label: "garden area comparison", evidence: ["petak A 12 ubin vs petak B 9 ubin"], actual: 12 - 9, expected: 3 },
  { chapter: "g04-m09", label: "harvest data difference", evidence: ["15−9=6 kg"], actual: 15 - 9, expected: 6 },
];

const failures = [];
const m01Raw = contents.get("g04-m01") ?? "";
const explicitTenThousand = "1 × 10.000 + 0 × 1.000 + 0 × 100 + 0 × 10 + 0 × 1";
if (!m01Raw.includes(explicitTenThousand)) failures.push("g04-m01: 10.000 must show all five digit × place-value contributions");
if (m01Raw.includes("10.000 = 10.000 + 0 + 0 + 0 + 0")) failures.push("g04-m01: ambiguous legacy 10.000 decomposition notation remains");
const m01Raw = contents.get("g04-m01") ?? "";
const explicitTenThousand = "1 × 10.000 + 0 × 1.000 + 0 × 100 + 0 × 10 + 0 × 1";
if (!m01Raw.includes(explicitTenThousand)) failures.push("g04-m01: 10.000 must show all five digit × place-value contributions");
if (m01Raw.includes("10.000 = 10.000 + 0 + 0 + 0 + 0")) failures.push("g04-m01: ambiguous legacy 10.000 decomposition notation remains");
for (const check of checks) {
  const source = contents.get(check.chapter) ?? "";
  for (const evidence of check.evidence) {
    if (!source.includes(evidence)) failures.push(`${check.chapter} ${check.label}: source evidence missing "${evidence}"`);
  }
  if (JSON.stringify(check.actual) !== JSON.stringify(check.expected)) {
    failures.push(`${check.chapter} ${check.label}: got ${JSON.stringify(check.actual)}, expected ${JSON.stringify(check.expected)}`);
  }
}

if (failures.length) {
  console.error(`G04 arithmetic backtest FAILED (${failures.length} findings):`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}
console.log(`G04 arithmetic backtest PASS: ${checks.length} deterministic calculation/representation fixtures across 8 chapters, including G04-M01 zero, shared-prefix, nearest-hundred and five-place 10.000 edge cases.`);
console.log("NOTE: this is an arithmetic regression suite, not source verification or human academic approval.");
