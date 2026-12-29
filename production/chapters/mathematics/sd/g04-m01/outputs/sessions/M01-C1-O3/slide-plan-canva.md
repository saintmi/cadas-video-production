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

## Canva deck audit — 18-slide combined candidate (2026-12-29)

**Visual source inspected:** `Misi Kode Kota Numeria.pdf`, 18 pages, 16:9 slide deck. This is not an edit of the Canva source; only the supplied PDF export was reviewed. The active repository contains three separate session slide plans (O1/O2/O3); the PDF is a combined candidate and must not silently replace those plans.

### Mandatory corrections before Canva export is approved

| PDF slide | Finding | Required correction |
|---:|---|---|
| 1 | Two child characters and animal mascot visible; no Character Bible reference is recorded for this specific deck. | Remove all characters/mascots; use only the environment and props until identity references are verified and explicitly unlocked. |
| 3 | English title “Archive Tower” is mixed with Indonesian instructional copy. | Use Indonesian naming consistently: “Menara Arsip” or “Masuk ke Menara Arsip”. |
| 12 | Five place-value columns correctly show 1 0 0 0 0, but no explicit place-value contributions are displayed. | Add the deterministic five-term decomposition: 10.000 = 1×10.000 + 0×1.000 + 0×100 + 0×10 + 0×1, with labels for all five columns. |
| 13 | Shows 4=4, 5=5, 8>2, then also 2<8 in the units column. | Remove the units comparison entirely; it contradicts the instruction to stop at the first differing position. Highlight tens as the decisive first differing place. |
| 14 | Shows the ascending order 3.286 < 4.052 < 4.528 < 4.582 < 6.004, but this exact sequence is not in the combined audio transcript segment. | Treat as a separate slide example only when supported by an approved source/narration; otherwise remove or add matching narration without disclosing assessment keys. |
| 15 | 3.860 line compares 3.800 and 3.900; distances 60/40 and result 3.900 are correct. | Keep. Label it “estimasi kontekstual CADAS”; do not state that rounding to hundreds is a formal standalone CP mastery target. |
| 16 | Displays “Uji Ketelitian” as a generic instruction and includes an unverified fox-like mascot. | Remove mascot; replace vague instruction with one known comparison challenge, without displaying the answer before the pause: “Mengapa 4.582 lebih besar daripada 4.528? Temukan posisi pertama yang berbeda.” |
| 17 | “Dua jalur paket siap digunakan!” implies an operational unlock/feature beyond the actual learning evidence. | Use a story-only success visual; do not make a claim about app functionality or release state. |
| 18 | Summary is broadly aligned to the chapter topics. | Retain, but avoid claiming mastery/release; make summary wording age-appropriate and consistent with the audio. |

### Cross-slide design/production guardrails

- Retain bright, warm Numeria environment art, but exact math remains deterministic editable overlay, never AI-generated lettering.
- Remove characters from all slides in this deck until approved Character Bible references are attached.
- Maintain one Indonesian language register and Indonesian number notation.
- Ensure no critical text lies over high-detail backgrounds; keep contrast, margins and font size legible at 1920×1080 and mobile preview.
- Avoid introducing new examples that are absent from the audio/source for this combined deck.
- A slide-plan text QA is not Canva project inspection: actual editable Canva elements, animations, fonts, safe areas, export settings and final PDF must be checked after edits.
