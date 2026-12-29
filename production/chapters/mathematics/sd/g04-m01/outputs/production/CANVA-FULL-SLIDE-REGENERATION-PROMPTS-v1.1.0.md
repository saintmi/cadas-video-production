# CADAS G04-M01 — Canva Full-Slide Regeneration Prompt System

**Version:** 1.1.0  
**Status:** VISUAL-FIRST PROMPT PACKAGE — AUDITED REVISION 1.1.0; OWNER VISUAL REVIEW IS FINAL  
**Target:** 18 full-slide images, 16:9, one complete slide image per prompt  
**Repository:** `saintmi/cadas-video-production`  
**Branch policy:** commit directly to existing `main`; never create a branch  
**Canonical sources:** `raw-materials.md`, `references.md`, `thematic-concept.md`, `outputs/production/MOVIE-MAKER-AI-PROMPT-PACKAGE.md`

---

## 0. Critical use contract

This package is for **static full-slide image regeneration in Canva**, not AI-video footage.

- Create exactly 18 separate image-generation jobs. One prompt = one slide = one output image.
- Use `LANDSCAPE_16_9` for every job.
- Do not generate a collage, contact sheet, multi-slide canvas, mockup, presentation screenshot, or composite.
- Do not place the same full-page source image in every prompt. These prompts are standalone and text-only as requested. Use the single master visual system below consistently across all 18 generations.
- These prompts are derived from canonical G04-M01 source documents, not from a verified extraction of every original slide's exact wording. Before rendering, compare each slide-specific content block with the original 18-page deck / presenter notes. Do not invent or silently substitute unlisted wording.
- **VISUAL-FIRST OWNER OVERRIDE:** the project owner has approved the visual identity from the actual visual output. Ignore the text-based identity-verification blocker for this iteration. Use the established Kota Numeria mascot/character designs visible in the approved visual direction (including the blue fox and robot when a slide brief calls for them). Preserve recognizable face, silhouette, species, proportions, colors, costume/accessories, expression language and relative scale whenever a character appears. Characters are NOT mandatory on every slide: an explicit “no characters” instruction in a slide brief is intentional art direction, not a continuity failure. Do not invent replacement mascots or redesign approved characters. The visual result is evaluated by the owner; documentary identity verification is not a prerequisite.
- Generate educational text and mathematics directly in the requested image because Canva's test demonstrated useful text/number rendering, but all output must pass the exact-content check in section 3. Each slide prompt must include its complete exact-text lock from its manifest. If any digit, operator, thousands separator, Indonesian spelling, or label is wrong, reject and regenerate that slide.
- Academic source status remains draft pending item-level academic review. This prompt pack must not upgrade academic approval or release status.

## 1. Master visual prompt — prepend verbatim to EVERY slide prompt

Copy this complete block before the slide-specific prompt. Do not shorten or paraphrase it between pages.

