# G04-M01 — Prompt Siap Salin untuk Gambar dan Video

**Versi:** 0.5.0  
**Cara pakai:** pilih satu gambar atau satu klip video, lalu salin seluruh teks di dalam satu kotak prompt. Jangan menambahkan prompt lain secara terpisah. Arahan adegan, gaya, gerakan kamera, referensi visual, kualitas hasil, dan semua larangan sudah digabung dalam prompt yang sama.

**Status:** dokumen prompt siap digunakan. Gambar anchor dan video nyata belum dibuat.

---

## A. Buat 3 gambar referensi utama terlebih dahulu

Buka AI Image Generator. Untuk setiap gambar, salin satu prompt lengkap di bawah ini. Hasil ketiga gambar ini akan digunakan sebagai referensi saat membuat video.

### REF-G04M01-ANCHOR-O1 — Menara Arsip Numeria — gambar referensi utama O1

**Salin seluruh prompt ini:**

```text
Create a 16:9 master environment reference image for CADAS Kota Numeria in a bright, welcoming 2D pixel-art adventure-game style. Show a memorable archive tower exterior in a wide establishing composition. The tower silhouette and main entrance must be easy to recognize, with a luminous fantasy-town skyline behind it, layered pixel-art architecture, crisp consistent pixel scale, clean pixel edges, warm morning daylight, coherent ground plane, and restrained decorative details. Leave a broad uncluttered foreground and a clean central area where educational graphics can later be placed. Match the established Numeria pixel-art world; environment and architecture only, with no people or creatures. Avoid all text, letters, numerals, signs, labels, logos, watermarks, user-interface elements, pseudo-writing, characters, faces, mascots, foxes, robots, photorealism, 3D rendering, anime styling, blur, noisy details, distorted perspective, or inconsistent pixel scale.
```

### REF-G04M01-ANCHOR-O2 — Ruang Pemindai Arsip — gambar referensi utama O2

**Salin seluruh prompt ini:**

```text
Create a 16:9 master environment reference image for the interior of the same CADAS Kota Numeria archive tower, in a bright, welcoming 2D pixel-art adventure-game style. Show a clear, organized scanner and control room containing one parcel scanner, a simple conveyor belt, and archive shelving. The interior must feel like it belongs inside the tower shown in the O1 reference: use matching architecture, palette, pixel density, warm controlled lighting, materials, and visual language. Keep the equipment front-facing and easy to recognize, with stable geometry and a broad uncluttered central area reserved for educational overlays. Environment and props only, with no people or creatures. Avoid all text, letters, numerals, codes, signs, labels, logos, watermarks, interface elements, pseudo-writing, characters, faces, mascots, foxes, robots, extra scanners, duplicate props, photorealism, 3D rendering, anime styling, blur, distorted perspective, or inconsistent pixel scale.
```

### REF-G04M01-ANCHOR-O3 — Gerbang Arsip dan Dua Jalur Paket — gambar referensi utama O3

**Salin seluruh prompt ini:**

```text
Create a 16:9 master environment reference image for a Numeria archive challenge area, in a bright, welcoming 2D pixel-art adventure-game style. Place one prominent locked archive gate in the center of the composition. In the foreground, show exactly two clearly separated, empty parcel lanes leading toward the gate; both lanes must be visible and easy to distinguish at a glance. Use warm daylight, coherent architecture and ground plane, crisp consistent pixel scale, clean geometry, restrained environmental decoration, and a broad uncluttered area reserved for later educational overlays. Keep the gate design memorable and suitable for a later unlocking animation. Environment and props only, with no people or creatures. Avoid all text, letters, numerals, symbols, labels, signs, logos, watermarks, interface elements, pseudo-writing, characters, faces, mascots, foxes, robots, any lane count other than two, duplicated gate elements, photorealism, 3D rendering, anime styling, blur, distorted perspective, or inconsistent pixel scale.
```

---

## B. Buat video — 15 klip, satu prompt untuk satu generate

**Aturan:** setiap kali generate, tempel satu prompt lengkap. Lampirkan gambar referensi yang disebutkan di atas kotak prompt. Untuk klip berantai, lampirkan screenshot akhir bersih dari klip sebelumnya sesuai instruksi dalam prompt. Durasi setiap generate maksimal 10 detik.

### M01-C1-O1

#### O1-AI-001 — durasi generate 10 detik

**Gambar referensi yang harus dilampirkan:** `REF-G04M01-ANCHOR-O1`  
**Screenshot yang disimpan setelah generate:** `O1-AI-001.pre-end.clean` dan `O1-AI-001.end.clean`

**Salin seluruh prompt ini ke AI Video Generator:**

