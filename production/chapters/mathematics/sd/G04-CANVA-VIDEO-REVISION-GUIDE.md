# ACUAN AUDIT DAN REVISI DESAIN CANVA UNTUK VIDEO PEMBELAJARAN G04

**Cakupan:** Matematika Reguler SD Kelas 4 — M01 sampai M09  
**Tujuan:** menjadi instruksi kerja rinci untuk merevisi sembilan deck Canva yang sudah ada agar layak menjadi bahan video pengajaran interaktif G04.  
**Status audit:** audit teks/struktur 72 halaman selesai; pemeriksaan visual detail (diagram, arsiran, proporsi, ilustrasi, animasi, keterbacaan saat tayang) belum dapat dinyatakan selesai.  
**Prinsip produksi:** pertahankan desain yang ada. Revisi elemen yang salah/tidak lengkap; jangan membuat ulang deck kecuali ditemukan kerusakan desain yang tidak dapat diperbaiki secara lokal.

## 1. Keputusan utama

Sembilan deck Canva yang diaudit masing-masing berisi 8 halaman (total 72 halaman), format presentasi 1920×1080. Kesembilan desain masih dapat dijadikan basis visual video. Namun, **belum boleh langsung dianggap naskah video final atau sumber render**.

Alasannya:
1. Ada konten akademik yang keluar dari batas raw materials (terutama M05 dan M07).
2. Ada instruksi atau contoh yang salah/kurang tepat (terutama M04).
3. Beberapa slide menampilkan langkah atau angka tanpa demonstrasi yang cukup untuk mengajar.
4. Deck belum membentuk alur pengajaran video lengkap: tujuan, konsep, cara standar, cara cepat yang tervalidasi atau keputusan tidak ada cara cepat, checkpoint sesudah cara cepat, penguatan/remediasi, kesimpulan, lalu handoff ke latihan HTML.
5. Sebagian klaim visual tidak dapat diverifikasi hanya dari ekstraksi teks. Diagram dan ilustrasi wajib diperiksa sebelum disetujui.

**Tidak ada perubahan Canva yang disimpan dalam audit ini.** Dokumen ini adalah acuan revisi; bukan bukti bahwa deck telah diperbaiki.

## 2. Standar revisi yang wajib diterapkan pada semua deck

### 2.1 Alur video wajib

Setiap video yang diturunkan dari deck harus memiliki fungsi berikut secara berurutan:
1. Pembuka singkat, konteks Numeria dan tujuan belajar yang terukur.
2. Penjelasan konsep inti dari konkret/visual menuju representasi dan simbol.
3. Demonstrasi cara standar dengan alasan setiap langkah dan pemeriksaan hasil.
4. Demonstrasi cara cepat hanya jika raw materials menetapkan strategi yang sah dan sudah divalidasi. Jika statusnya NO_VALID_SHORTCUT, jangan menciptakan trik.
5. Checkpoint yang menghentikan video tepat setelah demonstrasi cara cepat. HTML menampilkan pertanyaan dan menangkap jawaban.
6. Penguatan/remediasi yang menjelaskan alasan, kesalahan umum, dan/atau membandingkan metode; pemutaran berlanjut dari cue yang tepat.
7. Penutup yang merangkum konsep, cara standar, cara cepat beserta batasnya, dan pemeriksaan hasil.
8. Handoff eksplisit ke latihan soal interaktif HTML. Soal HTML harus berbeda secara substansial dari contoh video.

Slide Canva tidak harus menampilkan tombol interaktif. Canva menyediakan visual, teks, urutan scene, dan cue. HTML Player yang menangani pause, input, validasi, hint, feedback, remediasi, resume, latihan, nilai, dan progress.

### 2.2 Aturan akademik

- Raw materials bab adalah sumber utama konsep, contoh, jawaban, miskonsepsi dan batas materi. References menjadi dasar rujukan.
- Thematic concept hanya mengatur cerita/visual; tidak boleh menambah kompetensi matematika.
- Jangan menambahkan istilah, rumus, prosedur formal, atau cakupan yang belum diizinkan.
- Semua angka, hasil, satuan, urutan langkah, arsiran, label, skala dan kunci harus diverifikasi.
- Contoh video mengajar; latihan HTML menguji penerapan baru.
- Tidak boleh ada kunci checkpoint atau latihan yang bocor pada narasi, teks, subtitle, animasi, thumbnail atau cue sebelum jawaban siswa.

### 2.3 Standar visual dan penyuntingan

- Pertahankan identitas visual, karakter, latar, dan komposisi deck yang sudah ada.
- Koreksi lokal lebih diutamakan: teks, angka, label, diagram, panah, highlight, urutan animasi.
- Satu layar satu gagasan utama. Hindari paragraf panjang yang hanya dibacakan narator.
- Saat langkah matematika muncul, munculkan bertahap dan beri waktu baca; jangan tampilkan semua langkah sekaligus.
- Kontras dan ukuran teks harus tetap terbaca pada layar ponsel.
- Diagram harus benar secara matematis: proporsi, jumlah bagian, arsiran, skala, label dan satuan harus cocok.
- Jangan memakai warna sebagai satu-satunya pembeda.
- Caption/subtitle harus sinkron dengan narasi dan tidak menutup objek penting.
- Animasi mendukung penjelasan, bukan dekorasi; gerakan tidak boleh mengubah makna matematis.
- Teks yang diekstrak tidak cukup untuk meluluskan pemeriksaan visual. Setiap slide harus dilihat dalam ukuran presentasi dan pada pratinjau ponsel.

