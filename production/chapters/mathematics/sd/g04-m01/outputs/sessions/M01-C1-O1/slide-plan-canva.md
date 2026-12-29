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


## Prompt siap salin per slide — O1

Setiap blok di bawah berdiri sendiri dan dapat langsung disalin ke Canva. Teks, angka, tabel dan rumus diminta sebagai elemen native editable; ilustrasi latar tidak boleh menghasilkan tulisan. Jangan menggabungkan dua blok menjadi satu prompt.

### SLIDE 01 — Judul misi
```text
Buat SATU slide Canva baru yang sepenuhnya editable, 1920×1080, rasio 16:9, untuk pembuka pelajaran Matematika Kelas 4 SD bertema Kota Numeria. Visual utama: menara arsip fantasi yang cerah, megah tetapi ramah anak, dengan paket-paket kode kosong tersusun rapi dan beberapa paket melayang sebagai aksen; gaya ilustrasi 2D pixel-art side-scrolling adventure, pixel cluster tajam dan konsisten, perspektif samping, palet cerah. Tidak boleh ada manusia, anak, hewan, maskot, rubah, robot, atau karakter apa pun. Komposisi: menara di sisi kanan-tengah, ruang kosong bersih di kiri untuk teks. Gunakan latar #F5F8FF, panel putih, teks utama #0B2C58, aksen #FFD43B dan #124A82. Tambahkan judul editable persis “Kode yang Salah Rak” dan subjudul editable persis “Matematika · Kelas 4”. Judul Poppins/Inter Bold minimal 64 pt, subjudul minimal 40 pt, kontras AA, seluruh teks dalam safe area 5% dari tepi. Gunakan logo CADAS hanya bila file logo asli disertakan sebagai asset; jangan menggambar ulang logo. Tidak ada teks, angka, simbol, logo, pseudo-writing, watermark, atau UI di dalam ilustrasi background. Jangan tambahkan teks lain. Hasil harus terlihat sebagai slide pembuka pendidikan premium, bersih, terang dan mudah dibaca dari layar ponsel.
```

### SLIDE 02 — Briefing misi
```text
Buat SATU slide Canva baru yang editable, 1920×1080, 16:9. Tema visual Kota Numeria dalam gaya 2D pixel-art side-scrolling adventure yang cerah, rapi, pixel cluster konsisten. Tampilkan ruang kontrol arsip tanpa karakter: tiga slot paket kosong berjajar, scanner sederhana menyala, panel misi datar menghadap depan. Tidak boleh ada manusia, anak, hewan, maskot, rubah, robot, atau karakter. Gunakan tiga kartu misi sejajar, hierarki jelas, maksimal tiga kelompok informasi. Masukkan teks editable persis: judul “Misi Hari Ini”; kartu 1 “1. Baca kode”; kartu 2 “2. Posisi digit”; kartu 3 “3. Jaga nol”. Jangan menambahkan instruksi lain atau angka selain nomor kartu tersebut. Latar #F5F8FF, panel #FFFFFF, teks #0B2C58, aksen #FFD43B dan #124A82. Font Poppins/Inter Bold, judul minimal 64 pt, teks kartu minimal 40 pt, kontras AA, safe inset 5%. Semua tulisan harus native editable Canva text, bukan bagian dari gambar AI. Tidak ada pseudo-text atau angka dekoratif di background. Desain lapang, flat, mudah dibaca, satu pesan per kartu.
```