```text
Create one 10-second 16:9 video clip for CADAS Kota Numeria in a crisp, bright 2D pixel-art adventure-game style. This is an environment-only cinematic insert; do not generate any characters.

SCENE ACTION: Reveal the Numeria archive tower from a wide exterior view. A calm morning glow travels across the stone-and-pixel architecture as tiny environmental lights awaken one by one. Keep the tower silhouette and entrance readable.

REFERENCE IMAGE TO ATTACH: REF-G04M01-ANCHOR-O1. Attach the approved scene/prop reference named below as the main visual reference. Match its layout and object geometry exactly; do not introduce new set elements.

VISUAL CONTINUITY: Preserve the exact environment geometry, object count, pixel scale, pixel density, palette, lighting direction, camera height, perspective, and ground plane of the supplied reference. Camera movement must be slow and stable. Keep a broad clean central overlay-safe area. Finish on a sharp, stable, clean composition suitable for extracting the next clip's reference frame.

OUTPUT: Exactly 10 seconds, 16:9, 2D pixel art, environment and props only, no generated audio. Do not add a fade, title card, transition, or end slate.

IMPORTANT RESTRICTIONS: Do not include any text, letters, numbers, equations, mathematical symbols, pseudo-writing, signs, labels, captions, subtitles, interface elements, logos, watermarks, readable codes, characters, faces, mascots, foxes, robots, extra or duplicated props, disappearing objects, altered architecture, pixel-scale drift, palette changes, reversed lighting direction, abrupt camera jumps, camera shake, rapid zoom, blur, flicker, strobing, distorted perspective, tilted boards, photorealism, 3D rendering, anime styling, horror, violence, speech, music, or sound effects.
```

#### O1-AI-002 — durasi generate 10 detik

**Gambar referensi yang harus dilampirkan:** `O1-AI-001.end.clean`  
**Screenshot yang disimpan setelah generate:** `O1-AI-002.pre-end.clean` dan `O1-AI-002.end.clean`

**Salin seluruh prompt ini ke AI Video Generator:**

```text
Create one 10-second 16:9 video clip for CADAS Kota Numeria in a crisp, bright 2D pixel-art adventure-game style. This is an environment-only cinematic insert; do not generate any characters.

SCENE ACTION: Continue toward the same archive entrance from the supplied end frame. Move the camera slowly forward and slightly laterally. A few small architectural lights guide the eye toward the doorway. Preserve the exact tower geometry and existing camera travel direction.

REFERENCE IMAGE TO ATTACH: O1-AI-001.end.clean. Attach the exact accepted clean end-frame screenshot from the immediately preceding clip as the main reference. Begin from that composition and continue the same motion smoothly; do not reset the scene. Preserve camera direction, object positions, geometry, lighting, palette, and pixel scale.

VISUAL CONTINUITY: Preserve the exact environment geometry, object count, pixel scale, pixel density, palette, lighting direction, camera height, perspective, and ground plane of the supplied reference. Camera movement must be slow and stable. Keep a broad clean central overlay-safe area. Finish on a sharp, stable, clean composition suitable for extracting the next clip's reference frame.

OUTPUT: Exactly 10 seconds, 16:9, 2D pixel art, environment and props only, no generated audio. Do not add a fade, title card, transition, or end slate.

IMPORTANT RESTRICTIONS: Do not include any text, letters, numbers, equations, mathematical symbols, pseudo-writing, signs, labels, captions, subtitles, interface elements, logos, watermarks, readable codes, characters, faces, mascots, foxes, robots, extra or duplicated props, disappearing objects, altered architecture, pixel-scale drift, palette changes, reversed lighting direction, abrupt camera jumps, camera shake, rapid zoom, blur, flicker, strobing, distorted perspective, tilted boards, photorealism, 3D rendering, anime styling, horror, violence, speech, music, or sound effects.
```

#### O1-AI-003 — durasi generate 10 detik

**Gambar referensi yang harus dilampirkan:** `REF-G04M01-PROP-05`  
**Screenshot yang disimpan setelah generate:** `O1-AI-003.pre-end.clean` dan `O1-AI-003.end.clean`

**Salin seluruh prompt ini ke AI Video Generator:**

