# G04-M01 — Movie Maker AI Execution Prompt Pack v0.4.0

**Status:** prompts are prepared for generation; no anchor image or real lesson clip is represented as generated or approved.
**Source plan:** [G04-M01-CLIP-GENERATION-PLAN-v0.3.0.json](./G04-M01-CLIP-GENERATION-PLAN-v0.3.0.json) (updated internally to planVersion 0.4.0).
**Hard limits:** 15 clips total; each generation exactly 10 seconds maximum; 16:9; environment-only; no characters; no generated text/math/audio.

## 1. Global generation settings

- Generate the three master anchors first, then clips in timeline order.
- Set duration to 10 seconds (never 15 seconds); aspect ratio 16:9. Prefer the highest native resolution available while preserving a crisp pixel-art result.
- If the provider exposes reference-image strength, use a high/strong setting for continuity. If it exposes seed locking, retain the same seed for clips in the same scene where practical.
- Disable audio, speech, soundtrack, subtitles and auto-caption features.
- Do not ask the video model to draw educational content. All numbers, labels, formulas, tables, number lines, comparison highlights and UI are deterministic overlays/HTML added after generation.
- Do not generate any character. Character identity remains unapproved pending inspection of the original teaser.

## 2. Master anchor image prompts

### REF-G04M01-ANCHOR-O1 — Numeria archive tower exterior

**Copy-paste image prompt**
```text
Create a 16:9 environment-only master reference image for CADAS Kota Numeria: a memorable, welcoming archive tower exterior in bright 2D pixel-art adventure style. Wide establishing composition, tower clearly legible against a luminous fantasy town skyline, welcoming entrance visible, layered pixel-art architecture, carefully controlled pixel scale, crisp edges, warm daylight, coherent ground plane, restrained decorative detail, broad uncluttered foreground and central overlay-safe space. Match the established Numeria pixel-art world; no characters or creatures.
```

### REF-G04M01-ANCHOR-O2 — Archive scanner and control room

**Copy-paste image prompt**
```text
Create a 16:9 environment-only master reference image for the interior of the same Numeria archive: a clear, organized scanner/control room with one parcel scanner, a simple conveyor and archive shelving. Bright, friendly 2D pixel-art adventure style, crisp consistent pixel scale, front-facing readable equipment silhouettes, stable room geometry, warm controlled lighting, broad uncluttered central overlay-safe region. The room should feel like the interior of the archive tower from the O1 anchor. No characters or creatures.
```

### REF-G04M01-ANCHOR-O3 — Locked gate and two parcel lanes

**Copy-paste image prompt**
```text
Create a 16:9 environment-only master reference image for a Numeria archive challenge area: one prominent locked archive gate centered in the composition, with exactly two clearly separated empty parcel lanes leading toward it. Bright, welcoming 2D pixel-art adventure style, crisp consistent pixel scale, coherent architecture and ground plane, warm daylight, clean geometry and a broad overlay-safe region. Make both lanes and the gate unmistakable at a glance. No characters or creatures.
```

## 3. Shared negative prompt

Copy this negative prompt into every image/video generation where the provider supports it:

```text
No text, letters, numerals, equations, mathematical symbols, pseudo-writing, labels, signage, captions, subtitles, UI, logos, watermarks, readable codes, characters, faces, mascots, foxes, robots, extra props, duplicated or disappearing objects, redesigned architecture, changed room/gate geometry, pixel-scale drift, palette shift, lighting-direction reversal, camera jump, camera shake, rapid zoom, blur, flicker, strobing, perspective distortion, tilted boards, photorealism, 3D render, anime, horror, violence, speech or music.
```

## 4. Clip prompts — copy and paste individually

### M01-C1-O1 — 6 clips

#### O1-AI-001 · 0–10s

**Reference to attach:** `REF-G04M01-ANCHOR-O1`  
**Continuity mode:** `INITIAL`  
**Frame outputs to save:** `O1-AI-001.pre-end.clean`, `O1-AI-001.end.clean`