```text
MASTER VISUAL LOCK — CADAS KOTA NUMERIA / G04-M01

Create one finished, polished, child-friendly Grade 4 Indonesian mathematics presentation slide in a coherent original fantasy archive world called CADAS Kota Numeria. The whole 18-slide sequence must look like one art-directed presentation made by one design team: consistent world architecture, materials, palette, lighting language, ornament vocabulary, rendering technique, grid, typography system, and level of detail.

WORLD DESIGN:
A welcoming magical archive-city: elegant stone-and-warm-wood archive halls, tall arched windows, shelving, archive counters, parcel intake/scanner devices, sorting shelves, quiet courtyards, gates, bridges, a distant fantasy town skyline, subtle celestial/number-inspired ornament, lanterns, plants and carefully placed parcels. Make the world imaginative but educationally calm, safe and optimistic. Environments must be spatially coherent, with stable architecture and believable object scale. Use the same established visual vocabulary from slide to slide; vary the location only when the slide-specific brief asks for it.

STYLE:
Premium 2D storybook adventure-game illustration with crisp controlled shapes, polished painterly detail, clean silhouettes and a restrained pixel-art influence in selected decorative details. Keep one consistent rendering approach across the entire deck. Do not switch between photorealism, 3D render, anime portrait, flat corporate vector art, comic-book line art, or unrelated art styles. The result should look like a coherent illustrated educational adventure, not a random collection of AI images.

PALETTE AND LIGHT:
A consistent CADAS/Numeria palette: deep archive navy and rich blue, teal/turquoise architectural accents, warm golden/brass details, warm ivory teaching panels, subtle amber lantern light, restrained coral/orange accents, and bright readable neutral space. Use warm optimistic lighting. Keep backgrounds moderately bright and luminous, not dark horror or dystopian. Ensure sufficient local contrast behind all text. Use gold/teal as accents, not as substitutes for semantic labels.

LAYOUT SYSTEM:
Widescreen 16:9 full-slide composition. Keep a consistent safe margin of approximately 5% on every edge. Reserve a clean, quiet, high-contrast teaching area for title, text, tables, and equations. Use front-facing, flat, orthographic presentation panels for all mathematics. No tilted cards, no perspective-distorted boards, no text placed on floors, photographs, busy textures, curved surfaces, or angled paper. Maintain strong typographic hierarchy: one clear title, one primary content area, short supporting instruction. Use consistent corner radii, line weights, gold/teal trim, panel spacing, and alignment. Keep adequate negative space. Do not crowd the slide.

TYPOGRAPHY:
Use clear, bold, highly legible Indonesian presentation typography. Use one consistent geometric sans-serif family style throughout the deck: bold/extra-bold for titles and headings; regular/medium for instructions; bold for digits and mathematical symbols. Use dark navy text on warm ivory/light panels or white text only on sufficiently dark navy backgrounds. Keep all words horizontal, correctly spelled, fully visible and large enough to read on a classroom projector. Use correct Indonesian punctuation and decimal-thousands separator (period). Avoid tiny footnotes, decorative lettering, script fonts, distorted glyphs, overly condensed text, and text overlapping artwork.

MATHEMATICS DISPLAY:
Treat every digit, place-value column, mathematical symbol, decimal separator and label as exact instructional content. Typeset math on flat front-facing panels with aligned baselines and clear spacing. Never use decorative approximations. Do not invent extra numbers or symbols. Use the exact content supplied in the slide-specific brief and nothing else. If there is not enough room, simplify decoration—not the mathematics or wording. Use labels as well as color; never rely on color alone to communicate a mathematical distinction.

CHARACTER CONTINUITY — OWNER-APPROVED VISUAL IDENTITY:
Use the already established Kota Numeria mascot/character designs from the approved visual direction whenever the slide-specific brief requests a character. The blue fox and robot are not compulsory on every page. If a slide says “No characters” or explicitly requests a character-free scene, follow that instruction. Whenever a character appears, keep its recognizable face, silhouette, species, proportions, colors, costume/accessories, expression language and relative scale consistent. Do not invent replacement characters, change species, redesign costumes, alter face geometry, or create unrelated extra characters. Do not block generation pending text-based Character Bible verification. Owner visual review is the acceptance authority for this iteration.

CONTINUITY:
Use the same visual design language on every slide: same blue/teal/gold/ivory family, same architecture vocabulary, same panel styling, same title hierarchy, same border treatment, same lighting logic, same detail density and same educational clarity. Do not repeat an identical background on all pages; maintain world consistency while allowing appropriate scene variation. Do not add new unrelated environments.

OUTPUT:
One complete standalone 16:9 slide image, edge-to-edge, cleanly composed and ready to place as a single slide. Not a collage, not a pair of slides, not a contact sheet, not a presentation mockup, not a screenshot in a frame. No watermark, no logo invention, no random text, no pseudo-writing, no extra captions, no accidental number-like decoration.
```

## 2. Global negative prompt — append verbatim to EVERY slide prompt

