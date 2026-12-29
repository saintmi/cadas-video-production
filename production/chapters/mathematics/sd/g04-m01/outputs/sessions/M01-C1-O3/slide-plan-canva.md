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


## Prompt siap salin per slide — O3

Setiap blok adalah prompt lengkap yang berdiri sendiri. Salin satu blok untuk satu slide; jangan menggabungkan blok. Semua angka, label, persamaan, dan teks harus berupa elemen native editable Canva.

### SLIDE 01 — Gerbang Duel Kode
```text
Buat SATU slide Canva baru yang sepenuhnya editable, 1920×1080, 16:9. Visual pembuka: gerbang arsip Kota Numeria yang terkunci, dua jalur cahaya atau dua kartu kode berhadapan seperti duel. Gaya 2D pixel-art side-scrolling adventure cerah, rapi, pixel cluster konsisten; tanpa karakter, manusia, hewan, maskot, rubah atau robot. Tampilkan judul persis “Misi 3: Gerbang Duel Kode” dan subjudul “Banding · Urut · Perkirakan”. Tambahkan identitas mapel “Matematika · Kelas 4”. Jangan tampilkan angka contoh pada slide pembuka. Gunakan latar #F5F8FF, panel putih, teks #0B2C58, aksen #FFD43B dan #124A82. Font Poppins/Inter Bold; judul ≥64 pt, subjudul ≥40 pt, safe inset 5%, kontras AA. Semua tulisan native editable Canva; gambar latar tanpa teks, angka, simbol, logo, watermark, UI atau pseudo-writing. Jangan tambahkan karakter atau teks lain.
```

### SLIDE 02 — Duel pertama 4.582 dan 4.528
```text
Buat SATU slide Canva baru yang editable, 1920×1080, 16:9. Tampilkan dua bilangan “4.582” dan “4.528” berdampingan dalam tabel empat kolom yang sejajar: Ribuan, Ratusan, Puluhan, Satuan. Baris atas 4 | 5 | 8 | 2. Baris bawah 4 | 5 | 2 | 8. Pada slide ini cukup susun angka untuk diamati; jangan tampilkan jawaban perbandingan lebih besar/kecil dulu. Gunakan panel flat frontal, angka sejajar vertikal per kolom, label kata jelas. Latar 2D pixel-art Kota Numeria hanya aksen pinggir. Palet #F5F8FF, panel #FFFFFF, teks #0B2C58, aksen #FFD43B/#124A82; Poppins/Inter Bold; judul ≥64 pt, angka/label ≥40 pt, safe inset 5%, kontras AA. Semua angka dan teks native editable Canva, bukan gambar AI. Tidak ada karakter, angka dekoratif, pseudo-writing, watermark, atau simbol perbandingan pada slide ini.
```

### SLIDE 03 — Berhenti pada perbedaan pertama
```text
Buat SATU slide Canva baru yang editable, 1920×1080, 16:9. Gunakan tabel empat kolom untuk “4.582” dan “4.528”: Ribuan 4=4, Ratusan 5=5, Puluhan 8>2, Satuan 2 dan 8 tidak perlu dibandingkan. Sorot Ribuan dan Ratusan sebagai sama; sorot Puluhan sebagai posisi pertama yang berbeda dan penentu hasil. Beri garis/penanda berhenti tepat pada kolom Puluhan. Tampilkan kesimpulan persis “4.582 > 4.528” dan kalimat “berhenti di posisi pertama yang berbeda”. DILARANG menampilkan, menyorot, memberi tanda, atau membandingkan posisi Satuan setelah perbedaan Puluhan ditemukan. Jangan membuat indikator yang mengarah ke Satuan. Panel datar frontal; 2D pixel-art Numeria hanya sebagai bingkai ringan. Palet #F5F8FF, putih, #0B2C58, #FFD43B, #124A82; judul ≥64 pt, isi ≥40 pt, safe inset 5%, kontras AA. Semua teks/angka native editable Canva. Tidak ada karakter, pseudo-writing, angka tambahan, watermark atau elemen dekoratif yang menyerupai tanda matematika.
```