**Reference handling**
Attach the exact approved image reference named by start_reference as the primary visual reference. Do not introduce new set elements.

**Positive prompt**
```text
Generate exactly one 10-second 16:9 2D pixel-art environment-only video shot in the established CADAS Kota Numeria visual world. Match the supplied reference image/frame precisely: preserve pixel scale, pixel density, architecture, prop geometry, palette, lighting direction, camera height, perspective, ground plane and object count. Use only the single action described below; motion must be slow, readable and physically coherent. Keep a broad clean overlay-safe region. No characters. End on a sharp, stable, clean composition suitable for frame extraction. Do not add fades, title cards or transitions.
SHOT ACTION: Reveal the Numeria archive tower from a wide exterior view. A calm morning glow travels across the stone-and-pixel architecture; tiny environmental lights awaken one by one. Keep the tower silhouette and entrance readable, with no characters.
```

**Negative prompt**
```text
No text, letters, numerals, equations, mathematical symbols, pseudo-writing, labels, signage, captions, subtitles, UI, logos, watermarks, readable codes, characters, faces, mascots, foxes, robots, extra props, duplicated or disappearing objects, redesigned architecture, changed room/gate geometry, pixel-scale drift, palette shift, lighting-direction reversal, camera jump, camera shake, rapid zoom, blur, flicker, strobing, perspective distortion, tilted boards, photorealism, 3D render, anime, horror, violence, speech or music.
```

#### O1-AI-002 · 10–20s

**Reference to attach:** `O1-AI-001.end.clean`  
**Continuity mode:** `CHAIN`  
**Frame outputs to save:** `O1-AI-002.pre-end.clean`, `O1-AI-002.end.clean`

**Reference handling**
Attach the exact accepted clean end frame named by start_reference as the primary image/video reference. Do not reset the scene. Preserve camera direction and all visible object positions.

**Positive prompt**
```text
Generate exactly one 10-second 16:9 2D pixel-art environment-only video shot in the established CADAS Kota Numeria visual world. Match the supplied reference image/frame precisely: preserve pixel scale, pixel density, architecture, prop geometry, palette, lighting direction, camera height, perspective, ground plane and object count. Use only the single action described below; motion must be slow, readable and physically coherent. Keep a broad clean overlay-safe region. No characters. End on a sharp, stable, clean composition suitable for frame extraction. Do not add fades, title cards or transitions.
SHOT ACTION: Continue toward the same archive entrance from the supplied end frame. Move the camera slowly forward and slightly laterally; a few small architectural lights guide the eye toward the doorway. Preserve the exact tower geometry and camera travel direction.
```

**Negative prompt**
```text
No text, letters, numerals, equations, mathematical symbols, pseudo-writing, labels, signage, captions, subtitles, UI, logos, watermarks, readable codes, characters, faces, mascots, foxes, robots, extra props, duplicated or disappearing objects, redesigned architecture, changed room/gate geometry, pixel-scale drift, palette shift, lighting-direction reversal, camera jump, camera shake, rapid zoom, blur, flicker, strobing, perspective distortion, tilted boards, photorealism, 3D render, anime, horror, violence, speech or music.
```

#### O1-AI-003 · 120–130s

**Reference to attach:** `REF-G04M01-PROP-05`  
**Continuity mode:** `SCENE_ANCHOR`  
**Frame outputs to save:** `O1-AI-003.pre-end.clean`, `O1-AI-003.end.clean`

**Reference handling**
Attach the exact approved image reference named by start_reference as the primary visual reference. Do not introduce new set elements.

**Positive prompt**
```text
Generate exactly one 10-second 16:9 2D pixel-art environment-only video shot in the established CADAS Kota Numeria visual world. Match the supplied reference image/frame precisely: preserve pixel scale, pixel density, architecture, prop geometry, palette, lighting direction, camera height, perspective, ground plane and object count. Use only the single action described below; motion must be slow, readable and physically coherent. Keep a broad clean overlay-safe region. No characters. End on a sharp, stable, clean composition suitable for frame extraction. Do not add fades, title cards or transitions.
SHOT ACTION: Show the archive parcel scanner waking from standby. A single plain, unmarked parcel glides gently into the scanning bay; a soft scanning light passes over it once. Keep the scanner design identical to the supplied prop reference; no codes, labels or digits.
```

