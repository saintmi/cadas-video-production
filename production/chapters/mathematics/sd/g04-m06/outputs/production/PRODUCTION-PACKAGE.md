# G04-M06 — Rebuilt Production Candidate (Session-Map Aligned)

**Status:** REBUILT_CANDIDATE / NOT_RELEASED  
**Replaces:** historical two-video HOLD/superseded package in this path.  
**Academic scope pin:** `saintmi/cadas-cara-cerdas@cfd5aedd94476c491748a7e391342fe54757540e`  
**Mapping:** `docs/materi/reguler/matematika/SD/Kelas 4/MATERIAL-MAPPING-KELAS-4.md`  
**Session authority:** `production/chapters/mathematics/sd/g04-shared/G04-SESSION-STUDENT-DELIVERY-MAP.md`  
**Allocation:** `production/chapters/mathematics/sd/g04-shared/G04-SESSION-ARCHITECTURE.md`  
**QA contract:** `production/standards/VIDEO-FACTORY-QA.md`

This rebuild replaces the obsolete two-video chapter outline with three separately addressable online-session video segments, each embedded in its matching integrated HTML session. It is a production candidate specification, not proof that Canva, narration, HTML or final media assets already exist.

## 1. Scope and source audit

The pinned mapping allows:
- Length using centimetres and metres.
- Weight/mass using grams and kilograms, including relationships between the units.
- Estimation of area and volume using nonstandard and simple standard units.
- Prerequisite distinctions between length, area, volume and capacity.

The mapping's wording uses “berat”; the chapter dossier records that gram/kilogram tasks measure mass. Keep student wording consistent with the official Grade 4 source, and use the teacher note to explain the measured quantity without introducing a physics lesson about force.

The official 2025 Fase B Mathematics guide is the curriculum authority for standard length/mass units and their relations, plus estimation of area/volume. The official Grade 4 student textbook, Hobri dkk. (2022), Chapter 4, printed pp. 103–138, is the crosswalk for area and volume. Do not imply the textbook chapter supports the length/mass section. CADAS's nine operational chapters are an instructional partition, not a claim that the textbook contains nine chapters.

**Out of scope:** formal area/perimeter formulae, complex cubic-unit conversions, discharge/rate, composite solid volume, and ungrounded precision/tolerance claims. Capacity is only distinguished from volume when a concrete container context requires it; do not create a new capacity unit-conversion lesson.

## 2. Core mathematical and assessment checks

| Claim / example | Expected result | Audit disposition |
|---|---:|---|
| 1 m = 100 cm | fixed unit relation | Retain; show metre stick / 100 cm relation. |
| 4 m = ? cm | 400 cm | Canonical independent item; deterministic PASS. |
| 250 cm = ? m ? cm | 2 m 50 cm | Canonical transfer; deterministic PASS. |
| 1 kg = 1,000 g | fixed unit relation | Retain; show scale/context. |
| 3 kg 250 g = ? g | 3,250 g | Canonical independent item; deterministic PASS. |
| 1,250 g vs 1 kg 200 g | 1,250 g > 1,200 g by 50 g | Canonical transfer; deterministic PASS. |
| 12 equal square tiles cover a surface | 12 square units | Canonical independent item; count area units, not edge length. |
| 3 layers × 5 cubes vs 2 layers × 8 cubes | 15 vs 16 cubes; second contains more | Canonical transfer; count every layer. |
| Estimate before measuring | No universal answer | Must record actual object, tool, scale resolution and measured result; no fabricated tolerance. |

**Cara Cepat CADAS:** `NO_VALID_SHORTCUT`. Use unit equivalence and a two-column unit table as a conceptual strategy, not a branded shortcut. Do not teach “move the decimal point” without showing why the measured quantity stays equal.

## 3. Canonical online-session matrix

