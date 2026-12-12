# RAW MATERIALS — G04-M02

**Judul akademik:** Penjumlahan dan pengurangan sampai 1.000  
**Status:** DRAFT AKADEMIK BERBASIS MAPPING — spesifikasi bab rinci belum ditemukan pada sumber yang dipin.  
**Sumber pengendali:** `references.md`

## 1. Batas dan kompetensi
Mapping Kelas 4 menetapkan: makna penjumlahan/pengurangan, strategi mental, algoritma, regrouping, estimasi, serta soal cerita satu dan dua langkah. Prasyarat: nilai tempat dan operasi dasar; memilih operasi dari konteks.

Kompetensi operasional draft:
1. Menjelaskan penjumlahan sebagai penggabungan/penambahan dan pengurangan sebagai mengambil/menentukan selisih.
2. Menyelesaikan penjumlahan dan pengurangan bilangan cacah dalam batas sampai 1.000.
3. Memilih strategi mental atau algoritma tertulis sesuai bilangan dan konteks.
4. Menjelaskan regrouping sebagai pertukaran 10 satuan ↔ 1 puluhan dan 10 puluhan ↔ 1 ratusan.
5. Mengestimasi dan memeriksa kewajaran hasil.
6. Memilih operasi untuk soal cerita satu dan dua langkah.

**Catatan sumber:** rumusan rinci ini adalah operasionalisasi mapping CADAS, bukan kutipan spesifikasi buku bab terpisah. Jangan klaim ada canonical chapter 2 sebelum sumbernya ditemukan dan dicrosswalk.

## 2. Materi inti untuk siswa
### Makna operasi
- Penjumlahan menggabungkan dua kuantitas atau menambahkan kuantitas.
- Pengurangan dapat berarti mengambil sebagian, mencari sisa, atau mencari selisih antara dua kuantitas.
- Soal cerita harus dibaca untuk menentukan hubungan kuantitas; kata tertentu saja tidak selalu menentukan operasi.

### Strategi nilai tempat dan algoritma
Contoh penjumlahan: 248 + 135.
- Ratusan: 200 + 100 = 300.
- Puluhan: 40 + 30 = 70.
- Satuan: 8 + 5 = 13.
- Gabungkan: 300 + 70 + 13 = 383. Bentuk bersusun dapat menunjukkan regrouping 13 satuan menjadi 1 puluhan dan 3 satuan.

Contoh pengurangan: 402 − 178.
- 402 = 4 ratusan, 0 puluhan, 2 satuan.
- Tukar 1 ratusan menjadi 10 puluhan; kemudian tukar 1 puluhan menjadi 10 satuan.
- 12 − 8 = 4 satuan; 9 − 7 = 2 puluhan; 3 − 1 = 2 ratusan.
- Hasil 224. Visual bundel harus menunjukkan pertukaran, bukan “meminjam angka” tanpa makna.

### Strategi mental dan estimasi
Pilih strategi berdasarkan struktur bilangan, lalu jelaskan alasan. Contoh kompensasi: 199 + 36 dapat dihitung sebagai 200 + 36 − 1 = 235. Teknik ini berlaku karena 199 dinaikkan 1 lalu hasil dikurangi 1; jangan mengubah satu suku tanpa kompensasi.
Estimasi: 398 + 205 kira-kira 400 + 200 = 600; hasil tepat 603 masuk akal di sekitar 600.

### Soal cerita
Contoh draft: Gudang memiliki 286 paket, menerima 147 paket, lalu mengirim 95 paket. Banyak paket akhir = 286 + 147 − 95 = 338. Siswa harus menuliskan urutan perubahan dan memeriksa kewajaran.

**Keamanan materi guru:** kunci dan rubrik hanya untuk area privat guru; tidak dimasukkan ke HTML/video publik siswa.

## 3. Cara Cepat CADAS — status kandidat