### SLIDE 04 — Duel jebakan 7.406 dan 7.409
```text
Buat SATU slide Canva baru yang editable, 1920×1080, 16:9. Susun “7.406” dan “7.409” dalam tabel empat kolom Ribuan, Ratusan, Puluhan, Satuan. Digitnya: 7 | 4 | 0 | 6 dibanding 7 | 4 | 0 | 9. Tunjukkan bahwa Ribuan, Ratusan, dan Puluhan sama; karena sama sampai Puluhan, barulah periksa Satuan: 6<9. Tampilkan kesimpulan “7.406 < 7.409” dan peringatan persis “Jika sama sampai puluhan, periksa satuan”. Jangan membandingkan Satuan sebelum tiga posisi pertama dipastikan sama. Buat urutan sorotan yang eksplisit dari kiri ke kanan, berakhir di Satuan. Visual flat frontal, tanpa perspektif miring; gaya 2D pixel-art Numeria hanya aksen. Palet #F5F8FF, #FFFFFF, #0B2C58, #FFD43B, #124A82; judul ≥64 pt, isi ≥40 pt, safe inset 5%, kontras AA. Semua teks/angka native editable Canva; tidak ada karakter, pseudo-text, watermark, atau angka tambahan.
```

### SLIDE 05 — Mengelompokkan empat kode menurut ribuan
```text
Buat SATU slide Canva baru yang editable, 1920×1080, 16:9. Tampilkan empat kartu bilangan: “4.905”, “3.590”, “4.509”, “3.950”. Kelompokkan berdasarkan digit ribuan: kelompok 3 ribuan berisi 3.590 dan 3.950; kelompok 4 ribuan berisi 4.905 dan 4.509. Beri label kelompok “3 ribuan” dan “4 ribuan”. Jangan mengurutkan seluruh bilangan pada slide ini dan jangan menambah angka lain. Semua angka ditampilkan persis dengan titik pemisah ribuan Indonesia. Desain dua kelompok jelas, berimbang, panel flat frontal, satu fokus utama. Gaya 2D pixel-art Kota Numeria hanya sebagai aksen lingkungan. Palet #F5F8FF, putih, #0B2C58, #FFD43B, #124A82; Poppins/Inter Bold, judul ≥64 pt, angka/label ≥40 pt, safe inset 5%, kontras AA. Teks dan angka native editable Canva, tanpa generated text, karakter, pseudo-writing, watermark atau ornamen bernomor.
```

### SLIDE 06 — Urutan akhir dari kecil ke besar
```text
Buat SATU slide Canva baru yang editable, 1920×1080, 16:9. Tampilkan empat kartu bilangan dalam urutan menaik dari kiri ke kanan dengan tanda kurang dari yang besar dan mudah dibaca. Urutan wajib persis “3.590 < 3.950 < 4.509 < 4.905”. Kelompokkan dua bilangan 3 ribuan sebelum dua bilangan 4 ribuan. Pastikan 3.590 lebih kecil dari 3.950; 4.509 lebih kecil dari 4.905. Jangan mengubah digit, tanda, atau urutan. Beri label judul “Urutan dari kecil ke besar”. Panel angka datar frontal, tidak miring. Gaya 2D pixel-art Numeria hanya sebagai latar yang tidak mengganggu. Palet #F5F8FF, putih, #0B2C58, #FFD43B, #124A82; judul ≥64 pt, bilangan/tanda ≥40 pt, safe inset 5%, kontras AA. Semua teks dan tanda native editable Canva, bukan gambar AI. Tanpa karakter, angka tambahan, pseudo-writing, watermark atau elemen dekoratif yang menyerupai operator matematika.
```

### SLIDE 07 — Papan muatan dan garis bilangan 4.860
```text
Buat SATU slide Canva baru yang editable, 1920×1080, 16:9. Konteks: papan muatan gudang menunjukkan kuantitas “4.860 paket”. Buat garis bilangan horizontal yang diberi label “4.800”, “4.900”, “5.000” pada posisi yang berjarak sama. Letakkan titik “4.860” tepat di antara 4.800 dan 4.900, pada 60% jarak dari 4.800 menuju 4.900; jangan letakkan tepat di tengah dan jangan bergeser melewati 4.900. Tampilkan teks “perkiraan ke ratusan terdekat”. Garis harus datar, skala linear dan tick konsisten; latar tidak boleh memiliki angka dekoratif lain. Gaya 2D pixel-art Numeria hanya sebagai bingkai lingkungan. Palet #F5F8FF, panel putih, teks #0B2C58, aksen #FFD43B/#124A82; judul ≥64 pt, label ≥40 pt, safe inset 5%, kontras AA. Semua angka dan label native editable Canva. Tanpa karakter, generated lettering, pseudo-text, watermark atau perspektif yang mengubah jarak.
```