## 3. Audit dan instruksi revisi per desain

## M01 — Operasi Arsip Rahasia

**Canva:** https://www.canva.com/design/DAHdfNU7f6M/  
**Isi yang sudah ada (8 halaman):**
1. Sampul misi Arsip Numeria; bilangan sampai 10.000 dan empat nilai tempat.
2. Tujuan: membaca/menulis bilangan dan memahami nilai tempat.
3. Membaca 3.286 dan 7.003; pemisah ribuan dan nilai tempat.
4. Nilai digit pada 2.150: 2.000 + 100 + 50 + 0.
5. Perbandingan 4.582 dan 4.528 berdasarkan nilai tempat.
6. Bongkar-pasang 4.052 menjadi nilai tempat dan menyusun kembali.
7. Ringkasan empat nilai tempat.
8. Tantangan HTML dan refleksi.

**Yang sudah baik:** urutan dasar membaca → nilai digit → membandingkan → mengurai/menyusun sudah sesuai inti bab. Contoh 7.003 memberi kesempatan menjelaskan nol sebagai penjaga posisi.

**Revisi wajib:**
- **Halaman 3:** uraikan 7.003 dengan penempatan digit yang tegas: 7 ribuan, 0 ratusan, 0 puluhan, 3 satuan. Pastikan tidak ada angka 0 atau nilai 0 yang bergeser ke kolom yang salah. Narasi harus mengatakan bahwa nol menunjukkan tidak ada nilai pada tempat tersebut, tetapi posisi digit tetap penting.
- **Halaman 4:** tampilkan pemetaan digit dan hasil perkalian nilai tempat secara berurutan. Pastikan setiap baris sejajar: 2×1.000=2.000; 1×100=100; 5×10=50; 0×1=0.
- **Halaman 5:** pertahankan perbandingan 4.582 dan 4.528, tetapi animasikan pembandingan dari kiri: ribuan sama, ratusan sama, puluhan 8 lebih besar dari 2; keputusan sudah dapat dibuat di sini. Jangan membuat siswa mengira satuan perlu dibandingkan setelah keputusan sudah pasti.
- **Halaman 6:** **koreksi notasi yang tampak rusak** pada bentuk uraian/penyusunan kembali. Bentuk yang benar harus terbaca persis: 4.052 = 4.000 + 0 + 50 + 2 dan 4.000 + 0 + 50 + 2 = 4.052. Jangan sampai tanda tambah hilang di antara 50 dan 2.
- **Halaman 7:** jadikan kesimpulan bermakna: siswa dapat membaca, menulis, menentukan nilai digit, membandingkan, mengurai dan menyusun bilangan sampai 10.000.
- **Halaman 8:** ganti ajakan umum dengan pengantar latihan: “Sekarang kerjakan soal baru di HTML. Gunakan nilai tempat untuk membaca, membandingkan, dan mengurai bilangan. Periksa alasanmu.”

**Tambahan untuk video:** perlu satu contoh estimasi/kewajaran yang sederhana sesuai raw materials, bukan memperkenalkan pembulatan formal sebagai kompetensi baru. Perjelas pengecualian bilangan 10.000 sebagai bilangan lima tempat sesuai sumber bab.

**Visual QA wajib:** kolom nilai tempat, alignment digit, posisi nol pada 7.003, dan tanda operasi pada halaman 6.

**Status:** REVISE — struktur inti baik; perbaiki notasi, penjelasan nol, urutan perbandingan, dan tambahkan pengajaran kewajaran.

## M02 — Misi Gudang Numeria

**Canva:** https://www.canva.com/design/DAHdfNKXouM/  
**Isi yang sudah ada:**
1. Sampul gudang dan masalah stok.
2. Makna penjumlahan dan pengurangan.
3. Penjumlahan 248 + 135 dengan penggabungan puluhan/satuan.
4. Pengurangan 402 − 178 dengan teknik meminjam/menukar.
5. Kompensasi 199 + 36 melalui 200 + 35 = 235.
6. Audit cerita dua langkah.
7. Tantangan HTML dan refleksi.
8. Penutup/level berikutnya (konten halaman akhir harus diselaraskan dengan latihan, bukan janji level yang tidak terdefinisi).

**Yang sudah baik:** konteks stok mendukung makna operasi; contoh penjumlahan, pengurangan dengan regrouping, dan kompensasi 199+36 sudah tersedia.

