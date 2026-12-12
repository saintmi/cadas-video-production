# RAW MATERIALS — G04-M03

**Judul akademik:** Perkalian dan pembagian sampai 100  
**Status:** DRAFT AKADEMIK BERBASIS MAPPING — spesifikasi bab rinci belum ditemukan pada sumber yang dipin.  
**Sumber pengendali:** `references.md`

## 1. Batas dan kompetensi
Mapping CADAS menetapkan array, kelompok sama banyak, penjumlahan berulang, pembagian partitif/quotitif, hubungan kali-bagi, dan sisa. Prasyarat: fakta perkalian dan memahami pembagian sebagai makna, bukan hanya prosedur.

Kompetensi operasional draft:
1. Membentuk kelompok sama banyak dan array.
2. Menghubungkan model konkret/gambar dengan penjumlahan berulang dan kalimat perkalian.
3. Memaknai pembagian sebagai membagi rata (partitif) dan menentukan banyak kelompok (quotitif).
4. Menghubungkan perkalian dan pembagian sebagai operasi terkait.
5. Menafsirkan sisa sesuai konteks.
6. Menyelesaikan masalah dalam batas bilangan sampai 100 dan menjelaskan modelnya.

## 2. Materi inti untuk siswa
### Perkalian sebagai kelompok dan array
Contoh: 4 kantong berisi 6 kelereng per kantong. Banyak kelereng = 6+6+6+6 = 24 = 4×6. Pada array, empat baris dengan enam titik per baris juga berjumlah 24. Tegaskan makna faktor berdasarkan cerita; 4 kelompok, masing-masing 6.

### Pembagian partitif dan quotitif
- Partitif: 24 kelereng dibagi rata kepada 4 anak. Setiap anak menerima 6.
- Quotitif: 24 kelereng dimasukkan ke kantong berisi 6. Diperlukan 4 kantong.
Keduanya menghasilkan relasi 24÷4=6 atau 24÷6=4, tetapi pertanyaan dan makna hasil berbeda. Gunakan gambar/benda sebelum simbol.

### Hubungan kali-bagi
Jika 4×6=24, maka 24÷4=6 dan 24÷6=4. Periksa pembagian dengan perkalian. Jangan menyimpulkan bahwa setiap pembagian dalam konteks selalu tanpa sisa.

### Sisa
Contoh: 26 benda dimasukkan ke kantong berisi 6. Diperoleh 4 kantong penuh dan sisa 2. Apakah sisa dapat diabaikan, dibagikan lagi, atau memerlukan kantong tambahan bergantung pada pertanyaan. Siswa wajib menyatakan arti sisa dalam konteks.

**Keamanan materi guru:** kunci dan rubrik hanya untuk area privat guru; tidak dimasukkan ke HTML/video publik siswa.

## 3. Metode inti / Cara Cepat CADAS
**Status: NO_VALID_SHORTCUT_NOT_YET_ESTABLISHED.** Belum ada bukti sumber rinci atau hasil pilot yang cukup untuk menyebut satu trik perkalian/pembagian sebagai Cara Cepat CADAS.
- Kandidat pedagogis (bukan shortcut yang disetujui): model array/kelompok untuk memahami struktur; gunakan hubungan fakta perkalian yang sudah dikuasai untuk memeriksa pembagian.
- Jangan mengklaim array selalu lebih cepat daripada fakta perkalian atau algoritma.
- Jangan memakai trik distributif sebagai shortcut universal tanpa menetapkan domain, pembanding, bukti efisiensi dan uji kasus.
- Keputusan sementara: **NO_VALID_SHORTCUT_NOT_YET_ESTABLISHED** (belum ditemukan metode yang memenuhi standar bukti; bukan pernyataan bahwa shortcut mustahil ada).

### Rencana penemuan dan validasi

Evaluasi kandidat baru wajib mengikuti protokol di [production/chapters/README.md](../../../README.md); status NO_VALID_SHORTCUT_NOT_YET_ESTABLISHED tidak berarti trik harus dipaksakan.
| Uji | Bukti wajib | Status |
|---|---|---|
| Domain | Fakta perkalian, array, pembagian partitif/quotitif, sisa | NEEDS_TEST |
| Kebenaran model | Model dan relasi operasi | VERIFIED_DESIGN — perlu review guru |
| Efisiensi | Bandingkan dengan strategi standar pada soal setara | NOT_TESTED |
| Kasus batas | Faktor 1, hasil 0 bila relevan, pembagian tidak habis dan sisa | NEEDS_TEST |
| Miskonsepsi | Banyak kelompok vs isi kelompok; sisa | NEEDS_TEST |
| Persetujuan | Reviewer/owner | PENDING |