### SLIDE 08 — Jarak terdekat: 60 versus 40
```text
Buat SATU slide Canva baru yang editable, 1920×1080, 16:9. Perbesar garis bilangan proporsional dari “4.800” ke “4.900” dengan titik “4.860”. Tampilkan jarak dari 4.860 ke 4.800 = “60” dan jarak dari 4.860 ke 4.900 = “40”. Segmen 60 harus tepat 1,5 kali panjang segmen 40; posisi 4.860 harus berada 60% dari 4.800 menuju 4.900. Arahkan panah ke 4.900 sebagai ratusan terdekat dan tampilkan hasil “4.860 → 4.900”. Tambahkan label “estimasi kontekstual CADAS”. Jangan menggunakan diagram tidak berskala atau membuat jarak terlihat sama. Jangan menyatakan pembulatan ratusan sebagai kompetensi CP formal yang berdiri sendiri. Panel datar frontal, gaya 2D pixel-art Numeria sebagai latar ringan saja. Palet #F5F8FF, putih, #0B2C58, #FFD43B, #124A82; judul ≥64 pt, isi ≥40 pt, safe inset 5%, kontras AA. Semua label, angka, jarak dan panah native editable Canva; tanpa karakter, pseudo-writing, angka lain, watermark atau dekorasi yang mengaburkan geometri.
```

### SLIDE 09 — Checkpoint duel 5.308 dan 5.380
```text
Buat SATU slide Canva animasi yang editable, 1920×1080, 16:9. Tahap sebelum jeda: tampilkan pertanyaan “Mana lebih besar?” dan dua bilangan “5.308” serta “5.380” dalam tabel empat kolom. Jangan tampilkan tanda perbandingan atau jawaban sebelum siswa selesai berpikir. Setelah jeda dan video dilanjutkan, sorot kolom Ribuan yang sama (5=5), Ratusan yang sama (3=3), lalu Puluhan yang berbeda (0<8). Tampilkan kesimpulan persis “5.308 < 5.380”. Jangan memakai Satuan untuk menentukan hasil karena perbedaan sudah ditemukan di Puluhan. Tahapan visual harus: pertanyaan → jeda → sorotan dari kiri → jawaban. Gunakan gaya 2D pixel-art Numeria sebagai aksen, tanpa karakter. Palet #F5F8FF, putih, #0B2C58, #FFD43B, #124A82; judul ≥64 pt, isi ≥40 pt, safe inset 5%, kontras AA. Semua teks dan angka native editable Canva. Tidak ada karakter, pseudo-text, generated lettering, watermark atau angka dekoratif.
```

### SLIDE 10 — Gerbang terbuka dan penutup
```text
Buat SATU slide Canva baru yang editable, 1920×1080, 16:9. Tampilkan gerbang arsip Kota Numeria terbuka dengan dua lencana cahaya yang berbeda: “Pengurut Arsip” dan “Perakit Bilangan”. Tampilkan teks utama “Gerbang terbuka” dan arahan “Lanjutkan ke sesi latihan”. Nuansa visual berhasil menyelesaikan misi, tetapi jangan menyatakan siswa telah menguasai seluruh kompetensi, mendapatkan sertifikat resmi, atau membuka fitur aplikasi tertentu. Tidak ada angka matematika baru pada slide ini. Gaya 2D pixel-art side-scrolling adventure cerah, tanpa karakter, hewan, maskot, rubah atau robot. Layout sederhana, teks di area kosong bersih. Palet #F5F8FF, panel putih, teks #0B2C58, aksen #FFD43B/#124A82; Poppins/Inter Bold, judul ≥64 pt, isi ≥40 pt, safe inset 5%, kontras AA. Semua tulisan native editable Canva, background tanpa teks atau pseudo-writing. Tidak ada watermark, logo rekaan atau UI.
```