```text
NEGATIVE CONSTRAINTS:
No invented replacement characters, no unrelated extra characters, no altered species, no redesigned mascot, no changed face geometry, no inconsistent costume, no character redesign between slides. No photorealism, no 3D render, no unrelated anime style, no style changes across slides, no dark horror mood, no dystopian machinery, no violent imagery. No tilted paper, no angled blackboard, no perspective-distorted mathematical panel, no text on busy imagery, no tiny text, no cropped text, no misspellings, no pseudo-writing, no random letters, no random digits, no decorative numerals, no duplicated text, no incorrect decimal separator, no changed mathematical operator, no arithmetic error, no incorrect place-value column count, no extra column, no missing column, no incorrect number of zeros, no false labels, no answer-key leakage beyond the exact worked example requested. No watermark, no fake brand mark, no invented institution seal, no clutter, no excessive glow behind text, no illegible low contrast, no object collision, no overlapping cards, no inconsistent typography, no unrelated scene, no collage, no multiple slides in one image, no mockup frame, no device screenshot.
```

## 3. Exact-content QA rule (mandatory)

Before accepting an image, compare it character-by-character against its exact content manifest below.

Reject if any of these happen:
- A digit is changed, missing, duplicated or reordered.
- A period used as thousands separator becomes a comma or is omitted.
- `<`, `>`, `=`, `×`, `+`, or any operator is incorrect.
- A place-value column is missing, duplicated or in the wrong order.
- A five-place `10.000` model is shown as four places.
- A number is described as four-digit when it is exactly 10.000.
- Indonesian spelling, capitalization, punctuation or sentence wording changes.
- The model inserts a solution to a student challenge that must remain unanswered.
- It invents a new example, label, title, badge or fact not listed in the slide brief.

Do not infer correctness from visual appearance. Independently calculate/check every shown equation and number. If text is wrong, reject; do not patch through element-by-element editing. Regenerate the entire slide with a more explicit exact-text instruction.

### 3.1 Text–visual semantic consistency lock

The visible illustration must teach the same fact as the exact text, not merely decorate it. For every slide, compare every sentence/number in the manifest with the depicted objects, quantities, partitions, positions, labels, arrows, size cues, and before/after states.

- If a fraction is stated, the whole must be divided into exactly the denominator's number of equal parts, and exactly the numerator's parts must be selected. Example: “1/4 semangka” requires four equal parts with exactly one quarter highlighted; a half-watermelon image is a FAIL.
- If a count is stated, show exactly that count when the objects are intended to represent it. Avoid cropped, hidden, duplicated, or decorative objects that change the apparent count.
- If a number is shown with place-value blocks/columns, every digit and zero must occupy the correct place and the blocks must represent the same total value.
- Units, measurement tools, comparisons, order, arrows, color highlights, and object-size cues must agree with the text and equations. Color is never the only carrier of meaning.
- For an instructional visual that cannot be rendered accurately, remove the potentially misleading illustration and use a clean, neutral background with the exact flat text/table/equation instead. Never accept an approximate mathematical picture.
- This deck is about whole numbers; the watermelon fraction example defines the QA rule only and must not be inserted as new G04-M01 lesson content.

A slide fails if its words are correct but its illustration contradicts them. Visual inspection must check semantic agreement, not only spelling and typography.

## 4. Eighteen slide-specific prompts

For each slide, submit the following prompt as the slide-specific block after the Master Visual Lock and before the Global Negative Prompt. Use a separate Canva generation job for each. Replace nothing in the exact quoted strings.

### SLIDE 01 — Mission title / opening

**Purpose:** establish the G04-M01 learning mission and the Numeria archive setting.  
**Exact content manifest:**
- Main title: `OPERASI ARSIP RAHASIA`
- Subtitle: `BUKA KODE KOTA NUMERIA`
- Subject line: `Matematika • Kelas 4 SD`
- Learning scope: `Bilangan cacah sampai 10.000`

**Slide-specific prompt:**
```text
Create the opening/title slide for the lesson mission. Show a wide establishing view of the welcoming Kota Numeria archive tower and its connected archive-city environment, with a clear path leading toward a grand arched entrance. Make it inviting, mysterious in a gentle child-friendly way, and visually memorable. Keep the central title region uncluttered with a large warm-ivory or deep-navy title panel and elegant teal/gold trim. Typeset exactly:
“OPERASI ARSIP RAHASIA”
“BUKA KODE KOTA NUMERIA”
“Matematika • Kelas 4 SD”
“Bilangan cacah sampai 10.000”
Do not add any other text. No characters.
```