**Negative prompt**
```text
No text, letters, numerals, equations, mathematical symbols, pseudo-writing, labels, signage, captions, subtitles, UI, logos, watermarks, readable codes, characters, faces, mascots, foxes, robots, extra props, duplicated or disappearing objects, redesigned architecture, changed room/gate geometry, pixel-scale drift, palette shift, lighting-direction reversal, camera jump, camera shake, rapid zoom, blur, flicker, strobing, perspective distortion, tilted boards, photorealism, 3D render, anime, horror, violence, speech or music.
```

#### O1-AI-004 · 240–250s

**Reference to attach:** `REF-G04M01-ENV-02`  
**Continuity mode:** `SCENE_ANCHOR`  
**Frame outputs to save:** `O1-AI-004.pre-end.clean`, `O1-AI-004.end.clean`

**Reference handling**
Attach the exact approved image reference named by start_reference as the primary visual reference. Do not introduce new set elements.

**Positive prompt**
```text
Generate exactly one 10-second 16:9 2D pixel-art environment-only video shot in the established CADAS Kota Numeria visual world. Match the supplied reference image/frame precisely: preserve pixel scale, pixel density, architecture, prop geometry, palette, lighting direction, camera height, perspective, ground plane and object count. Use only the single action described below; motion must be slow, readable and physically coherent. Keep a broad clean overlay-safe region. No characters. End on a sharp, stable, clean composition suitable for frame extraction. Do not add fades, title cards or transitions.
SHOT ACTION: Inside the established archive control room, show a quiet conveyor and mechanical shelf system beginning a smooth, synchronized movement. Use one slow lateral camera drift; leave a broad uncluttered central area for later educational overlays.
```

**Negative prompt**
```text
No text, letters, numerals, equations, mathematical symbols, pseudo-writing, labels, signage, captions, subtitles, UI, logos, watermarks, readable codes, characters, faces, mascots, foxes, robots, extra props, duplicated or disappearing objects, redesigned architecture, changed room/gate geometry, pixel-scale drift, palette shift, lighting-direction reversal, camera jump, camera shake, rapid zoom, blur, flicker, strobing, perspective distortion, tilted boards, photorealism, 3D render, anime, horror, violence, speech or music.
```

#### O1-AI-005 · 325–335s

**Reference to attach:** `REF-G04M01-ENV-02`  
**Continuity mode:** `SCENE_ANCHOR`  
**Frame outputs to save:** `O1-AI-005.pre-end.clean`, `O1-AI-005.end.clean`

**Reference handling**
Attach the exact approved image reference named by start_reference as the primary visual reference. Do not introduce new set elements.

**Positive prompt**
```text
Generate exactly one 10-second 16:9 2D pixel-art environment-only video shot in the established CADAS Kota Numeria visual world. Match the supplied reference image/frame precisely: preserve pixel scale, pixel density, architecture, prop geometry, palette, lighting direction, camera height, perspective, ground plane and object count. Use only the single action described below; motion must be slow, readable and physically coherent. Keep a broad clean overlay-safe region. No characters. End on a sharp, stable, clean composition suitable for frame extraction. Do not add fades, title cards or transitions.
SHOT ACTION: In the same control room, a small abstract light on the archive access panel gradually illuminates to signal progress. The panel remains blank and unbranded; camera nearly locked, with only subtle ambient motion.
```

**Negative prompt**
```text
No text, letters, numerals, equations, mathematical symbols, pseudo-writing, labels, signage, captions, subtitles, UI, logos, watermarks, readable codes, characters, faces, mascots, foxes, robots, extra props, duplicated or disappearing objects, redesigned architecture, changed room/gate geometry, pixel-scale drift, palette shift, lighting-direction reversal, camera jump, camera shake, rapid zoom, blur, flicker, strobing, perspective distortion, tilted boards, photorealism, 3D render, anime, horror, violence, speech or music.
```

