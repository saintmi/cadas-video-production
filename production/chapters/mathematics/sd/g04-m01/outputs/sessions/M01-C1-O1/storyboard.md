# STORYBOARD — M01-C1-O1 "Kode yang Salah Rak" (target 6 menit)

**Kontrak:** pemetaan slide ↔ narasi ↔ waktu target untuk render video dan QA sinkronisasi. Angka hanya dari raw materials kanonis. Durasi final mengikuti audio Charon terukur (PENDING); angka di bawah adalah target produksi.
**Art direction (thematic-concept.md Bagian 7):** ruang kendali arsip futuristik hangat, latar terang, kontras tinggi, satu fokus visual per layar, label kata + simbol (bukan warna saja), reduced-motion = transisi statis. Batas 10.000 harus terlihat sebagai posisi puluh ribuan tambahan, bukan empat digit.

| Segmen | Slide | Waktu target | Visual inti | Narasi (segmen) | Teks layar / angka kanonik |
|---|---|---|---|---|---|
| 1 | 1 | 0:00–0:25 | Establishing menara arsip Numeria; paket kode; judul misi | S1 kalimat 1 | "Kode yang Salah Rak" |
| 1 | 2 | 0:25–0:50 | narator off-screen membuka misi; tiga butir misi sebagai teks | S1 kalimat 2–3 | "1) Baca kode 2) Posisi digit 3) Jaga nol" |
| 2 | 3 | 0:50–1:10 | Empat posisi untuk 0–9.999; posisi Puluh Ribuan ditunjukkan khusus pada 10.000 | S2 kalimat 1–2 | Puluh Ribuan · Ribuan · Ratusan · Puluhan · Satuan (kasus 10.000); tampilkan 10.000 = 1×10.000 + 0×1.000 + 0×100 + 0×10 + 0×1 |
| 2 | 4 | 1:10–1:40 | Kode 3.286 masuk rak; digit disorot berurutan | S2 kalimat 2–3 | 3.286 |
| 2 | 5 | 1:40–2:00 | Kartu nilai menyatu; lencana Pembaca Kode menyala | S2 kalimat 4–5 | "tiga ribu dua ratus delapan puluh enam" |
| 3 | 6 | 2:00–2:45 | Kode 7.003; mesin menolak bacaan salah; rak dengan nol menyala | S3 kalimat 1–3 | 7.003 = "tujuh ribu tiga" |
| 3 | 7 | 2:45–3:20 | Tiga kode kembar 703 / 7.300 / 7.003 berdampingan | S3 kalimat 4–5 | 703 · 7.300 · 7.003 |
| 4 | 8 | 3:20–4:00 | Mesin penulis: nama → rak → 1.025, lalu 8.070 | S4 kalimat 1–3 | "seribu dua puluh lima" → 1.025 · "delapan ribu tujuh puluh" → 8.070 |
| 4 | 9 | 4:00–4:30 | Contoh 6.570; tiga posisi nol dirangkum | S4 kalimat 4–6 | "enam ribu lima ratus tujuh puluh" → 6.570 |
| 5 | 10 | 4:30–5:25 | Scanner jeda prediksi 9.005; setelah jeda jawaban + tiga umpan balik salah | S5 semua | "Jeda: tulis cara membaca 9.005" → "sembilan ribu lima" |
| 6 | 10 | 5:25–6:00 | Lencana Pembaca Kode; pintu ke latihan CADAS | S6 semua | "Lencana Pembaca Kode" · "Lanjutkan ke sesi latihan" |

**Invariant sinkronisasi:**
- 10 slide; slide 3 wajib memvisualisasikan batas 10.000 dengan posisi puluh ribuan tambahan dan lima kontribusi digit × nilai tempat; setiap segmen narasi terikat ke slide eksplisit; slide 10 dipakai bersama segmen 5–6 (scanner → penutup) dengan transisi visual dalam slide yang sama.
- Rentang waktu kontigu dari 0:00 dan totalnya 6:00 sesuai alokasi kanonis O1.
- Semua angka layar berasal dari raw materials Bagian 2A + contoh kerja tambahan; tidak ada angka tugas mandiri (6.080) atau transfer (8.006).
- Aksesibilitas: semua teks penting tampil sebagai teks (bukan audio saja); jeda prediksi memberi waktu tulis; reduced-motion menampilkan transisi statis.


## AI clip cut list — 10-second generation standard (v0.3.0)

| Clip ID | Timeline | Visual mode | Start reference / continuity |
|---|---|---|---|
| O1-AI-001 | 0:00–0:10 | AI environment video: archive tower establishing | REF-G04M01-ANCHOR-O1 |
| O1-AI-002 | 0:10–0:20 | AI environment video: continue camera drift to entrance | O1-AI-001.end.clean |
| O1-AI-003 | 2:00–2:10 | AI environment video: scanner wakes; blank parcel only | REF-G04M01-PROP-SCANNER |
| O1-AI-004 | 4:00–4:10 | AI environment video: parcel conveyor/shelf mechanism | REF-G04M01-ENV-02 |
| O1-AI-005 | 5:25–5:35 | AI environment video: abstract badge light activates | REF-G04M01-ENV-02 |
| O1-AI-006 | 5:35–5:45 | AI environment video: door opens; continue prior action | O1-AI-005.end.clean |

All other O1 intervals use deterministic motion graphics, still/keyframe compositions, or HTML. The number/place-value shelves, all number overlays, the five-place 10.000 formula, and pause/reveal are never AI-generated. Capture clean end and pre-end frames for every accepted AI clip.