### SLIDE 02 — Mission problem / hook

**Purpose:** explain why accurate reading and placement of number codes matters.  
**Exact content manifest:**
- Hook: `Satu digit salah tempat bisa mengirim paket ke rak yang keliru.`
- Question: `Bisakah kamu menemukan kode yang benar?`

**Slide-specific prompt:**
```text
Create a mission-hook slide inside the same archive world. Show several sealed parcels approaching clearly separated archive shelves; one blank parcel is visibly misrouted toward the wrong shelf while the correct route is illuminated. This is a visual metaphor only; do not add numbers or labels to the parcels or environment. Include a clean, high-contrast text panel with these exact Indonesian sentences:
“Satu digit salah tempat bisa mengirim paket ke rak yang keliru.”
“Bisakah kamu menemukan kode yang benar?”
Make the cause-and-effect understandable without a character. Do not add a third sentence or invented labels.
```

### SLIDE 03 — Learning objectives / mission briefing

**Purpose:** preview the learning actions without adding out-of-scope arithmetic.  
**Exact content manifest:**
- Title: `MISI KITA`
- Lines:
  - `Membaca dan menulis bilangan`
  - `Menentukan nilai tempat digit`
  - `Membandingkan dan mengurutkan bilangan`
  - `Menyusun dan mengurai bilangan`
  - `Memperkirakan dan memeriksa kewajaran`

**Slide-specific prompt:**
```text
Create a clear mission-briefing slide in a calm archive control room. Use five aligned task cards or five rows with simple non-character icons: reading a code, locating a digit, comparing two codes, assembling/decomposing number blocks, and estimating a quantity. Typeset exactly:
“MISI KITA”
“Membaca dan menulis bilangan”
“Menentukan nilai tempat digit”
“Membandingkan dan mengurutkan bilangan”
“Menyusun dan mengurai bilangan”
“Memperkirakan dan memeriksa kewajaran”
Keep every line legible. Do not add addition, subtraction, multiplication, division, factors or multiples as learning objectives.
```

### SLIDE 04 — Four place positions

**Purpose:** introduce four positions for 0–9.999.  
**Exact content manifest:**
- Title: `EMPAT POSISI BILANGAN`
- Column headings in order: `RIBUAN | RATUSAN | PULUHAN | SATUAN`
- Caption: `Bilangan sampai 9.999 menggunakan paling banyak empat posisi.`

**Slide-specific prompt:**
```text
Create a flat, front-facing place-value teaching panel with exactly four equal columns in this exact left-to-right order:
“RIBUAN”
“RATUSAN”
“PULUHAN”
“SATUAN”
Title: “EMPAT POSISI BILANGAN”.
Caption: “Bilangan sampai 9.999 menggunakan paling banyak empat posisi.”
Show empty digit slots only; do not add a fifth column and do not place any decorative digits in the slots. Make the four columns visually distinct through labels and borders, not color alone.
```

### SLIDE 05 — Read 3.286

**Purpose:** worked example of reading a four-digit whole number.  
**Exact content manifest:**
- Title: `BACA KODE 3.286`
- Number: `3.286`
- Place values: `3.000 | 200 | 80 | 6`
- Reading: `tiga ribu dua ratus delapan puluh enam`

**Slide-specific prompt:**
```text
Create one worked-example slide. Place the title “BACA KODE 3.286” prominently at the top. Show a large exact number “3.286” and a flat four-column place-value breakdown in order Ribuan, Ratusan, Puluhan, Satuan. Show the corresponding contributions exactly: “3.000”, “200”, “80”, “6”. Beneath the diagram, typeset the exact reading:
“tiga ribu dua ratus delapan puluh enam”
Do not add other numbers, do not change the order, and do not show a fifth place. Keep the number and its four contributions clearly aligned.
```

### SLIDE 06 — Zero as a placeholder: 7.003

**Purpose:** demonstrate internal zeroes preserving place.  
**Exact content manifest:**
- Title: `NOL MENJAGA POSISI`
- Number: `7.003`
- Column digits: `7 | 0 | 0 | 3`
- Reading: `tujuh ribu tiga`
- Explanation: `Dua angka nol menjaga posisi ratusan dan puluhan.`