#### O1-AI-006 · 335–345s

**Reference to attach:** `O1-AI-005.end.clean`  
**Continuity mode:** `CHAIN`  
**Frame outputs to save:** `O1-AI-006.pre-end.clean`, `O1-AI-006.end.clean`

**Reference handling**
Attach the exact accepted clean end frame named by start_reference as the primary image/video reference. Do not reset the scene. Preserve camera direction and all visible object positions.

**Positive prompt**
```text
Generate exactly one 10-second 16:9 2D pixel-art environment-only video shot in the established CADAS Kota Numeria visual world. Match the supplied reference image/frame precisely: preserve pixel scale, pixel density, architecture, prop geometry, palette, lighting direction, camera height, perspective, ground plane and object count. Use only the single action described below; motion must be slow, readable and physically coherent. Keep a broad clean overlay-safe region. No characters. End on a sharp, stable, clean composition suitable for frame extraction. Do not add fades, title cards or transitions.
SHOT ACTION: Continue from the accepted prior end frame. The abstract access light remains illuminated as the archive door slowly opens, revealing a bright, inviting corridor beyond. Preserve door proportions, hinge side, lighting direction and camera axis.
```

**Negative prompt**
```text
No text, letters, numerals, equations, mathematical symbols, pseudo-writing, labels, signage, captions, subtitles, UI, logos, watermarks, readable codes, characters, faces, mascots, foxes, robots, extra props, duplicated or disappearing objects, redesigned architecture, changed room/gate geometry, pixel-scale drift, palette shift, lighting-direction reversal, camera jump, camera shake, rapid zoom, blur, flicker, strobing, perspective distortion, tilted boards, photorealism, 3D render, anime, horror, violence, speech or music.
```

### M01-C1-O2 — 5 clips

#### O2-AI-001 · 0–10s

**Reference to attach:** `O1-AI-006.end.clean + REF-G04M01-ANCHOR-O2`  
**Continuity mode:** `CROSS_SESSION_CHAIN`  
**Frame outputs to save:** `O2-AI-001.pre-end.clean`, `O2-AI-001.end.clean`

**Reference handling**
Attach the O1 final accepted clean frame and the O2 master anchor. The O1 frame preserves continuity; the O2 anchor defines the control-room identity. If the two conflict, preserve the approved anchor's room geometry while matching the O1 transition lighting.

**Positive prompt**
```text
Generate exactly one 10-second 16:9 2D pixel-art environment-only video shot in the established CADAS Kota Numeria visual world. Match the supplied reference image/frame precisely: preserve pixel scale, pixel density, architecture, prop geometry, palette, lighting direction, camera height, perspective, ground plane and object count. Use only the single action described below; motion must be slow, readable and physically coherent. Keep a broad clean overlay-safe region. No characters. End on a sharp, stable, clean composition suitable for frame extraction. Do not add fades, title cards or transitions.
SHOT ACTION: Re-enter the exact scanner/control-room environment, using the O1 final clean frame as the continuity source and the O2 anchor as the scene identity reference. A gentle light sweep travels across the scanner housing; do not redesign or relocate equipment.
```

**Negative prompt**
```text
No text, letters, numerals, equations, mathematical symbols, pseudo-writing, labels, signage, captions, subtitles, UI, logos, watermarks, readable codes, characters, faces, mascots, foxes, robots, extra props, duplicated or disappearing objects, redesigned architecture, changed room/gate geometry, pixel-scale drift, palette shift, lighting-direction reversal, camera jump, camera shake, rapid zoom, blur, flicker, strobing, perspective distortion, tilted boards, photorealism, 3D render, anime, horror, violence, speech or music.
```

#### O2-AI-002 · 10–20s