```text
Create one 10-second 16:9 video clip for CADAS Kota Numeria in a crisp, bright 2D pixel-art adventure-game style. This is an environment-only cinematic insert; do not generate any characters.

SCENE ACTION: Show the archive parcel scanner waking from standby. One plain, unmarked parcel glides gently into the scanning bay and a soft scanning light passes over it once. Keep the scanner design identical to the supplied reference; the parcel must remain completely blank.

REFERENCE IMAGE TO ATTACH: REF-G04M01-PROP-05. Attach the approved scene/prop reference named below as the main visual reference. Match its layout and object geometry exactly; do not introduce new set elements.

VISUAL CONTINUITY: Preserve the exact environment geometry, object count, pixel scale, pixel density, palette, lighting direction, camera height, perspective, and ground plane of the supplied reference. Camera movement must be slow and stable. Keep a broad clean central overlay-safe area. Finish on a sharp, stable, clean composition suitable for extracting the next clip's reference frame.

OUTPUT: Exactly 10 seconds, 16:9, 2D pixel art, environment and props only, no generated audio. Do not add a fade, title card, transition, or end slate.

IMPORTANT RESTRICTIONS: Do not include any text, letters, numbers, equations, mathematical symbols, pseudo-writing, signs, labels, captions, subtitles, interface elements, logos, watermarks, readable codes, characters, faces, mascots, foxes, robots, extra or duplicated props, disappearing objects, altered architecture, pixel-scale drift, palette changes, reversed lighting direction, abrupt camera jumps, camera shake, rapid zoom, blur, flicker, strobing, distorted perspective, tilted boards, photorealism, 3D rendering, anime styling, horror, violence, speech, music, or sound effects.
```

#### O1-AI-004 — durasi generate 10 detik

**Gambar referensi yang harus dilampirkan:** `REF-G04M01-ENV-02`  
**Screenshot yang disimpan setelah generate:** `O1-AI-004.pre-end.clean` dan `O1-AI-004.end.clean`

**Salin seluruh prompt ini ke AI Video Generator:**

```text
Create one 10-second 16:9 video clip for CADAS Kota Numeria in a crisp, bright 2D pixel-art adventure-game style. This is an environment-only cinematic insert; do not generate any characters.

SCENE ACTION: Inside the established archive control room, show a quiet conveyor and mechanical shelf system beginning a smooth, synchronized movement. Use one slow lateral camera drift and leave a broad uncluttered central area for later educational overlays.

REFERENCE IMAGE TO ATTACH: REF-G04M01-ENV-02. Attach the approved scene/prop reference named below as the main visual reference. Match its layout and object geometry exactly; do not introduce new set elements.

VISUAL CONTINUITY: Preserve the exact environment geometry, object count, pixel scale, pixel density, palette, lighting direction, camera height, perspective, and ground plane of the supplied reference. Camera movement must be slow and stable. Keep a broad clean central overlay-safe area. Finish on a sharp, stable, clean composition suitable for extracting the next clip's reference frame.

OUTPUT: Exactly 10 seconds, 16:9, 2D pixel art, environment and props only, no generated audio. Do not add a fade, title card, transition, or end slate.

IMPORTANT RESTRICTIONS: Do not include any text, letters, numbers, equations, mathematical symbols, pseudo-writing, signs, labels, captions, subtitles, interface elements, logos, watermarks, readable codes, characters, faces, mascots, foxes, robots, extra or duplicated props, disappearing objects, altered architecture, pixel-scale drift, palette changes, reversed lighting direction, abrupt camera jumps, camera shake, rapid zoom, blur, flicker, strobing, distorted perspective, tilted boards, photorealism, 3D rendering, anime styling, horror, violence, speech, music, or sound effects.
```

#### O1-AI-005 — durasi generate 10 detik

**Gambar referensi yang harus dilampirkan:** `REF-G04M01-ENV-02`  
**Screenshot yang disimpan setelah generate:** `O1-AI-005.pre-end.clean` dan `O1-AI-005.end.clean`

**Salin seluruh prompt ini ke AI Video Generator:**

```text
Create one 10-second 16:9 video clip for CADAS Kota Numeria in a crisp, bright 2D pixel-art adventure-game style. This is an environment-only cinematic insert; do not generate any characters.

SCENE ACTION: In the same control room, a small abstract light on the archive access panel gradually illuminates to signal progress. The panel remains blank and unbranded. Keep the camera nearly locked with only subtle ambient motion.

REFERENCE IMAGE TO ATTACH: REF-G04M01-ENV-02. Attach the approved scene/prop reference named below as the main visual reference. Match its layout and object geometry exactly; do not introduce new set elements.

VISUAL CONTINUITY: Preserve the exact environment geometry, object count, pixel scale, pixel density, palette, lighting direction, camera height, perspective, and ground plane of the supplied reference. Camera movement must be slow and stable. Keep a broad clean central overlay-safe area. Finish on a sharp, stable, clean composition suitable for extracting the next clip's reference frame.

OUTPUT: Exactly 10 seconds, 16:9, 2D pixel art, environment and props only, no generated audio. Do not add a fade, title card, transition, or end slate.

IMPORTANT RESTRICTIONS: Do not include any text, letters, numbers, equations, mathematical symbols, pseudo-writing, signs, labels, captions, subtitles, interface elements, logos, watermarks, readable codes, characters, faces, mascots, foxes, robots, extra or duplicated props, disappearing objects, altered architecture, pixel-scale drift, palette changes, reversed lighting direction, abrupt camera jumps, camera shake, rapid zoom, blur, flicker, strobing, distorted perspective, tilted boards, photorealism, 3D rendering, anime styling, horror, violence, speech, music, or sound effects.
```