| Session | Video demonstration | Guided HTML example | Independent item (canonical) | Transfer (canonical) |
|---|---|---|---|---|
| M06-C1-O1 | V-G04-M06-C1-O1 — 3 m = 300 cm, grouped as three lots of 100 cm. | H-G04-M06-C1-O1 — 5 m = 500 cm, show five groups of 100 cm. | G04-M06-C1-O1-IP01 — convert 4 m to cm. | G04-M06-C1-O1-TR01 — ribbon 250 cm; state metres and remaining centimetres. |
| M06-C1-O2 | V-G04-M06-C1-O2 — 2 kg 300 g = 2,300 g, split into 2,000 g + 300 g. | H-G04-M06-C1-O2 — 1 kg 450 g = 1,450 g. | G04-M06-C1-O2-IP01 — convert 3 kg 250 g to grams. | G04-M06-C1-O2-TR01 — compare 1,250 g with 1 kg 200 g after expressing both in grams. |
| M06-C1-O3 | V-G04-M06-C1-O3 — 12 equal square tiles cover a surface; compare 3 layers × 5 cubes with 2 layers × 8 cubes. | H-G04-M06-C1-O3 — area field covered by 15 equal square tiles; separate volume model with 2 layers × 6 cubes. | G04-M06-C1-O3-IP01 — a surface covered by 12 equal square tiles; identify the area units. | G04-M06-C1-O3-TR01 — compare 3 layers of 5 cubes with 2 layers of 8 cubes; decide which contains more. |

The manual session `M06-C1-MANUAL` is a measurement clinic. It checks tool choice, actual measurement, estimate-versus-measure reasoning and unit consistency. It is not a video session.

## 4. Session storyboard and narration anchors

### M06-C1-O1 — Length and cm–m (target slot 6 min; estimate only)
1. Show a book, ribbon and classroom length; ask which unit/tool is suitable.
2. Use a metre stick and show that one metre contains 100 centimetres.
3. Demonstrate 3 m as three groups of 100 cm, therefore 300 cm.
4. Guided HTML uses a new 5 m example; independent and transfer tasks use the canonical 4 m and 250 cm prompts.
**Narration anchor:** “Pilih satuan sesuai panjang benda. Satu meter sama dengan seratus sentimeter. Tiga meter berarti tiga kelompok seratus sentimeter, yaitu tiga ratus sentimeter. Angka dan satuan harus selalu ditulis bersama.”

### M06-C1-O2 — Weight/mass and g–kg (target slot 5 min; estimate only)
1. Show a scale and an object; distinguish the number shown from its unit.
2. Demonstrate 1 kg = 1,000 g.
3. Split 2 kg 300 g into 2,000 g + 300 g = 2,300 g.
4. HTML uses 1 kg 450 g; canonical independent/transfer tasks use 3 kg 250 g and 1,250 g versus 1 kg 200 g.
**Narration anchor:** “Satu kilogram sama dengan seribu gram. Jika ada dua kilogram dan tiga ratus gram, ubah dua kilogram menjadi dua ribu gram, lalu tambahkan tiga ratus gram. Samakan satuan sebelum membandingkan.”

### M06-C1-O3 — Area and volume with equal units (target slot 6 min; estimate only)
1. Cover a flat surface with identical square tiles; count all tiles without gaps or overlaps.
2. State that the count represents area in square units, not a length.
3. Fill a box with equal unit cubes; rotate the model to reveal hidden layers.
4. Compare 3 × 5 = 15 cubes with 2 × 8 = 16 cubes; all layers must be counted.
5. HTML uses 15 square tiles and a separate 2 × 6 cube model; independent/transfer prompts remain canonical.
**Narration anchor:** “Luas menghitung banyak ubin persegi yang menutupi bidang. Volume menghitung seluruh kubus satuan yang mengisi ruang. Jangan hanya menghitung kubus yang terlihat; periksa semua lapisan.”

## 5. HTML, measurement and checkpoint contract

