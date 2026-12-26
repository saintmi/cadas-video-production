# SLIDE PLAN (Canva-ready) — M01-C1-O1 "Kode yang Salah Rak"

**Peran dokumen:** spesifikasi desain slide untuk produksi deck sesuai thematic concept Bagian 7 (art direction). Deck Canva dibuat dari spesifikasi ini; karena akses edit Canva tidak tersedia di jalur otomatis ini, deck dapat dibuat di Canva oleh desainer ATAU dirender deterministik via toolchain SVG/HTML yang diizinkan roadmap (Canva bersifat opsional — GOV-005/PROV-001). Jika Canva dipilih, terapkan peka-kanva checks (dimensi, mapping, provenance) pada VIDEO-FACTORY-QA.
**Format kanvas:** 1920×1080 (render 16:9) · **Palet:** latar terang #F5F8FF; panel putih #FFFFFF; teks utama #0B2C58; aksen kuning #FFD43B; aksen biru #124A82 (keluarga preset resmi "adventure-quest"). **Tipografi:** sans-serif tebal (Poppins/Inter); judul ≥64pt; teks layar ≥40pt; kontras AA.
**Logo CADAS:** dari `assets/branding/cadas-logo.png` (repo), pojok kanan-atas, tanpa distorsi, area aman ≥40px. **Reduced-motion:** setiap animasi punya versi statis.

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