### SLIDE 03 — Rak nilai tempat dan batas 10.000
```text
Buat SATU slide Canva pendidikan yang sepenuhnya editable, 1920×1080, 16:9. Visualkan empat rak nilai tempat sejajar untuk bilangan 0 sampai 9.999, lalu tampilkan satu rak tambahan di sebelah kiri khusus saat contoh 10.000 muncul. Gunakan diagram datar frontal tanpa perspektif miring. Kolom wajib dari kiri ke kanan: “Puluh Ribuan”, “Ribuan”, “Ratusan”, “Puluhan”, “Satuan”. Pada baris 10.000, digit wajib tepat: 1 | 0 | 0 | 0 | 0. Beri highlight pada kolom Puluh Ribuan dan jelaskan bahwa bilangan sampai 9.999 hanya memakai empat posisi kanan. Tampilkan rumus editable persis satu baris: “10.000 = 1 × 10.000 + 0 × 1.000 + 0 × 100 + 0 × 10 + 0 × 1”. Jangan menghilangkan perkalian atau satu pun angka nol. Jangan tampilkan 10.000 sebagai bilangan empat digit dan jangan membuat kolom kelima berisi nol di depan contoh empat digit. Gaya 2D pixel-art Numeria hanya sebagai bingkai dekoratif ringan; diagram matematika harus bersih, datar, dan lebih dominan daripada dekorasi. Latar #F5F8FF, panel putih, teks #0B2C58, aksen #FFD43B/#124A82; judul minimal 64 pt, label/rumus minimal 40 pt; bila rumus tidak muat, gunakan dua baris tanpa mengecilkan font. Safe inset 5%, kontras AA. Semua teks/angka native editable Canva, bukan hasil gambar AI. Tidak ada karakter, logo rekaan, pseudo-writing, angka acak, atau ornamen yang menyerupai kolom tambahan.
```

### SLIDE 04 — Menyusun kode 3.286
```text
Buat SATU slide Canva baru yang editable, 1920×1080, 16:9. Tampilkan empat rak nilai tempat sejajar dan empat kartu digit yang masuk ke rak dari kiri ke kanan. Nilai yang harus terlihat tepat adalah “3.286”; susunan digit per kolom: Ribuan = 3, Ratusan = 2, Puluhan = 8, Satuan = 6. Gunakan empat kolom saja; jangan tampilkan Puluh Ribuan untuk 3.286 dan jangan menambah nol di depan. Beri sorotan satu per satu pada digit 3, 2, 8, 6, tetapi posisi akhir harus selalu tetap sejajar. Tambahkan label editable “Ribuan”, “Ratusan”, “Puluhan”, “Satuan” dan angka besar “3.286”. Gaya 2D pixel-art side-scrolling adventure Kota Numeria hanya pada rak/lingkungan; panel matematika flat frontal, tanpa perspektif atau kemiringan. Warna: latar #F5F8FF, panel #FFFFFF, teks #0B2C58, aksen #FFD43B dan #124A82. Teks native editable Canva, Poppins/Inter Bold, angka minimal 56 pt, label minimal 40 pt, safe inset 5%, kontras AA. Tidak ada karakter, gambar teks AI, angka tambahan, watermark, UI atau pseudo-writing. Jangan tampilkan hasil dekomposisi di slide ini.
```

### SLIDE 05 — Membaca 3.286
```text
Buat SATU slide Canva baru yang editable, 1920×1080, 16:9. Fokus pada penjelasan nilai setiap digit untuk bilangan “3.286”. Tampilkan empat kartu nilai dalam satu baris sejajar dari kiri ke kanan dengan teks editable persis “3.000”, “200”, “80”, “6”, lalu panah visual sederhana menggabungkan empat kartu menjadi satu kartu hasil “3.286”. Tampilkan kalimat baca editable persis “tiga ribu dua ratus delapan puluh enam”. Pastikan urutannya ribuan, ratusan, puluhan, satuan dan jumlahnya tepat 3.000 + 200 + 80 + 6 = 3.286. Jangan menampilkan operasi atau contoh lain. Gaya 2D pixel-art Numeria menjadi aksen latar saja; kartu matematika putih bersih, flat frontal, tidak miring. Latar #F5F8FF, panel #FFFFFF, teks #0B2C58, aksen #FFD43B/#124A82. Font Poppins/Inter Bold, angka dan kalimat wajib minimal 40 pt, judul minimal 64 pt, safe inset 5%, kontras AA. Semua tulisan dan angka native editable Canva dan harus sama persis dengan string di atas. Tidak ada AI-generated lettering, pseudo-text, karakter, watermark, atau angka dekoratif.
```