**Slide-specific prompt:**
```text
Create a worked-example slide with exactly four columns Ribuan, Ratusan, Puluhan, Satuan containing the exact digits “7”, “0”, “0”, “3” from left to right. Show the whole number “7.003”. Typeset exactly:
“NOL MENJAGA POSISI”
“tujuh ribu tiga”
“Dua angka nol menjaga posisi ratusan dan puluhan.”
Visually outline the two zero columns to show that the zeroes are written but not spoken. Do not pronounce/write “nol nol” in the reading line. Do not add another example.
```

### SLIDE 07 — Similar codes / zero position matters

**Purpose:** distinguish 703, 7.300 and 7.003; teach that digit count and place matter.  
**Exact content manifest:**
- Title: `POSISI DIGIT MENGUBAH NILAI`
- Codes: `703 | 7.300 | 7.003`
- Comparison-table column headings: `RIBUAN | RATUSAN | PULUHAN | SATUAN`
- Digit positions: `703` = blank | `7` | `0` | `3`; `7.300` = `7` | `3` | `0` | `0`; `7.003` = `7` | `0` | `0` | `3`

**Slide-specific prompt:**
```text
Create one flat, front-facing comparison table with exactly three rows and four place-value columns. Title: “POSISI DIGIT MENGUBAH NILAI”. Column headings, left to right: “RIBUAN”, “RATUSAN”, “PULUHAN”, “SATUAN”. Row labels and cells must be:
“703” | blank | “7” | “0” | “3”
“7.300” | “7” | “3” | “0” | “0”
“7.003” | “7” | “0” | “0” | “3”
The thousands cell for 703 must remain visibly empty; do not insert a leading zero into the written number 703. Keep every digit in its own aligned cell. Do not use proportional bars, blocks, or unlabelled visual quantities. Do not add a conclusion, extra numbers, or extra labels.
```

### SLIDE 08 — Write from number name: 1.025

**Purpose:** turn a spoken number name into its written digit positions.  
**Exact content manifest:**
- Title: `TULIS DARI NAMA BILANGAN`
- Phrase: `seribu dua puluh lima`
- Number: `1.025`
- Digits: `1 | 0 | 2 | 5`

**Slide-specific prompt:**
```text
Create a clear step-by-step writing slide. Show the exact number name:
“seribu dua puluh lima”
Then show four place columns in order Ribuan, Ratusan, Puluhan, Satuan filled with digits “1”, “0”, “2”, “5”, forming the exact written number:
“1.025”
Title: “TULIS DARI NAMA BILANGAN”.
Emphasize that the empty hundreds value is written as zero. Do not add an alternative spelling or another number.
```

### SLIDE 09 — Read 6.004

**Purpose:** read a number with two internal zeroes.  
**Exact content manifest:**
- Title: `BACA KODE 6.004`
- Number: `6.004`
- Digits: `6 | 0 | 0 | 4`
- Reading: `enam ribu empat`

**Slide-specific prompt:**
```text
Create one worked-example slide showing the exact number “6.004” in four place-value columns Ribuan, Ratusan, Puluhan, Satuan with digits “6”, “0”, “0”, “4”. Typeset the exact reading “enam ribu empat”. The two zeroes remain clearly visible in the written code and must not be spoken in the reading. Title: “BACA KODE 6.004”. Do not add other examples.
```

### SLIDE 10 — Place value and digit value: 2.150

**Purpose:** identify the place and value of digit 5.  
**Exact content manifest:**
- Title: `NILAI DIGIT BERGANTUNG PADA POSISI`
- Number: `2.150`
- Digits: `2 | 1 | 5 | 0`
- Decomposition: `2.000 + 100 + 50 + 0`
- Key statement: `Angka 5 berada pada posisi puluhan, sehingga nilainya 50.`

