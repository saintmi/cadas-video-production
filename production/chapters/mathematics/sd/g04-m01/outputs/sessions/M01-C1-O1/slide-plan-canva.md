# SLIDE PLAN (Canva-ready) — M01-C1-O1 "Kode yang Salah Rak"

**Peran dokumen:** spesifikasi desain slide untuk produksi deck sesuai thematic concept Bagian 7 (art direction). Deck Canva dibuat dari spesifikasi ini; karena akses edit Canva tidak tersedia di jalur otomatis ini, deck dapat dibuat di Canva oleh desainer ATAU dirender deterministik via toolchain SVG/HTML yang diizinkan roadmap (Canva bersifat opsional — GOV-005/PROV-001). Jika Canva dipilih, terapkan peka-kanva checks (dimensi, mapping, provenance) pada VIDEO-FACTORY-QA.
**Format kanvas:** 1920×1080 (render 16:9) · **Palet:** latar terang #F5F8FF; panel putih #FFFFFF; teks utama #0B2C58; aksen kuning #FFD43B; aksen biru #124A82 (palet proyek M01; bukan deklarasi style ID). **Tipografi:** sans-serif tebal (Poppins/Inter); judul ≥64pt; teks layar ≥40pt; kontras AA.
**Logo CADAS:** dari `assets/branding/cadas-logo.png` (repo), pojok kanan-atas, tanpa distorsi, area aman ≥40px; jika file tidak tersedia, jangan menggambar ulang logo. **Reduced-motion:** setiap animasi punya versi statis.

| # | Slide | Elemen visual | Teks layar | Catatan aksesibilitas |
|---|---|---|---|---|
| 1 | Judul misi | Ilustrasi menara arsip terang; paket kode melayang | "Kode yang Salah Rak" · "Matematika · Kelas 4" | Judul 2–5 kata; subjudul konsep terbaca di ponsel |
| 2 | Briefing | Briefing ruang arsip tanpa karakter; tiga kartu misi; narator off-screen | "1) Baca kode · 2) Posisi digit · 3) Jaga nol" | Satu ide per kartu; label kata, bukan ikon saja |
| 3 | Rak nilai tempat | Empat rak untuk 0–9.999; posisi kelima Puluh Ribuan ditambahkan untuk 10.000 | Puluh Ribuan · Ribuan · Ratusan · Puluhan · Satuan | Tampilkan lima kontribusi: 1×10.000 + 0×1.000 + 0×100 + 0×10 + 0×1; label setiap kolom dengan kata dan nilai, bukan warna saja |
| 4 | Kode masuk | Digit 3-2-8-6 berpindah ke rak; sorot bergantian | 3.286 | Animasi ≤1,5s; versi statis tersedia |
| 5 | Baca kode | Kartu nilai: 3.000 / 200 / 80 / 6 menyatu | "tiga ribu dua ratus delapan puluh enam" | Kalimat baca tampil utuh |
| 6 | Nol penjaga | Kode 7.003; rak ratusan & puluhan menyala dengan nol | 7.003 = "tujuh ribu tiga" | Nol diberi sorot outline, bukan hanya warna |
| 7 | Tiga kembar | 703 · 7.300 · 7.003 berdampingan dengan panjang bar nilai berbeda | "nol menjaga posisi" | Bar nilai = visual penjelas, bukan dekorasi |
| 8 | Mesin penulis | Nama bilangan → rak → 1.025 lalu 8.070 | "seribu dua puluh lima" → 1.025 · "delapan ribu tujuh puluh" → 8.070 | Panah arah menulis kiri→kanan |
| 9 | Tiga posisi nol | Ringkasan 1.025 / 8.070 / 6.570; posisi nol ditandai kotak | "enam ribu lima ratus tujuh puluh" → 6.570 | Kotak penanda + kata "kosong" |
| 10 | Scanner jeda & penutup | Layar jeda prediksi 9.005; setelah jeda jawaban; lencana; pintu latihan | "Jeda: tulis cara membaca 9.005" → "sembilan ribu lima" · "Lencana Pembaca Kode" | Jeda dikendalikan pemutar (rekomendasi ≥45s); jawaban muncul saat narasi dilanjutkan, tanpa jeda tertanam di timeline |

**Checkpoint visual:** slide 10 = jeda prediksi (jawaban 9.005 dibacakan narator setelah jeda, sesuai naskah Segmen 5). Slide tanpa angka tugas mandiri/transfer. Slide 3 wajib memperlihatkan bahwa 10.000 memakai posisi puluh ribuan, sedangkan 3.286 memakai empat posisi di bawahnya.

## Audio/SRT synchronization review — received master (2026-12-29)

**Audio input:** `outputs/media/Operasi_Arsip_Rahasia_audio.mp3` (owner-uploaded master; MPEG Layer III, mono, 44.1 kHz, 192 kb/s; duration 435.748571 s / 07:15.749).  
**Companion SRT:** `outputs/media/operasi-arsip-rahasia-audio.transcript-automatic.srt` (TurboScribe automatic transcript, 189 cues; last cue ends 07:12.000).  
**SRT disposition:** `AUTOMATIC_TRANSCRIPT_ONLY — NOT FINAL CAPTIONS`.

The 18-slide PDF `Misi Kode Kota Numeria.pdf` reviewed by the owner is a separate, combined presentation candidate. It is not the canonical O1 slide plan; do not derive an exact O1 6:00 timing by proportionally scaling the 07:15.749 combined audio. The received audio moves from O1-style reading/place-value into O2-style decomposition (2.150, 4.052) and O3-style comparison/estimation (4.582 vs 4.528, 4.860, 3.860). Preserve this as a separate combined-video candidate unless the owner explicitly makes it the canonical merged video.

Before final captions:
- Remove TurboScribe branding/boilerplate from subtitle cues.
- Correct clear spelling/segmentation errors only after listening to the exact audio span; examples flagged in automatic transcript include “osong”, “berilihannya”, “takta”, “puluhribuan”, “lock off”, and split compounds/phrases.
- Keep timestamps monotonic and non-overlapping; split/merge cues at natural speech boundaries, not mid-phrase or mid-number.
- Apply Indonesian thousands separators consistently in subtitle text: 3.286, 7.003, 10.000, 6.004, 2.150, 4.052, 4.582, 4.528, 4.860, 3.860.
- Do not silently rewrite the spoken wording to match the canonical script. A caption must represent the audio actually heard; academic corrections belong in a separately authored overlay/narration revision.
- Validate each cue against audio by listening or forced alignment, then inspect video timing. A cue ending at 07:12 does not prove that the final speech ends there; the audio master continues to 07:15.749.
- Check the five-place 10.000 model: the audio says the fifth position and four zeroes but does not narrate the explicit digit×place contributions. Supply the exact deterministic overlay from `raw-materials.md`.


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

**Session lock:** O1 is a separate canonical session sequence. Do not import examples, answers, narration, or slides from another session or the combined audio/PDF candidate.