**Revisi wajib:**
- **Halaman 2:** tambahkan model perubahan kuantitas. “Menambah berarti menggabungkan” dan “mengurangi berarti mengambil” adalah pengantar, bukan definisi yang cukup untuk semua cerita. Tampilkan garis/model stok sebelum simbol.
- **Halaman 3:** lengkapi demonstrasi 248+135. Tampilkan nilai tempat secara bertahap: satuan, puluhan, ratusan; jelaskan pengelompokan ulang bila diperlukan. Hasil yang harus diverifikasi adalah 383. Slide tidak boleh hanya menampilkan angka tanpa proses.
- **Halaman 4:** lengkapi demonstrasi 402−178. Peragakan mengapa 0 puluhan perlu ditukar dari ratusan, lalu pengurangan satuan dan puluhan. Hasil 224. Pastikan urutan dan angka setelah pertukaran konsisten.
- **Halaman 5:** pertahankan kompensasi 199+36, tetapi jelaskan mengapa +1 pada 199 harus diimbangi −1 pada 36 agar jumlah total tetap sama. Tampilkan cara standar lebih dahulu sebelum cara cepat. Jangan menyiratkan semua penjumlahan harus memakai kompensasi.
- **Halaman 6:** contoh dua langkah harus menggunakan cerita lengkap, bukan hanya instruksi abstrak. Tunjukkan apa yang diketahui, apa yang ditanya, urutan operasi dan pemeriksaan hasil.
- **Checkpoint cara cepat:** letakkan setelah halaman 5. Pertanyaan menguji alasan kompensasi, misalnya “Mengapa 199 ditambah 1 tetapi 36 dikurangi 1?” Jangan hanya bertanya hasil 200+35.
- **Halaman 7/8:** ganti kata-kata yang tidak sesuai konteks (mis. “tag” bila muncul) menjadi instruksi matematika; nyatakan latihan HTML menggunakan soal baru.

**Tambahan video:** cara cepat yang boleh diuji adalah kompensasi untuk struktur bilangan yang sesuai. Demonstrasikan kondisi berlaku dan cara cek; jangan menggeneralisasi ke semua penjumlahan/pengurangan.

**Visual QA wajib:** animasi regrouping 402−178, posisi digit, perpindahan satu, dan kesetaraan kompensasi.

**Status:** REVISE — contoh utama sudah tersedia, tetapi perlu proses langkah demi langkah, contoh cerita dua langkah, dan checkpoint kompensasi.

## M03 — Pabrik Paket Numeria

**Canva:** https://www.canva.com/design/DAHdfAIXTks/  
**Isi yang sudah ada:**
1. Sampul pabrik paket.
2. Kelompok sama banyak.
3. Penjumlahan berulang ke perkalian: 4+4+4=12 dan 3×4=12.
4. Dua cerita pembagian.
5. Hubungan perkalian dan pembagian.
6. Pembagian dengan sisa: 14=3×4+2.
7. Misi HTML dan refleksi.
8. Penutup.

**Yang sudah baik:** representasi kelompok sama banyak, array, penjumlahan berulang, dua makna pembagian, dan interpretasi sisa sudah ada.

**Revisi wajib:**
- **Halaman 2:** tunjukkan objek yang benar-benar dapat dihitung dalam kelompok sama banyak; label jumlah kelompok, isi tiap kelompok, dan total harus tidak tertukar.
- **Halaman 3:** jelaskan 3×4 sebagai 3 kelompok berisi 4, total 12. Pastikan visual array memperlihatkan tepat 3 baris dan 4 benda per baris (atau konsisten dengan label). Hindari kalimat yang menyiratkan perkalian hanya penjumlahan berulang tanpa konteks kelompok.
- **Halaman 4:** bedakan secara eksplisit dua makna pembagian: (a) membagi ke sejumlah kelompok yang sudah ditentukan, mencari isi tiap kelompok; (b) membentuk kelompok dengan ukuran yang sudah ditentukan, mencari banyak kelompok. Gunakan contoh numerik konkret yang berbeda dan mudah dibandingkan.
- **Halaman 5:** tunjukkan hubungan 3×4=12, 12÷4=3, dan 12÷3=4 dengan diagram yang sama. Jelaskan faktor mana yang diketahui dan mana yang dicari.
- **Halaman 6:** pertahankan 14 kubus dibagi ke 3 kelompok: 4 tiap kelompok, sisa 2; persamaan 14=3×4+2. Tambahkan pemeriksaan bahwa sisa 2 lebih kecil dari ukuran kelompok 3. Narasi harus membedakan “sisa benda” dari “jumlah kelompok”.
- **Checkpoint:** setelah penjelasan dua makna pembagian atau setelah segmen sisa, minta siswa memilih representasi yang sesuai dan menjelaskan arti hasil bagi/sisa. HTML yang memeriksa jawaban.
- **Halaman 7/8:** tegaskan transisi dari video ke soal baru HTML.

**Visual QA wajib:** jumlah objek, ukuran kelompok, arah pembagian, jumlah baris/kolom, dan dua kubus sisa pada contoh 14.

**Status:** REVISE — fondasi cukup kuat; perjelas dua model pembagian, hubungan operasi, dan makna sisa.

## M04 — Festival Pola Numeria

