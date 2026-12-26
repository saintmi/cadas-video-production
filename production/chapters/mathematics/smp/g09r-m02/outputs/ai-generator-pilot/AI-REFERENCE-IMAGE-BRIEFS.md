# AI Reference Image Briefs — G09R-M02 Pilot

**Status:** PROMPT BRIEFS ONLY — image files have not yet been generated or approved.  
**Package:** `outputs/ai-generator-pilot/production-package.json`  
**Use:** Upload the resulting reference images to an external generator as visual guidance. Do not use these images as sources for exact mathematical content.

## Global visual bible

- Subject: a modern miniature city improvement project used as a context for algebra.
- Look: polished educational animation, optimistic, clear, contemporary, suitable for SMP learners.
- Palette: deep teal, sky blue, warm yellow accents, soft neutral backgrounds; maintain high contrast.
- Composition: landscape 16:9, strong silhouette, uncluttered, generous negative space.
- Character continuity: one friendly project manager character, consistent face, hairstyle, clothing, proportions and accessories across all scenes.
- Object continuity: identical modular building blocks and project-site visual language.
- Text policy: no text, letters, numbers, symbols, logos, watermarks, signage or pseudo-writing in generated images. All Indonesian text and mathematical notation are added later as deterministic overlays.
- Avoid: photorealistic uncanny faces, clutter, excessive gradients, extreme perspective, tilted paper, tiny details, low contrast, visual noise.

## Reference A — Environment and character keyframe

**Asset ID:** `REF-CITY-PROJECT-01` + `REF-CHAR-MANAGER-01`  
**Prompt:**

> Create a polished 2D educational animation reference sheet in a wide 16:9 layout. Show a friendly modern miniature city improvement project: a few clean geometric buildings, a small road, modular construction blocks and a simple planning board with completely blank surfaces. Include one consistent young adult project manager character in a teal jacket and warm yellow accent, standing in a confident welcoming pose. Show the character full body and a small set of consistent expression/pose variations in a separate clean panel. Bright soft daylight, flat vector shapes, subtle dimensional shading, crisp edges, restrained teal/blue/yellow palette, high readability, generous empty space. No text, no letters, no numbers, no symbols, no logos, no watermark, no pseudo-text.

**Continuity use:** establish the environment and character identity. Reuse the same image reference for scenes 1, 2 and 6.

## Reference B — Algebra building-block objects

**Asset ID:** `REF-ALGEBRA-BLOCKS-01`  
**Prompt:**

> Create a clean 2D educational visual asset sheet of modular project-cost objects: one fixed-cost container represented by a single solid geometric block, and repeated per-unit blocks represented by identical small building modules. Show one group and three identical groups with clear spacing. Front-facing orthographic view, flat vector illustration, consistent scale, high contrast, clean edges, simple shadows, teal/blue with warm yellow highlights. Every surface must be blank. No text, letters, numbers, currency signs, mathematical symbols, labels, logos, watermark or pseudo-writing.

**Continuity use:** scene 2 introduces the unknown count; scene 3 separates fixed cost from per-unit cost; scene 4 duplicates every component of a grouped expression.

## Reference C — Equality balance

**Asset ID:** `REF-BALANCE-OBJECT-01`  
**Prompt:**

> Create a polished minimal 2D educational illustration of a perfectly balanced two-pan scale. The beam is horizontal, both pans are at exactly equal height, the center pivot is stable, and both pans are empty. Front-facing symmetrical view, clean geometric construction, flat vector style, soft neutral background, dark teal outline and restrained blue/yellow accents. The balance must look physically coherent and immediately communicate equality. No text, letters, numbers, equations, symbols, logos or watermark.

**Continuity use:** scene 5. Do not add generated equation text to the pans.

## Optional 3D Educational Explainer reference

**Asset ID:** `REF-3D-BALANCE-OBJECT-01`  
**Use only if a separate 3D variant is tested.** It is not part of the current 2D package revision.

**Prompt:**

> Create a high-quality 3D educational explainer reference render of a simple perfectly balanced two-pan scale on a clean studio background. Use a clear orthographic three-quarter camera, realistic but friendly material finish, soft studio lighting, teal and warm yellow accents, large simple shapes and crisp silhouette. The beam is horizontal and both empty pans are at exactly the same height. No text, letters, numbers, equations, labels, logos or watermark. Keep the object centered with ample negative space for later overlays.

## Generation and acceptance checklist

- [ ] Generate each reference at 16:9 or a high-resolution landscape ratio.
- [ ] Save the original output and record provider/model, prompt revision, date, and source job ID.
- [ ] Compute SHA-256 after download and bind the hash to the package manifest.
- [ ] Check that no accidental text, malformed geometry, watermark, or rights restriction is present.
- [ ] Confirm the character and object designs are reusable and consistent.
- [ ] Bind approved images to stable asset IDs; do not silently replace a referenced image.
- [ ] Regenerate package revision and re-run QA whenever a reference image changes.