**Slide-specific prompt:**
```text
Create a precise place-value teaching slide for the number “2.150”. Show exactly four columns in order Ribuan, Ratusan, Puluhan, Satuan with digits “2”, “1”, “5”, “0”. Show its exact decomposition:
“2.000 + 100 + 50 + 0”
Visually emphasize the digit 5 in the PULUHAN column and connect it to the value 50. Typeset exactly:
“NILAI DIGIT BERGANTUNG PADA POSISI”
“Angka 5 berada pada posisi puluhan, sehingga nilainya 50.”
Do not show “5” as 5 or 500 in this example. No extra arithmetic.
```

### SLIDE 11 — Same digit, different value

**Purpose:** show how digit 5 changes value with position.  
**Exact content manifest:**
- Title: `SATU DIGIT, NILAI BERBEDA`
- Labels: `SATUAN = 5 | PULUHAN = 50 | RATUSAN = 500`

**Slide-specific prompt:**
```text
Create three parallel, flat and front-facing panels showing the digit 5 in three different place positions. Typeset exactly:
“SATUAN = 5”
“PULUHAN = 50”
“RATUSAN = 500”
Title: “SATU DIGIT, NILAI BERBEDA”.
Make the position labels explicit and ensure each value is connected to its correct position. Do not add thousands or ten-thousands examples. No extra numbers.
```

### SLIDE 12 — Decompose 6.849

**Purpose:** standard expanded form by place value.  
**Exact content manifest:**
- Title: `BONGKAR KODE 6.849`
- Equation: `6.849 = 6.000 + 800 + 40 + 9`
- Column digits: `6 | 8 | 4 | 9`

**Slide-specific prompt:**
```text
Create a composition/decomposition machine slide. A single neutral archive code panel shows “6.849”. Below it, four aligned flat value cards show the exact expansion:
“6.849 = 6.000 + 800 + 40 + 9”
Place the contributions in left-to-right order of thousands, hundreds, tens, ones. Title: “BONGKAR KODE 6.849”. Keep the equation perfectly horizontal and readable. Do not add other arithmetic or rearrange terms.
```

### SLIDE 13 — Compare 4.582 and 4.528 (corrected)

**Purpose:** compare from left to right and stop at the first differing place.  
**Exact content manifest:**
- Title: `TANTANGAN MEMBANDINGKAN`
- Comparison: `4.582 > 4.528`
- Ribuan: `4 = 4`
- Ratusan: `5 = 5`
- Puluhan: `8 > 2`
- Sentence: `Berhenti pada posisi pertama yang berbeda.`

**Slide-specific prompt:**
```text
Create a clear comparison teaching slide with the exact comparison “4.582 > 4.528”. Show exactly three place-value comparison columns in this order:
“RIBUAN: 4 = 4”
“RATUSAN: 5 = 5”
“PULUHAN: 8 > 2”
Highlight the first differing place, PULUHAN, as the decisive comparison. Typeset exactly:
“TANTANGAN MEMBANDINGKAN”
“Berhenti pada posisi pertama yang berbeda.”
Do not show a SATUAN column. Do not show “2 < 8”. Do not compare the units digits after the tens digits differ. Do not add any other comparison.
```

### SLIDE 14 — Decompose 4.052

**Purpose:** show standard decomposition and allow equivalent decompositions only when appropriate.  
**Exact content manifest:**
- Title: `URAIKAN MENURUT NILAI TEMPAT`
- Number: `4.052`
- Standard form: `4.052 = 4.000 + 50 + 2`
- Equivalent form label: `Bentuk ekuivalen`
- Equivalent form: `4.052 = 4.000 + 40 + 12`

**Slide-specific prompt:**
```text
Create a clean decomposition slide for “4.052”. Show four place positions and the standard decomposition exactly:
“4.052 = 4.000 + 50 + 2”
Show the main expression in a panel labelled exactly “Bentuk standar”. Add a separate secondary panel labelled exactly “Bentuk ekuivalen” containing:
“4.052 = 4.000 + 40 + 12”
Make clear that the second expression is equivalent because its total value is unchanged; do not imply that 40 + 12 is the standard place-value expansion. Title: “URAIKAN MENURUT NILAI TEMPAT”. No other decompositions.
```

### SLIDE 15 — Estimate 4.860 to nearest hundred