**Canva:** https://www.canva.com/design/DAHdfDguT1s/  
**Isi yang sudah ada:**
1. Sampul pola Numeria.
2. Faktor dari 12, termasuk pembagian tanpa sisa.
3. Kelipatan dengan lompatan +4.
4. Pola gambar/bilangan 1, 4, 9, 16.
5. Bilangan hilang pada urutan 2, ?, 8, 16; instruksi “Gunakan faktor untuk menebak dengan tepat.”
6. Uji pola yang menjebak; contoh urutan 2,4,6,? dan 3,6,9,15.
7. Misi HTML dan refleksi.
8. Penutup.

**Temuan akademik penting:**
- Halaman 5 salah mengarahkan siswa menggunakan faktor untuk menebak pola. Faktor bukan strategi yang tepat untuk menentukan aturan urutan tersebut.
- Urutan 2, ?, 8, 16 tidak menunjukkan pola tambah/kurang tetap yang sederhana sesuai fokus raw materials. Karena ada lebih dari satu kemungkinan aturan, jawaban tidak tunggal tanpa petunjuk tambahan.
- Halaman 6 mencampur urutan yang tampak berpola tetap dengan contoh yang tidak lengkap/ambigu; 3,6,9,15 bukan pola +3 yang konsisten jika 12 hilang.

**Revisi wajib:**
- **Halaman 2:** pertahankan faktor 12, tetapi jelaskan faktor sebagai pasangan perkalian/pembagi tanpa sisa. Pastikan 12÷5=2,4 diberi tanda jelas sebagai bukan faktor karena hasilnya bukan bilangan bulat. Jangan membiarkan 2,4 tampak sebagai faktor.
- **Halaman 3:** pertahankan kelipatan +4; tulis urutan contoh lengkap dan tunjukkan setiap lompatan yang sama.
- **Halaman 4:** jika 1,4,9,16 dipakai, jelaskan aturan gambar/penambahan yang memang diajarkan dan jangan menyebutnya pola tambah tetap bila bukan itu kompetensi yang sedang dibangun. Pilihan paling aman adalah jadikan pola visual pengayaan singkat dan pusatkan capaian pada pola bilangan tambah/kurang tetap.
- **Halaman 5:** ganti urutan 2, ?, 8, 16 dengan contoh valid dari raw materials: 5, 8, 11, 14 (+3) atau 20,16,12,8 (−4). Hapus instruksi “Gunakan faktor”. Ganti menjadi “Bandingkan selisih antarangka berurutan; cari perubahan yang tetap.” Untuk checkpoint, minta siswa menjelaskan mengapa selisihnya tetap.
- **Halaman 6:** perbaiki contoh menjadi urutan yang konsisten, misalnya 2,4,6,8 dan 3,6,9,12. Jika ingin menguji pola yang “menjebak”, berikan urutan dengan aturan dan petunjuk yang cukup; jangan menyajikan data ambigu sebagai satu jawaban pasti.
- **Checkpoint cara cepat:** sesudah demonstrasi mengenali selisih tetap, tanyakan langkah mana yang membuktikan aturan +3 atau −4, atau minta siswa mengoreksi urutan yang tidak konsisten.
- **Batas cakupan:** jangan menambahkan KPK/FPB, faktorisasi prima, bilangan negatif, atau aljabar formal.

**Visual QA wajib:** garis lompatan +4, contoh faktor 12, dan semua angka urutan pada halaman 5–6.

**Status:** REVISE P0 — perbaikan akademik sebelum produksi video.

## M05 — Studio Rasa Numeria

**Canva:** https://www.canva.com/design/DAHdfAimB3w/  
**Isi yang sudah ada:**
1. Sampul resep dan pembagian adil.
2. Pecahan sebagai bagian dari keseluruhan.
3. Membandingkan pecahan dengan penyebut sama.
4. Pecahan senilai.
5. Jembatan 100 kotak.
6. Penjumlahan/pengurangan pecahan dengan penyebut berbeda.
7. Tantangan HTML dan refleksi.
8. Penutup.

**Temuan akademik penting:** halaman 6 mengajarkan menyamakan penyebut untuk penjumlahan/pengurangan pecahan berpenyebut berbeda. Prosedur ini berada di luar raw materials G04-M05. Materi bab dibatasi pada model pecahan awal, pecahan satuan, penyebut sama, pecahan senilai, dan hubungan konkret tertentu ke desimal/persen.

