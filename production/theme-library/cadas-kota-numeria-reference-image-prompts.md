# CADAS Kota Numeria — Reference Image Prompt Pack

**Theme:** `cadas-kota-numeria`  
**Version:** 0.1.0  
**Status:** prompt specifications only; no image is claimed generated, reviewed, licensed, or approved.  
**Source of truth:** owner-provided `CADAS Kota Numeria Wordless Teaser.mp4`. The actual video frames must be inspected before character canon is frozen.

## 1. Global visual lock

Append this block to every environment or scene-image prompt:

> A polished 2D pixel-art side-scrolling adventure game environment for a child-friendly educational world. Carefully authored pixel clusters, crisp readable silhouettes, consistent pixel scale, deliberate limited palette, rich but controlled environmental detail, layered parallax depth, clear traversable ground plane, friendly optimistic atmosphere, warm magical daylight, strong focal hierarchy, coherent game-art direction, clean composition, professional indie adventure game quality. Wide 16:9 composition. Leave intentional uncluttered negative space for later deterministic educational overlays. The scene is predominantly wordless.

## 2. Character identity gate

Do not finalize species, names, face, clothing, accessories, colors, or proportions from text alone. First inspect the supplied teaser and create a visual reference contact sheet. The fox-and-robot interpretation is a hypothesis to verify, not canon.

### Character-sheet prompt — hero

> Create a neutral-background pixel-art character reference sheet matching the hero visible in the supplied CADAS Kota Numeria teaser. Preserve the exact observed species, silhouette, head-to-body ratio, face, palette, clothing, accessories and pixel scale. Show front, side, back and three-quarter views, plus neutral, curious, thinking, surprised, happy and concerned expressions. Keep all views recognizably identical. No environment, no props unless present in the source reference, no labels, no text, no watermark, no redesign.

### Character-sheet prompt — companion

> Create a neutral-background pixel-art character reference sheet matching the companion visible in the supplied CADAS Kota Numeria teaser. Preserve the exact observed silhouette, proportions, face/display, palette, accessories and pixel scale. Show front, side, back and three-quarter views, plus idle, listening, pointing, thinking and encouraging expressions. Keep all views recognizably identical. No environment, no invented accessories, no labels, no text, no watermark, no redesign.

### Character action-sheet prompt

> Using the approved immutable character reference sheet as the sole identity source, create a consistent pixel-art action sheet: idle, walk, run, jump, land, inspect, point, listen and celebrate. Maintain identical silhouette, palette, proportions and accessories in every pose. Clear separation between poses; no motion blur; no extra limbs; no text; transparent or plain neutral background.

## 3. Environment reference prompts

### Numeria — establishing world panorama

> A wide side-scrolling pixel-art panorama of the established CADAS Kota Numeria world: a welcoming fantasy settlement connected by a winding path, a clear river and small bridge, distant forested hills, friendly rooftops, a few number-inspired architectural landmarks integrated as physical ornament, and a distant destination gate. Strong foreground/midground/background separation, readable route, bright positive atmosphere, controlled detail density. No legible text, no equations, no UI, no characters unless supplied as separate approved references.

### Numeria — forest approach

> A side-on pixel-art forest route with layered trees, stepping stones, a safe shallow stream, a small wooden bridge and a visible path leading toward a stone gateway. A few environmental clues suggest counting or grouping through repeated natural objects, without embedding written numerals or mathematical claims. Bright dappled light, calm visual rhythm, clear focal point and generous negative space.

### Numeria — number landmark plaza

> A cheerful pixel-art plaza built around a monumental abstract number-inspired landmark: geometric blocks, repeated motifs and balanced architectural forms. The landmark is decorative context only; do not render readable digits, equations, labels or symbols. Keep a clean flat area in the composition for deterministic overlays added later.

### Numeria — balance gate

> A side-on pixel-art fantasy gate with two visually equal platforms or suspended pans, a central support and a closed stone doorway. The mechanism should communicate balance through equal height and stable symmetry, not through text or numbers. Clear mechanical construction, simple readable silhouette, warm light, no labels, no scales with inaccurate markings, no equation, no pseudo-text.

### Numeria — observatory / quiet learning space

> A peaceful pixel-art observatory terrace overlooking the Numeria valley. Stable architecture, simple star-map shapes and a broad uncluttered stone work surface. Calm lighting, minimal animation potential, restrained background detail, designed for a pause in the adventure where learners inspect a precise diagram or equation added later.

## 4. Scene-generation prompt template

> **Scene identity:** [sceneId and location]. Use the approved character and environment reference assets without redesign. Preserve exact character proportions, palette, accessories, pixel scale and side-on camera. **Story action:** [one observable action]. **Pedagogical purpose:** [one objective-linked purpose]. **Composition:** [foreground, midground, background, focal point, negative space]. **Motion:** [one or two deliberate movements only]. **Continuity:** [entry/exit positions, screen direction, object state]. **Overlay-safe area:** [coordinates or named region reserved for deterministic text/formulas]. Wordless footage; do not generate captions, dialogue text, digits, formulas, labels, logos, UI, subtitles or pseudo-writing.

## 5. Global negative prompt

> photorealism, 3D render, vector-flat style, painterly brush texture, inconsistent pixel size, anti-aliased muddy edges, blurry pixels, low-resolution upscale artifacts, random style drift, changed character species, changed face, changed proportions, changed costume, changed palette, extra limbs, duplicate characters, malformed hands, floating objects, impossible shadows, unreadable path, clutter over focal point, excessive particles, flashing, strobing, rapid zoom, camera shake, extreme perspective, horror, dystopia, violence, illegible text, pseudo-writing, random letters, random numbers, incorrect equations, watermarks, logos, subtitles, interface elements.

## 6. Reference asset acceptance checklist

- [ ] Source teaser inspected; character identity matches observed frames.
- [ ] Character turnaround and action sheet preserve one identity.
- [ ] Pixel scale, palette and outline rules are consistent.
- [ ] Environment route and focal point remain readable at 1080p and mobile preview size.
- [ ] No pseudo-text, accidental digits, formula-like marks or watermarks.
- [ ] Overlay-safe space exists and is not covered by scenery.
- [ ] Motion and composition are accessible and visually comfortable.
- [ ] Provider/model, prompt version, source asset IDs, usage rights and SHA-256 are recorded.
- [ ] Human visual approval is recorded as an asset decision, not inferred from successful generation.

## 7. Provider-neutrality

These prompts are canonical creative intent, not provider-specific syntax. Adapters may adjust prompt formatting, duration, camera controls and reference-image attachment syntax, but must not change character identity, story action, learning objective, academic content or deterministic overlays. Do not submit to a paid provider until provider access, rights, cost ceiling and owner authorization are explicitly established.
