# G04-M01 — Movie Maker AI Production Prompt Package

**Package ID:** `G04-M01-MOVIE-MAKER-AI`  
**Revision:** 0.7.0 — standalone copy-paste reference and scene prompts; O1/O2/O3 scope correction  
**Status:** `PROMPT_TEXT_QA_REVISED; REFERENCE_ASSETS_NOT_GENERATED; AUDIO_SYNC_BLOCKED_UNTIL_FINAL_AUDIO; RENDER_QA_NOT_TESTED; MEDIA_RELEASE_NOT_APPROVED`  
**Chapter:** Matematika Reguler · Kelas 4 SD · Fase B  
**Academic title:** Bilangan cacah sampai 10.000  
**Student mission title:** Operasi Arsip Rahasia: Buka Kode Kota Numeria  
**Prepared from:** current G04-M01 dossier and shared G04 session contracts on `main`  
**Source dossier:** `raw-materials.md`, `references.md`, `thematic-concept.md`  
**Session authority:** `../g04-shared/G04-SESSION-ARCHITECTURE.md` and `G04-SESSION-STUDENT-DELIVERY-MAP.md`

 > This is a derived production handoff, subordinate to the three canonical chapter documents. It is not academic approval, visual approval, a final render manifest, or authorization to publish. Generate fresh slide assets from the canonical O1/O2/O3 plans only. The combined NotebookLM audio/PDF candidate is a separate, non-authoritative reference and must never be used as a slide-generation source. Automatic SRT is not final. No old deck/PDF editing or repair is part of this workflow.

---

## 1. Source and academic lock

### 1.1 Scope that must remain fixed

G04-M01 covers only:

1. Read and write whole numbers through 10,000, including internal and trailing zeroes.
2. Determine digit value from place: ones, tens, hundreds, thousands, and the ten-thousands place for exactly 10,000.
3. Compare and order numbers using place value from left to right.
4. Compose and decompose numbers; accept mathematically equivalent decompositions when the task does not demand standard expanded form.
5. Estimate quantities and judge reasonableness in context.

**Out of scope:** addition, subtraction, multiplication, division, factors, and multiples as core M01 learning objectives. These belong to later G04 dossiers. Do not import content from the older broad Bab 1 A–I plan into this M01 package.

### 1.2 Official source anchors