## 4. Contoh item draft
| ID | Prompt | Kunci/reasoning untuk review | Level |
|---|---|---|---|
| G04-M03-D01 | Gambarkan 3 kelompok, masing-masing berisi 8 benda. Tuliskan kalimat perkaliannya. | 3×8=24 | Dasar |
| G04-M03-D02 | 28 benda dibagi rata kepada 4 anak. Berapa tiap anak? | 7 | Dasar |
| G04-M03-M01 | Buat dua array berbeda yang menunjukkan 24. | 3×8 dan 4×6 | Menengah |
| G04-M03-M02 | 26 benda dimasukkan ke kantong berisi 6. Berapa kantong penuh dan sisa? | 4 kantong penuh, sisa 2 | Menengah |
| G04-M03-T01 | Panitia menyiapkan 7 meja dengan 6 kursi per meja. Ada 45 peserta. Berapa peserta yang tidak mendapat kursi? Jelaskan. | 3 peserta tidak mendapat kursi. Kapasitas = 7×6=42; kekurangan = 45−42=3. | Transfer |
| G04-M03-T02 | Bus mini memuat paling banyak 6 siswa. Ada 45 siswa. Berapa bus penuh dan berapa siswa yang menunggu bus berikutnya? | 7 bus penuh dan 3 siswa menunggu; 45=7×6+3. | Transfer |

Item draft bukan kutipan buku; validasi independen diperlukan. Simpan kunci di area privat.

## 5. Miskonsepsi, hint dan feedback
| Error ID | Pola salah | Penyebab yang diuji | Hint | Feedback |
|---|---|---|---|---|
| E01 | 4×6 ditafsirkan 4+6 | Faktor tidak dimaknai | Gambar 4 kelompok dengan 6 benda tiap kelompok | Perkalian menghitung total kelompok sama banyak, bukan menjumlahkan dua faktor. |
| E02 | Jawaban partitif dan quotitif tertukar | Tidak membaca apa yang ditanyakan | Lingkari “berapa tiap anak?” atau “berapa kantong?” | Pembagian dapat mencari isi tiap kelompok atau banyak kelompok; baca satuan hasil. |
| E03 | 26÷6=4 tanpa menyebut sisa | Sisa diabaikan | Susun 26 benda ke kelompok 6 | Ada 4 kelompok penuh dan 2 benda tersisa; jelaskan arti sisa. |
| E04 | Menganggap 3×8 dan 8×3 punya cerita identik | Urutan faktor tidak dihubungkan ke model | Bandingkan 3 baris × 8 kolom dan 8 baris × 3 kolom | Total sama, tetapi interpretasi baris/kolom mengikuti konteks. |

## 6. Paket belajar dan asesmen
Core Learning: kelompok sama banyak, array, dua makna pembagian, hubungan kali-bagi. Game Practice: pabrik menyusun paket dan membagi pesanan; mekanik harus menunjukkan kelompok dan isi. Teacher Test: siswa menggambar model dan menafsirkan sisa. Mastery: masalah transfer dengan informasi kontekstual. Bridge: fakta perkalian/prasyarat pengelompokan.

## 7. Peta sesi draft
| Sesi | Fokus | Aktivitas | Evidence |
|---|---|---|---|
| H01 — Susun Paket | Kelompok sama banyak, array, penjumlahan berulang | Pabrik array | Gambar dan kalimat perkalian |
| H02 — Bagi Pesanan | Partitif dan quotitif | Bagi rata vs isi kantong | Menjelaskan arti hasil bagi |
| H03 — Audit Sisa | Hubungan kali-bagi dan sisa | Paket tidak habis dibagi, cek konteks | Interpretasi sisa |
| Teacher Clinic | Transfer | Masalah paket baru dan penjelasan model | Bukti lisan/tulisan |

Tiga sesi online + satu klinik adalah baseline CADAS, bukan keputusan final. Uji beban dan review guru diperlukan.

## 8. Status
Mapping: tersedia. Materi: draft berbasis mapping. Metode inti: belum ditemukan/diuji. Item: draft. Academic approval: PENDING.

## Persyaratan aksesibilitas media dan HTML

- Semua video menyediakan caption/subtitel yang disinkronkan dan transkrip teks; informasi penting tidak hanya disampaikan melalui audio.
- Semua kontrol interaktif dapat dioperasikan dengan keyboard, memiliki fokus yang terlihat, label instruksional yang jelas, dan urutan fokus yang logis; drag-and-drop wajib memiliki alternatif tap/keyboard.
- Jangan menggunakan warna sebagai satu-satunya pembeda; pastikan kontras teks/kontrol memadai dan teks dapat diperbesar tanpa kehilangan isi.
- Visual matematika memiliki teks alternatif atau deskripsi yang menyampaikan informasi matematisnya; tabel/grafik menyediakan ringkasan tekstual.
- Animasi tidak boleh menjadi satu-satunya cara memahami konsep; sediakan jeda/kontrol gerak dan hormati preferensi reduced-motion.
- Uji checkpoint, hint, dan feedback dengan keyboard serta pembaca layar; kesalahan harus dapat diperbaiki tanpa bergantung pada warna atau suara.