**Purpose:** contextual estimation using the two adjacent hundreds and their distances.  
**Exact content manifest:**
- Title: `ESTIMASI DAN KEWAJARAN`
- Starting quantity: `4.860`
- Adjacent hundreds: `4.800 | 4.900`
- Distance equations: `4.860 − 4.800 = 60 | 4.900 − 4.860 = 40`
- Result: `4.860 → 4.900`
- Label: `Estimasi kontekstual CADAS`

**Slide-specific prompt:**
```text
Create a clear estimation teaching slide using three aligned number cards in increasing order: “4.800”, “4.860”, “4.900”. Do NOT use a geometrically scaled or proportional number line. Use two separate, equally styled distance annotations below the cards to show the exact equations:
“4.860 − 4.800 = 60”
“4.900 − 4.860 = 40”
Make the shorter distance annotation correspond to 40 and the longer one to 60, but do not imply a precise graphical scale. Conclude exactly:
“4.860 → 4.900”
Title: “ESTIMASI DAN KEWAJARAN”
Add the exact context label “Estimasi kontekstual CADAS”. Use only these two adjacent hundreds as rounding candidates. Do not show 5.000 as an alternative nearest hundred. Do not call this a separate formal mastery competency or a quotation from the textbook.
```

### SLIDE 16 — Student thinking challenge; no answer reveal

**Purpose:** prompt reasoning about first differing place without revealing solution.  
**Exact content manifest:**
- Title: `UJI KETELITIAN`
- Question: `Mengapa 4.582 lebih besar daripada 4.528?`
- Instruction: `Temukan posisi pertama yang berbeda.`

**Slide-specific prompt:**
```text
Create a student thinking-challenge slide in the moonlit archive hall, using the same world, palette, architecture vocabulary and panel design as the other slides, but with calm reduced visual detail to focus attention. Show an elegant glowing question-mark symbol as the single visual focus. Typeset exactly:
“UJI KETELITIAN”
“Mengapa 4.582 lebih besar daripada 4.528?”
“Temukan posisi pertama yang berbeda.”
Do not show the answer. Do not show “8 > 2”, the place-value solution, a completed comparison table, or any hint that gives the answer away. Do not add another question.
```

### SLIDE 17 — Ordering multiple codes

**Purpose:** order a set of four numbers from least to greatest using place-value reasoning.  
**Exact content manifest:**
- Title: `URUTKAN KODE ARSIP`
- Unordered set: `4.905 | 3.590 | 4.509 | 3.950`
- Ascending order: `3.590 < 3.950 < 4.509 < 4.905`

**Slide-specific prompt:**
```text
Create a four-code sorting slide. First show the four separate unordered code cards exactly:
“4.905”
“3.590”
“4.509”
“3.950”
Then show the ascending sequence exactly:
“3.590 < 3.950 < 4.509 < 4.905”
Title: “URUTKAN KODE ARSIP”.
Use clear left-to-right ordering lanes; no card overlap. Ensure the two 3-thousand codes appear before the two 4-thousand codes, and within each group the hundreds/tens/ones order is exact. Do not change any digit or inequality sign.
```

### SLIDE 18 — Mission recap / closing

**Purpose:** recap the core method and close the archive mission without claiming mastery from game reward.  
**Exact content manifest:**
- Title: `ARSIP KOTA NUMERIA TERSUSUN!`
- Recap lines:
  - `Baca bilangan dengan memperhatikan posisi digit.`
  - `Nol menjaga posisi.`
  - `Nilai digit ditentukan oleh nilai tempatnya.`
  - `Bandingkan dari kiri dan berhenti pada posisi pertama yang berbeda.`
  - `Uraikan bilangan berdasarkan nilai tempat.`
- Closing: `Misi berikutnya: terus berlatih dan jelaskan alasanmu.`