### SLIDE 06 — Nol menjaga posisi pada 7.003
```text
Buat SATU slide Canva baru yang editable, 1920×1080, 16:9. Tampilkan empat kolom nilai tempat untuk angka “7.003”: Ribuan = 7; Ratusan = 0; Puluhan = 0; Satuan = 3. Angka utama wajib persis “7.003” dan cara bacanya wajib persis “tujuh ribu tiga”. Sorot dua digit nol pada kolom Ratusan dan Puluhan dengan outline yang jelas, bukan warna saja. Jangan mengucapkan atau menulis “tujuh ribu nol nol tiga” sebagai cara baca benar. Tampilkan keterangan editable “Nol menjaga posisi” dan “Dua nol tetap ditulis, tetapi tidak diucapkan.” Diagram datar frontal; empat kolom sejajar dan nol tidak boleh hilang, bergeser, atau tertukar. Gaya 2D pixel-art Kota Numeria hanya sebagai bingkai lingkungan yang ringan, tanpa karakter. Palet #F5F8FF, #FFFFFF, #0B2C58, #FFD43B, #124A82. Poppins/Inter Bold; judul minimal 64 pt dan isi minimal 40 pt; safe inset 5%, kontras AA. Semua teks/angka native editable Canva. Tidak ada tulisan dari gambar AI, karakter, angka acak, watermark, atau dekorasi yang dapat disalahartikan sebagai jumlah.
```

### SLIDE 07 — Tiga kode yang mirip
```text
Buat SATU slide Canva baru yang editable, 1920×1080, 16:9. Buat tiga tabel nilai tempat frontal yang sejajar, masing-masing dengan kolom Ribuan, Ratusan, Puluhan, Satuan. Baris pertama untuk “703”: kolom Ribuan harus kosong (jangan tulis nol di depan), lalu 7 | 0 | 3 pada Ratusan, Puluhan, Satuan. Baris kedua untuk “7.300”: 7 | 3 | 0 | 0. Baris ketiga untuk “7.003”: 7 | 0 | 0 | 3. Angka utama pada setiap baris harus persis “703”, “7.300”, “7.003”. Label penjelas persis “tujuh ratus tiga”, “tujuh ribu tiga ratus”, “tujuh ribu tiga”. Tambahkan kalimat “Angka mirip, nilai berbeda” dan “Nol menjaga posisi”. Tabel harus membuktikan posisi digit, bukan menggunakan panjang bar dekoratif yang dapat menyiratkan skala keliru. Semua kolom sejajar; jangan menambahkan contoh lain. Gaya 2D pixel-art Numeria hanya sebagai aksen latar. Palet #F5F8FF, panel putih, teks #0B2C58, aksen #FFD43B/#124A82; judul minimal 64 pt, isi minimal 40 pt, safe inset 5%, kontras AA. Seluruh angka, label dan tabel native editable Canva. Tidak ada karakter, generated text, pseudo-writing, watermark, atau tanda numerik tambahan.
```

### SLIDE 08 — Menulis 1.025 dari nama bilangan
```text
Buat SATU slide Canva baru yang editable, 1920×1080, 16:9. Peragakan proses menulis nama bilangan “seribu dua puluh lima” menjadi “1.025”. Tampilkan empat kolom frontal sejajar: Ribuan = 1, Ratusan = 0, Puluhan = 2, Satuan = 5. Urutan visual: rak kosong → digit yang disebut terisi → posisi Ratusan yang tidak disebut diisi nol → hasil akhir 1.025. Tampilkan teks editable persis “seribu dua puluh lima” dan “1.025”; tambahkan keterangan “Nol menjaga posisi ratusan”. Pastikan nilai 1.025 sama dengan 1.000 + 20 + 5. Jangan menampilkan angka atau hasil lain. Gaya 2D pixel-art Kota Numeria hanya di latar ringan, diagram flat frontal dan fokus utama. Latar #F5F8FF, panel #FFFFFF, teks #0B2C58, aksen #FFD43B/#124A82. Poppins/Inter Bold, judul minimal 64 pt, isi minimal 40 pt, safe inset 5%, kontras AA. Semua teks/angka native editable Canva, tidak boleh dibuat sebagai huruf di gambar AI. Tanpa karakter, pseudo-text, watermark, angka tambahan, atau perspektif miring.
```

