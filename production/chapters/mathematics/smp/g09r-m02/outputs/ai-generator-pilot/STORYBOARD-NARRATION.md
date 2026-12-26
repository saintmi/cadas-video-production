# G09R-M02 — Numeria Pilot Storyboard & Narration

**Package:** production-package.json  
**World/theme:** cadas-kota-numeria (world layer, not a ninth style)  
**Instructional mode:** 2D Educational Explainer  
**Narrative mode:** Cinematic Story Mode  
**Target runtime:** 128 seconds  
**Status:** bounded technical candidate; the source dossier remains CONTENT DRAFT and no media/provider run is authorized by this package.

## Learning scope

This micro-lesson teaches:
1. variable meaning in a simple context;
2. a fixed-cost plus per-unit-cost expression;
3. distributive equivalence across every term;
4. a one-variable linear equation using equal operations on both sides.

It does not claim to complete the G09R-M02 chapter or teach inequalities/SPLDV. The example uses illustrative project costs, not a real tariff.

## Scene sequence

| # | Scene / beat | Time | Instructional purpose | Narration summary |
|---:|---|---:|---|---|
| 1 | S01-HOOK · Hook | 12s | Establish a bridge-repair problem in Kota Numeria. | Fixed cost plus cost per work unit; how can total cost be represented? |
| 2 | S02-VARIABLE · Exploration | 16s | Define x as the number of work units. | x represents an unknown quantity of identical work units. |
| 3 | S03-EXPRESSION · Concept | 20s | Build a fixed-plus-variable expression. | 20.000 + 5.000x. |
| 4 | S04-DISTRIBUTIVE · Demonstration | 22s | Apply factor 3 to every term. | 3(20.000 + 5.000x) = 60.000 + 15.000x. |
| 5 | S05-EQUALITY · Concept | 18s | Match the cost expression to a 40.000 budget. | 20.000 + 5.000x = 40.000. |
| 6 | S06-SOLVE-PLSV · Demonstration | 24s | Solve and substitution-check the equation. | 5.000x = 20.000; x = 4; total = 40.000. |
| 7 | S07-RECAP · Checkpoint | 16s | Transfer the cost model to six work units. | Learner solves a new case in the interactive exercise; no answer is revealed in the video. |

## Exact deterministic overlays

1. Scene 1: Misi: perbaiki Jembatan Numeria
2. Scene 2: x = banyak unit pekerjaan
3. Scene 3: Biaya tetap + biaya per unit × x; 20.000 + 5.000x
4. Scene 4: 3(20.000 + 5.000x) = 60.000 + 15.000x
5. Scene 5: 20.000 + 5.000x = 40.000
6. Scene 6, sequentially:
   - 5.000x = 20.000
   - x = 4
   - Cek: 20.000 + 5.000(4) = 40.000
7. Scene 7: Tantangan: hitung biaya untuk 6 unit pekerjaan

## Story/world and identity constraints

- Numeria is the world/theme layer. The instructional mode remains 2D Educational Explainer; this does not create a ninth style.
- Use bright 2D pixel-art side-scrolling environments for world transitions.
- During mathematical explanation, use a clean, flat, front-facing instructional panel with crisp deterministic overlays. Do not place formulas on tilted paper, perspective boards, photos, or busy textures.
- No characters are depicted in this pilot. KURI and DIGI remain unassigned to species, silhouette, costume, palette, or role until source frames verify them.
- Generated footage must not contain text, digits, equations, labels, pseudo-text, logos, or watermarks.
- Scene durations are targets. Actual audio and scene timing must be measured after authorized TTS/rendering.
- The checkpoint answer must remain outside the video, narration, captions, and pre-response student payload.

## Deterministic arithmetic

- Distributive check: 3 × 20.000 = 60.000 and 3 × 5.000 = 15.000.
- Equation: 20.000 + 5.000x = 40.000.
- Subtract 20.000 from both sides: 5.000x = 20.000.
- Divide both sides by 5.000: x = 4.
- Substitution: 20.000 + 5.000(4) = 40.000.

The contract test and audit CLI independently assert these values.