**Slide-specific prompt:**
```text
Create a warm mission-closing slide showing the archive shelves orderly, the archive gate open, and a bright route continuing deeper into Numeria. Use a calm celebration through lighting and environment only; no character or medal that could imply academic mastery. Typeset exactly:
“ARSIP KOTA NUMERIA TERSUSUN!”
“Baca bilangan dengan memperhatikan posisi digit.”
“Nol menjaga posisi.”
“Nilai digit ditentukan oleh nilai tempatnya.”
“Bandingkan dari kiri dan berhenti pada posisi pertama yang berbeda.”
“Uraikan bilangan berdasarkan nilai tempat.”
“Misi berikutnya: terus berlatih dan jelaskan alasanmu.”
Do not add a score, mastery badge, unsupported achievement claim or extra learning outcome.
```

---

## 5. Operator-ready full prompt assembly template

For EVERY slide, submit ONE single prompt string in this exact order:

1. Master Visual Lock (section 1, verbatim).
2. **Exact-content lock:** copy every bullet from that slide's Exact content manifest and convert it into a plain-text block headed `EXACT TEXT — REPRODUCE VERBATIM; DO NOT OMIT OR REPHRASE`. For tables, preserve row/column relationships exactly. A blank cell must remain blank.
3. Slide-specific prompt (section 4, verbatim).
4. Layout and Legibility Lock (section 5.1, verbatim).
5. Global Negative Prompt (section 2, verbatim).

The exact-content lock is mandatory prompt content, not merely a QA reference. Keep all five parts together in the same Canva request. Do not split positive and negative instructions into separate Canva calls. Each page is an independent generation request with the same master prompt. Do not add text to the slide unless it appears in that slide's manifest or is explicitly required as a structural label in its slide-specific prompt. If the manifest and slide-specific prompt conflict, the manifest is authoritative and the prompt must be corrected before generation.

### 5.1 Layout and legibility lock — apply to all 18 prompts

Append this block after the slide-specific prompt and before the Global Negative Prompt:

```text
LEGIBILITY AND LAYOUT LOCK:
At 1920×1080 presentation size, keep all essential text inside the 5% safe margin. Use a consistent title zone at the top. Title text should be visually dominant; body text must remain comfortably readable on a classroom projector and should not be reduced to fit. As a visual target, use title lettering around 5–7% of slide height and body lettering around 3–4% of slide height; never create tiny footnotes. Use no more than two text hierarchy levels beyond the title unless the slide brief explicitly requires a table. Align all columns and baselines. If content is dense, reduce decorative artwork and simplify the background; do not shrink, omit, paraphrase, or rearrange required text. Keep one clear focal teaching area and at most one supporting illustration. Do not place text over characters or busy scenery.
```

This block is a visual target, not a guarantee of exact pixel typography from image generation. Final acceptance still requires visual inspection at full slide size.

## 6. Quality-control record — fill for every slide

| Field | Required value |
|---|---|
| Slide ID | S01–S18 |
| Prompt version | 1.0.0 + slide prompt revision |
| Aspect ratio | 16:9 |
| Canva job ID | Exact returned job ID |
| Canva media ID | Exact returned media ID |
| Exact text audit | PASS/FAIL with mismatches |
| Arithmetic audit | PASS/FAIL with recomputation |
| Layout/readability | PASS/FAIL |
| Shared art-direction consistency | PASS/FAIL |
| Character gate | PASS if character presence/absence follows the slide brief and any appearing character matches the approved visual identity |
| Final disposition | ACCEPT / REGENERATE / HOLD |
| Reviewer note | Specific observation |

No slide is accepted because its image looks attractive. It must pass exact text and independent arithmetic checks. Also verify that all required text is readable at presentation size, that the character presence/absence follows the specific scene brief, and that no diagram implies a mathematical relationship contradicted by its labels.

## 7. Content reconciliation note

The prompt sequence is a visual-first production draft based on the available G04-M01 content sources and the known 18-slide lesson structure. Do not let documentary gaps block visual generation. Generate the full set so the owner can judge the actual visual continuity, character consistency, composition and slide quality. During visual review, correct any mismatch between a generated slide and the intended page content. Preserve the explicitly defined mathematical content for slides 13 and 16. If the source deck or presenter notes are available during the visual-finalization pass, use them to refine exact wording and slide-specific details; do not delay the first full visual pass for that paperwork.

**Current result:** audited prompt package v1.1.0 revised under the project owner's visual-first direction. This document itself does not claim that Canva images have been generated or accepted.