- Three integrated online HTML sessions: `H-G04-M06-C1-O1`, `H-G04-M06-C1-O2`, and `H-G04-M06-C1-O3`.
- Each HTML embeds only its matching video ID and then presents a different guided example, canonical independent item and canonical transfer item.
- Three-stage hints progress from unit concept, to next step, to partial scaffold; explanatory feedback must preserve the measured unit.
- The measurement clinic must record object, tool, smallest scale resolution, starting/ending points, repeat readings and actual result. For estimation, set an acceptable range before learners answer, based on the object and tool. Never invent one universal tolerance.
- Area models use equal square tiles with no gaps/overlap. Volume models count all equal unit cubes, including hidden layers. Never use a 2D area picture as if it were volume.
- Keep teacher-only scoring guidance private. Provide keyboard/tap alternatives, visible focus, accessible labels, captions/transcript, reduced-motion and non-colour-only cues.

## 6. Visual direction (O2 flat-layout standard)

- 16:9, 1920×1080, flat orthographic diagrams, large labels and consistent units.
- Use accurate rulers/metre sticks, scales, equal square tiles and equal unit cubes. Keep all critical labels on the flat slide plane.
- No perspective/tilted book or paper photos behind numbers, units or formulas. Tilted imagery may be a small decorative side element only.
- Do not visually distort scale: the relation 1 m = 100 cm must be represented consistently; no arbitrary length exaggeration.
- High contrast, generous whitespace, consistent typography, no tiny labels, clipping or overlapping arrows. Use text/pattern as well as colour.
- Inspect each export at full size and mobile-size before marking visual/readability PASS.

## 7. QA evidence state

| Gate | Required evidence | Current status |
|---|---|---|
| Source / claim traceability | Mapping pin, official CP/textbook crosswalk, CADAS-authored label for original tasks | PARTIAL PASS; mapping/crosswalk checked, item-level evidence incomplete |
| Session allocation | 3 online + 1 manual; three session video/HTML IDs | PASS structurally against canonical map |
| Arithmetic / unit conversion | Deterministic checks in section 2 | PASS for listed calculations; validator execution still required |
| Visual | Actual Canva exports, page mapping, scale/diagram check, contrast and mobile inspection | BLOCKED_ASSET_NOT_EXPORTED |
| Audio | Actual WAV, script revision, measured duration, pronunciation, clipping/loudness/silence and listening | BLOCKED_AUDIO_NOT_CREATED |
| Synchronization | Scene/page/audio/subtitle/checkpoint cue map | BLOCKED_ASSETS_NOT_CREATED |
| Checkpoint / HTML | Pause, input, validation, hint, feedback, resume, keyboard/tap browser test | PENDING_CANDIDATE_HTML |
| Media | MP4/WebM probe, full decode, stream alignment, black/frozen frame and audio QA | BLOCKED_RENDER_NOT_CREATED |
| Manifest / hash | Immutable source/script/page/audio/subtitle/video/HTML hashes and QA report | BLOCKED_FINAL_ARTIFACTS_NOT_CREATED |

## 8. Rebuild sequence

1. Create three session-specific flat Canva page groups using the matrix above.
2. Prepare narration and subtitles per session from the same script revision; keep units and pronunciation consistent.
3. Bind page, narration, subtitle, checkpoint and HTML IDs to immutable scene/session identifiers.
4. Run unit conversion, area-tile and volume-layer validators; reject any model with unequal units, gaps, overlaps or hidden cubes omitted.
5. Run visual/readability QA on exported pages and mobile-size samples.
6. Run actual audio listening and synchronization checks against measured WAV and subtitle timestamps.
7. Build the three integrated HTML sessions and run Chromium checkpoint/local progress/accessibility checks.
8. Render actual MP4/WebM, full-decode, inspect audio/video streams, captions, black/frozen frames and final duration; bind reports to exact manifest/hash.
9. Retain candidate evidence. Do not call technical candidate QA academic approval or publication authorization.

**Development rule:** teacher/student trials and human academic sign-off are not blockers for creating and technically auditing a candidate. They remain separate release decisions; technical QA must not be misrepresented as academic approval or publication authorization.
