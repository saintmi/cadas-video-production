# G04-M01 — Movie Maker AI Continuity & 10-Second Clip Addendum

**Revision:** 0.3.0  
**Base prompt package:** [MOVIE-MAKER-AI-PROMPT-PACKAGE.md](./MOVIE-MAKER-AI-PROMPT-PACKAGE.md)  
**Machine-readable cut plan:** [G04-M01-CLIP-GENERATION-PLAN-v0.3.0.json](./G04-M01-CLIP-GENERATION-PLAN-v0.3.0.json)  
**Status:** planning only; anchor images and real clips are NOT_GENERATED.

## 1. Hard generation contract
- One AI-video generation targets **10 seconds and may never exceed 10 seconds**.
- Do not generate every 10-second interval with AI. Generate only the 15 storytelling/environment clips in the JSON plan: O1=6, O2=5, O3=4.
- Remaining timeline uses deterministic motion graphics, approved still/keyframe compositions, typeset overlays, and HTML interactions.
- AI video contains no readable text, digits, equations, mathematical symbols, captions, labels, logos, or UI. Add all instructional content after generation using deterministic graphics/HTML.
- Narration/TTS is separate. Align audio after measuring the real Charon WAV; do not ask the video model to speak or render subtitles.

## 2. Production allocation
| Session | Runtime | Theoretical all-AI count | Planned AI clips | AI footage | Deterministic/HTML |
|---|---:|---:|---:|---:|---:|
| O1 | 360s | 36 | 6 | 60s | 300s |
| O2 | 300s | 30 | 5 | 50s | 250s |
| O3 | 360s | 36 | 4 | 40s | 320s |
| **Total** | **1,020s** | **102** | **15** | **150s** | **870s** |

The plan allocates AI to world establishment, environmental movement, transitions and mission payoff. Place-value shelves, number tiles, decompositions, comparison highlights, number lines, distance bars and all learner interactions are deterministic motion graphics or HTML.

## 3. Three master image anchors
Create three separate environment-only images before video generation:
- `REF-G04M01-ANCHOR-O1`: Numeria archive tower/exterior.
- `REF-G04M01-ANCHOR-O2`: archive scanner/control room, consistent with O1.
- `REF-G04M01-ANCHOR-O3`: locked archive gate and two parcel lanes.

These images are not generated yet. Use existing section 5 reference-image prompts. No character imagery until the original Numeria teaser is inspected and KURI/DIGI identity/roles are verified.

## 4. Chained generation workflow
1. Load the clip's `start_reference` from the JSON plan.
2. Generate one 10-second environment-only clip with one clear action and a slow/locked camera.
3. Inspect the whole clip for geometry, pixel scale, palette, lighting, object count, camera direction, and accidental text.
4. Capture a clean `end_frame_capture` and a clean `pre_end_frame_capture` approximately one second earlier. Record timestamps and SHA-256.
5. Chain the next clip from the accepted end frame only when the scene/action is continuous. At scene changes, re-anchor to the relevant approved image.
6. Never propagate a blurred, malformed, or drifting frame. A screenshot is a reference, not a guarantee of continuity.
7. Review continuity across the edited cut before acceptance.

## 5. Reusable prompt template
**Positive**
> Continue the exact CADAS Kota Numeria environment shown in the supplied reference frame. Generate one 10-second 16:9 2D pixel-art environment shot. Preserve pixel scale, architecture, object geometry, palette, lighting direction, camera height, perspective and ground plane. Continue only this action: [ONE ACTION]. Camera: [LOCKED / SLOW PAN / SLOW PUSH], no abrupt movement. Keep a clean central overlay-safe area. Environment and props only; no characters. Settle into a clean composition suitable as the next clip's continuity reference.

**Negative**
> No text, letters, numerals, equations, mathematical symbols, pseudo-writing, signage, captions, subtitles, UI, logos, watermark, characters, faces, mascots, foxes, robots, extra objects, duplicated props, changing architecture, changing pixel scale, palette shift, camera jump, camera shake, rapid zoom, blur, flicker, strobing, tilted board, perspective distortion, photorealism, 3D render, anime, horror or violence.

For chained clips add: “Begin from the exact final accepted reference frame; preserve camera direction and all visible object positions. Continue the motion smoothly; do not reset the scene.”

## 6. Mathematical motion-graphic rules
- Place-value tables, especially the five-column 10.000 model, are flat deterministic graphics with exact labels and arithmetic.
- Keep number cards/equations front-facing and aligned; never use perspective, tilted paper or photographic textures for important math.
- Comparison animations reveal columns left-to-right and stop at the first differing place.
- Number lines and rounding distance bars use proportional deterministic geometry; verify 4.860 → 4.900 and distances 60 vs 40.
- AI environment clips may provide a background beneath overlays, but all overlays must be independently typeset.

## 7. QA gates
Check clip duration ≤10.000s, clean start/end, visual continuity, stable pixel scale, no generated text, no invented character identity, overlay-safe area, and provenance. Then check sequence continuity, measured narration/audio alignment, and deterministic math overlays. MP4 existence alone is not acceptance.

Teacher/academic review is post-production and must not block asset generation or internal QA. Student publication and YouTube release remain separately gated by real-media QA, privacy and authorization.