#### O1-AI-006 — durasi generate 10 detik

**Gambar referensi yang harus dilampirkan:** `O1-AI-005.end.clean`  
**Screenshot yang disimpan setelah generate:** `O1-AI-006.pre-end.clean` dan `O1-AI-006.end.clean`

**Salin seluruh prompt ini ke AI Video Generator:**

```text
Create one 10-second 16:9 video clip for CADAS Kota Numeria in a crisp, bright 2D pixel-art adventure-game style. This is an environment-only cinematic insert; do not generate any characters.

SCENE ACTION: Continue from the accepted prior end frame. The abstract access light remains illuminated as the archive door slowly opens, revealing a bright, inviting corridor beyond. Preserve door proportions, hinge side, lighting direction, and camera axis.

REFERENCE IMAGE TO ATTACH: O1-AI-005.end.clean. Attach the exact accepted clean end-frame screenshot from the immediately preceding clip as the main reference. Begin from that composition and continue the same motion smoothly; do not reset the scene. Preserve camera direction, object positions, geometry, lighting, palette, and pixel scale.

VISUAL CONTINUITY: Preserve the exact environment geometry, object count, pixel scale, pixel density, palette, lighting direction, camera height, perspective, and ground plane of the supplied reference. Camera movement must be slow and stable. Keep a broad clean central overlay-safe area. Finish on a sharp, stable, clean composition suitable for extracting the next clip's reference frame.

OUTPUT: Exactly 10 seconds, 16:9, 2D pixel art, environment and props only, no generated audio. Do not add a fade, title card, transition, or end slate.

IMPORTANT RESTRICTIONS: Do not include any text, letters, numbers, equations, mathematical symbols, pseudo-writing, signs, labels, captions, subtitles, interface elements, logos, watermarks, readable codes, characters, faces, mascots, foxes, robots, extra or duplicated props, disappearing objects, altered architecture, pixel-scale drift, palette changes, reversed lighting direction, abrupt camera jumps, camera shake, rapid zoom, blur, flicker, strobing, distorted perspective, tilted boards, photorealism, 3D rendering, anime styling, horror, violence, speech, music, or sound effects.
```

### M01-C1-O2

#### O2-AI-001 — durasi generate 10 detik

**Gambar referensi yang harus dilampirkan:** `O1-AI-006.end.clean + REF-G04M01-ANCHOR-O2`  
**Screenshot yang disimpan setelah generate:** `O2-AI-001.pre-end.clean` dan `O2-AI-001.end.clean`

**Salin seluruh prompt ini ke AI Video Generator:**

```text
Create one 10-second 16:9 video clip for CADAS Kota Numeria in a crisp, bright 2D pixel-art adventure-game style. This is an environment-only cinematic insert; do not generate any characters.

SCENE ACTION: Re-enter the exact scanner and control-room environment, using the O1 final clean frame for continuity and the O2 anchor for room identity. A gentle light sweep travels across the scanner housing. Do not redesign or relocate equipment.

REFERENCE IMAGE TO ATTACH: O1-AI-006.end.clean + REF-G04M01-ANCHOR-O2. Attach both the final accepted clean frame from O1-AI-006 and the approved O2 master anchor. Use the O1 frame to preserve the transition and the O2 anchor to preserve the exact scanner/control-room identity. Do not invent or redesign the room.

VISUAL CONTINUITY: Preserve the exact environment geometry, object count, pixel scale, pixel density, palette, lighting direction, camera height, perspective, and ground plane of the supplied reference. Camera movement must be slow and stable. Keep a broad clean central overlay-safe area. Finish on a sharp, stable, clean composition suitable for extracting the next clip's reference frame.

OUTPUT: Exactly 10 seconds, 16:9, 2D pixel art, environment and props only, no generated audio. Do not add a fade, title card, transition, or end slate.

IMPORTANT RESTRICTIONS: Do not include any text, letters, numbers, equations, mathematical symbols, pseudo-writing, signs, labels, captions, subtitles, interface elements, logos, watermarks, readable codes, characters, faces, mascots, foxes, robots, extra or duplicated props, disappearing objects, altered architecture, pixel-scale drift, palette changes, reversed lighting direction, abrupt camera jumps, camera shake, rapid zoom, blur, flicker, strobing, distorted perspective, tilted boards, photorealism, 3D rendering, anime styling, horror, violence, speech, music, or sound effects.
```