- *Matematika untuk SD/MI Kelas IV*, Hobri dkk., Pusat Perbukuan, 2022, Bab 1 A–D, printed pages 4–27. Official PDF: https://repositori.kemendikdasmen.go.id/35863/1/Matematika-BS-KLS-IV.pdf
- *Panduan Mata Pelajaran Matematika Fase A–F*, BSKAP/Kemendikdasmen, 2025, Fase B CP printed page 13; essential-material elaboration printed page 58 onward. Official PDF: https://repositori.kemendikdasmen.go.id/33608/1/5.%20Final%20Panduan%20Mata%20Pelajaran%20Matematika_12_09_2025_Revisi%203.pdf
- CADAS mapping provenance is pinned in chapter references to `saintmi/cadas-cara-cerdas@cfd5aedd94476c491748a7e391342fe54757540e`. The current production dossier/session map remains the active production authority.
- Canva text cross-check (candidate, not visual approval): [Arsip Rahasia Numeria](https://www.canva.com/d/OW75ISmULnnmjjF), design ID `DAHdx2MgOTg`, 11 pages at 1920×1080. Its text confirms the archive-code premise and several M01 examples (3.286, 7.003, 2.150, 4.052, 4.582 vs 4.528, 4.860). The text-only extraction contains the wording “estimasi untuk memeriksa kewajiban”; use **kewajaran** in final student-facing material. It mentions 10.000 but does not supply the required five-place contribution model; the five-column formula in this package follows the raw-materials authority. Page thumbnails were returned only as inaccessible remote URLs, so this cross-check does not constitute visual inspection or Canva visual acceptance.

The textbook page crosswalk is verified at section-heading level; individual CADAS items, keys, hints, feedback, and every generated scene still require item-level audit. Do not claim full academic approval.

### 1.3 Mathematical invariants

- For 0–9,999, show four place columns: Ribuan, Ratusan, Puluhan, Satuan.
- For exactly 10,000, visibly introduce a fifth column at the left: Puluh Ribuan. Show all five contributions:
  `10.000 = 1 × 10.000 + 0 × 1.000 + 0 × 100 + 0 × 10 + 0 × 1`.
- Never call 10,000 a four-digit number. Never render a leading zero in the ten-thousands column for four-digit examples.
- Read 7.003 as “tujuh ribu tiga”; the two zeroes remain written as place holders but are not spoken as “nol nol”.
- A digit's value is determined by its place. For 2.150, the 5 is in the tens place and has value 50.
- Compare from the greatest place to the right; stop at the first different place. Do not teach comparison from the units digit.
- Accept equivalent decomposition if the total value is preserved, e.g. 4.052 = 4.000 + 50 + 2 and 4.052 = 4.000 + 40 + 12 when the prompt permits a non-standard decomposition.
- Nearest-hundred rounding in O3 is a CADAS-authored contextual estimation application, not a separate formal mastery competency attributed to the textbook. Midpoint cases remain excluded from scored mastery until a school convention/rubric is approved.
- The approved method status is `NO_VALID_SHORTCUT` / `STANDARD_ROUTINE`; do not invent or market a “trik cepat”.

---

## 2. Creative direction and visual lock

### 2.1 Layered direction

- **World/theme:** `cadas-kota-numeria` (candidate theme).
- **Visual language reference:** colorful 2D pixel-art side-scrolling adventure, derived from the owner-selected Numeria teaser direction. This is a visual reference, not a new registered CADAS style ID.
- **Instructional mode:** `EXPLICIT_2D_EXPLAINER` for all exact mathematics and diagrams.
- **Narrative mode:** short mission-based visual storytelling with voice-over. The story motivates the task; it never replaces explicit teaching.
- **Legacy preset:** `adventure-quest` remains `UNMAPPED`. Do not resolve it to a guessed style or apply a fallback.
- **Format:** horizontal 16:9, 1920×1080 master composition; keep all important content inside a generous mobile-safe central area. This is the chapter's slide-plan format, not a universal CADAS video default.
- **Motion:** side-on camera for world travel; stable locked camera for number/place-value demonstrations. Use slow, purposeful movement and calm transitions.
- **Palette:** bright, warm, optimistic; light backgrounds for teaching; navy/dark ink for text overlays; CADAS brand colors only as accents. Never put important equations on tilted paper, photographic textures, or perspective surfaces.
- **World footage:** predominantly wordless. AI-generated footage must not contain legible text, digits, equations, symbols, labels, logos, subtitles, pseudo-writing, or UI.

### 2.2 Character identity gate — do not bypass

The thematic concept contains a legacy Nara guide reference, while the Character Bible preserves KURI and DIGI as established name anchors. The actual teaser has not yet been inspected, so character identity, appearance and roles remain unverified.

For this G04-M01 package:
- Use an off-screen instructional narrator, not a named or visually embodied character.
- Do not depict Nara, KURI, DIGI, a fox, a robot, or any other character design.
- Animate only environments, packages, number cards, shelves, scanners, gates and machines.
- Do not create character turnaround sheets until the original Numeria teaser is available and inspected.
- Once verified character reference sheets exist, add them as immutable references; do not redesign them per shot.

### 2.3 Global visual prompt — append to every image/video prompt

“Original CADAS Kota Numeria world, colorful 2D pixel-art side-scrolling adventure environment, crisp deliberate pixel clusters, consistent pixel scale, readable silhouettes, controlled jewel-tone palette, bright optimistic daylight, warm magical highlights, layered parallax depth, clear traversable ground plane, charming fantasy architecture, polished original indie adventure-game art direction. Horizontal 16:9 composition. One clear focal point. Leave a clean uncluttered overlay-safe region for later typeset Indonesian mathematics. Educational clarity takes priority over decoration. For G04-M01, no characters under any circumstances; use only environments and props.”

### 2.5 Narration–visual numerical consistency lock — mandatory for every scene

**The spoken narration is the semantic source of truth for what the learner must see.** Every number, quantity, fraction, unit, object count, shape subdivision, place-value position, comparison, operation, direction, and change over time mentioned in narration must match the visual state shown at that exact moment. A scene is defective if the voice-over says one thing while the image, animation, overlay, prop, or action depicts another—even when each element looks plausible in isolation.

Before generating or assembling any scene, record the following fields **inside this prompt package beside the relevant scene** (do not create a separate ledger file):
- Session, scene/clip ID, and exact narration sentence or time-coded phrase.
- Semantic claim: exact value, quantity, fraction, unit, object identity, and mathematical relationship.
- Required visual state at narration start, during the claim, and at narration end.
- Exact deterministic overlay/caption, if any.
- Required object count and geometry (including partitions, shaded portions, grouped objects, and visible zeros/place-value columns).
- Transition/action that changes the state, with the precise point at which it changes.
- Verification result (automated/source check and rendered-frame check).

**Hard matching rules:**
1. **Fractions and parts of a whole:** the denominator must match the number of equal parts in the depicted whole; the numerator must match the number of selected/shaded parts. If narration says “seperempat semangka” / “1/4 semangka”, show one whole watermelon divided into four equal parts and exactly one quarter selected. Never show half a watermelon, two of four parts, unequal partitions, or a merely approximate wedge. The same rule applies to pizza, cake, chocolate, lengths, sets, and area models.
2. **Counts and quantities:** if narration says N objects, the visible count must be exactly N whenever the scene purports to illustrate that count. Do not let occlusion, duplication, cropping, perspective, or decorative objects alter the apparent count. If exact counting is not pedagogically relevant, use a neutral background that does not imply a conflicting count.
3. **Numerals and place value:** spoken number, written numeral, digit cards, place-value columns, zero placeholders, expanded form, and any object groups must represent the same value. Preserve Indonesian thousands separators and exact zero positions. Never show four columns for 10.000; show five.
4. **Units and scale:** units spoken must match labels and depicted measuring tools/objects. Do not mix cm/m, gram/kg, minutes/hours, or other units, and do not use misleading scale or perspective.
5. **Comparisons and ordering:** left/right placement, size cues, arrows, inequality signs, highlights, and narration must all agree. Do not imply that a larger-looking object represents a smaller value or continue comparing later places after the first differing place decides the result.
6. **Operations and changes:** the before-state, action, and after-state must reconcile arithmetically. Objects must not appear/disappear or split/merge in a way that contradicts the narrated operation.
7. **Timing:** show the matching visual before or as the claim is spoken; hold it long enough to inspect; do not show a later answer or a different example under the current narration. A transition must not switch the visual to the next value prematurely.
8. **No visual improvisation:** AI-generated footage is environment/prop motion only. Exact quantities, fractions, number models, labels, equations, and instructional diagrams must be deterministic overlays or authored motion graphics. Never ask a video model to invent a mathematically meaningful depiction.
9. **No unsupported mismatch tolerance:** if exact matching cannot be guaranteed, use a neutral wordless background and deterministic graphic overlay, or hold the scene for correction. Do not accept “close enough”.
10. **Independent dual QA:** run a source/script-to-prompt check and a separate rendered-frame/video check against the scene record in this same document. Recompute mathematical claims independently. These are production QA checks, not teacher/student approval gates. A prompt or storyboard passing does not mean the rendered media passes.

**Example defect test:** narration “1/4 semangka” + visual “1/2 semangka” = automatic FAIL and full scene correction, even if the narration, soundtrack, and image are individually high quality.

Do not add fraction examples to G04-M01 unless they exist in its canonical curriculum/source scope. The watermelon example defines the cross-modal QA rule; it is not an instruction to expand this chapter.



### 2.5.1 Scene-level sync record — keep it inside this prompt package

Do not create a separate ledger, spreadsheet, manifest, addendum, or audit file for narration-to-visual synchronization. For every scene in this document, maintain the following compact record directly beside its scene prompt (or in the scene table): exact narration phrase/timecode; exact value/quantity/unit; required visual state; overlay text; state-change moment; verification result. If the exact narration/audio timing is not yet available, mark it `BLOCKED—SOURCE/TIMING REQUIRED`; never invent a sentence or timestamp. The prompt package itself is the only operational source for these records.

### 2.5.2 Review model — no teacher/student development gate

Run two independent checks as production tests: (A) script/source-to-prompt validation, including arithmetic and exact string/value comparison; (B) rendered-frame/video inspection against the same scene requirements, using OCR/vision checks where useful and deterministic checks for exact numbers/overlays. These are QA processes, not teacher/student approval gates. The project owner retains final academic and visual authority; do not block internal iteration on teacher/student sign-off.

### 2.6 Global negative prompt

“photorealistic, 3D render, anime character, invented mascot, fox, robot, human face, character redesign, inconsistent pixel scale, blurry pixels, muddy anti-aliasing, random style shift, extreme perspective, tilted board, camera shake, excessive parallax, flashing, strobing, rapid zoom, clutter over focal point, dark horror atmosphere, dystopia, violence, malformed geometry, floating objects, duplicate objects, illegible text, pseudo-writing, random letters, random digits, incorrect equations, incorrect number of place-value columns, logos, watermark, subtitles, captions, UI, labels, interface, generated typography.”

---

## 3. Source alignment register and remaining production gates

Resolve these before submitting final video jobs. Do not silently “fix” them inside the Movie Maker prompt.

| ID | Finding | Required correction / decision | Priority |
|---|---|---|---|
| SRC-01 | O1 narration metadata previously misidentified guided task D01 as 7.003; raw materials and delivery map define D01 as 6.004. | RESOLVED: O1 metadata now points to guided task 6.004; 7.003 remains a separate video worked example; independent 6.080 and transfer 8.006 remain unchanged. | CLOSED |
| SRC-02 | O2 thematic concept and canonical session map require explicit five-place treatment of 10.000; the earlier O2 narration/storyboard omitted it. | RESOLVED: O2 narration, TTS, storyboard and slide plan now include all five named positions and the exact five-contribution decomposition; HTML retains separate guided/transfer application. | CLOSED |
| SRC-03 | Thematic draft's Nara guide name is not reconciled with the KURI/DIGI Character Bible; teaser appearance and roles remain unverified. | RESOLVED FOR THIS PACKAGE: O1–O3 use an off-screen narrator and no character imagery. Character-sheet generation remains blocked until teaser inspection. | CLOSED FOR CHARACTER-FREE M01 |
| SRC-04 | The old `outputs/production/PRODUCTION-PACKAGE.md` is a historical HOLD package and predates the canonical O1/O2/O3 mapping. | Do not use it as the prompt source. This file is the new derived prompt handoff, still subordinate to canonical sources. | P1 |
| SRC-05 | Charon audio is pending secure Voice Studio credentials; no measured final audio, synchronized captions, or final MP4 exists. | Generate/ingest real audio first; re-time scenes from measured audio. Keep audio and video status pending until real artifacts are inspected. | P1 |
| SRC-06 | Numeria reference teaser pixels have not been inspected; no approved character master sheet exists. | Generate environment/prop reference images only for now. No character reference image is eligible for approval. | P1 visual |

**Generation decision:** environment/prop reference images may be generated as unapproved candidates from this package. Video prompt handoff is source-aligned after the closed corrections above, but final render remains pending real Charon audio, measured timing, media QA and actual asset review. Character imagery remains blocked until teaser inspection. No YouTube publication is authorized.

---

## 4. Canonical video series and scene prompts

Create three separate session videos and embed each in its matching HTML session. The target durations below are planning values; actual clip and scene durations must be retimed to measured narration.

### 4.1 O1 — V-G04-M01-C1-O1
**Title:** Kode yang Salah Rak  
**Target:** 6:00  
**Objective:** read/write numbers through 10,000 and understand zero as a place holder.  
**Canonical video worked examples:** 3.286 and 7.003.  
**Do not expose:** O1 independent prompt 6.080, transfer 8.006, or their answers.

| Beat | Target | Visual and camera direction | Exact overlay to add later |
|---|---:|---|---|
| O1-01 World reveal | 0:00–0:25 | Wide side-scroll reveal of the bright Numeria archive tower, a winding route, stacks of sealed parcels, and a closed archive entrance. Slow camera drift only. | Title: “Kode yang Salah Rak”; subtitle “Matematika · Kelas 4”. |
| O1-02 Mission briefing | 0:25–0:50 | Cut to a clean archive control room. Three parcel slots wait empty; a scanner light wakes. Keep the camera static. | “Baca kode · Temukan posisi digit · Jaga nol”. |
| O1-03 Four-place-value shelves | 0:50–1:10 | Show exactly four large, flat, front-facing shelves for bilangan 0–9.999: Ribuan, Ratusan, Puluhan, Satuan. No fifth shelf, no 10.000, and no five-position decomposition in O1. | Labels: Ribuan, Ratusan, Puluhan, Satuan. |
| O1-04 Build 3.286 | 1:10–1:40 | Four number tiles move into the four aligned shelves from left to right. Camera locked; each movement deliberate. | 3.286; digit/place labels; no AI-rendered text. |
| O1-05 Read 3.286 | 1:40–2:00 | Four value blocks (3.000, 200, 80, 6) align into one parcel. | “tiga ribu dua ratus delapan puluh enam”. |
| O1-06 Zero placeholders | 2:00–2:45 | 7.003 enters the four shelves. Zero tiles remain visibly in hundreds and tens positions. Do not remove or collapse them. | 7.003 = “tujuh ribu tiga”; outline the two zero positions. |
| O1-07 Similar-looking codes | 2:45–3:20 | Show three side-by-side flat place-value comparison rows/cards. Show exact digits in aligned columns; do not use unlabelled or approximate value bars. Use no decorative numeric signage in the environment. | 703 · 7.300 · 7.003; add an exact deterministic place-value table matching the listed digits and blank cell. |
| O1-08 Write from spoken name | 3:20–4:00 | Four empty shelves fill as place values are named; blank hundreds place is visibly filled with a zero tile. | “seribu dua puluh lima” → 1.025. |
| O1-09 Preserve internal/trailing zero | 4:00–4:30 | Show the three exact codes as clean, flat, front-facing place-value cards. For 8.070, keep zero visible in hundreds and ones; for 6.570, keep zero visible in ones. Do not imply the same zero pattern for both. | “delapan ribu tujuh puluh” → 8.070; “enam ribu lima ratus tujuh puluh” → 6.570. Deterministic overlays only. |
| O1-10 Video prediction | 4:30–5:25 | Scanner shows a new code; freeze the scene and hold a quiet writing area. Resume to reveal explanation only after the video pause. | Before pause: “Jeda: tulis cara membaca 9.005”. After pause: “sembilan ribu lima”. |
| O1-11 Mission handoff | 5:25–6:00 | A simple badge-shaped light turns on; the archive door opens toward the next room. No character is shown. | “Lencana Pembaca Kode” · “Lanjutkan ke sesi latihan”. |

### 4.2 O2 — V-G04-M01-C1-O2
**Title:** Nilai di Balik Digit  
**Target:** 5:00  
**Objective:** determine digit value and compose/decompose numbers using place value.  
**Canonical worked example:** 2.150.  
**Do not expose:** guided/independent task 4.052 / 2.083, transfer 5.040, or their answers in the video.

| Beat | Target | Visual and camera direction | Exact overlay to add later |
|---|---:|---|---|
| O2-01 Retrieval | 0:00–0:40 | Return to the same archive scanner from O1. One known code appears; a calm light sweep confirms continuity. | 7.003 = “tujuh ribu tiga”; title “Nilai di Balik Digit”. |
| O2-02 Mystery code | 0:40–1:10 | 2.150 enters the four front-facing shelves. | 2.150. |
| O2-03 Value cards | 1:10–1:40 | Each digit releases a separate value card from its shelf; cards stay aligned with place labels. | 2.150 = 2.000 + 100 + 50 + 0. |
| O2-04 One digit, three values | 1:40–2:10 | Three flat panels show digit 5 in tens, hundreds, and ones positions. Avoid perspective and avoid implying the digit itself changes identity. | “puluhan = 50” · “ratusan = 500” · “satuan = 5”. |
| O2-05 Decompose | 2:10–2:35 | 6.849 enters a machine; four value cards exit in order. | 6.849 = 6.000 + 800 + 40 + 9. |
| O2-06 Digit vs value | 2:35–2:55 | Two flat, clearly titled panels. Left: digit tokens 6, 8, 4, 9 with a small total 27. Right: place-value cards 6.000, 800, 40, 9 with total 6.849. Make clear that adding the face digits is not the number's value. | “kartu digit: 6 + 8 + 4 + 9 = 27” versus “nilai tempat: 6.000 + 800 + 40 + 9 = 6.849”. No other arithmetic. |
| O2-07 Compose | 2:55–3:20 | Value cards 7.000, 300, and 4 enter shelves; the empty tens position receives a zero tile. | 7.000 + 300 + 4. |
| O2-08 Rebuild code and five-place boundary | 3:20–3:50 | The four shelves assemble into 7.304; then the scene expands to five columns for the exact 10.000 boundary. Keep every column front-facing and readable. | 7.304; then `10.000 = 1×10.000 + 0×1.000 + 0×100 + 0×10 + 0×1` with labels Puluh Ribuan, Ribuan, Ratusan, Puluhan, Satuan. |
| O2-09 Video prediction | 3:50–4:35 | Scanner presents 4.062; freeze for learner reasoning, then resume to reveal digit 6 in the tens column. | Before pause: “Jeda: berapa nilai digit 6 pada 4.062?” After pause: “di puluhan = 60”. |
| O2-10 Mission handoff | 4:35–5:00 | The five-place shelf folds back into the archive map; a new door lights up. | “Lencana Ahli Posisi” · “Lanjutkan ke sesi latihan”. |

### 4.3 O3 — V-G04-M01-C1-O3
**Title:** Gerbang Duel Kode: Banding, Urut, Perkirakan  
**Target:** 6:00  
**Objective:** compare/order numbers and justify contextual estimates.  
**Canonical worked examples:** 4.582 vs 4.528; 7.406 vs 7.409; ordering fixture; 4.860 estimate.  
**Do not expose:** independent set 2.604 / 2.640 / 2.046 or transfer 3.480.

| Beat | Target | Visual and camera direction | Exact overlay to add later |
|---|---:|---|---|
| O3-01 Locked gate | 0:00–0:40 | Two parcel lanes meet a closed gate. The gate is a mission obstacle, not a weighing/guessing metaphor. | “Misi 3: Gerbang Duel Kode” · “Banding · Urut · Perkirakan”. |
| O3-02 Align codes | 0:40–1:10 | Two four-digit cards align over identical four-place shelves. | 4.582 and 4.528. |
| O3-03 First differing place | 1:10–1:55 | Highlight thousands, then hundreds, then stop at tens. Do not animate the ones column after the decisive difference. | 4.582 > 4.528; “berhenti di posisi pertama yang berbeda”. |
| O3-04 Check the edge case | 1:55–2:55 | New pair remains equal through tens; camera/overlay focus moves to ones. | 7.406 < 7.409; “jika sama sampai puluhan, periksa satuan”. |
| O3-05 Group by thousands | 2:55–3:20 | Use only two source-backed comparison pairs, grouped by thousands: 4.582/4.528 and 7.406/7.398. Group the first pair in the 4-thousand lane and the second pair in the 7-thousand lane. | 4.582 · 4.528 · 7.406 · 7.398. These are two comparison pairs, not a four-item ordering exercise. |
| O3-06 Order within each pair | 3:20–3:55 | Within each lane, arrange only the two cards in ascending order, using left-to-right movement. Do not create a four-number ranking. | 4.528 < 4.582; 7.398 < 7.406. |
| O3-07 Estimate context | 3:55–4:25 | A warehouse loading bay with atmospheric parcel stacks that are explicitly decorative and do not represent 4.860 individually. No countable grouping or visible parcel quantity. Put the exact recorded quantity only on a deterministic overlay board. | “Gudang mencatat 4.860 paket”; “perkiraan ke ratusan terdekat”. The parcel illustration must not imply an exact count. |
| O3-08 Compare distances | 4:25–4:55 | Use a perfectly horizontal deterministic number line from 4.800 to 5.000. Place ticks at 4.800, 4.860, 4.900 and 5.000. The 4.860 point must be 60% of the way from 4.800 to 4.900: the 4.800→4.860 segment is 1.5 times the 4.860→4.900 segment (60 units versus 40 units). Use mathematically proportional geometry; do not space the three values equally. Label both distances directly. | 4.860 − 4.800 = 60; 4.900 − 4.860 = 40; 4.860 → 4.900. Label “estimasi kontekstual CADAS”. All ticks, points and labels are deterministic graphics, not AI-generated. |
| O3-09 Video prediction | 4:55–5:35 | Scanner presents a fresh pair; hold for learner reasoning, then resume to reveal the comparison. | Before pause: “Jeda: mana lebih besar, 5.308 atau 5.380?” After pause: 5.308 < 5.380. |
| O3-10 Gate opens | 5:35–6:00 | Gate opens to a bright new route; badge lights appear without a character celebration. | “Gerbang terbuka” · “Lanjutkan ke sesi latihan”. |

---

## 5. Reference-image prompt set

Generate each reference as a separate image. Use the global visual prompt and negative prompt above. Images are candidates until inspected and registered with provenance, rights, and SHA-256. Do not put exact mathematics inside these images.

### REF-G04M01-ENV-01 — Numeria archive tower panorama

“Wide 16:9 side-scrolling pixel-art panorama of an original cheerful fantasy town archive in CADAS Kota Numeria. A tall welcoming archive tower is the distant focal point, connected by a winding stone path, a small bridge, bright river, lush hills, warm rooftops, and a few abstract number-inspired architectural ornaments with no readable numerals. Strong foreground/midground/background separation, clear route, optimistic daylight, polished pixel clusters, consistent pixel scale. Leave the central lower third uncluttered for later title/mission overlays. No people or characters.”

### REF-G04M01-ENV-02 — Archive control room

“Interior of a bright, child-friendly fantasy archive control room in the same Numeria pixel-art world. Front-facing control desk, parcel intake counter, soft scanner light, clean shelves, warm wood and stone, a few jewel-tone accents, generous flat wall area for later deterministic teaching overlays. Stable side-on/orthographic composition, no extreme perspective, no people, no characters, no text, no digits, no pseudo-writing.”

### REF-G04M01-ENV-03 — Four-place-value shelf prop

“A clean reusable pixel-art teaching prop: exactly four large adjacent front-facing vertical compartments of equal width, with empty neutral panels and clear spacing. The object is a simple archive sorting shelf, not a generated UI. Orthographic straight-on view, high readability, consistent pixel scale, clean empty background, room around each compartment for later overlay labels. Do not write labels or numbers; do not add a fifth compartment in this asset.”

### REF-G04M01-ENV-04 — Five-place-value boundary shelf

“A companion pixel-art archive shelf prop with exactly five adjacent front-facing compartments of equal width. Same dimensions, materials, perspective and palette as the four-compartment reference, but with one additional compartment on the far left. The extra compartment is structurally obvious and visually consistent. No digits, no labels, no symbols, no text. This asset is reserved for the exact 10.000 boundary explanation.”

### REF-G04M01-PROP-05 — Parcel scanner

“Original pixel-art parcel scanner prop for the Numeria archive: compact horizontal scanning gate with a clear conveyor path, one bright scanning beam, simple mechanical details, readable silhouette, warm friendly lighting, side-on orthographic camera, isolated against a plain neutral background. No display text, no numbers, no UI, no logo, no pseudo-writing.”

### REF-G04M01-PROP-06 — Decomposition and composition machine

“Original pixel-art archive machine that can visually separate one parcel into several simple geometric value blocks and reassemble them. Show a clear input opening, four output trays, and a visible mechanical path connecting them. Keep the design symmetrical, readable, child-friendly and mechanically plausible. No printed digits, no mathematical symbols, no text, no labels, no pseudo-writing.”

### REF-G04M01-ENV-07 — Comparison gate

“Side-on pixel-art fantasy archive gate with two parallel parcel lanes and a central closed gate. The two lanes are equal in width and height; the gate is a neutral mission obstacle. Clear construction, stable geometry, bright welcoming daylight, strong focal hierarchy. Do not use scales, balance pans, winner/loser characters, or visual cues that distort numerical comparison. No text or symbols.”

### REF-G04M01-ENV-08 — Quiet number-line learning platform

“Minimal bright pixel-art learning platform inside the Numeria archive, with a broad perfectly horizontal empty stone surface and a calm uncluttered background. Designed to host a deterministic number line overlay later. Straight-on camera, no perspective distortion, no decorative marks that could be mistaken for ticks, no digits, no labels, no text, no characters.”

### REF-G04M01-ENV-09 — Warehouse parcel bay

“Bright, friendly pixel-art warehouse loading bay in Numeria, with orderly parcel stacks, clear floor plane, a simple loading dock and open negative space for a later exact quantity board overlay. No readable markings, no numbers, no labels, no logos, no characters. Avoid overcrowding; parcel groups should be countable if needed, but no specific count is implied by this background asset.”

### REF-G04M01-ENV-10 — Archive mission reward corridor

“Bright pixel-art corridor leading from the archive sorting room toward a newly opened gate and a sunlit route beyond. A few abstract badge-shaped light fixtures can glow softly but contain no icons, letters or numerals. Optimistic sense of progress, no character, no text, no pseudo-writing, stable side-on camera.”

### Character references — intentionally not generated yet

Do not submit character-sheet prompts until the source teaser is inspected. Once supplied and inspected, create one neutral-background sheet per verified character using the observed identity only: front, side, back, three-quarter, neutral, curious, thinking, listening, pointing, and celebrating poses. Preserve observed silhouette, proportions, palette, costume, accessories and pixel scale. Never infer a fox/robot identity or assign KURI/DIGI roles from memory alone.

---

## 6. Legacy Movie Maker AI prompt templates — superseded by section 13

### 6.1 Environment/reference image generation template — DEPRECATED; use complete reference prompts in section 13

“Create a clean master reference image for asset [ASSET_ID]. Match the attached approved Numeria environment/prop references exactly. [Describe only the environment or prop from section 5.] Keep the camera [side-on / straight-on orthographic], horizontal 16:9, consistent pixel scale, crisp pixel clusters, and a simple readable silhouette. Reserve [named region] for deterministic overlays. This is a background/reference asset, not a finished educational slide. Do not create characters, readable text, digits, equations, labels, symbols, captions, logos, UI, or pseudo-writing. Preserve visual continuity with all attached approved reference assets.”

### 6.2 Video clip generation template — DEPRECATED; use complete scene prompts in section 13

“Generate one [CLIP_ID] clip for the CADAS G04-M01 Numeria lesson. Use the attached approved environment and prop reference images as strict visual identity references. Original 2D pixel-art side-scrolling adventure, horizontal 16:9, 1920×1080 target, consistent pixel scale and palette. Location: [LOCATION]. Story action: [ONE OBSERVABLE ACTION]. Pedagogical purpose: [ONE PURPOSE]. Camera: [SHOT SIZE, SIDE-ON/LOCKED CAMERA, MOVEMENT]. Motion: [ONE OR TWO DELIBERATE MOVEMENTS]. Composition: [FOCAL POINT, FOREGROUND, BACKGROUND, OVERLAY-SAFE REGION]. Continuity: enter with [START STATE] and end with [END STATE], preserving screen direction and object positions. **NARRATION–VISUAL CONSISTENCY:** follow the exact scene record and narration segment specified in this prompt package for this clip. Every depicted object, count, fraction/partition, unit, place-value position, quantity, comparison, and state change must match the exact narration phrase at its timestamp. Do not improvise or approximate instructional content. If the clip cannot guarantee the exact mathematical visual, show only a neutral environment/prop action and leave all instructional meaning to deterministic overlays/motion graphics. Leave exact educational information to be added as deterministic overlays. Wordless footage; no generated text, numbers, formulas, labels, subtitles, logos, UI, or pseudo-writing. Do not invent characters. No camera shake, flashing, strobing, rapid zoom, or excessive particles.”

### 6.3 Per-clip output rules

- Generate modular clips with a hard maximum of 10 seconds per shot; this v0.3 cut plan allocates 10 seconds per listed clip and assemble to the canonical 6/5/6-minute session timeline. Do not force the entire lesson into one AI-generated take.
- Use the storyboard's full scene order. Clip duration is provisional until measured audio exists.
- Request opening and closing reference frames for each clip when the provider supports them. Bind each clip to the same environment/prop reference asset IDs.
- Keep screen direction, shelf geometry, parcel positions, lighting, and pixel scale continuous across adjacent clips.
- Generate no mathematical overlays in footage. Typeset every number, place-value label, equation, comparison sign, distance, and Indonesian caption in post-production/HTML.
- If a generated clip changes the shelf count, shows a wrong number of columns, creates pseudo-text, or drifts from the approved world, reject it and regenerate from the same references.
- Do not use a generated scene to invent an academic example or to replace the canonical script.

---

## 7. Integrated HTML experience blueprint

### 7.1 Output shape

One chapter-level student HTML player at:

`production/chapters/mathematics/sd/g04-m01/outputs/student-html/index.html`

It must expose three separately addressable online sessions. Do not create three disconnected chapter products. Manual Teacher Clinic is not part of student HTML.

Each session contains: objective and prerequisite reminder → concise concept explanation → its matching embedded video → guided HTML task → independent prompt → transfer prompt → staged hints → explanatory feedback → reflection/progress save.

The lesson must remain understandable if the video cannot play; the HTML must retain the essential concept explanation and accessible transcript. Missing video must be visible as a missing asset in QA, not silently marked complete.

### 7.2 Session-by-session student experience

| Session | HTML ID | Guided / independent / transfer contract | Evidence |
|---|---|---|---|
| O1 | H-G04-M01-C1-O1 | Guided task on reading a zero-containing number; independent: “Tuliskan cara membaca 6.080.” Transfer: archive records 8.006 documents; write it in words and explain why both zeroes must remain; compare 8.006 with 806. | Correct number reading, zero position, explanation. |
| O2 | H-G04-M01-C1-O2 | Guided: identify the place and value of digit 5 in 4.052, then decompose 10.000 using five named positions. Independent: determine the value of digit 8 in 2.083. Transfer: decompose 5.040 by place value, then decompose 10.000 with five positions. | Digit value, decomposition, explicit fifth place. |
| O3 | H-G04-M01-C1-O3 | Guided practice on contextual estimation using the canonical 3.860 scaffold; independent: order 2.604, 2.640, 2.046 from least; transfer: estimate 3.480 to nearest hundred and explain distances. This rounding task is contextual CADAS enrichment, not a mastery gate. | Ordering with place-value reasoning and estimate rationale. |

**Privacy:** never place teacher answer keys, scoring rubrics, hidden solution payloads, or private clinic notes in student HTML, video captions, video metadata, or public manifests. Video worked examples may reveal their own worked-example answers after the narrated explanation; they must not reveal the separate HTML independent/transfer answers before submission.

### 7.3 Interaction and accessibility

- Responsive on phone, tablet and desktop; support touch, mouse and keyboard.
- Visible focus, semantic headings, readable text, high contrast, no color-only instruction, and reduced-motion alternatives.
- Do not use a timer during initial concept learning.
- Use hint ladder: H1 concept cue; H2 next-step cue; H3 partial scaffold. Do not jump directly to the answer.
- Provide explanatory feedback that explains place-value reasoning, not just “correct/incorrect”.
- Save and resume progress per learner/session under the existing player contract. Reset only the active learner's selected session.
- Keep academic evidence separate from game reward/progress. A badge or game score is not proof of mastery.
- Use only the established parent messaging/player integration contract; do not invent event names, API routes or payloads.
- Include the verified YouTube embed and watch link only after an actual upload record exists. Until then, use the approved local media slot and show pending/missing media honestly.

### 7.4 Video-to-HTML continuity

- O1 video teaches 3.286 and 7.003; HTML uses distinct guided/independent/transfer tasks from the canonical map.
- O2 video teaches 2.150, 6.849, 7.304 and explicitly reinforces the five-place boundary 10.000; HTML applies it in separate guided/transfer tasks without revealing independent-task answers.
- O3 video teaches 4.582 vs 4.528, the comparison edge case, ordering example, and 4.860 contextual estimate; HTML uses the separate 3.860 guided scaffold, independent set, and 3.480 transfer.
- No video scene may reveal a future HTML response or teacher-only key.

---

## 8. Delivery, asset manifest and QA

### 8.1 Required asset manifest fields

For every reference image, generated clip, narration segment, caption, final MP4 and thumbnail, record:

- Stable asset ID and asset type.
- Source package revision and source document hashes.
- Prompt text and prompt revision.
- Provider, model, settings, generation job ID, seed if available, and generation timestamp.
- Reference asset IDs and hashes.
- Rights/usage evidence and provenance.
- Original file SHA-256, dimensions, duration/frame rate where applicable.
- Scene/session bindings and opening/closing reference-frame IDs.
- QA report, findings, disposition, and reviewer evidence where required.

A prompt existing in this document is not proof that an image or video asset exists.

### 8.2 Required production gates

1. **Source consistency:** raw materials, references, thematic concept, session architecture, delivery map, narration, storyboard and HTML IDs agree.
2. **Academic checks:** recompute every displayed number/equation; verify place-value columns and number-reading; verify comparison/order; preserve estimation guardrail.
3. **Prompt checks:** no invented character identity, no generated text/math, no visual style drift, no forbidden scope expansion.
4. **Reference image QA:** crisp pixel clusters, correct composition, no pseudo-text, no accidental numerals, no watermarks, consistent dimensions and overlay-safe space.
5. **Narration/audio QA:** actual Charon audio, exact script revision, pronunciation, natural Indonesian pacing, complete segment coverage, measured duration, no clipping or duplicated words.
6. **Video QA:** full decode, exact dimensions/frame rate, scene coverage/order, continuity, no frozen/black frames, no unintended text, no answer leakage.
7. **Cross-modal QA:** complete the scene-level sync record embedded beside each scene in this prompt package. Check every spoken number/quantity/fraction/unit against the actual frames, partitions, object counts, overlays, and state changes at the exact narration timestamps. Confirm captions and overlays match narration, and checkpoint pauses/answer reveals occur in the correct order. Any mismatch (for example, spoken 1/4 but shown 1/2) is an automatic FAIL.
8. **HTML/browser QA:** all three sessions reachable, video fallback honest, checkpoint interaction, hints/feedback, save/resume, keyboard/touch, responsive and reduced-motion tests.
9. **Package integrity:** immutable manifest, source revision, asset hashes, QA findings, and reproducible output package.

A synthetic MP4, green CI, prompt package, or successful provider render is not proof that the real G04-M01 lesson video is accepted. Owner academic/visual review is scheduled after complete assets and internal QA are ready; it must not block asset generation or internal QA. Teacher/student approval is not a development gate. Do not publish to YouTube until the separate authorization and actual-media gates pass.

### 8.3 Current known production status

- Three session storyboards and narration scripts exist.
- Three TTS text files exist; real Charon WAV is pending secure Voice Studio credentials.
- Canva-ready slide plans exist. The Canva candidate deck `Arsip Rahasia Numeria` was text-inspected only; its wording “kewajiban” must be corrected to “kewajaran” in final student-facing assets. Its visual design remains unverified because the available page previews could not be inspected.
- O1 has a HyperFrames scene-plan candidate, but it is not a final render manifest.
- No final lesson MP4/audio/caption set or verified YouTube upload is available.
- Raw materials remain draft academic; external academic/teacher review and owner review are pending as post-production review/release steps. They do not block generation or internal QA.
- Workload values are estimates, not a measured Grade-4 learner pilot.

---

## 8.4 Owner-provided combined media candidate — received and cross-checked (2026-12-29)

**This combined candidate is distinct from the canonical O1/O2/O3 three-video product contract.** The owner-provided `Operasi_Arsip_Rahasia_audio.mp3` runs 07:15.749; its automatic TurboScribe SRT has 189 cues ending at 07:12.000. The audio covers reading/place value, decomposition, comparison and contextual estimation in one continuous piece. Do not split it into three separate canonical session videos by guessed time proportions. Do not retitle it as Charon audio; its current lineage is NotebookLM movie/audio candidate.

**Caption disposition:** `AUTOMATIC_TRANSCRIPT_ONLY — NOT FINAL CAPTIONS`. Remove TurboScribe branding, repair clear recognition/transcription artefacts only after listening to the relevant span, normalize Indonesian thousands separators, check cue boundaries and timing, and verify the final spoken phrase through the audio tail (the MP3 continues beyond the last SRT cue). Do not silently replace the words actually spoken with canonical script wording.

**Audio/content sync guardrails:** the spoken narration places O1-like and O2/O3-like concepts in one combined sequence. The five-place 10.000 explanation is conceptually correct but lacks the full digit×place contribution model; add deterministic five-column overlay. The examples 4.582 vs 4.528, 4.860, and 3.860 are in scope, but slide transitions must follow the measured speech, not the planned O1/O2/O3 minute targets.

## 8.5 Historical combined candidate — non-authoritative, no editing

The supplied combined PDF/audio are retained only as historical context. They are not a source deck, not a prompt input, and not an artifact to patch. Do not apply slide-by-slide corrections to them. All new slides must be generated from the canonical O1/O2/O3 slide plans and verified narration/source mapping. The canonical product is three separate session slide/video sequences embedded in one chapter-level HTML experience; do not merge their content or derive timing from the combined candidate.

## 9. Recommended execution order

1. Resolve SRC-01 and SRC-02 in canonical narration/storyboard/slide-plan/TTS sources; refresh affected manifests/hashes and rerun the G04-M01 narration and session-map backtests.
2. Inspect the owner-provided Numeria teaser frames. Reconcile Nara with KURI/DIGI identity records before any character image is generated.
3. Generate the ten environment/prop reference candidates in section 5; inspect them at 1080p and mobile-preview scale; record provenance and hashes.
4. Generate O1/O2/O3 modular clips from the corrected storyboards using the same approved environment/prop references.
5. Generate/ingest real Charon narration; measure audio; retime scene clips; create synchronized captions/transcript.
6. Assemble each video with deterministic mathematical overlays and branding; run pre-render and post-render QA on the actual MP4 bytes.
7. Build the chapter-level HTML, embed the three matching videos, run session/player/browser/accessibility/backtest checks, and verify that teacher-only material is absent.
8. Package manifests, source hashes, output hashes and QA reports. Keep student-release/publication status HOLD if an academic, privacy or authorization gate is unresolved; continue production and internal QA without waiting for teacher approval.

**Branch rule:** all repository work remains directly on the existing `main` branch. Never create a new branch or PR for this work.


## 10. Integrated clip-generation and continuity rules

- Maximum AI-generated video duration: 10 seconds per generated clip. This is a provider-generation constraint, not a requirement to generate every scene with AI.
- Break each session video into short observable actions. The exact clip boundaries and prompts must be specified in the relevant scene rows in section 4; do not rely on a separate clip-plan file.
- Capture clean opening/closing reference frames when supported. Chain clips only when action, screen direction, geometry, lighting and object positions remain continuous. Re-anchor at every scene/location change.
- Never propagate a defective frame into the next clip. Reject and regenerate a clip with geometry drift, wrong shelf/compartment count, pseudo-text, accidental numerals or inconsistent props.
- All exact mathematics, text, numerals, equations, labels, captions and learner interactions are deterministic overlays/HTML, never generated by the video model.
- The exact narration sentence and timestamp must be taken from the canonical session narration script after real audio is measured. Until then, keep timing marked provisional; do not invent final timestamps.

## 11. Single-document rule

This file is the sole production prompt document for G04-M01. All scene prompts, image prompts, video prompts, copy-paste-ready instructions, continuity requirements, overlay rules, and scene-level narration/visual synchronization records must live here. Do not create separate Canva prompt packs, execution-prompt packs, continuity addenda, clip-plan JSON files, or sync ledgers. When a prompt is revised, update this file and the single companion document `PROMPT-AUDIT-STANDARD.md` only.


## 12. Fresh-slide generation contract — revision 0.6.0

This section is mandatory for every O1/O2/O3 slide generation. The slide-plan row is the content authority; this contract supplies the complete execution constraints. Each slide must be generated as a new slide, never by editing an old PDF/image/deck.

### One-slide prompt assembly
For each slide, the operator must submit one complete prompt containing: session/slide ID; exact title and all exact on-screen text; exact numbers/formulas; visual subject and action; composition and element hierarchy; camera/perspective; palette/type/logo/safe-area rules; output format; negative constraints; narration mapping; and slide-specific acceptance checks. Do not rely on a separate global prompt being remembered or appended. If the final combined block is not present, mark NOT READY.

### Deterministic text and mathematics
- Generate background illustration without text, digits, equations, logos, labels, UI or pseudo-writing.
- Add all Indonesian text, numerals, mathematical symbols, place-value columns, number lines, arrows, labels and equations as editable deterministic overlays after image generation.
- Never ask an image model to render exact text or arithmetic. Never accept OCR alone as proof of mathematical correctness.
- Use Indonesian thousands separator dot exactly as specified. Preserve every zero and digit position.
- Verify arithmetic independently with a deterministic calculation; compare the source string and rendered overlay string character-for-character.
- For 10.000, show five named columns and exactly: 10.000 = 1 × 10.000 + 0 × 1.000 + 0 × 100 + 0 × 10 + 0 × 1.
- For comparison, stop at the first differing place. Do not highlight or compare lower places after the result is decided.
- Number lines must be geometrically proportional; for O3 4.860, position 4.860 is 60% from 4.800 to 4.900; distance to 4.800 is 60 and to 4.900 is 40.

### Layout and legibility hard limits
- Canvas 1920×1080, 16:9. Keep all essential content within a 5% inset safe margin on all edges.
- Use one clear focal area and no more than three information groups per slide. Keep math panels flat/front-facing, never tilted or perspective-distorted.
- Title minimum 64 pt; body/teaching text minimum 40 pt; footnotes are not permitted for required learning content. If exact content does not fit, split the slide rather than shrink below the minimum.
- Maintain WCAG AA contrast for text; never encode meaning by color alone. Align columns and decimal/thousands separators vertically.
- Keep the CADAS logo undistorted with at least 40 px clear space; if the supplied logo asset is unavailable, omit it and mark BRAND_ASSET_BLOCKED rather than inventing one.

### Narration and timing contract
- Bind every slide to the exact approved narration sentence(s), not a broad topic label.
- Maintain a per-slide sync record in this package: narration text, measured audio in/out time, visual state at speech onset, state-change time, and hold/end time.
- Provisional storyboard targets are planning estimates only. Until final audio exists and is measured, set timing to BLOCKED—FINAL AUDIO REQUIRED; never claim synchronized.
- At speech onset, the matching visual must already be visible. Keep it visible through the complete spoken claim and a reading hold. Do not reveal an answer before the narration/checkpoint permits it.
- The final slide timing must be monotonic, non-overlapping, and cover the actual audio tail. ASR/SRT is not authoritative until checked against audio.

### Per-slide acceptance
PASS only if all apply: exact text and number strings match the approved source; independent arithmetic passes; semantic illustration matches the claim; no unsupported example appears; layout and safe areas pass; all text is legible at full-size and mobile preview; no prohibited generated text/characters/logos appear; narration timing is measured and aligned. A single P0 mismatch is FAIL. Missing final audio or render means BLOCKED/NOT TESTED, never PASS.

## 13. Copy-paste execution prompts — canonical v0.7.0

**Rule:** Each fenced block below is a complete, standalone prompt. Copy one block as-is. Do not append sections 2.3 or 2.6, do not combine prompts, and do not invent missing assets. All clips are silent, wordless environment/prop animation; narration, exact typography, mathematics, labels and captions are added later as deterministic media layers.

**Important timing rule:** Each generated clip is 8 seconds (within the 10-second provider ceiling). Storyboard target windows in section 4 are edit/narration windows, not generated-clip durations. The editor may hold a clean final frame, insert deterministic motion graphics, or cut to a still to fill the narration window. Do not time-stretch or claim final sync until the actual approved audio is measured. Exact narration sentences and measured timecodes remain `BLOCKED—FINAL NARRATION/AUDIO REQUIRED`.

**Reference dependency:** The reference IDs named below are defined in section 13.1 but do not yet represent generated/approved image files. Generate and inspect those reference candidates first. Until their real assets are attached and approved, scene renders are `BLOCKED—REFERENCE ASSET REQUIRED`. Do not pretend an ID is an attached image.

### 13.1 Standalone reference-image prompts

#### REF-G04M01-ENV-01 — Numeria archive tower panorama

**Status:** `PROMPT_COMPLETE — CANDIDATE_ASSET_NOT_YET_GENERATED_OR_APPROVED`

```text
Create one still master reference image for CADAS G04-M01: a wide, cheerful fantasy town archive in an original 2D pixel-art side-scrolling adventure world. A tall welcoming archive tower is the distant focal point, connected by a winding stone path, small bridge, bright river, lush hills and warm rooftops. Add only abstract architectural motifs; no readable numerals. Strong foreground/midground/background separation, clear traversable route, optimistic daylight, crisp deliberate pixel clusters, consistent pixel scale, controlled jewel-tone accents, polished original indie adventure-game art direction. Horizontal 16:9, 1920×1080. Keep the central lower third uncluttered for deterministic title overlays. No people, characters, mascots, animals, text, letters, digits, symbols, labels, logos, UI, pseudo-writing, watermark, or signature.
```

#### REF-G04M01-ENV-02 — Archive control room

**Status:** `PROMPT_COMPLETE — CANDIDATE_ASSET_NOT_YET_GENERATED_OR_APPROVED`

```text
Create one still master reference image for the same CADAS Numeria world: a bright, child-friendly fantasy archive control room. Include a front-facing control desk, parcel intake counter, one simple scanner light, clean shelves, warm wood and stone, and restrained jewel-tone accents. Stable side-on/orthographic composition, readable silhouette, flat teaching surfaces, generous uncluttered wall area for later deterministic overlays. Match the same pixel scale, palette, lighting and material language as a cheerful 2D pixel-art side-scrolling adventure. Horizontal 16:9, 1920×1080. No people, characters, mascots, animals, text, letters, digits, mathematical symbols, labels, logos, UI, pseudo-writing, watermark, or signature.
```

#### REF-G04M01-ENV-03 — Four-compartment teaching shelf

**Status:** `PROMPT_COMPLETE — CANDIDATE_ASSET_NOT_YET_GENERATED_OR_APPROVED`

```text
Create one isolated reusable pixel-art teaching prop: exactly four adjacent front-facing vertical compartments of equal width, in a straight horizontal row, with empty neutral panels and clear spacing. This is a simple archive sorting shelf, not a generated interface. Straight-on orthographic camera, perfectly flat front plane, consistent pixel scale and warm Numeria palette, clean light background, generous room around each compartment for later overlay labels. Horizontal 16:9, 1920×1080. Exactly four compartments—never three, five, or extra partial compartments. No digits, labels, symbols, text, logos, UI, pseudo-writing, characters, watermark, or signature.
```

#### REF-G04M01-ENV-04 — Five-compartment boundary shelf

**Status:** `PROMPT_COMPLETE — CANDIDATE_ASSET_NOT_YET_GENERATED_OR_APPROVED`

```text
Create one isolated reusable pixel-art teaching prop: exactly five adjacent front-facing vertical compartments of equal width, in a straight horizontal row. Match the dimensions, materials, camera, pixel scale and palette of the Numeria four-compartment shelf, with one additional compartment on the far left. The extra compartment must be structurally obvious. Straight-on orthographic camera, flat front plane, clean light background, generous room for deterministic labels. Horizontal 16:9, 1920×1080. Exactly five compartments—never four, six, or partial extras. No digits, labels, symbols, text, logos, UI, pseudo-writing, characters, watermark, or signature.
```

#### REF-G04M01-PROP-05 — Parcel scanner

**Status:** `PROMPT_COMPLETE — CANDIDATE_ASSET_NOT_YET_GENERATED_OR_APPROVED`

```text
Create one isolated reusable pixel-art parcel scanner prop for the bright CADAS Numeria archive. Friendly compact device with a clear scanning aperture and one restrained light strip, designed for a child-friendly learning environment. Front/side three-quarter product view without perspective distortion on the aperture, readable silhouette, consistent pixel scale and warm jewel-tone Numeria palette, plain light background, horizontal 16:9, 1920×1080. No parcel count, no generated code, no text, letters, digits, labels, symbols, logos, UI, pseudo-writing, characters, watermark, or signature.
```

#### REF-G04M01-PROP-06 — Decomposition machine

**Status:** `PROMPT_COMPLETE — CANDIDATE_ASSET_NOT_YET_GENERATED_OR_APPROVED`

```text
Create one reusable pixel-art teaching prop for CADAS Numeria: a simple friendly archive machine with one input tray and four clearly separated output trays in a straight horizontal arrangement. It represents sorting components, not performing arithmetic by itself. Front-facing orthographic view, flat readable surfaces, consistent pixel scale and warm Numeria materials, clean light background with empty trays for later deterministic overlays. Horizontal 16:9, 1920×1080. Exactly one input tray and four output trays. No text, letters, digits, equations, symbols, labels, logos, UI, pseudo-writing, characters, watermark, or signature.
```

#### REF-G04M01-ENV-07 — Comparison gate

**Status:** `PROMPT_COMPLETE — CANDIDATE_ASSET_NOT_YET_GENERATED_OR_APPROVED`

```text
Create one bright pixel-art Numeria archive comparison-gate environment: two clear parallel parcel lanes leading to one friendly closed gate, symmetrical and front-facing enough for later flat number-card overlays. The gate is a mission obstacle, not a weighing scale or guessing device. Clear floor plane, uncluttered overlay-safe area, crisp pixel clusters, consistent pixel scale, warm optimistic lighting and jewel-tone accents. Horizontal 16:9, 1920×1080. No scales, balance, measurement markings, text, letters, digits, labels, symbols, logos, UI, pseudo-writing, people, characters, animals, watermark, or signature.
```

#### REF-G04M01-ENV-08 — Number-line learning platform

**Status:** `PROMPT_COMPLETE — CANDIDATE_ASSET_NOT_YET_GENERATED_OR_APPROVED`

```text
Create a minimal bright pixel-art learning platform inside the same Numeria archive. Include a broad perfectly horizontal empty stone surface and a calm uncluttered background designed to host a deterministic number-line overlay later. Straight-on orthographic camera, no perspective distortion, consistent pixel scale, soft daylight, clean negative space, horizontal 16:9, 1920×1080. No ticks, marks, digits, numbers, labels, text, symbols, characters, logos, UI, pseudo-writing, watermark, or signature.
```

#### REF-G04M01-ENV-09 — Warehouse loading bay

**Status:** `PROMPT_COMPLETE — CANDIDATE_ASSET_NOT_YET_GENERATED_OR_APPROVED`

```text
Create a bright friendly pixel-art warehouse loading bay in the same Numeria world. Include an orderly but deliberately non-countable decorative parcel backdrop, clear floor plane, simple loading dock and large empty overlay-safe area for a later exact quantity board. Avoid neat repeated stacks that could be mistaken for a specific count; parcel clusters must be irregular decorative background only. Consistent pixel scale, warm optimistic daylight, horizontal 16:9, 1920×1080. No visible quantity, countable grouping, text, letters, digits, labels, symbols, logos, UI, pseudo-writing, characters, watermark, or signature.
```

#### REF-G04M01-ENV-10 — Mission reward corridor

**Status:** `PROMPT_COMPLETE — CANDIDATE_ASSET_NOT_YET_GENERATED_OR_APPROVED`

```text
Create a bright pixel-art corridor inside the same Numeria archive, opening toward a welcoming next room. Include one simple unlabelled badge-shaped light motif and a clear path forward; no character celebration and no implied app interface. Consistent pixel scale, warm daylight, controlled jewel-tone accents, clean uncluttered composition and overlay-safe lower third. Horizontal 16:9, 1920×1080. No text, letters, digits, labels, symbols, logos, UI, pseudo-writing, people, characters, animals, watermark, or signature.
```

### 13.2 Standalone scene video prompts

#### O1-01 World reveal — O1-01 World reveal · 0:00–0:25

**Status aset:** `PROMPT_COMPLETE — REFERENCE_ASSET_NOT_YET_GENERATED_OR_APPROVED`

```text
Create one 8-second, silent, wordless 2D pixel-art animation clip for CADAS G04-M01, scene O1-01 World reveal. Learning purpose: Membaca dan menulis bilangan cacah sampai 9.999 serta memahami nol sebagai penjaga posisi. Jangan mengajarkan nilai digit/dekomposisi mendalam atau batas 10.000. Scene action: Wide side-scroll reveal of the bright Numeria archive tower, a winding route, stacks of sealed parcels, and a closed archive entrance. Slow camera drift only. Use the Numeria world: bright, warm, child-friendly fantasy archive town; crisp deliberate pixel clusters; consistent pixel scale; controlled jewel-tone accents; optimistic daylight; readable silhouettes; side-scrolling adventure-game art direction. Use a stable side-on or straight-on orthographic camera as appropriate to the scene, with no perspective distortion on any teaching surface. Compose one clear focal point, uncluttered background, clean lower/central overlay-safe area, horizontal 16:9 frame, 1920×1080 output. One observable action only; smooth deliberate motion; hold the final state cleanly for at least the last second. No camera shake, rapid zoom, flicker, strobing, motion blur, excessive particles, or unmotivated camera movement. Do not generate any text, letters, digits, numerals, mathematical symbols, equations, labels, captions, subtitles, logos, UI, pseudo-writing, or audio. Do not invent or show characters, mascots, people, hands, animals, or silhouettes. Exact educational overlay to be typeset later by deterministic graphics, never generated in this clip: Title: “Kode yang Salah Rak”; subtitle “Matematika · Kelas 4”.. Mathematical/semantic constraint: every prop movement must remain neutral and must not imply a numerical quantity or mathematical relationship that is not explicitly described; any exact number, comparison, place-value relationship, or instructional meaning belongs only in the later deterministic overlay. Use reference asset REF-G04M01-ENV-02 only after that asset has been generated, visually inspected, and approved as a production reference; until then this prompt remains blocked for reference-dependent rendering. Do not fabricate a substitute reference image. End frame: Wide side-scroll reveal of the bright Numeria archive tower, a winding route, stacks of sealed parcels, and a closed archive entrance. Slow camera drift only. in a stable, readable state suitable for a clean edit cut. Reject output if geometry, shelf/compartment count, pixel scale, object identity, or visual state drifts; if pseudo-text or accidental numerals appear; or if any character appears.
```

#### O1-02 Mission briefing — O1-02 Mission briefing · 0:25–0:50

**Status aset:** `PROMPT_COMPLETE — REFERENCE_ASSET_NOT_YET_GENERATED_OR_APPROVED`

```text
Create one 8-second, silent, wordless 2D pixel-art animation clip for CADAS G04-M01, scene O1-02 Mission briefing. Learning purpose: Membaca dan menulis bilangan cacah sampai 9.999 serta memahami nol sebagai penjaga posisi. Jangan mengajarkan nilai digit/dekomposisi mendalam atau batas 10.000. Scene action: Cut to a clean archive control room. Three parcel slots wait empty; a scanner light wakes. Keep the camera static. Use the Numeria world: bright, warm, child-friendly fantasy archive town; crisp deliberate pixel clusters; consistent pixel scale; controlled jewel-tone accents; optimistic daylight; readable silhouettes; side-scrolling adventure-game art direction. Use a stable side-on or straight-on orthographic camera as appropriate to the scene, with no perspective distortion on any teaching surface. Compose one clear focal point, uncluttered background, clean lower/central overlay-safe area, horizontal 16:9 frame, 1920×1080 output. One observable action only; smooth deliberate motion; hold the final state cleanly for at least the last second. No camera shake, rapid zoom, flicker, strobing, motion blur, excessive particles, or unmotivated camera movement. Do not generate any text, letters, digits, numerals, mathematical symbols, equations, labels, captions, subtitles, logos, UI, pseudo-writing, or audio. Do not invent or show characters, mascots, people, hands, animals, or silhouettes. Exact educational overlay to be typeset later by deterministic graphics, never generated in this clip: “Baca kode · Temukan posisi digit · Jaga nol”.. Mathematical/semantic constraint: every prop movement must remain neutral and must not imply a numerical quantity or mathematical relationship that is not explicitly described; any exact number, comparison, place-value relationship, or instructional meaning belongs only in the later deterministic overlay. Use reference asset REF-G04M01-ENV-02 only after that asset has been generated, visually inspected, and approved as a production reference; until then this prompt remains blocked for reference-dependent rendering. Do not fabricate a substitute reference image. End frame: Cut to a clean archive control room. Three parcel slots wait empty; a scanner light wakes. Keep the camera static. in a stable, readable state suitable for a clean edit cut. Reject output if geometry, shelf/compartment count, pixel scale, object identity, or visual state drifts; if pseudo-text or accidental numerals appear; or if any character appears.
```

#### O1-03 Four-place-value shelves — O1-03 Four-place-value shelves · 0:50–1:10

**Status aset:** `PROMPT_COMPLETE — REFERENCE_ASSET_NOT_YET_GENERATED_OR_APPROVED`

```text
Create one 8-second, silent, wordless 2D pixel-art animation clip for CADAS G04-M01, scene O1-03 Four-place-value shelves. Learning purpose: Membaca dan menulis bilangan cacah sampai 9.999 serta memahami nol sebagai penjaga posisi. Jangan mengajarkan nilai digit/dekomposisi mendalam atau batas 10.000. Scene action: Show exactly four large, flat, front-facing shelves for bilangan 0–9.999: Ribuan, Ratusan, Puluhan, Satuan. No fifth shelf, no 10.000, and no five-position decomposition in O1. Use the Numeria world: bright, warm, child-friendly fantasy archive town; crisp deliberate pixel clusters; consistent pixel scale; controlled jewel-tone accents; optimistic daylight; readable silhouettes; side-scrolling adventure-game art direction. Use a stable side-on or straight-on orthographic camera as appropriate to the scene, with no perspective distortion on any teaching surface. Compose one clear focal point, uncluttered background, clean lower/central overlay-safe area, horizontal 16:9 frame, 1920×1080 output. One observable action only; smooth deliberate motion; hold the final state cleanly for at least the last second. No camera shake, rapid zoom, flicker, strobing, motion blur, excessive particles, or unmotivated camera movement. Do not generate any text, letters, digits, numerals, mathematical symbols, equations, labels, captions, subtitles, logos, UI, pseudo-writing, or audio. Do not invent or show characters, mascots, people, hands, animals, or silhouettes. Exact educational overlay to be typeset later by deterministic graphics, never generated in this clip: Labels: Ribuan, Ratusan, Puluhan, Satuan.. Mathematical/semantic constraint: every prop movement must remain neutral and must not imply a numerical quantity or mathematical relationship that is not explicitly described; any exact number, comparison, place-value relationship, or instructional meaning belongs only in the later deterministic overlay. Use reference asset REF-G04M01-ENV-02 only after that asset has been generated, visually inspected, and approved as a production reference; until then this prompt remains blocked for reference-dependent rendering. Do not fabricate a substitute reference image. End frame: Show exactly four large, flat, front-facing shelves for bilangan 0–9.999: Ribuan, Ratusan, Puluhan, Satuan. No fifth shelf, no 10.000, and no five-position decomposition in O1. in a stable, readable state suitable for a clean edit cut. Reject output if geometry, shelf/compartment count, pixel scale, object identity, or visual state drifts; if pseudo-text or accidental numerals appear; or if any character appears.
```

#### O1-04 Build 3.286 — O1-04 Build 3.286 · 1:10–1:40

**Status aset:** `PROMPT_COMPLETE — REFERENCE_ASSET_NOT_YET_GENERATED_OR_APPROVED`

```text
Create one 8-second, silent, wordless 2D pixel-art animation clip for CADAS G04-M01, scene O1-04 Build 3.286. Learning purpose: Membaca dan menulis bilangan cacah sampai 9.999 serta memahami nol sebagai penjaga posisi. Jangan mengajarkan nilai digit/dekomposisi mendalam atau batas 10.000. Scene action: Four number tiles move into the four aligned shelves from left to right. Camera locked; each movement deliberate. Use the Numeria world: bright, warm, child-friendly fantasy archive town; crisp deliberate pixel clusters; consistent pixel scale; controlled jewel-tone accents; optimistic daylight; readable silhouettes; side-scrolling adventure-game art direction. Use a stable side-on or straight-on orthographic camera as appropriate to the scene, with no perspective distortion on any teaching surface. Compose one clear focal point, uncluttered background, clean lower/central overlay-safe area, horizontal 16:9 frame, 1920×1080 output. One observable action only; smooth deliberate motion; hold the final state cleanly for at least the last second. No camera shake, rapid zoom, flicker, strobing, motion blur, excessive particles, or unmotivated camera movement. Do not generate any text, letters, digits, numerals, mathematical symbols, equations, labels, captions, subtitles, logos, UI, pseudo-writing, or audio. Do not invent or show characters, mascots, people, hands, animals, or silhouettes. Exact educational overlay to be typeset later by deterministic graphics, never generated in this clip: 3.286; digit/place labels; no AI-rendered text.. Mathematical/semantic constraint: every prop movement must remain neutral and must not imply a numerical quantity or mathematical relationship that is not explicitly described; any exact number, comparison, place-value relationship, or instructional meaning belongs only in the later deterministic overlay. Use reference asset REF-G04M01-ENV-02 only after that asset has been generated, visually inspected, and approved as a production reference; until then this prompt remains blocked for reference-dependent rendering. Do not fabricate a substitute reference image. End frame: Four number tiles move into the four aligned shelves from left to right. Camera locked; each movement deliberate. in a stable, readable state suitable for a clean edit cut. Reject output if geometry, shelf/compartment count, pixel scale, object identity, or visual state drifts; if pseudo-text or accidental numerals appear; or if any character appears.
```

#### O1-05 Read 3.286 — O1-05 Read 3.286 · 1:40–2:00

**Status aset:** `PROMPT_COMPLETE — REFERENCE_ASSET_NOT_YET_GENERATED_OR_APPROVED`

```text
Create one 8-second, silent, wordless 2D pixel-art animation clip for CADAS G04-M01, scene O1-05 Read 3.286. Learning purpose: Membaca dan menulis bilangan cacah sampai 9.999 serta memahami nol sebagai penjaga posisi. Jangan mengajarkan nilai digit/dekomposisi mendalam atau batas 10.000. Scene action: Four value blocks (3.000, 200, 80, 6) align into one parcel. Use the Numeria world: bright, warm, child-friendly fantasy archive town; crisp deliberate pixel clusters; consistent pixel scale; controlled jewel-tone accents; optimistic daylight; readable silhouettes; side-scrolling adventure-game art direction. Use a stable side-on or straight-on orthographic camera as appropriate to the scene, with no perspective distortion on any teaching surface. Compose one clear focal point, uncluttered background, clean lower/central overlay-safe area, horizontal 16:9 frame, 1920×1080 output. One observable action only; smooth deliberate motion; hold the final state cleanly for at least the last second. No camera shake, rapid zoom, flicker, strobing, motion blur, excessive particles, or unmotivated camera movement. Do not generate any text, letters, digits, numerals, mathematical symbols, equations, labels, captions, subtitles, logos, UI, pseudo-writing, or audio. Do not invent or show characters, mascots, people, hands, animals, or silhouettes. Exact educational overlay to be typeset later by deterministic graphics, never generated in this clip: “tiga ribu dua ratus delapan puluh enam”.. Mathematical/semantic constraint: every prop movement must remain neutral and must not imply a numerical quantity or mathematical relationship that is not explicitly described; any exact number, comparison, place-value relationship, or instructional meaning belongs only in the later deterministic overlay. Use reference asset REF-G04M01-ENV-02 only after that asset has been generated, visually inspected, and approved as a production reference; until then this prompt remains blocked for reference-dependent rendering. Do not fabricate a substitute reference image. End frame: Four value blocks (3.000, 200, 80, 6) align into one parcel. in a stable, readable state suitable for a clean edit cut. Reject output if geometry, shelf/compartment count, pixel scale, object identity, or visual state drifts; if pseudo-text or accidental numerals appear; or if any character appears.
```

#### O1-06 Zero placeholders — O1-06 Zero placeholders · 2:00–2:45

**Status aset:** `PROMPT_COMPLETE — REFERENCE_ASSET_NOT_YET_GENERATED_OR_APPROVED`

```text
Create one 8-second, silent, wordless 2D pixel-art animation clip for CADAS G04-M01, scene O1-06 Zero placeholders. Learning purpose: Membaca dan menulis bilangan cacah sampai 9.999 serta memahami nol sebagai penjaga posisi. Jangan mengajarkan nilai digit/dekomposisi mendalam atau batas 10.000. Scene action: 7.003 enters the four shelves. Zero tiles remain visibly in hundreds and tens positions. Do not remove or collapse them. Use the Numeria world: bright, warm, child-friendly fantasy archive town; crisp deliberate pixel clusters; consistent pixel scale; controlled jewel-tone accents; optimistic daylight; readable silhouettes; side-scrolling adventure-game art direction. Use a stable side-on or straight-on orthographic camera as appropriate to the scene, with no perspective distortion on any teaching surface. Compose one clear focal point, uncluttered background, clean lower/central overlay-safe area, horizontal 16:9 frame, 1920×1080 output. One observable action only; smooth deliberate motion; hold the final state cleanly for at least the last second. No camera shake, rapid zoom, flicker, strobing, motion blur, excessive particles, or unmotivated camera movement. Do not generate any text, letters, digits, numerals, mathematical symbols, equations, labels, captions, subtitles, logos, UI, pseudo-writing, or audio. Do not invent or show characters, mascots, people, hands, animals, or silhouettes. Exact educational overlay to be typeset later by deterministic graphics, never generated in this clip: 7.003 = “tujuh ribu tiga”; outline the two zero positions.. Mathematical/semantic constraint: every prop movement must remain neutral and must not imply a numerical quantity or mathematical relationship that is not explicitly described; any exact number, comparison, place-value relationship, or instructional meaning belongs only in the later deterministic overlay. Use reference asset REF-G04M01-ENV-02 only after that asset has been generated, visually inspected, and approved as a production reference; until then this prompt remains blocked for reference-dependent rendering. Do not fabricate a substitute reference image. End frame: 7.003 enters the four shelves. Zero tiles remain visibly in hundreds and tens positions. Do not remove or collapse them. in a stable, readable state suitable for a clean edit cut. Reject output if geometry, shelf/compartment count, pixel scale, object identity, or visual state drifts; if pseudo-text or accidental numerals appear; or if any character appears.
```

#### O1-07 Similar-looking codes — O1-07 Similar-looking codes · 2:45–3:20

**Status aset:** `PROMPT_COMPLETE — REFERENCE_ASSET_NOT_YET_GENERATED_OR_APPROVED`

```text
Create one 8-second, silent, wordless 2D pixel-art animation clip for CADAS G04-M01, scene O1-07 Similar-looking codes. Learning purpose: Membaca dan menulis bilangan cacah sampai 9.999 serta memahami nol sebagai penjaga posisi. Jangan mengajarkan nilai digit/dekomposisi mendalam atau batas 10.000. Scene action: Show three side-by-side flat place-value comparison rows/cards. Show exact digits in aligned columns; do not use unlabelled or approximate value bars. Use no decorative numeric signage in the environment. Use the Numeria world: bright, warm, child-friendly fantasy archive town; crisp deliberate pixel clusters; consistent pixel scale; controlled jewel-tone accents; optimistic daylight; readable silhouettes; side-scrolling adventure-game art direction. Use a stable side-on or straight-on orthographic camera as appropriate to the scene, with no perspective distortion on any teaching surface. Compose one clear focal point, uncluttered background, clean lower/central overlay-safe area, horizontal 16:9 frame, 1920×1080 output. One observable action only; smooth deliberate motion; hold the final state cleanly for at least the last second. No camera shake, rapid zoom, flicker, strobing, motion blur, excessive particles, or unmotivated camera movement. Do not generate any text, letters, digits, numerals, mathematical symbols, equations, labels, captions, subtitles, logos, UI, pseudo-writing, or audio. Do not invent or show characters, mascots, people, hands, animals, or silhouettes. Exact educational overlay to be typeset later by deterministic graphics, never generated in this clip: 703 · 7.300 · 7.003; add an exact deterministic place-value table matching the listed digits and blank cell.. Mathematical/semantic constraint: every prop movement must remain neutral and must not imply a numerical quantity or mathematical relationship that is not explicitly described; any exact number, comparison, place-value relationship, or instructional meaning belongs only in the later deterministic overlay. Use reference asset REF-G04M01-ENV-02 only after that asset has been generated, visually inspected, and approved as a production reference; until then this prompt remains blocked for reference-dependent rendering. Do not fabricate a substitute reference image. End frame: Show three side-by-side flat place-value comparison rows/cards. Show exact digits in aligned columns; do not use unlabelled or approximate value bars. Use no decorative numeric signage in the environment. in a stable, readable state suitable for a clean edit cut. Reject output if geometry, shelf/compartment count, pixel scale, object identity, or visual state drifts; if pseudo-text or accidental numerals appear; or if any character appears.
```

#### O1-08 Write from spoken name — O1-08 Write from spoken name · 3:20–4:00

**Status aset:** `PROMPT_COMPLETE — REFERENCE_ASSET_NOT_YET_GENERATED_OR_APPROVED`

```text
Create one 8-second, silent, wordless 2D pixel-art animation clip for CADAS G04-M01, scene O1-08 Write from spoken name. Learning purpose: Membaca dan menulis bilangan cacah sampai 9.999 serta memahami nol sebagai penjaga posisi. Jangan mengajarkan nilai digit/dekomposisi mendalam atau batas 10.000. Scene action: Four empty shelves fill as place values are named; blank hundreds place is visibly filled with a zero tile. Use the Numeria world: bright, warm, child-friendly fantasy archive town; crisp deliberate pixel clusters; consistent pixel scale; controlled jewel-tone accents; optimistic daylight; readable silhouettes; side-scrolling adventure-game art direction. Use a stable side-on or straight-on orthographic camera as appropriate to the scene, with no perspective distortion on any teaching surface. Compose one clear focal point, uncluttered background, clean lower/central overlay-safe area, horizontal 16:9 frame, 1920×1080 output. One observable action only; smooth deliberate motion; hold the final state cleanly for at least the last second. No camera shake, rapid zoom, flicker, strobing, motion blur, excessive particles, or unmotivated camera movement. Do not generate any text, letters, digits, numerals, mathematical symbols, equations, labels, captions, subtitles, logos, UI, pseudo-writing, or audio. Do not invent or show characters, mascots, people, hands, animals, or silhouettes. Exact educational overlay to be typeset later by deterministic graphics, never generated in this clip: “seribu dua puluh lima” → 1.025.. Mathematical/semantic constraint: every prop movement must remain neutral and must not imply a numerical quantity or mathematical relationship that is not explicitly described; any exact number, comparison, place-value relationship, or instructional meaning belongs only in the later deterministic overlay. Use reference asset REF-G04M01-ENV-02 only after that asset has been generated, visually inspected, and approved as a production reference; until then this prompt remains blocked for reference-dependent rendering. Do not fabricate a substitute reference image. End frame: Four empty shelves fill as place values are named; blank hundreds place is visibly filled with a zero tile. in a stable, readable state suitable for a clean edit cut. Reject output if geometry, shelf/compartment count, pixel scale, object identity, or visual state drifts; if pseudo-text or accidental numerals appear; or if any character appears.
```

#### O1-09 Preserve internal/trailing zero — O1-09 Preserve internal/trailing zero · 4:00–4:30

**Status aset:** `PROMPT_COMPLETE — REFERENCE_ASSET_NOT_YET_GENERATED_OR_APPROVED`

```text
Create one 8-second, silent, wordless 2D pixel-art animation clip for CADAS G04-M01, scene O1-09 Preserve internal/trailing zero. Learning purpose: Membaca dan menulis bilangan cacah sampai 9.999 serta memahami nol sebagai penjaga posisi. Jangan mengajarkan nilai digit/dekomposisi mendalam atau batas 10.000. Scene action: Show the three exact codes as clean, flat, front-facing place-value cards. For 8.070, keep zero visible in hundreds and ones; for 6.570, keep zero visible in ones. Do not imply the same zero pattern for both. Use the Numeria world: bright, warm, child-friendly fantasy archive town; crisp deliberate pixel clusters; consistent pixel scale; controlled jewel-tone accents; optimistic daylight; readable silhouettes; side-scrolling adventure-game art direction. Use a stable side-on or straight-on orthographic camera as appropriate to the scene, with no perspective distortion on any teaching surface. Compose one clear focal point, uncluttered background, clean lower/central overlay-safe area, horizontal 16:9 frame, 1920×1080 output. One observable action only; smooth deliberate motion; hold the final state cleanly for at least the last second. No camera shake, rapid zoom, flicker, strobing, motion blur, excessive particles, or unmotivated camera movement. Do not generate any text, letters, digits, numerals, mathematical symbols, equations, labels, captions, subtitles, logos, UI, pseudo-writing, or audio. Do not invent or show characters, mascots, people, hands, animals, or silhouettes. Exact educational overlay to be typeset later by deterministic graphics, never generated in this clip: “delapan ribu tujuh puluh” → 8.070; “enam ribu lima ratus tujuh puluh” → 6.570. Deterministic overlays only.. Mathematical/semantic constraint: every prop movement must remain neutral and must not imply a numerical quantity or mathematical relationship that is not explicitly described; any exact number, comparison, place-value relationship, or instructional meaning belongs only in the later deterministic overlay. Use reference asset REF-G04M01-ENV-02 only after that asset has been generated, visually inspected, and approved as a production reference; until then this prompt remains blocked for reference-dependent rendering. Do not fabricate a substitute reference image. End frame: Show the three exact codes as clean, flat, front-facing place-value cards. For 8.070, keep zero visible in hundreds and ones; for 6.570, keep zero visible in ones. Do not imply the same zero pattern for both. in a stable, readable state suitable for a clean edit cut. Reject output if geometry, shelf/compartment count, pixel scale, object identity, or visual state drifts; if pseudo-text or accidental numerals appear; or if any character appears.
```

#### O1-10 Video prediction — O1-10 Video prediction · 4:30–5:25

**Status aset:** `PROMPT_COMPLETE — REFERENCE_ASSET_NOT_YET_GENERATED_OR_APPROVED`

```text
Create one 8-second, silent, wordless 2D pixel-art animation clip for CADAS G04-M01, scene O1-10 Video prediction. Learning purpose: Membaca dan menulis bilangan cacah sampai 9.999 serta memahami nol sebagai penjaga posisi. Jangan mengajarkan nilai digit/dekomposisi mendalam atau batas 10.000. Scene action: Scanner shows a new code; freeze the scene and hold a quiet writing area. Resume to reveal explanation only after the video pause. Use the Numeria world: bright, warm, child-friendly fantasy archive town; crisp deliberate pixel clusters; consistent pixel scale; controlled jewel-tone accents; optimistic daylight; readable silhouettes; side-scrolling adventure-game art direction. Use a stable side-on or straight-on orthographic camera as appropriate to the scene, with no perspective distortion on any teaching surface. Compose one clear focal point, uncluttered background, clean lower/central overlay-safe area, horizontal 16:9 frame, 1920×1080 output. One observable action only; smooth deliberate motion; hold the final state cleanly for at least the last second. No camera shake, rapid zoom, flicker, strobing, motion blur, excessive particles, or unmotivated camera movement. Do not generate any text, letters, digits, numerals, mathematical symbols, equations, labels, captions, subtitles, logos, UI, pseudo-writing, or audio. Do not invent or show characters, mascots, people, hands, animals, or silhouettes. Exact educational overlay to be typeset later by deterministic graphics, never generated in this clip: Before pause: “Jeda: tulis cara membaca 9.005”. After pause: “sembilan ribu lima”.. Mathematical/semantic constraint: every prop movement must remain neutral and must not imply a numerical quantity or mathematical relationship that is not explicitly described; any exact number, comparison, place-value relationship, or instructional meaning belongs only in the later deterministic overlay. Use reference asset REF-G04M01-ENV-02 only after that asset has been generated, visually inspected, and approved as a production reference; until then this prompt remains blocked for reference-dependent rendering. Do not fabricate a substitute reference image. End frame: Scanner shows a new code; freeze the scene and hold a quiet writing area. Resume to reveal explanation only after the video pause. in a stable, readable state suitable for a clean edit cut. Reject output if geometry, shelf/compartment count, pixel scale, object identity, or visual state drifts; if pseudo-text or accidental numerals appear; or if any character appears.
```

#### O1-11 Mission handoff — O1-11 Mission handoff · 5:25–6:00

**Status aset:** `PROMPT_COMPLETE — REFERENCE_ASSET_NOT_YET_GENERATED_OR_APPROVED`

```text
Create one 8-second, silent, wordless 2D pixel-art animation clip for CADAS G04-M01, scene O1-11 Mission handoff. Learning purpose: Membaca dan menulis bilangan cacah sampai 9.999 serta memahami nol sebagai penjaga posisi. Jangan mengajarkan nilai digit/dekomposisi mendalam atau batas 10.000. Scene action: A simple badge-shaped light turns on; the archive door opens toward the next room. No character is shown. Use the Numeria world: bright, warm, child-friendly fantasy archive town; crisp deliberate pixel clusters; consistent pixel scale; controlled jewel-tone accents; optimistic daylight; readable silhouettes; side-scrolling adventure-game art direction. Use a stable side-on or straight-on orthographic camera as appropriate to the scene, with no perspective distortion on any teaching surface. Compose one clear focal point, uncluttered background, clean lower/central overlay-safe area, horizontal 16:9 frame, 1920×1080 output. One observable action only; smooth deliberate motion; hold the final state cleanly for at least the last second. No camera shake, rapid zoom, flicker, strobing, motion blur, excessive particles, or unmotivated camera movement. Do not generate any text, letters, digits, numerals, mathematical symbols, equations, labels, captions, subtitles, logos, UI, pseudo-writing, or audio. Do not invent or show characters, mascots, people, hands, animals, or silhouettes. Exact educational overlay to be typeset later by deterministic graphics, never generated in this clip: “Lencana Pembaca Kode” · “Lanjutkan ke sesi latihan”.. Mathematical/semantic constraint: every prop movement must remain neutral and must not imply a numerical quantity or mathematical relationship that is not explicitly described; any exact number, comparison, place-value relationship, or instructional meaning belongs only in the later deterministic overlay. Use reference asset REF-G04M01-ENV-02 only after that asset has been generated, visually inspected, and approved as a production reference; until then this prompt remains blocked for reference-dependent rendering. Do not fabricate a substitute reference image. End frame: A simple badge-shaped light turns on; the archive door opens toward the next room. No character is shown. in a stable, readable state suitable for a clean edit cut. Reject output if geometry, shelf/compartment count, pixel scale, object identity, or visual state drifts; if pseudo-text or accidental numerals appear; or if any character appears.
```

#### O2-01 Retrieval — O2-01 Retrieval · 0:00–0:40

**Status aset:** `PROMPT_COMPLETE — REFERENCE_ASSET_NOT_YET_GENERATED_OR_APPROVED`

```text
Create one 8-second, silent, wordless 2D pixel-art animation clip for CADAS G04-M01, scene O2-01 Retrieval. Learning purpose: Menentukan nilai digit, menyusun dan mengurai bilangan menurut nilai tempat, termasuk batas 10.000 dengan lima posisi. Scene action: Return to the same archive scanner from O1. One known code appears; a calm light sweep confirms continuity. Use the Numeria world: bright, warm, child-friendly fantasy archive town; crisp deliberate pixel clusters; consistent pixel scale; controlled jewel-tone accents; optimistic daylight; readable silhouettes; side-scrolling adventure-game art direction. Use a stable side-on or straight-on orthographic camera as appropriate to the scene, with no perspective distortion on any teaching surface. Compose one clear focal point, uncluttered background, clean lower/central overlay-safe area, horizontal 16:9 frame, 1920×1080 output. One observable action only; smooth deliberate motion; hold the final state cleanly for at least the last second. No camera shake, rapid zoom, flicker, strobing, motion blur, excessive particles, or unmotivated camera movement. Do not generate any text, letters, digits, numerals, mathematical symbols, equations, labels, captions, subtitles, logos, UI, pseudo-writing, or audio. Do not invent or show characters, mascots, people, hands, animals, or silhouettes. Exact educational overlay to be typeset later by deterministic graphics, never generated in this clip: 7.003 = “tujuh ribu tiga”; title “Nilai di Balik Digit”.. Mathematical/semantic constraint: every prop movement must remain neutral and must not imply a numerical quantity or mathematical relationship that is not explicitly described; any exact number, comparison, place-value relationship, or instructional meaning belongs only in the later deterministic overlay. Use reference asset REF-G04M01-ENV-02 only after that asset has been generated, visually inspected, and approved as a production reference; until then this prompt remains blocked for reference-dependent rendering. Do not fabricate a substitute reference image. End frame: Return to the same archive scanner from O1. One known code appears; a calm light sweep confirms continuity. in a stable, readable state suitable for a clean edit cut. Reject output if geometry, shelf/compartment count, pixel scale, object identity, or visual state drifts; if pseudo-text or accidental numerals appear; or if any character appears.
```

#### O2-02 Mystery code — O2-02 Mystery code · 0:40–1:10

**Status aset:** `PROMPT_COMPLETE — REFERENCE_ASSET_NOT_YET_GENERATED_OR_APPROVED`

```text
Create one 8-second, silent, wordless 2D pixel-art animation clip for CADAS G04-M01, scene O2-02 Mystery code. Learning purpose: Menentukan nilai digit, menyusun dan mengurai bilangan menurut nilai tempat, termasuk batas 10.000 dengan lima posisi. Scene action: 2.150 enters the four front-facing shelves. Use the Numeria world: bright, warm, child-friendly fantasy archive town; crisp deliberate pixel clusters; consistent pixel scale; controlled jewel-tone accents; optimistic daylight; readable silhouettes; side-scrolling adventure-game art direction. Use a stable side-on or straight-on orthographic camera as appropriate to the scene, with no perspective distortion on any teaching surface. Compose one clear focal point, uncluttered background, clean lower/central overlay-safe area, horizontal 16:9 frame, 1920×1080 output. One observable action only; smooth deliberate motion; hold the final state cleanly for at least the last second. No camera shake, rapid zoom, flicker, strobing, motion blur, excessive particles, or unmotivated camera movement. Do not generate any text, letters, digits, numerals, mathematical symbols, equations, labels, captions, subtitles, logos, UI, pseudo-writing, or audio. Do not invent or show characters, mascots, people, hands, animals, or silhouettes. Exact educational overlay to be typeset later by deterministic graphics, never generated in this clip: 2.150.. Mathematical/semantic constraint: every prop movement must remain neutral and must not imply a numerical quantity or mathematical relationship that is not explicitly described; any exact number, comparison, place-value relationship, or instructional meaning belongs only in the later deterministic overlay. Use reference asset REF-G04M01-ENV-02 only after that asset has been generated, visually inspected, and approved as a production reference; until then this prompt remains blocked for reference-dependent rendering. Do not fabricate a substitute reference image. End frame: 2.150 enters the four front-facing shelves. in a stable, readable state suitable for a clean edit cut. Reject output if geometry, shelf/compartment count, pixel scale, object identity, or visual state drifts; if pseudo-text or accidental numerals appear; or if any character appears.
```

#### O2-03 Value cards — O2-03 Value cards · 1:10–1:40

**Status aset:** `PROMPT_COMPLETE — REFERENCE_ASSET_NOT_YET_GENERATED_OR_APPROVED`

```text
Create one 8-second, silent, wordless 2D pixel-art animation clip for CADAS G04-M01, scene O2-03 Value cards. Learning purpose: Menentukan nilai digit, menyusun dan mengurai bilangan menurut nilai tempat, termasuk batas 10.000 dengan lima posisi. Scene action: Each digit releases a separate value card from its shelf; cards stay aligned with place labels. Use the Numeria world: bright, warm, child-friendly fantasy archive town; crisp deliberate pixel clusters; consistent pixel scale; controlled jewel-tone accents; optimistic daylight; readable silhouettes; side-scrolling adventure-game art direction. Use a stable side-on or straight-on orthographic camera as appropriate to the scene, with no perspective distortion on any teaching surface. Compose one clear focal point, uncluttered background, clean lower/central overlay-safe area, horizontal 16:9 frame, 1920×1080 output. One observable action only; smooth deliberate motion; hold the final state cleanly for at least the last second. No camera shake, rapid zoom, flicker, strobing, motion blur, excessive particles, or unmotivated camera movement. Do not generate any text, letters, digits, numerals, mathematical symbols, equations, labels, captions, subtitles, logos, UI, pseudo-writing, or audio. Do not invent or show characters, mascots, people, hands, animals, or silhouettes. Exact educational overlay to be typeset later by deterministic graphics, never generated in this clip: 2.150 = 2.000 + 100 + 50 + 0.. Mathematical/semantic constraint: every prop movement must remain neutral and must not imply a numerical quantity or mathematical relationship that is not explicitly described; any exact number, comparison, place-value relationship, or instructional meaning belongs only in the later deterministic overlay. Use reference asset REF-G04M01-ENV-02 only after that asset has been generated, visually inspected, and approved as a production reference; until then this prompt remains blocked for reference-dependent rendering. Do not fabricate a substitute reference image. End frame: Each digit releases a separate value card from its shelf; cards stay aligned with place labels. in a stable, readable state suitable for a clean edit cut. Reject output if geometry, shelf/compartment count, pixel scale, object identity, or visual state drifts; if pseudo-text or accidental numerals appear; or if any character appears.
```

#### O2-04 One digit, three values — O2-04 One digit, three values · 1:40–2:10

**Status aset:** `PROMPT_COMPLETE — REFERENCE_ASSET_NOT_YET_GENERATED_OR_APPROVED`

```text
Create one 8-second, silent, wordless 2D pixel-art animation clip for CADAS G04-M01, scene O2-04 One digit, three values. Learning purpose: Menentukan nilai digit, menyusun dan mengurai bilangan menurut nilai tempat, termasuk batas 10.000 dengan lima posisi. Scene action: Three flat panels show digit 5 in tens, hundreds, and ones positions. Avoid perspective and avoid implying the digit itself changes identity. Use the Numeria world: bright, warm, child-friendly fantasy archive town; crisp deliberate pixel clusters; consistent pixel scale; controlled jewel-tone accents; optimistic daylight; readable silhouettes; side-scrolling adventure-game art direction. Use a stable side-on or straight-on orthographic camera as appropriate to the scene, with no perspective distortion on any teaching surface. Compose one clear focal point, uncluttered background, clean lower/central overlay-safe area, horizontal 16:9 frame, 1920×1080 output. One observable action only; smooth deliberate motion; hold the final state cleanly for at least the last second. No camera shake, rapid zoom, flicker, strobing, motion blur, excessive particles, or unmotivated camera movement. Do not generate any text, letters, digits, numerals, mathematical symbols, equations, labels, captions, subtitles, logos, UI, pseudo-writing, or audio. Do not invent or show characters, mascots, people, hands, animals, or silhouettes. Exact educational overlay to be typeset later by deterministic graphics, never generated in this clip: “puluhan = 50” · “ratusan = 500” · “satuan = 5”.. Mathematical/semantic constraint: every prop movement must remain neutral and must not imply a numerical quantity or mathematical relationship that is not explicitly described; any exact number, comparison, place-value relationship, or instructional meaning belongs only in the later deterministic overlay. Use reference asset REF-G04M01-ENV-02 only after that asset has been generated, visually inspected, and approved as a production reference; until then this prompt remains blocked for reference-dependent rendering. Do not fabricate a substitute reference image. End frame: Three flat panels show digit 5 in tens, hundreds, and ones positions. Avoid perspective and avoid implying the digit itself changes identity. in a stable, readable state suitable for a clean edit cut. Reject output if geometry, shelf/compartment count, pixel scale, object identity, or visual state drifts; if pseudo-text or accidental numerals appear; or if any character appears.
```

#### O2-05 Decompose — O2-05 Decompose · 2:10–2:35

**Status aset:** `PROMPT_COMPLETE — REFERENCE_ASSET_NOT_YET_GENERATED_OR_APPROVED`

```text
Create one 8-second, silent, wordless 2D pixel-art animation clip for CADAS G04-M01, scene O2-05 Decompose. Learning purpose: Menentukan nilai digit, menyusun dan mengurai bilangan menurut nilai tempat, termasuk batas 10.000 dengan lima posisi. Scene action: 6.849 enters a machine; four value cards exit in order. Use the Numeria world: bright, warm, child-friendly fantasy archive town; crisp deliberate pixel clusters; consistent pixel scale; controlled jewel-tone accents; optimistic daylight; readable silhouettes; side-scrolling adventure-game art direction. Use a stable side-on or straight-on orthographic camera as appropriate to the scene, with no perspective distortion on any teaching surface. Compose one clear focal point, uncluttered background, clean lower/central overlay-safe area, horizontal 16:9 frame, 1920×1080 output. One observable action only; smooth deliberate motion; hold the final state cleanly for at least the last second. No camera shake, rapid zoom, flicker, strobing, motion blur, excessive particles, or unmotivated camera movement. Do not generate any text, letters, digits, numerals, mathematical symbols, equations, labels, captions, subtitles, logos, UI, pseudo-writing, or audio. Do not invent or show characters, mascots, people, hands, animals, or silhouettes. Exact educational overlay to be typeset later by deterministic graphics, never generated in this clip: 6.849 = 6.000 + 800 + 40 + 9.. Mathematical/semantic constraint: every prop movement must remain neutral and must not imply a numerical quantity or mathematical relationship that is not explicitly described; any exact number, comparison, place-value relationship, or instructional meaning belongs only in the later deterministic overlay. Use reference asset REF-G04M01-ENV-02 only after that asset has been generated, visually inspected, and approved as a production reference; until then this prompt remains blocked for reference-dependent rendering. Do not fabricate a substitute reference image. End frame: 6.849 enters a machine; four value cards exit in order. in a stable, readable state suitable for a clean edit cut. Reject output if geometry, shelf/compartment count, pixel scale, object identity, or visual state drifts; if pseudo-text or accidental numerals appear; or if any character appears.
```

#### O2-06 Digit vs value — O2-06 Digit vs value · 2:35–2:55

**Status aset:** `PROMPT_COMPLETE — REFERENCE_ASSET_NOT_YET_GENERATED_OR_APPROVED`

```text
Create one 8-second, silent, wordless 2D pixel-art animation clip for CADAS G04-M01, scene O2-06 Digit vs value. Learning purpose: Menentukan nilai digit, menyusun dan mengurai bilangan menurut nilai tempat, termasuk batas 10.000 dengan lima posisi. Scene action: Two flat, clearly titled panels. Left: digit tokens 6, 8, 4, 9 with a small total 27. Right: place-value cards 6.000, 800, 40, 9 with total 6.849. Make clear that adding the face digits is not the number's value. Use the Numeria world: bright, warm, child-friendly fantasy archive town; crisp deliberate pixel clusters; consistent pixel scale; controlled jewel-tone accents; optimistic daylight; readable silhouettes; side-scrolling adventure-game art direction. Use a stable side-on or straight-on orthographic camera as appropriate to the scene, with no perspective distortion on any teaching surface. Compose one clear focal point, uncluttered background, clean lower/central overlay-safe area, horizontal 16:9 frame, 1920×1080 output. One observable action only; smooth deliberate motion; hold the final state cleanly for at least the last second. No camera shake, rapid zoom, flicker, strobing, motion blur, excessive particles, or unmotivated camera movement. Do not generate any text, letters, digits, numerals, mathematical symbols, equations, labels, captions, subtitles, logos, UI, pseudo-writing, or audio. Do not invent or show characters, mascots, people, hands, animals, or silhouettes. Exact educational overlay to be typeset later by deterministic graphics, never generated in this clip: “kartu digit: 6 + 8 + 4 + 9 = 27” versus “nilai tempat: 6.000 + 800 + 40 + 9 = 6.849”. No other arithmetic.. Mathematical/semantic constraint: every prop movement must remain neutral and must not imply a numerical quantity or mathematical relationship that is not explicitly described; any exact number, comparison, place-value relationship, or instructional meaning belongs only in the later deterministic overlay. Use reference asset REF-G04M01-ENV-02 only after that asset has been generated, visually inspected, and approved as a production reference; until then this prompt remains blocked for reference-dependent rendering. Do not fabricate a substitute reference image. End frame: Two flat, clearly titled panels. Left: digit tokens 6, 8, 4, 9 with a small total 27. Right: place-value cards 6.000, 800, 40, 9 with total 6.849. Make clear that adding the face digits is not the number's value. in a stable, readable state suitable for a clean edit cut. Reject output if geometry, shelf/compartment count, pixel scale, object identity, or visual state drifts; if pseudo-text or accidental numerals appear; or if any character appears.
```

#### O2-07 Compose — O2-07 Compose · 2:55–3:20

**Status aset:** `PROMPT_COMPLETE — REFERENCE_ASSET_NOT_YET_GENERATED_OR_APPROVED`

```text
Create one 8-second, silent, wordless 2D pixel-art animation clip for CADAS G04-M01, scene O2-07 Compose. Learning purpose: Menentukan nilai digit, menyusun dan mengurai bilangan menurut nilai tempat, termasuk batas 10.000 dengan lima posisi. Scene action: Value cards 7.000, 300, and 4 enter shelves; the empty tens position receives a zero tile. Use the Numeria world: bright, warm, child-friendly fantasy archive town; crisp deliberate pixel clusters; consistent pixel scale; controlled jewel-tone accents; optimistic daylight; readable silhouettes; side-scrolling adventure-game art direction. Use a stable side-on or straight-on orthographic camera as appropriate to the scene, with no perspective distortion on any teaching surface. Compose one clear focal point, uncluttered background, clean lower/central overlay-safe area, horizontal 16:9 frame, 1920×1080 output. One observable action only; smooth deliberate motion; hold the final state cleanly for at least the last second. No camera shake, rapid zoom, flicker, strobing, motion blur, excessive particles, or unmotivated camera movement. Do not generate any text, letters, digits, numerals, mathematical symbols, equations, labels, captions, subtitles, logos, UI, pseudo-writing, or audio. Do not invent or show characters, mascots, people, hands, animals, or silhouettes. Exact educational overlay to be typeset later by deterministic graphics, never generated in this clip: 7.000 + 300 + 4.. Mathematical/semantic constraint: every prop movement must remain neutral and must not imply a numerical quantity or mathematical relationship that is not explicitly described; any exact number, comparison, place-value relationship, or instructional meaning belongs only in the later deterministic overlay. Use reference asset REF-G04M01-ENV-02 only after that asset has been generated, visually inspected, and approved as a production reference; until then this prompt remains blocked for reference-dependent rendering. Do not fabricate a substitute reference image. End frame: Value cards 7.000, 300, and 4 enter shelves; the empty tens position receives a zero tile. in a stable, readable state suitable for a clean edit cut. Reject output if geometry, shelf/compartment count, pixel scale, object identity, or visual state drifts; if pseudo-text or accidental numerals appear; or if any character appears.
```

#### O2-08 Rebuild code and five-place boundary — O2-08 Rebuild code and five-place boundary · 3:20–3:50

**Status aset:** `PROMPT_COMPLETE — REFERENCE_ASSET_NOT_YET_GENERATED_OR_APPROVED`

```text
Create one 8-second, silent, wordless 2D pixel-art animation clip for CADAS G04-M01, scene O2-08 Rebuild code and five-place boundary. Learning purpose: Menentukan nilai digit, menyusun dan mengurai bilangan menurut nilai tempat, termasuk batas 10.000 dengan lima posisi. Scene action: The four shelves assemble into 7.304; then the scene expands to five columns for the exact 10.000 boundary. Keep every column front-facing and readable. Use the Numeria world: bright, warm, child-friendly fantasy archive town; crisp deliberate pixel clusters; consistent pixel scale; controlled jewel-tone accents; optimistic daylight; readable silhouettes; side-scrolling adventure-game art direction. Use a stable side-on or straight-on orthographic camera as appropriate to the scene, with no perspective distortion on any teaching surface. Compose one clear focal point, uncluttered background, clean lower/central overlay-safe area, horizontal 16:9 frame, 1920×1080 output. One observable action only; smooth deliberate motion; hold the final state cleanly for at least the last second. No camera shake, rapid zoom, flicker, strobing, motion blur, excessive particles, or unmotivated camera movement. Do not generate any text, letters, digits, numerals, mathematical symbols, equations, labels, captions, subtitles, logos, UI, pseudo-writing, or audio. Do not invent or show characters, mascots, people, hands, animals, or silhouettes. Exact educational overlay to be typeset later by deterministic graphics, never generated in this clip: 7.304; then `10.000 = 1×10.000 + 0×1.000 + 0×100 + 0×10 + 0×1` with labels Puluh Ribuan, Ribuan, Ratusan, Puluhan, Satuan.. Mathematical/semantic constraint: every prop movement must remain neutral and must not imply a numerical quantity or mathematical relationship that is not explicitly described; any exact number, comparison, place-value relationship, or instructional meaning belongs only in the later deterministic overlay. Use reference asset REF-G04M01-ENV-02 only after that asset has been generated, visually inspected, and approved as a production reference; until then this prompt remains blocked for reference-dependent rendering. Do not fabricate a substitute reference image. End frame: The four shelves assemble into 7.304; then the scene expands to five columns for the exact 10.000 boundary. Keep every column front-facing and readable. in a stable, readable state suitable for a clean edit cut. Reject output if geometry, shelf/compartment count, pixel scale, object identity, or visual state drifts; if pseudo-text or accidental numerals appear; or if any character appears.
```

#### O2-09 Video prediction — O2-09 Video prediction · 3:50–4:35

**Status aset:** `PROMPT_COMPLETE — REFERENCE_ASSET_NOT_YET_GENERATED_OR_APPROVED`

```text
Create one 8-second, silent, wordless 2D pixel-art animation clip for CADAS G04-M01, scene O2-09 Video prediction. Learning purpose: Menentukan nilai digit, menyusun dan mengurai bilangan menurut nilai tempat, termasuk batas 10.000 dengan lima posisi. Scene action: Scanner presents 4.062; freeze for learner reasoning, then resume to reveal digit 6 in the tens column. Use the Numeria world: bright, warm, child-friendly fantasy archive town; crisp deliberate pixel clusters; consistent pixel scale; controlled jewel-tone accents; optimistic daylight; readable silhouettes; side-scrolling adventure-game art direction. Use a stable side-on or straight-on orthographic camera as appropriate to the scene, with no perspective distortion on any teaching surface. Compose one clear focal point, uncluttered background, clean lower/central overlay-safe area, horizontal 16:9 frame, 1920×1080 output. One observable action only; smooth deliberate motion; hold the final state cleanly for at least the last second. No camera shake, rapid zoom, flicker, strobing, motion blur, excessive particles, or unmotivated camera movement. Do not generate any text, letters, digits, numerals, mathematical symbols, equations, labels, captions, subtitles, logos, UI, pseudo-writing, or audio. Do not invent or show characters, mascots, people, hands, animals, or silhouettes. Exact educational overlay to be typeset later by deterministic graphics, never generated in this clip: Before pause: “Jeda: berapa nilai digit 6 pada 4.062?” After pause: “di puluhan = 60”.. Mathematical/semantic constraint: every prop movement must remain neutral and must not imply a numerical quantity or mathematical relationship that is not explicitly described; any exact number, comparison, place-value relationship, or instructional meaning belongs only in the later deterministic overlay. Use reference asset REF-G04M01-ENV-02 only after that asset has been generated, visually inspected, and approved as a production reference; until then this prompt remains blocked for reference-dependent rendering. Do not fabricate a substitute reference image. End frame: Scanner presents 4.062; freeze for learner reasoning, then resume to reveal digit 6 in the tens column. in a stable, readable state suitable for a clean edit cut. Reject output if geometry, shelf/compartment count, pixel scale, object identity, or visual state drifts; if pseudo-text or accidental numerals appear; or if any character appears.
```

#### O2-10 Mission handoff — O2-10 Mission handoff · 4:35–5:00

**Status aset:** `PROMPT_COMPLETE — REFERENCE_ASSET_NOT_YET_GENERATED_OR_APPROVED`

```text
Create one 8-second, silent, wordless 2D pixel-art animation clip for CADAS G04-M01, scene O2-10 Mission handoff. Learning purpose: Menentukan nilai digit, menyusun dan mengurai bilangan menurut nilai tempat, termasuk batas 10.000 dengan lima posisi. Scene action: The five-place shelf folds back into the archive map; a new door lights up. Use the Numeria world: bright, warm, child-friendly fantasy archive town; crisp deliberate pixel clusters; consistent pixel scale; controlled jewel-tone accents; optimistic daylight; readable silhouettes; side-scrolling adventure-game art direction. Use a stable side-on or straight-on orthographic camera as appropriate to the scene, with no perspective distortion on any teaching surface. Compose one clear focal point, uncluttered background, clean lower/central overlay-safe area, horizontal 16:9 frame, 1920×1080 output. One observable action only; smooth deliberate motion; hold the final state cleanly for at least the last second. No camera shake, rapid zoom, flicker, strobing, motion blur, excessive particles, or unmotivated camera movement. Do not generate any text, letters, digits, numerals, mathematical symbols, equations, labels, captions, subtitles, logos, UI, pseudo-writing, or audio. Do not invent or show characters, mascots, people, hands, animals, or silhouettes. Exact educational overlay to be typeset later by deterministic graphics, never generated in this clip: “Lencana Ahli Posisi” · “Lanjutkan ke sesi latihan”.. Mathematical/semantic constraint: every prop movement must remain neutral and must not imply a numerical quantity or mathematical relationship that is not explicitly described; any exact number, comparison, place-value relationship, or instructional meaning belongs only in the later deterministic overlay. Use reference asset REF-G04M01-ENV-02 only after that asset has been generated, visually inspected, and approved as a production reference; until then this prompt remains blocked for reference-dependent rendering. Do not fabricate a substitute reference image. End frame: The five-place shelf folds back into the archive map; a new door lights up. in a stable, readable state suitable for a clean edit cut. Reject output if geometry, shelf/compartment count, pixel scale, object identity, or visual state drifts; if pseudo-text or accidental numerals appear; or if any character appears.
```

#### O3-01 Locked gate — O3-01 Locked gate · 0:00–0:40

**Status aset:** `PROMPT_COMPLETE — REFERENCE_ASSET_NOT_YET_GENERATED_OR_APPROVED`

```text
Create one 8-second, silent, wordless 2D pixel-art animation clip for CADAS G04-M01, scene O3-01 Locked gate. Learning purpose: Membandingkan, mengurutkan dan memperkirakan bilangan dengan alasan nilai tempat. Estimasi ratusan adalah aplikasi kontekstual CADAS, bukan klaim kompetensi pembulatan formal. Scene action: Two parcel lanes meet a closed gate. The gate is a mission obstacle, not a weighing/guessing metaphor. Use the Numeria world: bright, warm, child-friendly fantasy archive town; crisp deliberate pixel clusters; consistent pixel scale; controlled jewel-tone accents; optimistic daylight; readable silhouettes; side-scrolling adventure-game art direction. Use a stable side-on or straight-on orthographic camera as appropriate to the scene, with no perspective distortion on any teaching surface. Compose one clear focal point, uncluttered background, clean lower/central overlay-safe area, horizontal 16:9 frame, 1920×1080 output. One observable action only; smooth deliberate motion; hold the final state cleanly for at least the last second. No camera shake, rapid zoom, flicker, strobing, motion blur, excessive particles, or unmotivated camera movement. Do not generate any text, letters, digits, numerals, mathematical symbols, equations, labels, captions, subtitles, logos, UI, pseudo-writing, or audio. Do not invent or show characters, mascots, people, hands, animals, or silhouettes. Exact educational overlay to be typeset later by deterministic graphics, never generated in this clip: “Misi 3: Gerbang Duel Kode” · “Banding · Urut · Perkirakan”.. Mathematical/semantic constraint: every prop movement must remain neutral and must not imply a numerical quantity or mathematical relationship that is not explicitly described; any exact number, comparison, place-value relationship, or instructional meaning belongs only in the later deterministic overlay. Use reference asset REF-G04M01-ENV-02 only after that asset has been generated, visually inspected, and approved as a production reference; until then this prompt remains blocked for reference-dependent rendering. Do not fabricate a substitute reference image. End frame: Two parcel lanes meet a closed gate. The gate is a mission obstacle, not a weighing/guessing metaphor. in a stable, readable state suitable for a clean edit cut. Reject output if geometry, shelf/compartment count, pixel scale, object identity, or visual state drifts; if pseudo-text or accidental numerals appear; or if any character appears.
```

#### O3-02 Align codes — O3-02 Align codes · 0:40–1:10

**Status aset:** `PROMPT_COMPLETE — REFERENCE_ASSET_NOT_YET_GENERATED_OR_APPROVED`

```text
Create one 8-second, silent, wordless 2D pixel-art animation clip for CADAS G04-M01, scene O3-02 Align codes. Learning purpose: Membandingkan, mengurutkan dan memperkirakan bilangan dengan alasan nilai tempat. Estimasi ratusan adalah aplikasi kontekstual CADAS, bukan klaim kompetensi pembulatan formal. Scene action: Two four-digit cards align over identical four-place shelves. Use the Numeria world: bright, warm, child-friendly fantasy archive town; crisp deliberate pixel clusters; consistent pixel scale; controlled jewel-tone accents; optimistic daylight; readable silhouettes; side-scrolling adventure-game art direction. Use a stable side-on or straight-on orthographic camera as appropriate to the scene, with no perspective distortion on any teaching surface. Compose one clear focal point, uncluttered background, clean lower/central overlay-safe area, horizontal 16:9 frame, 1920×1080 output. One observable action only; smooth deliberate motion; hold the final state cleanly for at least the last second. No camera shake, rapid zoom, flicker, strobing, motion blur, excessive particles, or unmotivated camera movement. Do not generate any text, letters, digits, numerals, mathematical symbols, equations, labels, captions, subtitles, logos, UI, pseudo-writing, or audio. Do not invent or show characters, mascots, people, hands, animals, or silhouettes. Exact educational overlay to be typeset later by deterministic graphics, never generated in this clip: 4.582 and 4.528.. Mathematical/semantic constraint: every prop movement must remain neutral and must not imply a numerical quantity or mathematical relationship that is not explicitly described; any exact number, comparison, place-value relationship, or instructional meaning belongs only in the later deterministic overlay. Use reference asset REF-G04M01-ENV-02 only after that asset has been generated, visually inspected, and approved as a production reference; until then this prompt remains blocked for reference-dependent rendering. Do not fabricate a substitute reference image. End frame: Two four-digit cards align over identical four-place shelves. in a stable, readable state suitable for a clean edit cut. Reject output if geometry, shelf/compartment count, pixel scale, object identity, or visual state drifts; if pseudo-text or accidental numerals appear; or if any character appears.
```

#### O3-03 First differing place — O3-03 First differing place · 1:10–1:55

**Status aset:** `PROMPT_COMPLETE — REFERENCE_ASSET_NOT_YET_GENERATED_OR_APPROVED`

```text
Create one 8-second, silent, wordless 2D pixel-art animation clip for CADAS G04-M01, scene O3-03 First differing place. Learning purpose: Membandingkan, mengurutkan dan memperkirakan bilangan dengan alasan nilai tempat. Estimasi ratusan adalah aplikasi kontekstual CADAS, bukan klaim kompetensi pembulatan formal. Scene action: Highlight thousands, then hundreds, then stop at tens. Do not animate the ones column after the decisive difference. Use the Numeria world: bright, warm, child-friendly fantasy archive town; crisp deliberate pixel clusters; consistent pixel scale; controlled jewel-tone accents; optimistic daylight; readable silhouettes; side-scrolling adventure-game art direction. Use a stable side-on or straight-on orthographic camera as appropriate to the scene, with no perspective distortion on any teaching surface. Compose one clear focal point, uncluttered background, clean lower/central overlay-safe area, horizontal 16:9 frame, 1920×1080 output. One observable action only; smooth deliberate motion; hold the final state cleanly for at least the last second. No camera shake, rapid zoom, flicker, strobing, motion blur, excessive particles, or unmotivated camera movement. Do not generate any text, letters, digits, numerals, mathematical symbols, equations, labels, captions, subtitles, logos, UI, pseudo-writing, or audio. Do not invent or show characters, mascots, people, hands, animals, or silhouettes. Exact educational overlay to be typeset later by deterministic graphics, never generated in this clip: 4.582 > 4.528; “berhenti di posisi pertama yang berbeda”.. Mathematical/semantic constraint: every prop movement must remain neutral and must not imply a numerical quantity or mathematical relationship that is not explicitly described; any exact number, comparison, place-value relationship, or instructional meaning belongs only in the later deterministic overlay. Use reference asset REF-G04M01-ENV-02 only after that asset has been generated, visually inspected, and approved as a production reference; until then this prompt remains blocked for reference-dependent rendering. Do not fabricate a substitute reference image. End frame: Highlight thousands, then hundreds, then stop at tens. Do not animate the ones column after the decisive difference. in a stable, readable state suitable for a clean edit cut. Reject output if geometry, shelf/compartment count, pixel scale, object identity, or visual state drifts; if pseudo-text or accidental numerals appear; or if any character appears.
```

#### O3-04 Check the edge case — O3-04 Check the edge case · 1:55–2:55

**Status aset:** `PROMPT_COMPLETE — REFERENCE_ASSET_NOT_YET_GENERATED_OR_APPROVED`

```text
Create one 8-second, silent, wordless 2D pixel-art animation clip for CADAS G04-M01, scene O3-04 Check the edge case. Learning purpose: Membandingkan, mengurutkan dan memperkirakan bilangan dengan alasan nilai tempat. Estimasi ratusan adalah aplikasi kontekstual CADAS, bukan klaim kompetensi pembulatan formal. Scene action: New pair remains equal through tens; camera/overlay focus moves to ones. Use the Numeria world: bright, warm, child-friendly fantasy archive town; crisp deliberate pixel clusters; consistent pixel scale; controlled jewel-tone accents; optimistic daylight; readable silhouettes; side-scrolling adventure-game art direction. Use a stable side-on or straight-on orthographic camera as appropriate to the scene, with no perspective distortion on any teaching surface. Compose one clear focal point, uncluttered background, clean lower/central overlay-safe area, horizontal 16:9 frame, 1920×1080 output. One observable action only; smooth deliberate motion; hold the final state cleanly for at least the last second. No camera shake, rapid zoom, flicker, strobing, motion blur, excessive particles, or unmotivated camera movement. Do not generate any text, letters, digits, numerals, mathematical symbols, equations, labels, captions, subtitles, logos, UI, pseudo-writing, or audio. Do not invent or show characters, mascots, people, hands, animals, or silhouettes. Exact educational overlay to be typeset later by deterministic graphics, never generated in this clip: 7.406 < 7.409; “jika sama sampai puluhan, periksa satuan”.. Mathematical/semantic constraint: every prop movement must remain neutral and must not imply a numerical quantity or mathematical relationship that is not explicitly described; any exact number, comparison, place-value relationship, or instructional meaning belongs only in the later deterministic overlay. Use reference asset REF-G04M01-ENV-02 only after that asset has been generated, visually inspected, and approved as a production reference; until then this prompt remains blocked for reference-dependent rendering. Do not fabricate a substitute reference image. End frame: New pair remains equal through tens; camera/overlay focus moves to ones. in a stable, readable state suitable for a clean edit cut. Reject output if geometry, shelf/compartment count, pixel scale, object identity, or visual state drifts; if pseudo-text or accidental numerals appear; or if any character appears.
```

#### O3-05 Group by thousands — O3-05 Group by thousands · 2:55–3:20

**Status aset:** `PROMPT_COMPLETE — REFERENCE_ASSET_NOT_YET_GENERATED_OR_APPROVED`

```text
Create one 8-second, silent, wordless 2D pixel-art animation clip for CADAS G04-M01, scene O3-05 Group by thousands. Learning purpose: Membandingkan, mengurutkan dan memperkirakan bilangan dengan alasan nilai tempat. Estimasi ratusan adalah aplikasi kontekstual CADAS, bukan klaim kompetensi pembulatan formal. Scene action: Use only two source-backed comparison pairs, grouped by thousands: 4.582/4.528 and 7.406/7.398. Group the first pair in the 4-thousand lane and the second pair in the 7-thousand lane. Use the Numeria world: bright, warm, child-friendly fantasy archive town; crisp deliberate pixel clusters; consistent pixel scale; controlled jewel-tone accents; optimistic daylight; readable silhouettes; side-scrolling adventure-game art direction. Use a stable side-on or straight-on orthographic camera as appropriate to the scene, with no perspective distortion on any teaching surface. Compose one clear focal point, uncluttered background, clean lower/central overlay-safe area, horizontal 16:9 frame, 1920×1080 output. One observable action only; smooth deliberate motion; hold the final state cleanly for at least the last second. No camera shake, rapid zoom, flicker, strobing, motion blur, excessive particles, or unmotivated camera movement. Do not generate any text, letters, digits, numerals, mathematical symbols, equations, labels, captions, subtitles, logos, UI, pseudo-writing, or audio. Do not invent or show characters, mascots, people, hands, animals, or silhouettes. Exact educational overlay to be typeset later by deterministic graphics, never generated in this clip: 4.582 · 4.528 · 7.406 · 7.398. These are two comparison pairs, not a four-item ordering exercise.. Mathematical/semantic constraint: every prop movement must remain neutral and must not imply a numerical quantity or mathematical relationship that is not explicitly described; any exact number, comparison, place-value relationship, or instructional meaning belongs only in the later deterministic overlay. Use reference asset REF-G04M01-ENV-02 only after that asset has been generated, visually inspected, and approved as a production reference; until then this prompt remains blocked for reference-dependent rendering. Do not fabricate a substitute reference image. End frame: Use only two source-backed comparison pairs, grouped by thousands: 4.582/4.528 and 7.406/7.398. Group the first pair in the 4-thousand lane and the second pair in the 7-thousand lane. in a stable, readable state suitable for a clean edit cut. Reject output if geometry, shelf/compartment count, pixel scale, object identity, or visual state drifts; if pseudo-text or accidental numerals appear; or if any character appears.
```

#### O3-06 Order within each pair — O3-06 Order within each pair · 3:20–3:55

**Status aset:** `PROMPT_COMPLETE — REFERENCE_ASSET_NOT_YET_GENERATED_OR_APPROVED`

```text
Create one 8-second, silent, wordless 2D pixel-art animation clip for CADAS G04-M01, scene O3-06 Order within each pair. Learning purpose: Membandingkan, mengurutkan dan memperkirakan bilangan dengan alasan nilai tempat. Estimasi ratusan adalah aplikasi kontekstual CADAS, bukan klaim kompetensi pembulatan formal. Scene action: Within each lane, arrange only the two cards in ascending order, using left-to-right movement. Do not create a four-number ranking. Use the Numeria world: bright, warm, child-friendly fantasy archive town; crisp deliberate pixel clusters; consistent pixel scale; controlled jewel-tone accents; optimistic daylight; readable silhouettes; side-scrolling adventure-game art direction. Use a stable side-on or straight-on orthographic camera as appropriate to the scene, with no perspective distortion on any teaching surface. Compose one clear focal point, uncluttered background, clean lower/central overlay-safe area, horizontal 16:9 frame, 1920×1080 output. One observable action only; smooth deliberate motion; hold the final state cleanly for at least the last second. No camera shake, rapid zoom, flicker, strobing, motion blur, excessive particles, or unmotivated camera movement. Do not generate any text, letters, digits, numerals, mathematical symbols, equations, labels, captions, subtitles, logos, UI, pseudo-writing, or audio. Do not invent or show characters, mascots, people, hands, animals, or silhouettes. Exact educational overlay to be typeset later by deterministic graphics, never generated in this clip: 4.528 < 4.582; 7.398 < 7.406.. Mathematical/semantic constraint: every prop movement must remain neutral and must not imply a numerical quantity or mathematical relationship that is not explicitly described; any exact number, comparison, place-value relationship, or instructional meaning belongs only in the later deterministic overlay. Use reference asset REF-G04M01-ENV-02 only after that asset has been generated, visually inspected, and approved as a production reference; until then this prompt remains blocked for reference-dependent rendering. Do not fabricate a substitute reference image. End frame: Within each lane, arrange only the two cards in ascending order, using left-to-right movement. Do not create a four-number ranking. in a stable, readable state suitable for a clean edit cut. Reject output if geometry, shelf/compartment count, pixel scale, object identity, or visual state drifts; if pseudo-text or accidental numerals appear; or if any character appears.
```

#### O3-07 Estimate context — O3-07 Estimate context · 3:55–4:25

**Status aset:** `PROMPT_COMPLETE — REFERENCE_ASSET_NOT_YET_GENERATED_OR_APPROVED`

```text
Create one 8-second, silent, wordless 2D pixel-art animation clip for CADAS G04-M01, scene O3-07 Estimate context. Learning purpose: Membandingkan, mengurutkan dan memperkirakan bilangan dengan alasan nilai tempat. Estimasi ratusan adalah aplikasi kontekstual CADAS, bukan klaim kompetensi pembulatan formal. Scene action: A warehouse loading bay with atmospheric parcel stacks that are explicitly decorative and do not represent 4.860 individually. No countable grouping or visible parcel quantity. Put the exact recorded quantity only on a deterministic overlay board. Use the Numeria world: bright, warm, child-friendly fantasy archive town; crisp deliberate pixel clusters; consistent pixel scale; controlled jewel-tone accents; optimistic daylight; readable silhouettes; side-scrolling adventure-game art direction. Use a stable side-on or straight-on orthographic camera as appropriate to the scene, with no perspective distortion on any teaching surface. Compose one clear focal point, uncluttered background, clean lower/central overlay-safe area, horizontal 16:9 frame, 1920×1080 output. One observable action only; smooth deliberate motion; hold the final state cleanly for at least the last second. No camera shake, rapid zoom, flicker, strobing, motion blur, excessive particles, or unmotivated camera movement. Do not generate any text, letters, digits, numerals, mathematical symbols, equations, labels, captions, subtitles, logos, UI, pseudo-writing, or audio. Do not invent or show characters, mascots, people, hands, animals, or silhouettes. Exact educational overlay to be typeset later by deterministic graphics, never generated in this clip: “Gudang mencatat 4.860 paket”; “perkiraan ke ratusan terdekat”. The parcel illustration must not imply an exact count.. Mathematical/semantic constraint: every prop movement must remain neutral and must not imply a numerical quantity or mathematical relationship that is not explicitly described; any exact number, comparison, place-value relationship, or instructional meaning belongs only in the later deterministic overlay. Use reference asset REF-G04M01-ENV-02 only after that asset has been generated, visually inspected, and approved as a production reference; until then this prompt remains blocked for reference-dependent rendering. Do not fabricate a substitute reference image. End frame: A warehouse loading bay with atmospheric parcel stacks that are explicitly decorative and do not represent 4.860 individually. No countable grouping or visible parcel quantity. Put the exact recorded quantity only on a deterministic overlay board. in a stable, readable state suitable for a clean edit cut. Reject output if geometry, shelf/compartment count, pixel scale, object identity, or visual state drifts; if pseudo-text or accidental numerals appear; or if any character appears.
```

#### O3-08 Compare distances — O3-08 Compare distances · 4:25–4:55

**Status aset:** `PROMPT_COMPLETE — REFERENCE_ASSET_NOT_YET_GENERATED_OR_APPROVED`

```text
Create one 8-second, silent, wordless 2D pixel-art animation clip for CADAS G04-M01, scene O3-08 Compare distances. Learning purpose: Membandingkan, mengurutkan dan memperkirakan bilangan dengan alasan nilai tempat. Estimasi ratusan adalah aplikasi kontekstual CADAS, bukan klaim kompetensi pembulatan formal. Scene action: Use a perfectly horizontal deterministic number line from 4.800 to 5.000. Place ticks at 4.800, 4.860, 4.900 and 5.000. The 4.860 point must be 60% of the way from 4.800 to 4.900: the 4.800→4.860 segment is 1.5 times the 4.860→4.900 segment (60 units versus 40 units). Use mathematically proportional geometry; do not space the three values equally. Label both distances directly. Use the Numeria world: bright, warm, child-friendly fantasy archive town; crisp deliberate pixel clusters; consistent pixel scale; controlled jewel-tone accents; optimistic daylight; readable silhouettes; side-scrolling adventure-game art direction. Use a stable side-on or straight-on orthographic camera as appropriate to the scene, with no perspective distortion on any teaching surface. Compose one clear focal point, uncluttered background, clean lower/central overlay-safe area, horizontal 16:9 frame, 1920×1080 output. One observable action only; smooth deliberate motion; hold the final state cleanly for at least the last second. No camera shake, rapid zoom, flicker, strobing, motion blur, excessive particles, or unmotivated camera movement. Do not generate any text, letters, digits, numerals, mathematical symbols, equations, labels, captions, subtitles, logos, UI, pseudo-writing, or audio. Do not invent or show characters, mascots, people, hands, animals, or silhouettes. Exact educational overlay to be typeset later by deterministic graphics, never generated in this clip: 4.860 − 4.800 = 60; 4.900 − 4.860 = 40; 4.860 → 4.900. Label “estimasi kontekstual CADAS”. All ticks, points and labels are deterministic graphics, not AI-generated.. Mathematical/semantic constraint: every prop movement must remain neutral and must not imply a numerical quantity or mathematical relationship that is not explicitly described; any exact number, comparison, place-value relationship, or instructional meaning belongs only in the later deterministic overlay. Use reference asset REF-G04M01-ENV-02 only after that asset has been generated, visually inspected, and approved as a production reference; until then this prompt remains blocked for reference-dependent rendering. Do not fabricate a substitute reference image. End frame: Use a perfectly horizontal deterministic number line from 4.800 to 5.000. Place ticks at 4.800, 4.860, 4.900 and 5.000. The 4.860 point must be 60% of the way from 4.800 to 4.900: the 4.800→4.860 segment is 1.5 times the 4.860→4.900 segment (60 units versus 40 units). Use mathematically proportional geometry; do not space the three values equally. Label both distances directly. in a stable, readable state suitable for a clean edit cut. Reject output if geometry, shelf/compartment count, pixel scale, object identity, or visual state drifts; if pseudo-text or accidental numerals appear; or if any character appears.
```

#### O3-09 Video prediction — O3-09 Video prediction · 4:55–5:35

**Status aset:** `PROMPT_COMPLETE — REFERENCE_ASSET_NOT_YET_GENERATED_OR_APPROVED`

```text
Create one 8-second, silent, wordless 2D pixel-art animation clip for CADAS G04-M01, scene O3-09 Video prediction. Learning purpose: Membandingkan, mengurutkan dan memperkirakan bilangan dengan alasan nilai tempat. Estimasi ratusan adalah aplikasi kontekstual CADAS, bukan klaim kompetensi pembulatan formal. Scene action: Scanner presents a fresh pair; hold for learner reasoning, then resume to reveal the comparison. Use the Numeria world: bright, warm, child-friendly fantasy archive town; crisp deliberate pixel clusters; consistent pixel scale; controlled jewel-tone accents; optimistic daylight; readable silhouettes; side-scrolling adventure-game art direction. Use a stable side-on or straight-on orthographic camera as appropriate to the scene, with no perspective distortion on any teaching surface. Compose one clear focal point, uncluttered background, clean lower/central overlay-safe area, horizontal 16:9 frame, 1920×1080 output. One observable action only; smooth deliberate motion; hold the final state cleanly for at least the last second. No camera shake, rapid zoom, flicker, strobing, motion blur, excessive particles, or unmotivated camera movement. Do not generate any text, letters, digits, numerals, mathematical symbols, equations, labels, captions, subtitles, logos, UI, pseudo-writing, or audio. Do not invent or show characters, mascots, people, hands, animals, or silhouettes. Exact educational overlay to be typeset later by deterministic graphics, never generated in this clip: Before pause: “Jeda: mana lebih besar, 5.308 atau 5.380?” After pause: 5.308 < 5.380.. Mathematical/semantic constraint: every prop movement must remain neutral and must not imply a numerical quantity or mathematical relationship that is not explicitly described; any exact number, comparison, place-value relationship, or instructional meaning belongs only in the later deterministic overlay. Use reference asset REF-G04M01-ENV-02 only after that asset has been generated, visually inspected, and approved as a production reference; until then this prompt remains blocked for reference-dependent rendering. Do not fabricate a substitute reference image. End frame: Scanner presents a fresh pair; hold for learner reasoning, then resume to reveal the comparison. in a stable, readable state suitable for a clean edit cut. Reject output if geometry, shelf/compartment count, pixel scale, object identity, or visual state drifts; if pseudo-text or accidental numerals appear; or if any character appears.
```

#### O3-10 Gate opens — O3-10 Gate opens · 5:35–6:00

**Status aset:** `PROMPT_COMPLETE — REFERENCE_ASSET_NOT_YET_GENERATED_OR_APPROVED`

```text
Create one 8-second, silent, wordless 2D pixel-art animation clip for CADAS G04-M01, scene O3-10 Gate opens. Learning purpose: Membandingkan, mengurutkan dan memperkirakan bilangan dengan alasan nilai tempat. Estimasi ratusan adalah aplikasi kontekstual CADAS, bukan klaim kompetensi pembulatan formal. Scene action: Gate opens to a bright new route; badge lights appear without a character celebration. Use the Numeria world: bright, warm, child-friendly fantasy archive town; crisp deliberate pixel clusters; consistent pixel scale; controlled jewel-tone accents; optimistic daylight; readable silhouettes; side-scrolling adventure-game art direction. Use a stable side-on or straight-on orthographic camera as appropriate to the scene, with no perspective distortion on any teaching surface. Compose one clear focal point, uncluttered background, clean lower/central overlay-safe area, horizontal 16:9 frame, 1920×1080 output. One observable action only; smooth deliberate motion; hold the final state cleanly for at least the last second. No camera shake, rapid zoom, flicker, strobing, motion blur, excessive particles, or unmotivated camera movement. Do not generate any text, letters, digits, numerals, mathematical symbols, equations, labels, captions, subtitles, logos, UI, pseudo-writing, or audio. Do not invent or show characters, mascots, people, hands, animals, or silhouettes. Exact educational overlay to be typeset later by deterministic graphics, never generated in this clip: “Gerbang terbuka” · “Lanjutkan ke sesi latihan”.. Mathematical/semantic constraint: every prop movement must remain neutral and must not imply a numerical quantity or mathematical relationship that is not explicitly described; any exact number, comparison, place-value relationship, or instructional meaning belongs only in the later deterministic overlay. Use reference asset REF-G04M01-ENV-02 only after that asset has been generated, visually inspected, and approved as a production reference; until then this prompt remains blocked for reference-dependent rendering. Do not fabricate a substitute reference image. End frame: Gate opens to a bright new route; badge lights appear without a character celebration. in a stable, readable state suitable for a clean edit cut. Reject output if geometry, shelf/compartment count, pixel scale, object identity, or visual state drifts; if pseudo-text or accidental numerals appear; or if any character appears.
```

### 13.3 Prompt execution and acceptance status

- Prompt text is now standalone per reference image and per storyboard scene/beat; this does not mean that a rendered asset exists or has passed QA.
- Generate and inspect the ten reference candidates first. Register only inspected assets as approved references; no character references are authorized.
- Generate one 8-second clip per scene prompt. The edit may reuse a clean still/hold or deterministic graphics to meet narration windows; do not create a long AI take.
- Before any final edit, bind exact narration text and measured audio in/out times to each scene. Until then mark `BLOCKED—FINAL NARRATION/AUDIO REQUIRED`.
- The final sequence remains blocked from production acceptance until source mapping, actual references, actual clips, deterministic overlays, and full render QA pass.
- **Current status:** `PROMPT_TEXT_QA_REVISED — REFERENCE_ASSETS_NOT_GENERATED — AUDIO_SYNC_BLOCKED — RENDER_QA_NOT_TESTED — MEDIA_RELEASE_NOT_APPROVED`.
