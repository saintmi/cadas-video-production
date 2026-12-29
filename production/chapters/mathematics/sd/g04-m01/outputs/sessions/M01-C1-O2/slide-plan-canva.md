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


## Prompt siap salin per slide — O2

Setiap blok adalah prompt lengkap yang berdiri sendiri. Salin satu blok untuk satu slide; jangan menggabungkan blok. Semua angka, label, persamaan, dan teks harus berupa elemen native editable Canva.

### SLIDE 01 — Retrieval dan misi kedua
```text
Buat SATU slide Canva baru yang sepenuhnya editable, 1920×1080, 16:9. Tema Kota Numeria bergaya 2D pixel-art side-scrolling adventure yang cerah dan ramah anak. Visual: ruang kontrol arsip, scanner menyala, lencana misi pertama bercahaya, tanpa karakter apa pun. Tampilkan kode retrieval “7.003” dan cara baca “tujuh ribu tiga” sebagai pemantik ingatan singkat; jangan membuatnya menjadi tes atau membocorkan contoh baru. Teks utama persis “Misi 2: Nilai di Balik Digit” dan teks kecil “Retrieval 7.003”. Gunakan panel flat frontal, latar #F5F8FF, panel #FFFFFF, teks #0B2C58, aksen #FFD43B dan #124A82. Poppins/Inter Bold; judul minimal 64 pt, teks isi minimal 40 pt, safe inset 5%, kontras AA. Semua teks/angka harus native editable Canva; background ilustrasi tidak boleh berisi tulisan, angka, simbol, logo, watermark atau pseudo-writing. Tidak ada manusia, hewan, maskot, rubah, robot, atau karakter. Jangan tambahkan angka lain.
```

### SLIDE 02 — Kode misteri 2.150
```text
Buat SATU slide Canva baru yang editable, 1920×1080, 16:9. Tampilkan empat rak nilai tempat frontal dan sebuah paket kode “2.150” yang masuk ke rak. Kolom dari kiri ke kanan wajib Ribuan, Ratusan, Puluhan, Satuan; digit tepat 2 | 1 | 5 | 0. Sorot digit secara berurutan tanpa memindahkan posisi. Tampilkan hanya angka utama “2.150” dan empat label posisi tersebut. Jangan tampilkan kolom Puluh Ribuan, karena 2.150 adalah bilangan empat digit. Gaya 2D pixel-art Kota Numeria sebagai latar ringan, panel matematika datar dan jelas. Palet #F5F8FF, #FFFFFF, #0B2C58, #FFD43B, #124A82; Poppins/Inter Bold; judul ≥64 pt, label/angka ≥40 pt; safe inset 5%, kontras AA. Teks, digit dan rak harus berupa elemen native editable Canva; jangan membuat tulisan/angka di dalam gambar AI. Tidak ada karakter, dekorasi bernomor, pseudo-writing, watermark, atau simbol tambahan.
```

### SLIDE 03 — Kartu nilai tempat 2.150
```text
Buat SATU slide Canva pendidikan baru yang editable, 1920×1080, 16:9. Jelaskan nilai tempat bilangan “2.150” menggunakan empat kartu nilai yang keluar dari empat rak. Kartu harus berlabel nilai, bukan hanya digit, dan berbunyi persis “2.000”, “100”, “50”, “0”. Tampilkan persamaan editable persis “2.150 = 2.000 + 100 + 50 + 0”. Urutkan kartu dari ribuan, ratusan, puluhan, satuan. Beri label kata yang jelas pada tiap kartu. Jangan mengubah 50 menjadi 500 dan jangan menghilangkan nol satuan. Panel matematika flat frontal, latar 2D pixel-art Numeria hanya aksen lembut. Warna #F5F8FF, panel #FFFFFF, teks #0B2C58, aksen #FFD43B/#124A82. Font Poppins/Inter Bold, judul ≥64 pt, persamaan dan isi ≥40 pt, safe inset 5%, kontras AA. Semua teks dan angka native editable Canva. Tidak ada karakter, pseudo-text, angka tambahan, watermark, atau operasi selain persamaan yang diminta.
```