#### O2-AI-002 — durasi generate 10 detik

**Gambar referensi yang harus dilampirkan:** `O2-AI-001.end.clean`  
**Screenshot yang disimpan setelah generate:** `O2-AI-002.pre-end.clean` dan `O2-AI-002.end.clean`

**Salin seluruh prompt ini ke AI Video Generator:**

```text
Create one 10-second 16:9 video clip for CADAS Kota Numeria in a crisp, bright 2D pixel-art adventure-game style. This is an environment-only cinematic insert; do not generate any characters.

SCENE ACTION: Continue the same light sweep from the supplied end frame. Make a very slow camera push toward the scanner while the conveyor remains calm and stable. Preserve all room geometry, prop positions, palette, and lighting.

REFERENCE IMAGE TO ATTACH: O2-AI-001.end.clean. Attach the exact accepted clean end-frame screenshot from the immediately preceding clip as the main reference. Begin from that composition and continue the same motion smoothly; do not reset the scene. Preserve camera direction, object positions, geometry, lighting, palette, and pixel scale.

VISUAL CONTINUITY: Preserve the exact environment geometry, object count, pixel scale, pixel density, palette, lighting direction, camera height, perspective, and ground plane of the supplied reference. Camera movement must be slow and stable. Keep a broad clean central overlay-safe area. Finish on a sharp, stable, clean composition suitable for extracting the next clip's reference frame.

OUTPUT: Exactly 10 seconds, 16:9, 2D pixel art, environment and props only, no generated audio. Do not add a fade, title card, transition, or end slate.

IMPORTANT RESTRICTIONS: Do not include any text, letters, numbers, equations, mathematical symbols, pseudo-writing, signs, labels, captions, subtitles, interface elements, logos, watermarks, readable codes, characters, faces, mascots, foxes, robots, extra or duplicated props, disappearing objects, altered architecture, pixel-scale drift, palette changes, reversed lighting direction, abrupt camera jumps, camera shake, rapid zoom, blur, flicker, strobing, distorted perspective, tilted boards, photorealism, 3D rendering, anime styling, horror, violence, speech, music, or sound effects.
```

#### O2-AI-003 — durasi generate 10 detik

**Gambar referensi yang harus dilampirkan:** `REF-G04M01-PROP-06`  
**Screenshot yang disimpan setelah generate:** `O2-AI-003.pre-end.clean` dan `O2-AI-003.end.clean`

**Salin seluruh prompt ini ke AI Video Generator:**

```text
Create one 10-second 16:9 video clip for CADAS Kota Numeria in a crisp, bright 2D pixel-art adventure-game style. This is an environment-only cinematic insert; do not generate any characters.

SCENE ACTION: Show the referenced mechanical decomposition device operating. One plain, unmarked block is guided by a central mechanism and separates into four distinct empty trays. Make the movement slow, clear, and physically coherent. All trays and objects remain blank.

REFERENCE IMAGE TO ATTACH: REF-G04M01-PROP-06. Attach the approved scene/prop reference named below as the main visual reference. Match its layout and object geometry exactly; do not introduce new set elements.

VISUAL CONTINUITY: Preserve the exact environment geometry, object count, pixel scale, pixel density, palette, lighting direction, camera height, perspective, and ground plane of the supplied reference. Camera movement must be slow and stable. Keep a broad clean central overlay-safe area. Finish on a sharp, stable, clean composition suitable for extracting the next clip's reference frame.

OUTPUT: Exactly 10 seconds, 16:9, 2D pixel art, environment and props only, no generated audio. Do not add a fade, title card, transition, or end slate.

IMPORTANT RESTRICTIONS: Do not include any text, letters, numbers, equations, mathematical symbols, pseudo-writing, signs, labels, captions, subtitles, interface elements, logos, watermarks, readable codes, characters, faces, mascots, foxes, robots, extra or duplicated props, disappearing objects, altered architecture, pixel-scale drift, palette changes, reversed lighting direction, abrupt camera jumps, camera shake, rapid zoom, blur, flicker, strobing, distorted perspective, tilted boards, photorealism, 3D rendering, anime styling, horror, violence, speech, music, or sound effects.
```

#### O2-AI-004 — durasi generate 10 detik

**Gambar referensi yang harus dilampirkan:** `REF-G04M01-ENV-02`  
**Screenshot yang disimpan setelah generate:** `O2-AI-004.pre-end.clean` dan `O2-AI-004.end.clean`

**Salin seluruh prompt ini ke AI Video Generator:**