**Reference to attach:** `O2-AI-001.end.clean`  
**Continuity mode:** `CHAIN`  
**Frame outputs to save:** `O2-AI-002.pre-end.clean`, `O2-AI-002.end.clean`

**Reference handling**
Attach the exact accepted clean end frame named by start_reference as the primary image/video reference. Do not reset the scene. Preserve camera direction and all visible object positions.

**Positive prompt**
```text
Generate exactly one 10-second 16:9 2D pixel-art environment-only video shot in the established CADAS Kota Numeria visual world. Match the supplied reference image/frame precisely: preserve pixel scale, pixel density, architecture, prop geometry, palette, lighting direction, camera height, perspective, ground plane and object count. Use only the single action described below; motion must be slow, readable and physically coherent. Keep a broad clean overlay-safe region. No characters. End on a sharp, stable, clean composition suitable for frame extraction. Do not add fades, title cards or transitions.
SHOT ACTION: Continue the same light sweep from the exact supplied end frame. Make a very slow camera push toward the scanner while the conveyor remains calm and stable. Preserve all room geometry, prop positions, palette and lighting.
```

**Negative prompt**
```text
No text, letters, numerals, equations, mathematical symbols, pseudo-writing, labels, signage, captions, subtitles, UI, logos, watermarks, readable codes, characters, faces, mascots, foxes, robots, extra props, duplicated or disappearing objects, redesigned architecture, changed room/gate geometry, pixel-scale drift, palette shift, lighting-direction reversal, camera jump, camera shake, rapid zoom, blur, flicker, strobing, perspective distortion, tilted boards, photorealism, 3D render, anime, horror, violence, speech or music.
```

#### O2-AI-003 · 130–140s

**Reference to attach:** `REF-G04M01-PROP-06`  
**Continuity mode:** `SCENE_ANCHOR`  
**Frame outputs to save:** `O2-AI-003.pre-end.clean`, `O2-AI-003.end.clean`

**Reference handling**
Attach the exact approved image reference named by start_reference as the primary visual reference. Do not introduce new set elements.

**Positive prompt**
```text
Generate exactly one 10-second 16:9 2D pixel-art environment-only video shot in the established CADAS Kota Numeria visual world. Match the supplied reference image/frame precisely: preserve pixel scale, pixel density, architecture, prop geometry, palette, lighting direction, camera height, perspective, ground plane and object count. Use only the single action described below; motion must be slow, readable and physically coherent. Keep a broad clean overlay-safe region. No characters. End on a sharp, stable, clean composition suitable for frame extraction. Do not add fades, title cards or transitions.
SHOT ACTION: Show the referenced mechanical decomposition device operating: one plain, unmarked block is guided by a central mechanism and separates into four distinct empty trays. The action is slow, clear and physically coherent; no tiles with writing, symbols or numerals.
```

**Negative prompt**
```text
No text, letters, numerals, equations, mathematical symbols, pseudo-writing, labels, signage, captions, subtitles, UI, logos, watermarks, readable codes, characters, faces, mascots, foxes, robots, extra props, duplicated or disappearing objects, redesigned architecture, changed room/gate geometry, pixel-scale drift, palette shift, lighting-direction reversal, camera jump, camera shake, rapid zoom, blur, flicker, strobing, perspective distortion, tilted boards, photorealism, 3D render, anime, horror, violence, speech or music.
```

#### O2-AI-004 · 275–285s

**Reference to attach:** `REF-G04M01-ENV-02`  
**Continuity mode:** `SCENE_ANCHOR`  
**Frame outputs to save:** `O2-AI-004.pre-end.clean`, `O2-AI-004.end.clean`

**Reference handling**
Attach the exact approved image reference named by start_reference as the primary visual reference. Do not introduce new set elements.