### SLIDE 04 — Satu digit, tiga nilai
```text
Buat SATU slide Canva baru yang editable, 1920×1080, 16:9. Buat tiga panel sejajar untuk menunjukkan digit 5 pada tiga posisi berbeda. Panel pertama: digit 5 di posisi Puluhan menghasilkan nilai “50”. Panel kedua: digit 5 di posisi Ratusan menghasilkan nilai “500”. Panel ketiga: digit 5 di posisi Satuan menghasilkan nilai “5”. Tampilkan judul persis “Satu digit, tiga nilai” dan kalimat “digit 5 di puluhan = 50”. Setiap panel memiliki label kata yang jelas: “Puluhan”, “Ratusan”, “Satuan”; jangan mengandalkan warna saja. Jangan menampilkan angka tempat lain yang dapat mengaburkan perbandingan. Tata tiga panel flat frontal dengan ukuran setara. Gaya 2D pixel-art Numeria hanya sebagai latar tipis, tanpa karakter. Palet #F5F8FF, putih, #0B2C58, #FFD43B, #124A82; Poppins/Inter Bold; judul ≥64 pt, isi ≥40 pt, safe inset 5%, kontras AA. Semua angka dan tulisan native editable Canva, tanpa generated lettering, pseudo-writing, watermark, atau angka dekoratif.
```

### SLIDE 05 — Membongkar 6.849
```text
Buat SATU slide Canva baru yang editable, 1920×1080, 16:9. Visualkan mesin bongkar kode yang mengubah “6.849” menjadi empat kartu nilai tempat. Susun kartu kiri ke kanan dan tampilkan teks/persamaan persis “6.849 = 6.000 + 800 + 40 + 9”. Label kartu sesuai urutan Ribuan, Ratusan, Puluhan, Satuan. Pastikan 800 adalah nilai ratusan, 40 nilai puluhan, dan 9 nilai satuan; jangan tertukar. Gunakan alur panah masuk-keluar mesin yang sederhana, dengan angka utama tetap dominan. Gaya 2D pixel-art Kota Numeria sebagai latar; semua panel matematika flat frontal, tidak miring. Palet #F5F8FF, #FFFFFF, #0B2C58, #FFD43B, #124A82. Poppins/Inter Bold; judul ≥64 pt, angka/persamaan ≥40 pt, safe inset 5%, kontras AA. Teks dan angka berupa elemen native editable Canva. Tidak ada karakter, angka lain, generated text, pseudo-writing, watermark, atau ornamen yang menyerupai digit.
```

### SLIDE 06 — Kartu digit bukan kartu nilai
```text
Buat SATU slide Canva baru yang editable, 1920×1080, 16:9. Buat dua kolom pembanding besar dan jelas. Kolom kiri berjudul “Kartu digit” dan menampilkan digit “6”, “8”, “4”, “9” dengan persamaan “6 + 8 + 4 + 9 = 27”. Kolom kanan berjudul “Kartu nilai” dan menampilkan nilai tempat “6.000”, “800”, “40”, “9” dengan persamaan “6.000 + 800 + 40 + 9 = 6.849”. Tampilkan judul utama “Kartu nilai menyimpan nilai tempat”. Pastikan jumlah pada kiri adalah 27, sedangkan jumlah nilai tempat pada kanan adalah 6.849; jangan menyamakan digit dengan nilai tempat. Dua kolom harus memiliki label tegas, jarak cukup, dan tidak saling tertukar. Panel flat frontal, gaya 2D pixel-art Numeria hanya sebagai aksen pinggir, tanpa karakter. Palet #F5F8FF, putih, #0B2C58, #FFD43B, #124A82; judul ≥64 pt, isi/persamaan ≥40 pt, safe inset 5%, kontras AA. Semua teks dan persamaan native editable Canva, tanpa AI-generated letters, angka acak, pseudo-writing, watermark, atau UI.
```

