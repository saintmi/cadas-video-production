# G04-M05 Canva Candidate Audit — 2026-12-25

**Candidate:** CADAS Pecahan Kelas 4  
**Canva design ID:** `DAHeroCiceI`  
**Edit:** https://www.canva.com/d/lGfkA3crhORIjlN  
**View:** https://www.canva.com/d/aVbk3_9vC_0S07h  
**Page count / dimensions:** 12 pages, 1920×1080 each  
**Audit status:** CONTENT_PARTIAL_PASS / VISUAL_REVIEW_PENDING / REWORK_REQUIRED

## What passed at structured-content level
- Slide 1: equal-part whole model, 3/4, plus an unequal-partition non-example.
- Slide 3: same-denominator comparison 5/8 vs 3/8.
- Slide 4: guided 4/7 vs 2/7.
- Slide 5: equal shaded length for 1/2, 2/4 and 4/8.
- Slide 6: guided 1/3 = __/6.
- Slide 7: 5/10 = 0,5.
- Slide 8: 25/100 = 0,25.
- Slide 9: 25/100 = 25%.
- Slide 10: 50/100 = 0,50 = 50%.
- Slide 11: 3/4 = 75/100 = 0,75 = 75%.

## Defects found — do not release this version
1. Slide 2 (guided task) has six equal visual cells with five shaded, but its subtitle only says to observe the model and write the fraction. It does not state the canonical task explicitly (“6 equal parts, 5 shaded”). Add the exact prompt and retain the blank response.
2. Slide 12 is intended to be the canonical 60/100 transfer task. Structured geometry shows a 10×10 grid with 60 cells shaded in six full rows **plus five extra shaded cells in a half-width row**, for 65 shaded cells total. This is a mathematical visual defect. Remove the extra five-cell block and retain exactly six full shaded rows (60 cells), with four unshaded rows.
3. Canva thumbnail preview URLs could not be opened in the available review channel. Therefore pixel-level visual inspection, contrast verification, glyph/edge sharpness, clipping, mobile readability and final page-by-page visual sign-off are **NOT PASS / NOT VERIFIED**. Structured element metadata confirms flat page geometry but cannot prove rendered appearance.

## Correction attempt disposition
- An unverified temporary edit was started on the wrong page index and immediately cancelled. No changes from that edit were committed.
- A second corrected 12-slide Canva design generation has been started with exact constraints: slide 2 = 5 of 6 shaded; slide 12 = exactly 60 of 100 shaded. It is asynchronous; inspect its final design content and page previews before adopting it.
- Do not use this candidate as a production visual source until all defects are corrected and actual page exports are visually inspected.

## Remaining gates
- Visual/readability: BLOCKED_REVIEW_ASSET_ACCESS.
- Source/task alignment: partial; slide 2 and 12 need correction.
- Audio/TTS: not created.
- Subtitle/audio synchronization: not created.
- HTML checkpoint: CI covers generic player and integrated existing G04 HTML, not this M05 deck.
- MP4/WebM media QA: no actual M05 lesson render.
- Manifest/SHA-256: no final M05 media bundle.