**Revisi wajib:**
- **Halaman 2:** perjelas keseluruhan sebagai satu unit utuh; pembilang menghitung bagian yang dipilih dan penyebut menyatakan jumlah bagian sama besar. Tunjukkan arsiran yang tepat.
- **Halaman 3:** pertahankan perbandingan 3/8 dan 5/8. Pastikan kedua batang/lingkaran memiliki ukuran total sama dan dibagi menjadi 8 bagian sama besar; hanya jumlah arsiran berbeda.
- **Halaman 4:** pertahankan pecahan senilai dengan model strip sama panjang. Gunakan relasi yang disetujui seperti 1/2=2/4=4/8 (atau 1/2=3/6). Pastikan panjang keseluruhan strip sama dan arsiran menutupi bagian yang setara.
- **Halaman 5:** audit ulang fungsi “Jembatan 100 Kotak”. Jika dipakai untuk hubungan desimal/persen, jelaskan hanya contoh yang diizinkan raw materials: 1/10=0,1=10/100=10%; 1/2=0,5=50/100=50%; 1/4=0,25=25/100=25%; 3/4=0,75=75/100=75%. Jika slide tidak menjalankan fungsi itu, ganti dengan model pecahan konkret; jangan menyisakan aktivitas 100 kotak tanpa tujuan jelas.
- **Halaman 6:** **hapus seluruh prosedur penjumlahan/pengurangan penyebut berbeda.** Ganti dengan latihan membandingkan pecahan senilai atau pecahan berpenyebut sama; tidak boleh menyisakan langkah “samakan penyebut”.
- **Checkpoint:** uji apakah dua model menunjukkan bagian yang sama besar (mis. 1/2 dan 2/4), atau bandingkan pecahan dengan penyebut sama. Jangan menguji algoritma penyebut berbeda.
- **Halaman 7/8:** ubah teks HTML yang menyebut membuat halaman/tag/atribut menjadi latihan pecahan interaktif.

**Visual QA wajib:** ukuran keseluruhan strip, jumlah partisi, jumlah bagian diarsir, kesetaraan area, dan grid 10×10 bila dipakai.

**Status:** REVISE P0 — keluarkan operasi penyebut berbeda sebelum video dibuat.

## M06 — Ekspedisi Kota Presisi

**Canva:** https://www.canva.com/design/DAHdfMkpIWY/  
**Isi yang sudah ada:**
1. Sampul perkiraan dan pengukuran.
2. Memilih satuan panjang.
3. Tangga konversi km–m–cm–mm.
4. Massa dengan gram dan kilogram.
5. Luas dengan satuan persegi.
6. Volume dengan kubus satuan.
7. Misi ukur nyata.
8. Penutup.

**Yang sudah baik:** deck mengenalkan panjang, massa, luas dan volume secara konkret; konsep menutup bidang tanpa celah/tumpang tindih sudah sesuai.

**Revisi wajib:**
- **Halaman 2:** fokus pada satuan panjang yang sesuai objek; jelaskan mengapa cm/m dipilih pada contoh. Jangan mengajarkan konversi km/mm secara formal jika tidak didukung batas raw materials.
- **Halaman 3:** tangga konversi km–m–cm–mm terlalu luas untuk cakupan bab yang menekankan cm/m. Ganti dengan relasi sederhana 1 m=100 cm dan contoh konversi yang dibutuhkan. Hindari tangga berantai yang mendorong hafalan faktor tanpa pemahaman.
- **Halaman 4:** batasi massa pada g dan kg; contoh harus menghubungkan benda nyata dengan satuan yang masuk akal. Bila konversi digunakan, gunakan relasi sederhana yang sesuai sumber.
- **Halaman 5:** luas sebagai jumlah satuan persegi konkret; tidak boleh menyisipkan rumus formal luas persegi/persegi panjang. Pastikan satuan persegi menutup bidang tanpa celah/tumpang tindih.
- **Halaman 6:** volume sebagai banyaknya ruang yang diisi kubus satuan; hapus atau jangan menuntut cm³ sebagai prosedur formal jika tidak dijelaskan di raw materials. Gunakan kubus satuan konkret dan hitung isi dengan susunan sederhana.
- **Halaman 7:** aktivitas pengukuran harus meminta perkiraan, pemilihan satuan, pengukuran, pencatatan dan pemeriksaan kewajaran. Hindari target km untuk benda kecil.
- **Checkpoint cara cepat:** sumber bab tidak menetapkan shortcut hitung khusus. Gunakan checkpoint pemilihan satuan/estimasi sebagai pemahaman strategi, bukan menamainya “trik cepat”.
- **Halaman 8:** handoff ke latihan HTML dengan objek/data berbeda.

**Visual QA wajib:** tangga konversi, skala alat ukur/timbangan, ubin satuan, susunan kubus, celah/tumpang tindih, label dimensi.

**Status:** REVISE — kurangi konversi yang terlalu luas; pertahankan model konkret dan periksa semua diagram.

## M07 — Studio Desain Numeria

**Canva:** https://www.canva.com/design/DAHdfOyPzQ0/  
**Isi yang sudah ada:**
1. Sampul transformasi bentuk (putar, balik, geser).
2. Klasifikasi bangun datar.
3. Segi banyak dan bukan segi banyak.
4. Merancang gedung dari potongan bangun.
5. Mengurai satu bentuk.
6. Galeri bangun ruang dengan pernyataan wajah/rusuk/titik sudut.
7. Tantangan HTML dan refleksi.
8. Penutup.

**Temuan akademik penting:** halaman 6 menyatakan bangun ruang memiliki “wajah, rusuk, dan titik sudut” serta mengajak memahami ciri-cirinya. Raw materials G04-M07 membatasi bangun ruang pada pengenalan bentuk (kubus, balok, tabung, kerucut, bola), bukan sifat formal sisi/rusuk/titik sudut.

