# Pilot G07-M04 — Video 1 Canva Content Preflight

**Design ID:** `DAHdPUEymow`  
**Design title:** Bentuk Aljabar  
**Canva metadata:** 9 pages, 1920×1080  
**Evidence inspected:** Canva design metadata, design-level extracted text, and page metadata/thumbnails.  
**Not inspected:** immutable page exports, page-specific OCR, full-resolution visual details, final rendered MP4.

## Findings

| ID | Severity | Evidence from extracted design text | Risk | Required action |
|---|---|---|---|---|
| CV1-01 | P2 | `koeffisien` | Incorrect spelling of a key mathematical term may be copied by learners. | Correct to `koefisien` and inspect the rendered page. |
| CV1-02 | P2 | `suku sejenisyang` | Missing word spacing reduces readability. | Correct spacing and inspect typography. |
| CV1-03 | P2 | `koefisiensuku` | Missing word spacing in an instructional sentence. | Correct spacing and inspect typography. |
| CV1-04 | P2 | `Pertahankanvariabel` | Missing word spacing. | Correct spacing and inspect typography. |
| CV1-05 | P1 · verify | Extracted text contains both `x` and `X` in the visual explanation of a variable. | In algebra, uppercase and lowercase symbols can denote different variables. It may be an intentional design glyph, but cannot be accepted without page-level inspection. | Verify that the intended variable is consistently lowercase `x` throughout the relevant diagram and narration. |
| CV1-06 | P1 · verify | Checkpoint slide contains the question `5a + 3a − 2a` and choices including `6a`. | The choice itself is not proof of answer leakage; however, the final visual/narration must not highlight or state the correct choice before the HTML response. | Inspect the page animation, narration, and final video at the checkpoint boundary. Keep response capture in the HTML player. |

## Mapping limitation

Canva's connected read operation returned text for the design as a whole, not a reliable page-by-page text map. The design-page listing confirms nine 1920×1080 pages and provides temporary thumbnails, but it does not provide immutable production exports or page-specific OCR. Therefore the findings above are deck-level preflight findings; no page number is invented.

## Decision

**Status: REVIEW — not approved for full render.**

The text issues must be corrected in Canva and a fresh export/snapshot captured. The uppercase/lowercase symbol and checkpoint treatment require page-level visual and audio inspection. This report is not a full academic approval and does not certify the deck's mathematics.