Evaluasi efisiensi dan persetujuan metode wajib mengikuti protokol di [production/chapters/README.md](../../../README.md); hasil hitung komputer bukan bukti kecepatan belajar siswa.
### Kandidat: kompensasi ke bilangan bulat puluhan/ratusan
- **Tipe soal:** penjumlahan/pengurangan ketika salah satu bilangan dekat dengan puluhan/ratusan penuh.
- **Contoh:** 199 + 36 = 200 + 36 − 1 = 235.
- **Dasar:** jika (a=b-d), maka (a+c=(b+c)-d). Untuk pengurangan, kompensasi harus menjaga kesetaraan; misalnya (503-198=503-200+2=305).
- **Syarat:** siswa memahami nilai tempat dan menjaga kompensasi dengan tanda yang benar.
- **Non-contoh:** 199 + 36 ≠ 200 + 36; koreksi −1 wajib.
- **Batas:** bukan metode tunggal untuk semua penjumlahan/pengurangan; tidak boleh dipakai tanpa menunjukkan kompensasi.
- **Pembanding:** algoritma bersusun tetap valid dan lebih cocok bila bilangan tidak dekat nilai bulat atau siswa belum memahami kompensasi.
- **Status:** CANDIDATE — belum diuji efisiensi, variasi item, atau disetujui reviewer. Jangan label APPROVED.

### Uji wajib
| Uji | Item/variasi | Status |
|---|---|---|
| Penjumlahan dekat ratusan | 199+36; 398+125 | NEEDS_TEST |
| Dua suku perlu koreksi | 299+398 = 300+400−1−2; miskonsepsi lupa salah satu koreksi | NEEDS_TEST |
| Pengurangan dekat ratusan | 503−198; 700−299 | NEEDS_TEST |
| Kompensasi tanda | bedakan +1 dan −1 | NEEDS_TEST |
| Regrouping lintas nol | 402−178; 600−257 | NEEDS_TEST |
| Efisiensi | bandingkan langkah mental vs algoritma | NEEDS_TEST |
| Batas metode | bilangan tidak dekat kelipatan 10/100 | NEEDS_TEST |
| Persetujuan | reviewer/owner | PENDING |

## 4. Contoh item draft
| ID | Prompt | Kunci/reasoning untuk review | Level |
|---|---|---|---|
| G04-M02-D01 | Hitung 326+142 dengan uraian nilai tempat. | 468; 300+100, 20+40, 6+2. | Dasar |
| G04-M02-D02 | Hitung 704−281. | 423; kurangi per nilai tempat dengan regrouping sesuai kebutuhan. | Dasar |
| G04-M02-M01 | Hitung 199+46 dengan kompensasi. | 200+46−1=245. | Menengah |
| G04-M02-M02 | Hitung 602−298 dan jelaskan kompensasinya. | 602−300+2=304. | Menengah |
| G04-M02-T01 | Gudang memiliki 385 kotak, menerima 168, lalu mengirim 219. Berapa sisa? | 385+168−219=334. | Transfer |
| G04-M02-T02 | Hitung 700−299 dengan strategi mental dan jelaskan koreksinya. | 401; 700−300+1. | Transfer |
| G04-M02-T03 | Gudang memiliki 385 paket, menerima 168 paket, lalu mengirim 219. Di gudang juga ada 12 rak. Berapa sisa paket? | 334 paket; informasi 12 rak tidak diperlukan untuk menghitung perubahan stok. | Transfer |

Item dan kunci ini dikembangkan sebagai draft, bukan kutipan buku; wajib dicek independen dan kunci tetap privat.


## 5. Miskonsepsi, hint, feedback
| Error ID | Pola salah | Penyebab yang diuji | Hint | Feedback |
|---|---|---|---|---|
| E01 | 199+36=236 | Lupa mengoreksi setelah 199 dinaikkan menjadi 200 | “Jika 199 dinaikkan menjadi 200, apa yang berubah?” | 200+36=236, tetapi karena 199 dinaikkan 1, hasil harus dikurangi 1 menjadi 235. |
| E02 | 503−198=303 | Mengurangi 200 tanpa koreksi | Bandingkan 198 dengan 200 | Mengurangi 200 terlalu banyak 2; tambahkan kembali 2. |
| E03 | 402−178 gagal saat puluhan nol | Regrouping tidak dipahami | Gambar 4 ratusan dan 2 satuan; tukar bertahap | 1 ratusan menjadi 10 puluhan, lalu 1 puluhan menjadi 10 satuan. |
| E04 | Memilih operasi hanya dari kata “lebih” | Membaca kata kunci, bukan relasi | Gambar kuantitas awal, perubahan, dan akhir | Tentukan hubungan kuantitas pada cerita sebelum memilih operasi. |

## 6. Paket belajar dan asesmen
Core Learning: makna operasi, model nilai tempat, regrouping dan kompensasi. Game Practice: bengkel stok dengan perubahan masuk/keluar, bukan sekadar lomba cepat. Teacher Test: soal multi-langkah dan penjelasan strategi. Mastery: pilih strategi paling efisien untuk bilangan bervariasi. Bridge: bundel basis sepuluh dan fakta operasi dasar.