**Revisi wajib:**
- **Halaman 2:** bila menyebut sisi, sudut dan panjang, batasi pada pengamatan/pengelompokan bangun datar sesuai sumber. Jangan memperkenalkan klasifikasi formal yang belum menjadi target.
- **Halaman 3:** definisi segi banyak harus konsisten: bangun datar tertutup, sisi garis lurus, sisi tidak saling berpotongan selain bertemu pada ujungnya. Contoh dan bukan contoh harus benar.
- **Halaman 4:** gunakan potongan segitiga/segiempat/poligon untuk komposisi; pastikan tidak ada celah atau tumpang tindih bila tugas menyatakan bentuk gabungan rapat.
- **Halaman 5:** tampilkan satu bentuk dan beberapa cara penguraian yang valid; setiap bagian harus benar-benar menutupi bentuk asal tanpa menambah/mengurangi area.
- **Halaman 6:** **hapus istilah dan klaim formal wajah/rusuk/titik sudut.** Ganti dengan pengenalan nama/bentuk benda: kubus, balok, tabung, kerucut, bola; minta siswa mengenali dan mengelompokkan berdasarkan bentuk yang tampak.
- **Checkpoint:** setelah pengenalan bangun ruang, minta siswa mencocokkan benda dengan nama bentuknya atau memilih bentuk yang sesuai dari ciri visual sederhana. Jangan menguji jumlah sisi/rusuk/titik sudut.
- **Halaman 7/8:** ubah bahasa HTML/tag/atribut menjadi latihan komposisi, dekomposisi dan klasifikasi bentuk.

**Visual QA wajib:** bentuk tertutup/terbuka, garis lurus/lengkung, perpotongan, komposisi tanpa celah, identifikasi bangun ruang.

**Status:** REVISE P0 — hapus sifat formal bangun ruang yang di luar cakupan.

## M08 — Detektif Data Numeria

**Canva:** https://www.canva.com/design/DAHdfFRtgB8/  
**Isi yang sudah ada:**
1. Sampul laporan misterius.
2. Membaca tabel.
3. Piktogram; legenda satu gambar = 2 buku.
4. Diagram batang skala satu.
5. Membandingkan dan mengurutkan data.
6. Kesimpulan berbasis bukti.
7. Misi HTML dan refleksi.
8. Penutup.

**Yang sudah baik:** tabel, piktogram, diagram batang skala satu dan kesimpulan berbasis bukti sesuai arah raw materials.

**Revisi wajib:**
- **Halaman 2:** gunakan satu tabel lengkap dengan judul, label kategori, angka dan satuan; narator mencontohkan cara menemukan data yang diminta.
- **Halaman 3:** legenda “=2 buku” harus ditunjukkan langsung pada simbol. Pastikan setiap gambar mewakili 2 buku, sehingga setengah simbol tidak digunakan kecuali legenda secara eksplisit mengizinkannya. Sertakan contoh membaca jumlah dari banyak ikon.
- **Halaman 4:** audit diagram batang secara visual. Tinggi batang harus sebanding dengan angka; sumbu/label angka dimulai dari nol dan setiap interval satu satuan. Pastikan hari dan jumlah buku tidak tertukar.
- **Halaman 5:** contoh urutan 8,11,14,17,22 perlu diberi konteks data dan label satuan. Jangan biarkan siswa mengira urutan angka itu otomatis pola bilangan; ini adalah pengurutan data.
- **Halaman 6:** tambahkan batas kesimpulan. Kesimpulan hanya berlaku untuk data/responden yang disajikan; tidak boleh digeneralisasi ke semua siswa/sekolah bila sampel tidak mewakili populasi.
- **Checkpoint:** uji pembacaan legenda/skala atau apakah sebuah kesimpulan didukung data. Minta siswa menunjukkan bukti angka/kategori, bukan sekadar memilih benar/salah.
- **Halaman 7/8:** tugas HTML harus berupa membaca tabel/piktogram/diagram dan menulis kesimpulan, bukan membuat halaman HTML atau mempelajari tag.

**Batas cakupan:** tidak memasukkan rata-rata, median, modus, peluang, diagram garis, atau skala pecahan.

**Visual QA wajib:** tinggi batang vs angka, baseline nol, label kategori, nilai ikon, konsistensi warna/legenda dan keterbacaan angka.

**Status:** REVISE — isi dasar sesuai; perkuat legenda/skala dan batas inferensi.

## M09 — Misi Besar Numeria

**Canva:** https://www.canva.com/design/DAHdfDENvDY/  
**Isi yang sudah ada:**
1. Sampul masalah festival.
2. Membaca brief dan memilah informasi.
3. Merancang rencana penyelesaian.
4. Mengerjakan dan mencatat alasan (contoh operasi dua langkah).
5. Audit satuan dan kewajaran.
6. Membandingkan strategi A dan B.
7. Debrief tim festival.
8. (Tidak ada halaman tambahan pada desain 8 halaman; urutan perlu dipastikan saat finalisasi.)

**Yang sudah baik:** kerangka Baca → Pilah → Rencanakan → Kerjakan → Periksa → Jelaskan dapat menjadi struktur video transfer.

