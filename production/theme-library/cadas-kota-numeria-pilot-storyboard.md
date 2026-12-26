# CADAS Kota Numeria — Pilot Storyboard (Concept Demonstrator)

**Theme:** `cadas-kota-numeria`  
**Version:** 0.1.0  
**Status:** concept storyboard for visual/pipeline testing; not a curriculum-approved lesson or student release.  
**Academic example:** one-variable linear equation, `2x + 3 = 11`. This is a small illustrative example, not a claim that it is the selected canonical G09R-M02 lesson objective.  
**Visual source:** owner-provided `CADAS Kota Numeria Wordless Teaser.mp4`; inspect before locking character identity.

## Pilot intent

Demonstrate how adventure storytelling can frame a precise algebra explanation without turning the mathematics into decorative game imagery. The hero and companion encounter a gate that opens only when its two sides remain balanced. The learner must reason through the equation; the story does not solve it on the learner's behalf.

## Continuity and production locks

- Use the teaser-matched approved hero and companion references. Fox/robot is provisional until confirmed against the source video.
- 2D pixel-art side-on adventure is the story/world layer.
- Use a clean, flat instructional composition for equation work. This preserves the O2 readability rule: no tilted paper, perspective board, busy texture, or formula over a photographic background.
- All text, symbols, numbers, equation transformations and answer feedback are deterministic overlays, never generated inside AI footage.
- Keep the checkpoint answer out of all pre-response visuals, narration, captions and student-visible metadata.
- Example math is independently checked: (2x+3=11); subtract 3 from both sides gives (2x=8); divide both sides by 2 gives (x=4); substitution gives (2(4)+3=11).
- Target duration: approximately 45 seconds before learner response time. Actual timing must be reconciled to generated narration/audio.

## Scene sequence

| Order / ID | Beat and target | Story action and visual direction | Narration / deterministic overlay | Learner action / QA |
|---|---|---|---|---|
| 01 — NUM-ALG-01 | World reveal · 4s | Wide side-scroll reveal of Numeria plaza. Hero and companion enter from left; a closed balance gate is visible in the distance. | Narration: “Di Kota Numeria, sebuah gerbang hanya terbuka jika kedua sisinya seimbang.” No generated text. | QA: path and gate readable; no accidental symbols or pseudo-text. |
| 02 — NUM-ALG-02 | Mission hook · 5s | Approach the gate. Two identical empty platforms settle at the same height; a sealed lock glows softly. | Narration: “Kita perlu mencari nilai yang membuat persamaan tetap seimbang.” Overlay, added later: mission title only if required by lesson UI. | QA: metaphor communicates equality, not competition or weight guessing. |
| 03 — NUM-ALG-03 | Concept tool · 6s | Transition to a quiet, flat instructional panel framed by Numeria stonework. Characters remain small and still at the edge. | Deterministic overlay: (2x+3=11). Narration: “x adalah nilai yang belum kita ketahui. Kita mencari nilai x.” | QA: equation glyphs are typeset, sharp and high contrast; no decorative motion behind it. |
| 04 — NUM-ALG-04 | Guided demonstration · 8s | A clean balance diagram appears. Remove three matching units from both sides simultaneously; diagram stays symmetrical. | Deterministic overlays in sequence: (2x+3-3=11-3), then (2x=8). Narration: “Kurangi tiga dari kedua sisi agar keseimbangan terjaga.” | QA: same operation is visibly applied to both sides; exact equation transition is validated. |
| 05 — NUM-ALG-05 | Learner checkpoint · 8s + pause | Gate pauses. Hero turns toward the learner; companion points to the two equal groups on the left side and eight units on the right. Freeze on a quiet composition. | Prompt overlay: “Jika (2x=8), berapa nilai (x)?” No answer in narration, frame, subtitle, metadata or accessible pre-response payload. | HTML checkpoint accepts a numeric response; answer is concealed until submit. QA tests pause/resume and answer persistence. |
| 06 — NUM-ALG-06 | Feedback and verification · 8s | Only after response submission, reveal the next step. Two equal groups resolve into four units each; gate mechanism aligns. | Deterministic overlays: (2x=8), (x=8\div2), (x=4), then (2(4)+3=11). Narration: “Bagi kedua sisi dengan dua. Nilainya empat. Periksa kembali dengan substitusi.” | QA: feedback follows submission; arithmetic and substitution validator pass. Wrong answers receive a hint before full explanation, according to the lesson's feedback contract. |
| 07 — NUM-ALG-07 | World reward / transfer · 6s | Gate opens; a new path and a second unopened gate appear in the distance. Hero and companion celebrate briefly, then look toward the next challenge. | Narration: “Gerbang terbuka. Pada misi berikutnya, kita gunakan cara yang sama untuk persamaan baru.” No new unvalidated equation is shown. | QA: reward follows demonstrated reasoning; transition invites transfer without claiming mastery from one item. |

## Deterministic overlay specification

