# STORYBOARD — M01-C1-O2 "Nilai di Balik Digit" (target 5 menit)

**Kontrak:** pemetaan slide ↔ narasi ↔ waktu target untuk render video dan QA sinkronisasi. Angka hanya dari raw materials kanonis. Durasi final mengikuti audio Charon terukur (PENDING).
**Art direction:** sama dengan O1 (ruang kendali arsip hangat, latar terang, rak empat tingkat berlabel kata + simbol).

| Segmen | Slide | Waktu target | Visual inti | Narasi (segmen) | Teks layar / angka kanonik |
|---|---|---|---|---|---|
| 1 | 1 | 0:00–0:40 | Gerbang arsip; lencana O1 menyala; narator off-screen membuka misi; retrieval 7.003 di scanner | S1 semua | 7.003 = "tujuh ribu tiga" (retrieval) |
| 2 | 2 | 0:40–1:10 | Paket misteri 2.150 masuk rak empat tingkat | S2 kalimat 1 | 2.150 |
| 2 | 3 | 1:10–1:40 | Setiap digit mengeluarkan kartu nilai; kartu berlabel nilai tempat | S2 kalimat 2–3 | 2.000 + 100 + 50 + 0 |
| 2 | 4 | 1:40–2:10 | Digit 5 disorot; tiga alternatif rak (puluhan 50 / ratusan 500 / satuan 5); mikro-latihan | S2 kalimat 4–6 | "digit 5 di puluhan = 50" |
| 3 | 5 | 2:10–2:35 | Mesin bongkar-pasang: 6.849 → empat kartu nilai | S3 kalimat 1–2 | 6.849 = 6.000 + 800 + 40 + 9 |
| 3 | 6 | 2:35–2:55 | Kontras kartu digit vs kartu nilai (27 vs 6.849) | S3 kalimat 3–4 | "kartu nilai ≠ angka digit" |
| 4 | 7 | 2:55–3:20 | Tiga kartu nilai (7.000, 300, 4) masuk rak; rak puluhan kosong menyala | S4 kalimat 1–3 | 7.000 + 300 + 4 |
| 4 | 8 | 3:20–3:50 | Kode 7.304 terbentuk; lanjutkan ke tabel lima posisi 10.000; tunjukkan kolom Puluh Ribuan, Ribuan, Ratusan, Puluhan, Satuan dan kontribusi 1×10.000 + 0×1.000 + 0×100 + 0×10 + 0×1 | S4 kalimat 4–5 | 7.304 |
| 5 | 9 | 3:50–4:35 | Scanner jeda prediksi 4.062; setelah jeda digit 6 disorot di puluhan | S5 semua | "Jeda: berapa nilai digit 6 pada 4.062?" → 60 |
| 6 | 9 | 4:35–5:00 | Lencana Ahli Posisi; pintu ke latihan CADAS | S6 semua | "Lencana Ahli Posisi" · "Lanjutkan ke sesi latihan" |

**Invariant sinkronisasi:**
- 9 slide; rentang waktu kontigu dari 0:00, total 5:00 sesuai alokasi kanonis O2.
- Angka layar: 7.003 (retrieval), 2.150 (worked example kanonis), 6.849, 7.304, 10.000 (batas lima posisi), 4.062 — semua dari raw materials.
- Angka tugas HTML D02 (4.052), latihan mandiri (2.083), transfer (5.040), dan butir draft 8.206 TIDAK tampil.
- Slide 9 dipakai bersama segmen 5–6 (scanner → penutup).


## AI clip cut list — 10-second generation standard (v0.3.0)

| Clip ID | Timeline | Visual mode | Start reference / continuity |
|---|---|---|---|
| O2-AI-001 | 0:00–0:10 | AI environment video: return to archive scanner | O1-AI-006.end.clean + REF-G04M01-ANCHOR-O2 |
| O2-AI-002 | 0:10–0:20 | AI environment video: continue scanner light sweep | O2-AI-001.end.clean |
| O2-AI-003 | 2:10–2:20 | AI environment video: blank value tiles move into trays | REF-G04M01-PROP-PLACE-VALUE-MACHINE |
| O2-AI-004 | 4:35–4:45 | AI environment video: abstract achievement light | REF-G04M01-ENV-02 |
| O2-AI-005 | 4:45–4:55 | AI environment video: continue as door opens | O2-AI-004.end.clean |

All other O2 intervals use deterministic motion graphics, still/keyframe compositions, or HTML. Digit/value cards, decomposition, composition, the exact five-place 10.000 formula, and pause/reveal are deterministic. Capture clean end and pre-end frames for every accepted AI clip.