**Revisi wajib:**
- **Halaman 2:** gunakan contoh yang menunjukkan informasi relevan dan tidak relevan; jelaskan mengapa suatu informasi diabaikan.
- **Halaman 3:** selaraskan enam langkah dengan raw materials: Baca, Pilah, Rencanakan, Kerjakan, Periksa, Jelaskan. Saat ini slide menyebut empat langkah yang sebagian tumpang tindih; perbaiki agar istilah kanonis konsisten.
- **Halaman 4:** contoh tertulis “6+4=10; 10−3=7” harus memiliki cerita dan pertanyaan yang jelas. Jelaskan satuan/konteks; jangan tampilkan operasi tanpa menjelaskan mengapa urutannya dipilih.
- **Halaman 5:** audit satuan dan kewajaran dengan contoh nyata lintas bab, misalnya 2 m menjadi 200 cm sebelum dibagi 25 cm. Jangan hanya tampilkan tiga instruksi abstrak.
- **Halaman 6:** **revisi klaim strategi A/B.** Pernyataan bahwa strategi lebih sedikit langkah otomatis lebih cepat dan lebih kecil kemungkinan salah tidak selalu benar. Bandingkan dua cara sah untuk satu soal tertentu, hitung waktu/ketelitian jika benar-benar diukur, dan jelaskan kondisi pemilihan. Jika tidak ada data uji, hapus klaim “lebih kecil kemungkinan terjadi kesalahan”.
- **Halaman 7:** debrief harus meminta siswa menyampaikan jawaban, alasan, pemeriksaan dan apa yang akan diperbaiki; bukan sekadar evaluasi umum.
- **Contoh lintas bab:** gunakan kasus terverifikasi dari M01–M08, minimal dua domain secara wajar, tanpa memperkenalkan kompetensi baru. Contoh sumber yang dapat dipakai: 2 m=200 cm lalu 200÷25=8 potong; 248+175−96=327 dibanding target 350; 1/2 dari 20=10 dan 1/4 dari 20=5.
- **Shortcut:** status M09 adalah NO_VALID_SHORTCUT sebagai satu metode lintas topik. Ajarkan pemilihan representasi/strategi yang tepat, bukan satu trik umum.

**Visual QA wajib:** urutan langkah, satuan, model masalah, tabel perbandingan strategi dan bukti yang mendasari klaim.

**Status:** REVISE — kerangka baik, tetapi contoh harus lebih kontekstual dan klaim efisiensi harus dibuktikan atau dihapus.

## 4. Rangkuman prioritas revisi

| Prioritas | Desain/halaman | Tindakan |
|---|---|---|
| P0 | M04 p5–p6 | Ganti urutan ambigu dan instruksi faktor; benahi pola tetap. |
| P0 | M05 p6 | Hapus operasi pecahan penyebut berbeda di luar cakupan. |
| P0 | M07 p6 | Hapus sifat formal sisi/rusuk/titik sudut bangun ruang. |
| P1 | M01 p3–p6 | Benahi nilai tempat, nol, perbandingan, dan notasi uraian. |
| P1 | M02 p3–p6 | Lengkapi demonstrasi hitung, regrouping, kompensasi dan cerita dua langkah. |
| P1 | M03 p3–p6 | Perjelas model perkalian/pembagian dan sisa. |
| P1 | M06 p2–p7 | Sederhanakan konversi; perkuat model konkret pengukuran. |
| P1 | M08 p2–p6 | Validasi legenda, skala, tinggi batang dan batas kesimpulan. |
| P1 | M09 p2–p7 | Selaraskan kerangka enam langkah dan hapus klaim strategi tanpa bukti. |
| P1 | Semua deck | Tambahkan cue cara standar/cara cepat (jika sah), checkpoint, penguatan, penutup dan handoff HTML dalam rancangan video/naskah. |
| P2 | Semua deck | Pemeriksaan visual final, subtitle, animasi, keterbacaan, konsistensi brand. |

## 5. Peta penempatan checkpoint dan cara cepat

| Bab | Keputusan cara cepat | Checkpoint yang disarankan |
|---|---|---|
| M01 | Tidak ada shortcut khusus yang harus dipaksakan; ajarkan pembacaan nilai tempat dan perbandingan sistematis. | Setelah demonstrasi membandingkan: mengapa digit puluhan menentukan hasil saat ribuan/ratusan sama? |
| M02 | Kompensasi 199+36 dapat diajarkan dengan syarat koreksi +1/−1 dijelaskan. | Mengapa jumlah tetap sama saat satu bilangan +1 dan bilangan lain −1? |
| M03 | Tidak ada trik universal; gunakan hubungan perkalian-pembagian dan model kelompok. | Pada cerita pembagian, apa yang diketahui: banyak kelompok atau isi tiap kelompok? |
| M04 | Strategi efisien: bandingkan selisih berurutan untuk pola tambah/kurang tetap. | Tunjukkan selisih yang sama dan jelaskan suku berikutnya. |
| M05 | Tidak ada shortcut; model pecahan senilai dan penyebut sama. | Mengapa 1/2 dan 2/4 menunjukkan bagian yang sama? |
| M06 | Tidak ada shortcut konversi luas; fokus pilih satuan dan estimasi masuk akal. | Mengapa benda ini lebih tepat diukur dengan cm daripada m? |
| M07 | Tidak ada shortcut; amati, klasifikasikan, susun/urai bentuk. | Pilih nama bangun ruang dari bentuk benda yang ditampilkan. |
| M08 | Tidak ada shortcut yang aman sebelum membaca judul/label/legenda/skala. | Jika satu ikon = 2 buku, berapa nilai tiga ikon? Tunjukkan legenda yang dipakai. |
| M09 | NO_VALID_SHORTCUT lintas topik; strategi bergantung pada konteks. | Informasi mana yang dipakai, strategi apa dipilih, dan bagaimana memeriksa hasil? |