| Overlay ID | Exact content | Timing rule |
|---|---|---|
| ALG-01 | (2x+3=11) | After concept-tool transition; hold long enough to read. |
| ALG-02 | (2x+3-3=11-3) | Show only during the matching two-sided removal. |
| ALG-03 | (2x=8) | After simplification is complete. |
| ALG-04 | “Jika (2x=8), berapa nilai (x)?” | Checkpoint only; answer remains concealed until submit. |
| ALG-05 | (x=8\div2) then (x=4) | Reveal only after learner response. |
| ALG-06 | (2(4)+3=11) | Verification scene; keep visible for substitution check. |

## Reference assets required

- `NUM-CHAR-HERO-MASTER`: teaser-matched hero turnaround and action sheet.
- `NUM-CHAR-COMPANION-MASTER`: teaser-matched companion turnaround and action sheet.
- `NUM-ENV-PLAZA-ESTABLISHING`: Numeria plaza panorama.
- `NUM-ENV-BALANCE-GATE`: side-on balance gate.
- `NUM-ENV-QUIET-LEARNING-PANEL`: clean instructional space.
- `NUM-PROP-BALANCE-UNIT-SET`: neutral reusable balance props without text or values.

These are required asset IDs for planning only. They do not assert that corresponding files exist. Each ID must resolve to a real approved file, URI, provenance record and SHA-256 before external-provider submission.

## Provider prompt pack — scene-specific

Use the global visual lock and negative prompt in `cadas-kota-numeria-reference-image-prompts.md`, plus the matching approved reference assets.

### Scene 01 — establishing shot

“Wide 16:9 side-on pixel-art panorama of the approved Numeria plaza. The approved hero and companion enter from the left and move a short distance toward a distant balance gate. Establish a readable traversable path, layered forest and river background, warm optimistic daylight, and one clear focal destination. Smooth restrained side-scroll; preserve exact reference character design. Leave the upper-right region visually quiet for later deterministic title overlay. No text, numbers, symbols, logos or UI.”

### Scene 02 — gate mechanism

“Medium-wide side-on pixel-art view of the approved balance gate. Show two matching empty platforms settling at the same height, with a closed doorway behind them. The approved hero inspects the mechanism; the companion gives a small encouraging gesture. Keep the mechanism physically coherent and symmetrical. No scales with labels, no written numbers, no equation, no generated UI.”

### Scene 03 — instructional transition

“Transition from the adventure gate into a clean flat instructional stage framed by subtle Numeria stone motifs. The approved characters remain still at the far edge, small and non-distracting. Keep a large uniform high-contrast central area entirely clear for deterministic equation typography. Locked camera, no perspective tilt, no texture behind the equation, no generated text or symbols.”

### Scene 04 — equal operation

“Side-on pixel-art metaphor: two clearly corresponding groups on opposite sides of a balanced mechanism. Remove one matching set of three neutral tokens from each side simultaneously; both sides remain level. The visual is only a supporting metaphor. Leave the central overlay-safe area empty. No digits, labels, equations, or implied unequal operation.”

### Scene 05 — learner pause

“Hold on a calm, readable side-on composition at the balance gate. The approved hero faces the viewer with a curious, inviting expression; the companion points gently toward the balanced groups. Minimal motion, no answer reveal, no celebratory animation, no text, no symbols. Reserve a clean central area for the separately rendered learner question.”

### Scene 06 — solution feedback

“After the learner response, show the balanced mechanism resolving into two equal groups, then a brief visual confirmation. The approved characters remain secondary. Use a locked camera and simple motion so the deterministic equations can be overlaid sharply. Do not generate digits, labels, text or the answer.”

### Scene 07 — reward and transition

“The approved balance gate opens smoothly, revealing a bright new path through Numeria. The approved hero and companion make one restrained celebratory gesture, then turn toward the next path. Keep the mood positive and curious; do not imply the learner has mastered all algebra from this single checkpoint. No text, numbers, logo or UI.”

## QA gates for this concept demonstrator

1. **Source alignment:** character designs match inspected teaser frames; no guessed canon.
2. **Visual continuity:** identical character silhouette, scale, palette, accessories, screen direction and pixel density across all scenes.
3. **Academic correctness:** exact equation sequence and substitution are independently validated.
4. **Overlay integrity:** formula glyphs, spacing, alignment, contrast and timing are tested after compositing.
5. **Checkpoint secrecy:** no answer leaks before submission through video, audio, captions, metadata or student payload.
6. **Accessibility:** no strobe, rapid zoom, excessive shake, dense parallax or unreadable contrast; pause remains usable.
7. **Media integrity:** actual narration duration, video duration, scene mapping, full decode, audio sync, manifest and hashes are checked.
8. **Player acceptance:** the final candidate is tested in the existing Student Player and Chromium E2E path.
9. **Release boundary:** concept storyboard and green repository CI do not equal academic approval, approved assets, generated video, or student release.

## Next production decision

First inspect the owner-supplied teaser and approve immutable character masters. Then resolve the exact Grade 9 algebra source objective and replace this concept demonstrator with a source-pinned lesson storyboard. Only after the package, references, rights and cost ceiling are validated should a provider adapter or external generation run be selected.