## 7. Peta sesi draft
| Sesi | Fokus | Aktivitas | Evidence |
|---|---|---|---|
| H01 — Penerimaan Stok | Makna tambah/kurang dan model nilai tempat | Simulasi gudang masuk/keluar | Memilih operasi dari relasi |
| H02 — Bengkel Regrouping | Algoritma dan pertukaran nilai tempat | Bundel satuan/puluhan/ratusan | Menjelaskan regrouping |
| H03 — Jalur Pintas Aman | Strategi mental, kompensasi, estimasi, soal 1–2 langkah | Tantangan strategi dan cek kewajaran | Strategi benar + alasan kompensasi |
| Teacher Clinic | Transfer | Soal konteks baru, siswa menjelaskan | Bukti lisan/tulisan |

Tiga sesi online + satu klinik adalah baseline CADAS; perlu uji beban dan review sumber sebelum dikunci.

## 8. Status
Mapping: tersedia. Materi rinci: draft berbasis mapping. Metode kompensasi: kandidat belum disetujui. Item: draft. Academic approval: PENDING.

## Persyaratan aksesibilitas media dan HTML

- Semua video menyediakan caption/subtitel yang disinkronkan dan transkrip teks; informasi penting tidak hanya disampaikan melalui audio.
- Semua kontrol interaktif dapat dioperasikan dengan keyboard, memiliki fokus yang terlihat, label instruksional yang jelas, dan urutan fokus yang logis; drag-and-drop wajib memiliki alternatif tap/keyboard.
- Jangan menggunakan warna sebagai satu-satunya pembeda; pastikan kontras teks/kontrol memadai dan teks dapat diperbesar tanpa kehilangan isi.
- Visual matematika memiliki teks alternatif atau deskripsi yang menyampaikan informasi matematisnya; tabel/grafik menyediakan ringkasan tekstual.
- Animasi tidak boleh menjadi satu-satunya cara memahami konsep; sediakan jeda/kontrol gerak dan hormati preferensi reduced-motion.
- Uji checkpoint, hint, dan feedback dengan keyboard serta pembaca layar; kesalahan harus dapat diperbaiki tanpa bergantung pada warna atau suara.


## 7A. Revisi cluster topik dan kontrak pembelajaran

H03 lama terlalu padat karena menggabungkan strategi mental/kompensasi, estimasi, serta soal cerita 1–2 langkah. Revisi berikut memecahnya menjadi cluster topik yang terpisah. Ini **bukan penetapan jumlah sesi final**; alokasi sesi ditentukan setelah kalender dan beban belajar diverifikasi.

| Cluster | Tujuan terukur | Contoh video (ID) | Praktik HTML berbeda (ID) | Bukti |
|---|---|---|---|---|
| H03A — Strategi Cerdas | Memilih strategi mental/kompensasi dan memeriksa hasil dengan estimasi | VID-M02-H03A: 199+36; 602−298 | HTML-M02-H03A: 298+47; 701−398 | Jawaban, langkah kompensasi, alasan pilihan |
| H03B — Cerita Gudang | Memodelkan relasi kuantitas dan menyelesaikan soal satu/dua langkah | VID-M02-H03B: 286+147−95 | HTML-M02-H03B: stok awal 425, masuk 138, keluar 267; jelaskan urutan operasi | Model, urutan operasi, satuan dan cek kewajaran |

**Urutan demonstrasi wajib untuk tiap teknik:** tampilkan soal utuh → prompt pikir singkat → guru langsung memperagakan langkah → jelaskan alasan matematis → nyatakan dan cek jawaban → tunjukkan kesalahan umum → variasikan angka/konteks → berikan tugas HTML baru dengan hint bertahap dan feedback. Tidak ada jeda kosong panjang.

**Contoh hitung HTML retest:** 298+47=345; 701−398=303; 425+138−267=296. Kunci tetap di dokumen privat guru, bukan HTML siswa.

Setiap cluster harus dipecah menjadi sesi aktual hanya jika kalender dan estimasi durasi menunjukkan kebutuhan. Untuk setiap sesi aktual, lengkapi estimasi menit per aktivitas, jumlah item, prasyarat, dependensi, kriteria selesai dan bukti mastery. H03A/H03B saat ini hanya ID cluster sementara.