Checkpoint yang disarankan adalah spesifikasi isi. Kunci, rubrik, hint dan aturan percobaan harus disimpan di kontrak HTML/manifest yang sesuai, bukan diekspos dalam aset video.

## 6. Daftar pemeriksaan visual sebelum Canva dinyatakan lolos

Periksa **setiap halaman** pada 9 deck:
- [ ] Semua angka, tanda operasi, simbol pecahan, satuan, label dan ejaan benar.
- [ ] Diagram/objek sesuai angka yang dinarasikan.
- [ ] Jumlah bagian dan arsiran pecahan tepat.
- [ ] Nilai tempat dan alignment digit tepat.
- [ ] Tinggi batang, baseline, skala dan legenda grafik tepat.
- [ ] Bentuk geometri tertutup/terbuka dan susunan potongan benar.
- [ ] Tidak ada objek tertutup teks, panah yang salah arah, atau label ambigu.
- [ ] Kontras dan ukuran teks cukup pada layar ponsel.
- [ ] Animasi memperlihatkan langkah sesuai urutan narasi dan tidak mengubah makna.
- [ ] Subtitle/caption tidak menutupi angka/diagram.
- [ ] Tidak ada jawaban checkpoint atau latihan yang terlihat sebelum siswa menjawab.
- [ ] Durasi scene memberi waktu membaca dan berpikir; tidak ada jeda kosong panjang.
- [ ] Scene memiliki peran yang jelas dalam video: mengajar, demonstrasi, checkpoint cue, penguatan, kesimpulan atau transisi.

**Bukti visual yang diperlukan:** pratinjau/rekaman setiap halaman pada resolusi presentasi, catatan halaman yang diperiksa, serta daftar temuan dan hasil perbaikan. Audit teks saja tidak cukup untuk menandai checklist visual PASS.

## 7. Alur kerja revisi Canva yang disarankan

1. Revisi P0 terlebih dahulu pada deck yang ada: M04, M05, M07.
2. Revisi P1 per bab berdasarkan daftar halaman di bagian 3.
3. Setelah setiap revisi, baca ulang teks dan periksa preview halaman yang berubah.
4. Cocokkan setiap slide dengan raw materials, references, dan sesi O1/O2/O3 yang akan memakai scene tersebut.
5. Susun naskah narasi dan storyboard video dari deck yang sudah bersih; jangan menjadikan teks slide sebagai naskah final secara otomatis.
6. Tandai cue checkpoint dan segmen penguatan pada manifest video–HTML.
7. Uji satu contoh video dan alur checkpoint end-to-end sebelum render massal.
8. Simpan revisi Canva hanya setelah pemeriksaan halaman yang diubah selesai; catat URL desain, halaman, tanggal, dan bukti.
9. Jangan membuat ulang sembilan deck. Pertahankan aset yang sudah benar dan revisi lokal saja.

## 8. Batas audit dan status

Audit ini didasarkan pada teks desain Canva yang terbaca dan perbandingan dengan raw materials G04-M01 sampai G04-M09 serta standar video pada G04 Master Plan. Metadata desain menunjukkan sembilan presentasi dengan delapan halaman masing-masing (72 halaman).

**Belum diverifikasi secara visual:** bentuk/proporsi diagram, arsiran, posisi objek, kualitas ilustrasi, animasi/transisi aktual, keterbacaan pada perangkat, sinkronisasi subtitle, dan hasil render video. Karena itu status “lolos visual” belum boleh diberikan.

**Belum dilakukan:** penyimpanan perubahan pada desain Canva, pembuatan/ekspor video, implementasi checkpoint interaktif di HTML, dan uji integrasi video–HTML. Dokumen ini tidak menyatakan hal-hal tersebut sudah selesai.

## 9. Sumber otoritatif

- G04 Master Plan & Production Control: `G04-MASTER-PLAN-AND-CONTROL.md`, khususnya standar video interaktif pada bagian 0.3.
- Raw materials bab: `g04-m01/raw-materials.md` sampai `g04-m09/raw-materials.md`.
- G04 shared session architecture, student delivery map, dan HTML-video player contract di folder `g04-shared`.
- Sembilan desain Canva yang ditautkan pada setiap bab di atas.

Jika terdapat konflik, raw materials dan references mengendalikan isi akademik; master plan mengendalikan urutan kerja dan kriteria penutupan; dokumen ini mengarahkan revisi deck Canva untuk keperluan video.