```text
Create one 10-second 16:9 video clip for CADAS Kota Numeria in a crisp, bright 2D pixel-art adventure-game style. This is an environment-only cinematic insert; do not generate any characters.

SCENE ACTION: Return to the archive control room. A soft achievement glow activates around a blank architectural feature, suggesting a completed step without showing a badge, emblem, text, or interface. Keep the room uncluttered and the camera steady.

REFERENCE IMAGE TO ATTACH: REF-G04M01-ENV-02. Attach the approved scene/prop reference named below as the main visual reference. Match its layout and object geometry exactly; do not introduce new set elements.

VISUAL CONTINUITY: Preserve the exact environment geometry, object count, pixel scale, pixel density, palette, lighting direction, camera height, perspective, and ground plane of the supplied reference. Camera movement must be slow and stable. Keep a broad clean central overlay-safe area. Finish on a sharp, stable, clean composition suitable for extracting the next clip's reference frame.

OUTPUT: Exactly 10 seconds, 16:9, 2D pixel art, environment and props only, no generated audio. Do not add a fade, title card, transition, or end slate.

IMPORTANT RESTRICTIONS: Do not include any text, letters, numbers, equations, mathematical symbols, pseudo-writing, signs, labels, captions, subtitles, interface elements, logos, watermarks, readable codes, characters, faces, mascots, foxes, robots, extra or duplicated props, disappearing objects, altered architecture, pixel-scale drift, palette changes, reversed lighting direction, abrupt camera jumps, camera shake, rapid zoom, blur, flicker, strobing, distorted perspective, tilted boards, photorealism, 3D rendering, anime styling, horror, violence, speech, music, or sound effects.
```

#### O2-AI-005 — durasi generate 10 detik

**Gambar referensi yang harus dilampirkan:** `O2-AI-004.end.clean`  
**Screenshot yang disimpan setelah generate:** `O2-AI-005.pre-end.clean` dan `O2-AI-005.end.clean`

**Salin seluruh prompt ini ke AI Video Generator:**

```text
Create one 10-second 16:9 video clip for CADAS Kota Numeria in a crisp, bright 2D pixel-art adventure-game style. This is an environment-only cinematic insert; do not generate any characters.

SCENE ACTION: Continue from the exact prior end frame as the same doorway opens into the next archive corridor. Maintain the existing door geometry and light direction. Finish with a stable wide composition that can bridge into the next session.

REFERENCE IMAGE TO ATTACH: O2-AI-004.end.clean. Attach the exact accepted clean end-frame screenshot from the immediately preceding clip as the main reference. Begin from that composition and continue the same motion smoothly; do not reset the scene. Preserve camera direction, object positions, geometry, lighting, palette, and pixel scale.

VISUAL CONTINUITY: Preserve the exact environment geometry, object count, pixel scale, pixel density, palette, lighting direction, camera height, perspective, and ground plane of the supplied reference. Camera movement must be slow and stable. Keep a broad clean central overlay-safe area. Finish on a sharp, stable, clean composition suitable for extracting the next clip's reference frame.

OUTPUT: Exactly 10 seconds, 16:9, 2D pixel art, environment and props only, no generated audio. Do not add a fade, title card, transition, or end slate.

IMPORTANT RESTRICTIONS: Do not include any text, letters, numbers, equations, mathematical symbols, pseudo-writing, signs, labels, captions, subtitles, interface elements, logos, watermarks, readable codes, characters, faces, mascots, foxes, robots, extra or duplicated props, disappearing objects, altered architecture, pixel-scale drift, palette changes, reversed lighting direction, abrupt camera jumps, camera shake, rapid zoom, blur, flicker, strobing, distorted perspective, tilted boards, photorealism, 3D rendering, anime styling, horror, violence, speech, music, or sound effects.
```

### M01-C1-O3

#### O3-AI-001 — durasi generate 10 detik

**Gambar referensi yang harus dilampirkan:** `REF-G04M01-ANCHOR-O3`  
**Screenshot yang disimpan setelah generate:** `O3-AI-001.pre-end.clean` dan `O3-AI-001.end.clean`

**Salin seluruh prompt ini ke AI Video Generator:**