**Positive prompt**
```text
Generate exactly one 10-second 16:9 2D pixel-art environment-only video shot in the established CADAS Kota Numeria visual world. Match the supplied reference image/frame precisely: preserve pixel scale, pixel density, architecture, prop geometry, palette, lighting direction, camera height, perspective, ground plane and object count. Use only the single action described below; motion must be slow, readable and physically coherent. Keep a broad clean overlay-safe region. No characters. End on a sharp, stable, clean composition suitable for frame extraction. Do not add fades, title cards or transitions.
SHOT ACTION: Return to the archive control room. A soft achievement glow activates around a blank architectural feature, suggesting a completed step without showing a badge, emblem, text or interface. Keep the room uncluttered and camera steady.
```

**Negative prompt**
```text
No text, letters, numerals, equations, mathematical symbols, pseudo-writing, labels, signage, captions, subtitles, UI, logos, watermarks, readable codes, characters, faces, mascots, foxes, robots, extra props, duplicated or disappearing objects, redesigned architecture, changed room/gate geometry, pixel-scale drift, palette shift, lighting-direction reversal, camera jump, camera shake, rapid zoom, blur, flicker, strobing, perspective distortion, tilted boards, photorealism, 3D render, anime, horror, violence, speech or music.
```

#### O2-AI-005 · 285–295s

**Reference to attach:** `O2-AI-004.end.clean`  
**Continuity mode:** `CHAIN`  
**Frame outputs to save:** `O2-AI-005.pre-end.clean`, `O2-AI-005.end.clean`

**Reference handling**
Attach the exact accepted clean end frame named by start_reference as the primary image/video reference. Do not reset the scene. Preserve camera direction and all visible object positions.

**Positive prompt**
```text
Generate exactly one 10-second 16:9 2D pixel-art environment-only video shot in the established CADAS Kota Numeria visual world. Match the supplied reference image/frame precisely: preserve pixel scale, pixel density, architecture, prop geometry, palette, lighting direction, camera height, perspective, ground plane and object count. Use only the single action described below; motion must be slow, readable and physically coherent. Keep a broad clean overlay-safe region. No characters. End on a sharp, stable, clean composition suitable for frame extraction. Do not add fades, title cards or transitions.
SHOT ACTION: Continue from the exact prior end frame as the same doorway opens into the next archive corridor. Maintain the existing door geometry and light direction; finish with a stable wide composition that can bridge into the next session.
```

**Negative prompt**
```text
No text, letters, numerals, equations, mathematical symbols, pseudo-writing, labels, signage, captions, subtitles, UI, logos, watermarks, readable codes, characters, faces, mascots, foxes, robots, extra props, duplicated or disappearing objects, redesigned architecture, changed room/gate geometry, pixel-scale drift, palette shift, lighting-direction reversal, camera jump, camera shake, rapid zoom, blur, flicker, strobing, perspective distortion, tilted boards, photorealism, 3D render, anime, horror, violence, speech or music.
```

### M01-C1-O3 — 4 clips

#### O3-AI-001 · 0–10s

**Reference to attach:** `REF-G04M01-ANCHOR-O3`  
**Continuity mode:** `INITIAL`  
**Frame outputs to save:** `O3-AI-001.pre-end.clean`, `O3-AI-001.end.clean`

**Reference handling**
Attach the exact approved image reference named by start_reference as the primary visual reference. Do not introduce new set elements.

**Positive prompt**
```text
Generate exactly one 10-second 16:9 2D pixel-art environment-only video shot in the established CADAS Kota Numeria visual world. Match the supplied reference image/frame precisely: preserve pixel scale, pixel density, architecture, prop geometry, palette, lighting direction, camera height, perspective, ground plane and object count. Use only the single action described below; motion must be slow, readable and physically coherent. Keep a broad clean overlay-safe region. No characters. End on a sharp, stable, clean composition suitable for frame extraction. Do not add fades, title cards or transitions.
SHOT ACTION: Establish the locked archive gate and its two empty parcel lanes using the O3 master anchor. Show the gate centered and both lanes clearly visible in a bright, welcoming Numeria environment. Subtle ambient lights only; no characters.
```

