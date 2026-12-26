# CADAS Kota Numeria — World Bible

**Theme ID:** `cadas-kota-numeria`  
**Version:** 0.1.0  
**Status:** owner-selected visual direction; candidate theme, not yet mapped to one of the eight registered visual styles.  
**Reference:** owner-provided `CADAS Kota Numeria Wordless Teaser.mp4` (reference video is not stored in this repository).

## 1. Creative promise

A learner enters a colorful, explorable world where each learning mission becomes an adventure. The world creates curiosity and emotional connection; the academic concept remains the tool that genuinely solves the mission.

## 2. Visual grammar

- **Primary medium:** 2D pixel-art side-scrolling adventure, with layered parallax environments and readable silhouettes.
- **Mood:** optimistic, playful, curious, safe, and full of discovery; never frightening or dystopian.
- **World:** fantasy settlements, rivers, forests, bridges, gates, caves, workshops, observatories, number landmarks, and puzzle spaces.
- **Composition:** clear foreground/midground/background layers; playable-path readability; focal point and mission object immediately identifiable.
- **Palette:** saturated but controlled jewel tones, bright sky/water, lush greens, warm gold/orange accents, and dark outlines for silhouette clarity. Keep educational overlays high-contrast and visually separate from decorative scenery.
- **Lighting:** cheerful daylight or soft magical glow; avoid excessive bloom, flicker, strobing, and muddy dark scenes.
- **Camera:** stable side-on platformer view for traversal; deliberate close-ups for clues; no uncontrolled camera shake or extreme perspective.
- **Motion:** readable, purposeful character movement; environmental animation should not compete with the lesson.
- **Text:** the world is predominantly wordless. Do not generate pseudo-text, equations, labels, or numeric UI inside AI footage. Add all essential Indonesian copy and mathematics as deterministic overlays.

## 3. Academic integration rules

1. Every mission maps to one explicit learning objective and one evidence-based learner action.
2. A game metaphor must preserve the mathematical/scientific relationship it represents. If the metaphor distorts the concept, replace it with a direct diagram.
3. The adventure layer introduces a question, provides context, and motivates practice; it must not replace explicit teaching.
4. Worked examples, formulas, definitions, diagrams, graph axes, units, and final answers are rendered deterministically and independently validated.
5. Never reveal a checkpoint answer before the learner interaction.
6. Provide a quiet instructional composition when the learner needs to read, calculate, or inspect a diagram.
7. Decorative motion pauses or simplifies during dense explanations.

## 4. Reusable scene pattern

1. **World reveal:** establish location and visual objective.
2. **Mission hook:** show a meaningful obstacle or mystery.
3. **Concept tool:** introduce the exact academic idea needed.
4. **Guided demonstration:** show a worked example with deterministic overlays.
5. **Learner checkpoint:** pause the story and ask the learner to reason.
6. **Consequence:** show the result of the learner's choice without giving away future answers.
7. **Transfer:** apply the concept to a new context.
8. **World reward:** celebrate progress and preview the next mission.

## 5. Visual QA rejection conditions

Reject or revise when:
- pixel-art style drifts into inconsistent 3D/photorealistic rendering within one sequence;
- character scale, outfit, face, palette, or proportions change between shots;
- foreground scenery hides the path, key object, or educational overlay;
- excessive particles, parallax, camera movement, flashing, or contrast reduce comfort;
- generated text, symbols, digits, or pseudo-writing appear;
- game elements imply incorrect academic rules;
- the scene is attractive but has no narrative or instructional purpose.

## 6. Style-system relationship

Numeria is initially a **theme/world layer**, not a new style ID. It may be paired with a registered illustration/animation style after the canonical eight-style registry is located. The two school-explanation modes remain separate:
- **2D Educational Explainer:** exact diagrams, symbols, graphs, formulas, and step-by-step reasoning.
- **3D Educational Explainer:** spatial concepts, geometry, physical structure, and processes where depth adds explanatory value.

Numeria may wrap either mode with story scenes, characters, environments, and missions. Do not force pixel-art treatment onto formulas or complex diagrams if it harms legibility.

## 7. Asset and continuity manifest

Each reusable asset must have: stable asset ID, asset type, source prompt/revision, source provider/model, generation timestamp, rights/usage evidence, original file hash, approved crop/variant hash, dimensions, and scene bindings. A prompt brief is not evidence that an image asset exists.

## 8. Pilot boundary

Use G09R-M02 only as a technical pilot candidate. Its source dossier is still marked draft. Do not publish or deliver it to students until its academic content and resulting media pass the applicable release process.