```text
Create one 10-second 16:9 video clip for CADAS Kota Numeria in a crisp, bright 2D pixel-art adventure-game style. This is an environment-only cinematic insert; do not generate any characters.

SCENE ACTION: Establish the locked archive gate and its two empty parcel lanes using the O3 master anchor. Show the gate centered and both lanes clearly visible in a bright, welcoming Numeria environment. Add only subtle ambient environmental light.

REFERENCE IMAGE TO ATTACH: REF-G04M01-ANCHOR-O3. Attach the approved scene/prop reference named below as the main visual reference. Match its layout and object geometry exactly; do not introduce new set elements.

VISUAL CONTINUITY: Preserve the exact environment geometry, object count, pixel scale, pixel density, palette, lighting direction, camera height, perspective, and ground plane of the supplied reference. Camera movement must be slow and stable. Keep a broad clean central overlay-safe area. Finish on a sharp, stable, clean composition suitable for extracting the next clip's reference frame.

OUTPUT: Exactly 10 seconds, 16:9, 2D pixel art, environment and props only, no generated audio. Do not add a fade, title card, transition, or end slate.

IMPORTANT RESTRICTIONS: Do not include any text, letters, numbers, equations, mathematical symbols, pseudo-writing, signs, labels, captions, subtitles, interface elements, logos, watermarks, readable codes, characters, faces, mascots, foxes, robots, extra or duplicated props, disappearing objects, altered architecture, pixel-scale drift, palette changes, reversed lighting direction, abrupt camera jumps, camera shake, rapid zoom, blur, flicker, strobing, distorted perspective, tilted boards, photorealism, 3D rendering, anime styling, horror, violence, speech, music, or sound effects.
```

#### O3-AI-002 — durasi generate 10 detik

**Gambar referensi yang harus dilampirkan:** `O3-AI-001.end.clean`  
**Screenshot yang disimpan setelah generate:** `O3-AI-002.pre-end.clean` dan `O3-AI-002.end.clean`

**Salin seluruh prompt ini ke AI Video Generator:**

```text
Create one 10-second 16:9 video clip for CADAS Kota Numeria in a crisp, bright 2D pixel-art adventure-game style. This is an environment-only cinematic insert; do not generate any characters.

SCENE ACTION: Continue the same gate shot from the exact accepted end frame. Two softly glowing, completely blank parcel silhouettes enter their respective lanes and settle gently. Keep the two-lane layout, gate proportions, and camera position unchanged.

REFERENCE IMAGE TO ATTACH: O3-AI-001.end.clean. Attach the exact accepted clean end-frame screenshot from the immediately preceding clip as the main reference. Begin from that composition and continue the same motion smoothly; do not reset the scene. Preserve camera direction, object positions, geometry, lighting, palette, and pixel scale.

VISUAL CONTINUITY: Preserve the exact environment geometry, object count, pixel scale, pixel density, palette, lighting direction, camera height, perspective, and ground plane of the supplied reference. Camera movement must be slow and stable. Keep a broad clean central overlay-safe area. Finish on a sharp, stable, clean composition suitable for extracting the next clip's reference frame.

OUTPUT: Exactly 10 seconds, 16:9, 2D pixel art, environment and props only, no generated audio. Do not add a fade, title card, transition, or end slate.

IMPORTANT RESTRICTIONS: Do not include any text, letters, numbers, equations, mathematical symbols, pseudo-writing, signs, labels, captions, subtitles, interface elements, logos, watermarks, readable codes, characters, faces, mascots, foxes, robots, extra or duplicated props, disappearing objects, altered architecture, pixel-scale drift, palette changes, reversed lighting direction, abrupt camera jumps, camera shake, rapid zoom, blur, flicker, strobing, distorted perspective, tilted boards, photorealism, 3D rendering, anime styling, horror, violence, speech, music, or sound effects.
```

#### O3-AI-003 — durasi generate 10 detik

**Gambar referensi yang harus dilampirkan:** `O3-AI-001.end.clean`  
**Screenshot yang disimpan setelah generate:** `O3-AI-003.pre-end.clean` dan `O3-AI-003.end.clean`

**Salin seluruh prompt ini ke AI Video Generator:**

```text
Create one 10-second 16:9 video clip for CADAS Kota Numeria in a crisp, bright 2D pixel-art adventure-game style. This is an environment-only cinematic insert; do not generate any characters.

SCENE ACTION: Revisit the same locked gate using the O3 anchor to preserve its exact geometry. The gate mechanism unlocks and begins to open slowly; warm light appears through the opening. Do not invent new architecture or objects.

REFERENCE IMAGE TO ATTACH: O3-AI-001.end.clean. Attach the approved O3 master anchor as the main scene identity reference. Reproduce the same gate geometry and the same two-lane layout; do not invent a new gate or location.

VISUAL CONTINUITY: Preserve the exact environment geometry, object count, pixel scale, pixel density, palette, lighting direction, camera height, perspective, and ground plane of the supplied reference. Camera movement must be slow and stable. Keep a broad clean central overlay-safe area. Finish on a sharp, stable, clean composition suitable for extracting the next clip's reference frame.

OUTPUT: Exactly 10 seconds, 16:9, 2D pixel art, environment and props only, no generated audio. Do not add a fade, title card, transition, or end slate.

IMPORTANT RESTRICTIONS: Do not include any text, letters, numbers, equations, mathematical symbols, pseudo-writing, signs, labels, captions, subtitles, interface elements, logos, watermarks, readable codes, characters, faces, mascots, foxes, robots, extra or duplicated props, disappearing objects, altered architecture, pixel-scale drift, palette changes, reversed lighting direction, abrupt camera jumps, camera shake, rapid zoom, blur, flicker, strobing, distorted perspective, tilted boards, photorealism, 3D rendering, anime styling, horror, violence, speech, music, or sound effects.
```