### SLIDE 09 — Tiga pola posisi nol
```text
Buat SATU slide Canva baru yang editable, 1920×1080, 16:9. Sajikan tiga kartu nilai tempat frontal sejajar untuk membandingkan pola nol. Kartu 1: angka “1.025”, susunan Ribuan 1 | Ratusan 0 | Puluhan 2 | Satuan 5, keterangan “Nol pada ratusan”. Kartu 2: angka “8.070”, susunan Ribuan 8 | Ratusan 0 | Puluhan 7 | Satuan 0, keterangan “Nol pada ratusan dan satuan”. Kartu 3: angka “6.570”, susunan Ribuan 6 | Ratusan 5 | Puluhan 7 | Satuan 0, keterangan “Nol pada satuan”. Tampilkan nama bilangan editable persis: “seribu dua puluh lima”, “delapan ribu tujuh puluh”, “enam ribu lima ratus tujuh puluh”. Sorot posisi nol dengan outline dan label kata, bukan warna saja. Jangan menyamakan pola nol 8.070 dan 6.570; angka pada setiap kolom wajib benar persis. Judul “Nol menjaga posisi yang berbeda”. Gaya 2D pixel-art Numeria hanya aksen. Palet #F5F8FF, #FFFFFF, #0B2C58, #FFD43B, #124A82; judul minimal 64 pt, isi minimal 40 pt, safe inset 5%, kontras AA. Semua teks dan tabel native editable Canva. Tidak ada karakter, generated lettering, pseudo-writing, angka dekoratif, watermark, atau penjelasan tambahan yang tidak diminta.
```

### SLIDE 10 — Checkpoint, jawaban, dan penutup misi (tiga tahap terkontrol)
```text
Buat SATU slide Canva animasi yang editable, 1920×1080, 16:9, dengan tiga tahap tampilan yang dikendalikan oleh timeline video/pemutar, bukan animasi otomatis yang membocorkan jawaban.

TAHAP A — sebelum jeda: tampilkan scanner dan angka besar “9.005”. Teks instruksi persis “Jeda: tulis cara membaca 9.005”. Jangan tampilkan jawaban, jangan tampilkan petunjuk yang membocorkan jawaban, dan tahan tampilan sampai siswa selesai menulis.

TAHAP B — setelah siswa melanjutkan video: tampilkan cara baca persis “sembilan ribu lima”. Sorot kolom Ribuan = 9, Ratusan = 0, Puluhan = 0, Satuan = 5. Tambahkan teks “Dua nol di tengah tidak diucapkan, tetapi wajib ditulis.”

TAHAP C — penutup: ubah tampilan menjadi gerbang arsip yang terbuka dan lencana cahaya tanpa karakter. Tampilkan teks persis “Lencana Pembaca Kode” dan “Lanjutkan ke sesi latihan”. Tidak boleh ada klaim bahwa siswa telah menguasai seluruh kompetensi atau bahwa fitur aplikasi sudah terbuka.

Gunakan gaya 2D pixel-art side-scrolling adventure Kota Numeria yang cerah, tetapi panel angka/teks tetap datar, frontal, bersih. Tidak ada karakter, anak, hewan, maskot, rubah, robot atau narator visual. Palet #F5F8FF, panel putih, teks #0B2C58, aksen #FFD43B/#124A82. Semua angka dan teks adalah native editable Canva text, bukan raster atau AI-generated lettering. Pastikan tahap A tidak menampilkan jawaban sebelum checkpoint berakhir. Poppins/Inter Bold; judul minimal 64 pt, teks instruksi/jawaban minimal 40 pt, safe inset 5%, kontras AA. Jangan menambahkan angka, logo rekaan, pseudo-writing, watermark, UI, atau elemen lain.
```