**Negative prompt**
```text
No text, letters, numerals, equations, mathematical symbols, pseudo-writing, labels, signage, captions, subtitles, UI, logos, watermarks, readable codes, characters, faces, mascots, foxes, robots, extra props, duplicated or disappearing objects, redesigned architecture, changed room/gate geometry, pixel-scale drift, palette shift, lighting-direction reversal, camera jump, camera shake, rapid zoom, blur, flicker, strobing, perspective distortion, tilted boards, photorealism, 3D render, anime, horror, violence, speech or music.
```

#### O3-AI-002 · 10–20s

**Reference to attach:** `O3-AI-001.end.clean`  
**Continuity mode:** `CHAIN`  
**Frame outputs to save:** `O3-AI-002.pre-end.clean`, `O3-AI-002.end.clean`

**Reference handling**
Attach the exact accepted clean end frame named by start_reference as the primary image/video reference. Do not reset the scene. Preserve camera direction and all visible object positions.

**Positive prompt**
```text
Generate exactly one 10-second 16:9 2D pixel-art environment-only video shot in the established CADAS Kota Numeria visual world. Match the supplied reference image/frame precisely: preserve pixel scale, pixel density, architecture, prop geometry, palette, lighting direction, camera height, perspective, ground plane and object count. Use only the single action described below; motion must be slow, readable and physically coherent. Keep a broad clean overlay-safe region. No characters. End on a sharp, stable, clean composition suitable for frame extraction. Do not add fades, title cards or transitions.
SHOT ACTION: Continue the same gate shot from the exact accepted end frame. Two softly glowing, completely blank parcel silhouettes enter their respective lanes and settle gently. Keep the two-lane layout, gate proportions and camera position unchanged.
```

**Negative prompt**
```text
No text, letters, numerals, equations, mathematical symbols, pseudo-writing, labels, signage, captions, subtitles, UI, logos, watermarks, readable codes, characters, faces, mascots, foxes, robots, extra props, duplicated or disappearing objects, redesigned architecture, changed room/gate geometry, pixel-scale drift, palette shift, lighting-direction reversal, camera jump, camera shake, rapid zoom, blur, flicker, strobing, perspective distortion, tilted boards, photorealism, 3D render, anime, horror, violence, speech or music.
```

#### O3-AI-003 · 335–345s

**Reference to attach:** `O3-AI-001.end.clean`  
**Continuity mode:** `SCENE_REVISIT_ANCHOR`  
**Frame outputs to save:** `O3-AI-003.pre-end.clean`, `O3-AI-003.end.clean`

**Reference handling**
Attach the O3 master anchor as primary scene identity reference. Do not invent a new gate or layout.

**Positive prompt**
```text
Generate exactly one 10-second 16:9 2D pixel-art environment-only video shot in the established CADAS Kota Numeria visual world. Match the supplied reference image/frame precisely: preserve pixel scale, pixel density, architecture, prop geometry, palette, lighting direction, camera height, perspective, ground plane and object count. Use only the single action described below; motion must be slow, readable and physically coherent. Keep a broad clean overlay-safe region. No characters. End on a sharp, stable, clean composition suitable for frame extraction. Do not add fades, title cards or transitions.
SHOT ACTION: Revisit the same locked gate using the O3 anchor to preserve its exact geometry. The gate mechanism unlocks and begins to open slowly; warm light appears through the opening. No new architecture or objects.
```

**Negative prompt**
```text
No text, letters, numerals, equations, mathematical symbols, pseudo-writing, labels, signage, captions, subtitles, UI, logos, watermarks, readable codes, characters, faces, mascots, foxes, robots, extra props, duplicated or disappearing objects, redesigned architecture, changed room/gate geometry, pixel-scale drift, palette shift, lighting-direction reversal, camera jump, camera shake, rapid zoom, blur, flicker, strobing, perspective distortion, tilted boards, photorealism, 3D render, anime, horror, violence, speech or music.
```

#### O3-AI-004 · 345–355s

