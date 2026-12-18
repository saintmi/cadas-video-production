# RAW MATERIALS — G06R-M06
**Judul:** Bangun ruang, visualisasi dan peta  
**Status:** DRAFT AKADEMIK — SIAP REVIEW

## 1. Kompetensi dan tujuan
Siswa mengonstruksi/mengurai kubus, balok dan gabungannya; mengenali karakteristik; menafsirkan tampak depan, atas dan samping; serta menentukan lokasi pada peta berpetak.

Tujuan:
- Mengidentifikasi sisi, rusuk dan titik sudut kubus/balok.
- Menjelaskan jaring-jaring sebagai susunan sisi yang dapat dilipat menjadi bangun ruang.
- Membuat/dekomposisi susunan kubus satuan.
- Menentukan tampak dari arah yang ditetapkan dan menggabungkan informasi beberapa tampak.
- Membaca peta berpetak dengan urutan baris/kolom yang konsisten.

## 2. Karakteristik dan jaring-jaring
Kubus memiliki 6 sisi persegi sama ukuran, 12 rusuk sama panjang dan 8 titik sudut. Balok memiliki 6 sisi persegi panjang, 12 rusuk dan 8 titik sudut; sisi berhadapan sama ukuran. Kubus adalah balok khusus.
Jaring-jaring adalah susunan sisi yang dapat dilipat menjadi bangun ruang tanpa tumpang tindih. Tidak semua susunan enam persegi adalah jaring-jaring kubus; sisi harus dapat menutup enam arah tanpa bertabrakan.

## 3. Susunan dan tampak
Tetapkan arah depan sebelum membuat gambar.
- Tampak depan: lebar dan tinggi yang terlihat dari arah depan.
- Tampak atas: jejak petak dan susunan dari atas; tidak selalu menunjukkan tinggi.
- Tampak samping: kedalaman dan tinggi dari sisi yang ditetapkan.
Kubus tersembunyi tetap bagian dari bangun. Dua bangun berbeda dapat memiliki satu tampak yang sama; cocokkan dua atau tiga tampak untuk mengurangi ambiguitas.

Contoh: alas 2×2 terdiri dari empat kubus; satu kubus tambahan diletakkan di atas petak depan-kiri. Tampak atas tetap empat petak. Dari depan (baris depan menghadap pengamat), kolom kiri setinggi dua dan kolom kanan setinggi satu.

## 4. Peta berpetak
Peta memiliki label baris dan kolom. Jika baris huruf dan kolom angka, B-4 berarti baris B kolom 4. Nyatakan orientasi utara/selatan atau arah depan jika relevan. Jangan menukar urutan baris dan kolom.

## 5. Cara Cepat CADAS — prosedur tiga tampak yang konsisten
Tidak ada shortcut universal untuk visualisasi ruang. Gunakan prosedur:
1. tetapkan arah depan dan orientasi;
2. baca lapisan bawah ke atas;
3. buat tampak atas sebagai jejak petak;
4. buat tampak depan dan samping dari arah yang ditetapkan;
5. cocokkan semua tampak dan periksa kubus tersembunyi.
Prosedur ini adalah cara pemeriksaan, bukan trik untuk menebak. Status: NO_VALID_SHORTCUT_CANDIDATE.

## 6. Contoh kerja
1. Balok panjang 5, lebar 2, tinggi 3: tampak depan 5×3, atas 5×2, samping 2×3.
2. Susunan alas 2×2 dan satu kubus di atas petak kiri depan: jejak tampak atas tetap 4 petak; tinggi kolom kiri 2, kanan 1 dari arah depan yang ditentukan.
3. Pada peta baris A–D dan kolom 1–5, lokasi C-4 adalah perpotongan baris C dan kolom 4.