#### O3-AI-004 — durasi generate 10 detik

**Gambar referensi yang harus dilampirkan:** `O3-AI-003.end.clean`  
**Screenshot yang disimpan setelah generate:** `O3-AI-004.pre-end.clean` dan `O3-AI-004.end.clean`

**Salin seluruh prompt ini ke AI Video Generator:**

```text
Create one 10-second 16:9 video clip for CADAS Kota Numeria in a crisp, bright 2D pixel-art adventure-game style. This is an environment-only cinematic insert; do not generate any characters.

SCENE ACTION: Continue from the exact prior end frame as the gate completes its opening into a calm, bright route reveal. Use a slow, restrained camera movement only. Preserve the two lanes in the foreground and settle on a clean final frame.

REFERENCE IMAGE TO ATTACH: O3-AI-003.end.clean. Attach the exact accepted clean end-frame screenshot from the immediately preceding clip as the main reference. Begin from that composition and continue the same motion smoothly; do not reset the scene. Preserve camera direction, object positions, geometry, lighting, palette, and pixel scale.

VISUAL CONTINUITY: Preserve the exact environment geometry, object count, pixel scale, pixel density, palette, lighting direction, camera height, perspective, and ground plane of the supplied reference. Camera movement must be slow and stable. Keep a broad clean central overlay-safe area. Finish on a sharp, stable, clean composition suitable for extracting the next clip's reference frame.

OUTPUT: Exactly 10 seconds, 16:9, 2D pixel art, environment and props only, no generated audio. Do not add a fade, title card, transition, or end slate.

IMPORTANT RESTRICTIONS: Do not include any text, letters, numbers, equations, mathematical symbols, pseudo-writing, signs, labels, captions, subtitles, interface elements, logos, watermarks, readable codes, characters, faces, mascots, foxes, robots, extra or duplicated props, disappearing objects, altered architecture, pixel-scale drift, palette changes, reversed lighting direction, abrupt camera jumps, camera shake, rapid zoom, blur, flicker, strobing, distorted perspective, tilted boards, photorealism, 3D rendering, anime styling, horror, violence, speech, music, or sound effects.
```

---

## C. Urutan kerja paling sederhana

1. Buat gambar anchor O1, O2, dan O3 dari bagian A. Simpan hasilnya dengan nama ID yang sama.
2. Buat video O1-AI-001. Periksa hasilnya. Simpan video asli dan screenshot akhir yang bersih.
3. Lanjutkan klip berikutnya sesuai urutan bagian B. Saat prompt menyebut screenshot dari klip sebelumnya, lampirkan screenshot akhir yang sudah diperiksa.
4. Bila klip menghasilkan gambar kabur, berubah bentuk, muncul tulisan acak, atau komposisi tidak konsisten, ulangi generate klip itu. Jangan gunakan screenshot yang buruk sebagai referensi berikutnya.
5. Setelah semua video selesai, tambahkan suara Charon, musik, teks, angka, rumus matematika, dan animasi pembelajaran pada proses editing. Jangan meminta AI Video Generator membuat teks atau rumus.
6. Periksa hasil video O1, O2, dan O3 serta uji pemutaran di HTML siswa.

## D. Pembagian jumlah video

| Sesi | Durasi pelajaran | Jumlah generate AI | Durasi footage AI |
|---|---:|---:|---:|
| O1 | 6 menit | 6 klip | 60 detik |
| O2 | 5 menit | 5 klip | 50 detik |
| O3 | 6 menit | 4 klip | 40 detik |
| **Total** | **17 menit** | **15 klip** | **150 detik** |

Sisa 870 detik menggunakan animasi grafis dan HTML. Angka, tabel nilai tempat, rumus, garis bilangan, label, dan interaksi siswa dibuat saat editing/HTML, bukan oleh AI video.

## E. Status produksi

- 3 gambar anchor: **belum dibuat**.
- 15 video: **belum dibuat**.
- Prompt setiap gambar dan video: **sudah digabung menjadi satu prompt utuh yang siap copy-paste**.
- Karakter belum dimasukkan karena identitas visual karakter belum disahkan.

Dokumen ini adalah petunjuk eksekusi media, bukan bukti bahwa media sudah dihasilkan atau lolos QA.