### SLIDE 07 — Merakit 7.304
```text
Buat SATU slide Canva baru yang editable, 1920×1080, 16:9. Peragakan perakitan bilangan dari kartu nilai “7.000”, “300”, dan “4” menjadi angka “7.304”. Tampilkan empat kolom frontal: Ribuan = 7, Ratusan = 3, Puluhan = 0, Satuan = 4. Kolom Puluhan harus tetap terlihat kosong secara nilai, tetapi digit 0 wajib tertulis sebagai penjaga posisi. Tampilkan persamaan editable persis “7.000 + 300 + 4 = 7.304”. Sorot kolom Puluhan dengan outline dan label “Nol menjaga posisi”. Jangan menaruh 4 pada Puluhan atau menghilangkan nol dari angka 7.304. Gaya 2D pixel-art Numeria hanya sebagai dekorasi ringan; diagram harus datar, frontal, dan mudah dibaca. Palet #F5F8FF, #FFFFFF, #0B2C58, #FFD43B, #124A82; judul ≥64 pt, angka/label ≥40 pt, safe inset 5%, kontras AA. Semua teks/angka native editable Canva. Tidak ada karakter, pseudo-writing, watermark, atau angka tambahan.
```

### SLIDE 08 — 7.304 dan batas 10.000
```text
Buat SATU slide Canva baru yang editable, 1920×1080, 16:9, dengan dua tahap komposisi yang jelas. Tahap pertama tunjukkan hasil perakitan “7.304” pada empat kolom Ribuan, Ratusan, Puluhan, Satuan dengan digit 7 | 3 | 0 | 4. Tahap kedua bergeser ke kasus batas “10.000” dan menambahkan kolom kelima di sebelah kiri. Lima kolom wajib dari kiri: Puluh Ribuan, Ribuan, Ratusan, Puluhan, Satuan; digit 1 | 0 | 0 | 0 | 0. Tampilkan persamaan lengkap editable persis “10.000 = 1 × 10.000 + 0 × 1.000 + 0 × 100 + 0 × 10 + 0 × 1”. Jangan menampilkan 10.000 sebagai empat digit; jangan hilangkan satu pun suku atau nol. Label dan persamaan harus terbaca dan tidak diperkecil; bila perlu rumus dua baris. Diagram datar frontal, gaya 2D pixel-art Numeria hanya sebagai aksen latar, tanpa karakter. Palet #F5F8FF, putih, #0B2C58, #FFD43B, #124A82; judul ≥64 pt, isi ≥40 pt, safe inset 5%, kontras AA. Semua tulisan dan angka native editable Canva. Tidak ada generated text, pseudo-writing, watermark, logo rekaan, atau angka tambahan.
```

### SLIDE 09 — Checkpoint nilai digit 6 pada 4.062
```text
Buat SATU slide Canva animasi yang editable, 1920×1080, 16:9, dengan jawaban dikendalikan oleh jeda pemutar. Sebelum jeda berakhir, tampilkan hanya pertanyaan “Berapa nilai digit 6 pada 4.062?” dan angka “4.062” pada tabel empat kolom Ribuan 4, Ratusan 0, Puluhan 6, Satuan 2. Jangan tampilkan jawaban atau sorotan yang membocorkan nilai 6 sebelum siswa selesai berpikir. Setelah pemutar dilanjutkan, sorot kolom Puluhan dan tampilkan jawaban persis “60” serta penjelasan “Digit 6 berada pada posisi puluhan”. Setelah itu tampilkan lencana “Lencana Ahli Posisi” dan teks “Lanjutkan ke sesi latihan”. Urutan visual harus: pertanyaan → jeda → jawaban → lencana. Gunakan gaya 2D pixel-art Kota Numeria yang cerah, tanpa karakter; panel matematika datar frontal. Palet #F5F8FF, #FFFFFF, #0B2C58, #FFD43B, #124A82; judul ≥64 pt, isi ≥40 pt, safe inset 5%, kontras AA. Teks/angka native editable Canva, tidak ada AI-generated lettering, pseudo-writing, watermark atau angka lain.
```