**Reference to attach:** `O3-AI-003.end.clean`  
**Continuity mode:** `CHAIN`  
**Frame outputs to save:** `O3-AI-004.pre-end.clean`, `O3-AI-004.end.clean`

**Reference handling**
Attach the exact accepted clean end frame named by start_reference as the primary image/video reference. Do not reset the scene. Preserve camera direction and all visible object positions.

**Positive prompt**
```text
Generate exactly one 10-second 16:9 2D pixel-art environment-only video shot in the established CADAS Kota Numeria visual world. Match the supplied reference image/frame precisely: preserve pixel scale, pixel density, architecture, prop geometry, palette, lighting direction, camera height, perspective, ground plane and object count. Use only the single action described below; motion must be slow, readable and physically coherent. Keep a broad clean overlay-safe region. No characters. End on a sharp, stable, clean composition suitable for frame extraction. Do not add fades, title cards or transitions.
SHOT ACTION: Continue from the exact prior end frame as the gate completes its opening into a calm, bright route reveal. Use a slow, restrained camera ease only; preserve the two lanes in the foreground and settle on a clean final frame.
```

**Negative prompt**
```text
No text, letters, numerals, equations, mathematical symbols, pseudo-writing, labels, signage, captions, subtitles, UI, logos, watermarks, readable codes, characters, faces, mascots, foxes, robots, extra props, duplicated or disappearing objects, redesigned architecture, changed room/gate geometry, pixel-scale drift, palette shift, lighting-direction reversal, camera jump, camera shake, rapid zoom, blur, flicker, strobing, perspective distortion, tilted boards, photorealism, 3D render, anime, horror, violence, speech or music.
```

## 5. Operator runbook

1. Generate O1, O2 and O3 anchors separately from section 2. Save original image files without resizing/re-encoding where possible. Record provider/model, generation settings, timestamp, prompt revision and SHA-256. Mark each anchor `GENERATED_CANDIDATE`, not approved, until visually inspected.
2. Generate the 15 clips in session/timeline order. Do not parallelize chained clips: a downstream clip must use the accepted upstream end frame.
3. For each clip, save the original MP4, exact positive and negative prompts, attached reference IDs/files, provider/model, seed/settings, generation timestamp and SHA-256.
4. Inspect the full clip before extracting frames. Reject any clip with malformed text, blur, flicker, geometry drift, object duplication/disappearance, inconsistent camera direction, or accidental characters.
5. Extract the last clean non-transition frame near the end and a second clean frame approximately one second earlier. Record exact timestamps. The literal final frame need not be used if it is blurred/faded.
6. Chain only from the accepted clean end frame when the next shot continues the same scene/action. At scene changes, use the specified master/prop anchor. Never feed a rejected frame downstream.
7. If a clip fails, regenerate that same clip and repeat its QA. Do not shift later timeline IDs or silently accept a defective clip.
8. Add Charon narration, music/sound design, all educational overlays and transitions in post. Align narration to the measured WAV duration, not estimated text duration.
9. Render O1/O2/O3 separately, then integrate them into the chapter HTML. Run actual-media QA and Chromium playback tests. A synthetic pipeline MP4 is not evidence that these lesson clips exist.

## 6. Per-clip acceptance checklist

- [ ] Duration is no more than 10.000 seconds.
- [ ] Correct 16:9 framing and crisp 2D pixel-art style.
- [ ] Reference scene geometry, palette, lighting and pixel scale remain stable.
- [ ] Only the requested action occurs; no extra objects or characters.
- [ ] No text, pseudo-text, digits, formulas, logos, captions, UI or audio.
- [ ] Start and end frames are clean; pre-end/end timestamps are recorded.
- [ ] Provenance and SHA-256 are recorded.
- [ ] Sequence continuity is inspected before downstream chaining.

## 7. Production status

The prompt pack and machine-readable plan are execution-ready. **The three anchor images and all 15 real clips remain NOT_GENERATED until a media-generation provider is run and the resulting assets are inspected.** CI PASS validates repository checks and synthetic pipeline behavior only; it does not waive real-media QA.