## 7. Bank soal dan validator
| ID | Soal | Jawaban | Validator |
|---|---|---|---|
| G06R-M06-Q001 | Sisi kubus? | 6 | Hitung sisi unik. |
| G06R-M06-Q002 | Rusuk kubus? | 12 | Rusuk unik. |
| G06R-M06-Q003 | Titik sudut balok? | 8 | Pertemuan rusuk. |
| G06R-M06-Q004 | Kubus termasuk balok khusus? | Ya | Tiga dimensi sama. |
| G06R-M06-Q005 | Berapa sisi jaring-jaring kubus? | 6 persegi | Satu sisi untuk tiap arah. |
| G06R-M06-Q006 | Apakah enam persegi yang tersusun 3×2 selalu menjadi jaring-jaring kubus? | Tidak | Saat dilipat sisi dapat bertabrakan/tidak menutup. |
| G06R-M06-Q007 | Tampak depan balok 5×2×3 (panjang×lebar×tinggi)? | 5×3 | Panjang dan tinggi. |
| G06R-M06-Q008 | Tampak atas balok 5×2×3? | 5×2 | Panjang dan lebar. |
| G06R-M06-Q009 | Tampak samping balok 5×2×3? | 2×3 | Lebar dan tinggi. |
| G06R-M06-Q010 | Tampak atas alas 2×2 memiliki berapa petak? | 4 | 2×2. |
| G06R-M06-Q011 | Satu kubus ditambah di atas salah satu petak mengubah jejak tampak atas? | Tidak | Jejak tetap 4 petak. |
| G06R-M06-Q012 | Kubus tertutup tetap bagian susunan? | Ya | Bangun 3D tetap ada meski tidak terlihat dari satu arah. |
| G06R-M06-Q013 | B-4 pada peta berarti? | Baris B kolom 4 | Urutan label. |
| G06R-M06-Q014 | Mengapa arah depan perlu ditetapkan? | Agar tampak tidak ambigu | Orientasi harus konsisten. |
| G06R-M06-Q015 | Apakah satu tampak selalu cukup menentukan bangun? | Tidak | Bangun berbeda bisa punya satu tampak sama. |
| G06R-M06-Q016 | Balok 4×3×2, tampak depan jika panjang 4 dan tinggi 2? | 4×2 | Gunakan dimensi sesuai arah. |

## 8. Miskonsepsi dan feedback
| Error | Gejala | Hint | Feedback |
|---|---|---|---|
| E01 | Menganggap kubus bukan balok. | Apakah panjang, lebar dan tinggi boleh sama? | Kubus adalah balok khusus. |
| E02 | Menganggap semua susunan enam persegi adalah jaring-jaring. | Coba lipat sisi ke enam arah. | Sisi tidak boleh bertabrakan dan harus menutup bangun. |
| E03 | Menghapus kubus tersembunyi. | Periksa susunan dari arah lain. | Kubus yang tertutup tetap ada. |
| E04 | Menukar tampak depan dan samping. | Arah mana yang ditetapkan sebagai depan? | Tetapkan orientasi sebelum menggambar. |
| E05 | Menukar baris dan kolom. | Label huruf mewakili apa? | Gunakan urutan baris-kolom yang dinyatakan. |

## 9. Peta sesi
| Sesi | Jenis | Fokus | Bukti |
|---|---|---|---|
| M06-C1-O1 | Online | Karakteristik kubus/balok dan jaring-jaring. | 10 item sifat dan net. |
| M06-C1-O2 | Online | Konstruksi/dekomposisi susunan dan tiga tampak. | 10 visualisasi. |
| M06-C1-O3 | Online | Peta berpetak dan lokasi. | 8 item baris/kolom. |
| M06-C1-MANUAL | Manual | Klinik model ruang dan peta. | Model fisik dan observasi. |
| M06-C2-O1 | Online | Rekonstruksi dari dua/tiga tampak. | Susunan beralasan. |
| M06-C2-O2 | Online | Kubus tersembunyi dan hitung per lapisan. | Jumlah kubus tanpa hitung ganda. |
| M06-C2-O3 | Online | Peta berpetak dan rute multi-langkah. | Lokasi/rute tepat. |
| M06-C2-MANUAL | Manual | Klinik integrasi bangun dan peta. | Rubrik observasi. |

## 10. Gerbang review
Validasi semua jaring-jaring dengan model lipat, orientasi kamera, tampak dan peta. Ilustrasi harus memiliki teks alternatif dan tidak menyembunyikan informasi penting.

## Alokasi kanonik dan bukti siklus kedua
Mapping kanonik menetapkan 2 siklus (6 online + 2 manual). Siklus kedua memperkuat rekonstruksi multi-tampak, kubus tersembunyi, perhitungan per lapisan dan rute peta. Tidak boleh dikurangi menjadi 1 siklus tanpa revisi mapping oleh otoritas kurikulum.
