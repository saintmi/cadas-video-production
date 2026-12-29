# SLIDE PLAN (Canva-ready) — M01-C1-O3 "Gerbang Duel Kode: Banding, Urut, Perkirakan"

**Peran dokumen:** spesifikasi desain slide untuk produksi deck sesuai thematic concept Bagian 7. Deck dibuat di Canva dari spesifikasi ini atau dirender deterministik via toolchain SVG/HTML (Canva opsional per GOV-005/PROV-001).
**Format kanvas:** 1920×1080 · **Palet & tipografi & logo:** identik dengan `../M01-C1-O1/slide-plan-canva.md` (konsistensi mini-franchise M01).

| # | Slide | Elemen visual | Teks layar | Catatan aksesibilitas |
|---|---|---|---|---|
| 1 | Gerbang terkunci | Dua kode berhadapan seperti duel; judul misi 3 | "Misi 3: Gerbang Duel Kode" · "Banding · Urut · Perkirakan" | Judul tematik + label mapel/kelas |
| 2 | Duel pertama | 4.582 vs 4.528 disusun ke rak sejajar | 4.582 · 4.528 | Kolom selaras; label rak kata |
| 3 | Berhenti di perbedaan | Sorot kolom: ribuan sama → ratusan sama → puluhan 8>2 | 4.582 > 4.528 · "berhenti di posisi pertama yang berbeda" | Tanda panah berhenti di kolom puluhan |
| 4 | Duel jebakan | 7.406 vs 7.409; sorot naik ke satuan; peringatan miskonsepsi | 7.406 < 7.409 · "jika sama sampai puluhan, periksa satuan" | Peringatan miskonsepsi berupa kotak teks |
| 5 | Kelompok ribuan | Empat kode dikelompokkan: awalan 3 dan awalan 4 | 4.905 · 3.590 · 4.509 · 3.950 | Dua kelompok diberi bingkai berbeda + label |
| 6 | Urutan final | Pengurutan bertahap; hasil akhir | 3.590 < 3.950 < 4.509 < 4.905 | Tanda < besar; urutan dibaca kiri→kanan |
| 7 | Papan muatan | Papan petunjuk gudang; garis bilangan 4.800–5.000 dengan titik 4.860 | 4.860 paket · "perkiraan ke ratusan terdekat" | Garis bilangan berlabel tick 4.800/4.900/5.000 |
| 8 | Jarak terdekat | Busur jarak 60 (ke 4.800) vs 40 (ke 4.900); label estimasi kontekstual CADAS | 4.860 → 4.900 · "jarak ke 4.800 = 60; ke 4.900 = 40" | Label guardrail: "estimasi kontekstual CADAS" |
| 9 | Scanner jeda | Jeda prediksi 5.308 vs 5.380; setelah jeda sorot puluhan | "Jeda: mana lebih besar?" → 5.308 < 5.380 | Jeda dikendalikan pemutar (rekomendasi ≥35s); jawaban muncul saat narasi dilanjutkan |
| 10 | Penutup | Gerbang terbuka; lencana Pengurut Arsip + Perakit Bilangan; pintu latihan | "Gerbang terbuka" · "Lanjutkan ke sesi latihan" | Dua lencana dengan nama terbaca |

**Checkpoint visual:** slide 9 = jeda prediksi (5.308 vs 5.380). Slide tanpa 3.905 / 3.509 / 2.604 / 2.640 / 2.046 / 3.480.

## Historical combined PDF note — non-authoritative

The combined 18-slide PDF is not a source for this O3 slide plan and is not to be edited, repaired, or used as a generation base. The O3 slides above are generated fresh from this canonical session specification. Any PDF observations are historical context only; they do not create slide-edit instructions.


## Standalone slide-generation contract — mandatory for this session

The slide row above is the exact content specification. This document is the complete session-specific visual contract; do not require the operator to look up another session plan to render a slide. For every slide, combine its row with the following constraints in one copy-paste prompt block.

- Create a brand-new 1920×1080, 16:9 slide. Do not edit, trace, patch, or use any previous PDF, screenshot, or Canva page as the starting canvas.
- Render background art only. Do not generate readable text, numbers, equations, symbols, labels, logos, captions, UI or pseudo-writing. Add all exact text/math afterward as editable deterministic overlays.
- Preserve every exact string in the slide row, including Indonesian wording, thousands separators, zeros, operators and inequality signs. Verify strings character-for-character and recompute every mathematical statement independently.
- Use flat, frontal instructional panels; one focal point; no perspective distortion of math. Keep essential content inside a 5% safe inset. Title ≥64pt; required body text ≥40pt; WCAG AA contrast. If content does not fit, split/recompose—never shrink required text.
- Use the O1 palette/type/logo contract: #F5F8FF background, #FFFFFF panels, #0B2C58 primary text, #FFD43B yellow accent, #124A82 blue accent; bold Poppins/Inter; CADAS logo only from the verified repository asset, undistorted with ≥40px clear space. If unavailable, omit and flag BRAND_ASSET_BLOCKED.
- No characters/mascots for G04-M01. Keep the approved environment-only 2D pixel-art Numeria language; stable pixel scale, clean silhouettes, uncluttered overlay region.
- Include the exact narration sentence mapping and measured audio timecode in the prompt record. If final audio/timecode is not available, mark BLOCKED—FINAL AUDIO REQUIRED; do not invent timestamps or claim synchronization.
- A slide passes only when its exact text/math, visual semantics, layout, source alignment and measured narration timing all pass. A prompt or storyboard alone is NOT render acceptance.

**Session lock:** O3 is a separate canonical session sequence. Do not import examples, answers, narration, or slides from another session or the combined audio/PDF candidate.