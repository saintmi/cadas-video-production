# SLIDE PLAN (Canva-ready) — M01-C1-O2 "Nilai di Balik Digit"

**Peran dokumen:** spesifikasi desain slide untuk produksi deck sesuai thematic concept Bagian 7. Deck dibuat di Canva dari spesifikasi ini atau dirender deterministik via toolchain SVG/HTML (Canva opsional per GOV-005/PROV-001).
**Format kanvas:** 1920×1080 · **Palet & tipografi & logo:** identik dengan `../M01-C1-O1/slide-plan-canva.md` (konsistensi mini-franchise M01).

| # | Slide | Elemen visual | Teks layar | Catatan aksesibilitas |
|---|---|---|---|---|
| 1 | Retrieval & misi | Lencana O1 menyala; scanner retrieval; judul misi 2 | Retrieval 7.003 · "Misi 2: Nilai di Balik Digit" | Retrieval singkat, bukan tes berat |
| 2 | Paket misteri | Kode 2.150 masuk rak empat tingkat | 2.150 | Digit disorot berurutan |
| 3 | Kartu nilai | Empat kartu keluar dari rak: 2.000 / 100 / 50 / 0 | 2.150 = 2.000 + 100 + 50 + 0 | Kartu berlabel nilai, bukan digit |
| 4 | Satu digit tiga nilai | Digit 5 di tiga rak alternatif: puluhan 50 · ratusan 500 · satuan 5 | "digit 5 di puluhan = 50" | Tiga panel sejajar + label kata |
| 5 | Mesin bongkar | 6.849 → kartu 6.000 / 800 / 40 / 9 | 6.849 = 6.000 + 800 + 40 + 9 | Anak panah masuk-keluar mesin |
| 6 | Kartu nilai ≠ digit | Kontras: kartu digit "6-8-4-9" (total 27) vs kartu nilai (total 6.849) | "kartu nilai menyimpan nilai tempat" | Perbandingan dua kolom berlabel |
| 7 | Merakit | Kartu 7.000 / 300 / 4 masuk rak; rak puluhan kosong menyala | 7.000 + 300 + 4 | Nol penjaga diberi sorot outline |
| 8 | Kode jadi dan batas 10.000 | Kode 7.304 terbentuk; kemudian tampilkan lima kolom untuk 10.000 | 7.304; 10.000 = 1×10.000 + 0×1.000 + 0×100 + 0×10 + 0×1 | Lima label posisi terbaca; formula ditata datar dan tidak diperkecil |
| 9 | Scanner jeda & penutup | Jeda prediksi nilai digit 6 pada 4.062; jawaban; lencana Ahli Posisi; pintu latihan | "Jeda: berapa nilai digit 6 pada 4.062?" → 60 · "Lencana Ahli Posisi" | Jeda dikendalikan pemutar (rekomendasi ≥40s); jawaban muncul saat narasi dilanjutkan |

**Checkpoint visual:** slide 9 = jeda prediksi (4.062, digit 6 → 60 setelah jeda). Slide tanpa 4.052 / 2.083 / 5.040 / 8.206.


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

**Session lock:** O2 is a separate canonical session sequence. Do not import examples, answers, narration, or slides from another session or the combined audio/PDF candidate.