# G09R-M02 — Storyboard & Narration

**Package:** `production-package.json`  
**Style:** `2d_educational_explainer`  
**Target runtime:** 128 seconds  
**Status:** candidate production brief; source dossier remains CONTENT DRAFT, not student-release material.

| Order | Scene | Time | Instructional purpose | Narration (id-ID) |
|---:|---|---:|---|---|
| 1 | Hook | 12s | Context and question | Sebuah proyek kota memiliki biaya tetap dan biaya untuk setiap unit pekerjaan. Bagaimana kita menuliskan total biayanya dengan tepat? |
| 2 | Variable | 16s | Variable meaning | Misalkan x menyatakan banyak unit pekerjaan. Jika setiap unit membutuhkan biaya yang sama, biaya per unit dikalikan dengan x. Huruf x mewakili nilai yang belum kita tentukan. |
| 3 | Expression | 20s | Model fixed + variable cost | Jika biaya tetap proyek adalah dua puluh ribu rupiah dan biaya setiap unit lima ribu rupiah, total biaya dapat dimodelkan sebagai dua puluh ribu ditambah lima ribu kali x. Ini adalah ekspresi aljabar. |
| 4 | Distributive | 22s | Equivalent expression | Jika ada tiga paket pekerjaan yang masing-masing memuat biaya tetap dan biaya per unit, seluruh isi kurung dikalikan tiga. Tiga kali dua puluh ribu ditambah tiga kali lima ribu x menjadi enam puluh ribu ditambah lima belas ribu x. |
| 5 | Equality | 18s | Same operation on both sides | Persamaan menyatakan bahwa ruas kiri dan ruas kanan bernilai sama. Saat kita melakukan operasi untuk mencari x, operasi yang sama harus diterapkan pada kedua ruas agar kesetaraannya tetap terjaga. |
| 6 | Solve PLSV | 24s | Worked solution and check | Sekarang kita selesaikan persamaan empat x ditambah tiga sama dengan sembilan belas. Kurangi tiga pada kedua ruas sehingga empat x sama dengan enam belas. Kemudian bagi kedua ruas dengan empat. Kita memperoleh x sama dengan empat. Periksa kembali: empat kali empat ditambah tiga sama dengan sembilan belas, jadi hasilnya benar. |
| 7 | Recap | 16s | Retrieval and transfer | Ringkasnya, tentukan variabel, susun ekspresi dari informasi, sederhanakan dengan sifat distributif bila diperlukan, lalu selesaikan persamaan dengan operasi yang sama pada kedua ruas. Sekarang, coba kerjakan satu masalah biaya yang baru. |

## Exact overlays (render deterministically)

1. Scene 2: `x = banyak unit pekerjaan`
2. Scene 3: `Biaya tetap + biaya per unit × x`; `20.000 + 5.000x`
3. Scene 4: `3(20.000 + 5.000x) = 60.000 + 15.000x`
4. Scene 5: `Lakukan operasi yang sama pada kedua ruas`
5. Scene 6, sequentially:
   - `4x + 3 = 19`
   - `4x = 16`
   - `x = 4`
   - `Cek: 4(4) + 3 = 19`
6. Scene 7: `Variabel → Ekspresi → Sederhanakan → Selesaikan`; `Lanjutkan ke latihan interaktif`

## Production notes

- Durations are target scene durations, not measured final audio durations. Regenerate timing after TTS/audio generation and align actual narration.
- Keep the camera stable during algebra transformations. Avoid rapid zooms, tilted paper, perspective text, or placing formulas on photographed/tilted surfaces.
- Do not let the generator draw text or mathematical notation. Overlay text, equations, captions, and labels deterministically.
- Scene 4 must show the factor applying to every term, not only the first term.
- Scene 6 must animate the same operation on both sides and visibly verify the result.
- The generated video is only background/character/object motion. Add narration, exact text, captions, and equation animations in the deterministic composition stage.
