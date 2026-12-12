# Production chapter dossiers

Gunakan [CHAPTER-REGISTRY.md](CHAPTER-REGISTRY.md) sebagai inventaris seluruh bab/domain yang terpetakan.

## Standar setiap dossier: tepat tiga dokumen kerja
- `references.md`: sumber akademik, pin commit, cakupan, prasyarat, pengecualian dan keputusan.
- `raw-materials.md`: konsep, metode inti, contoh, soal/kunci, validator, miskonsepsi dan feedback.
- `thematic-concept.md`: tema, delivery kepada siswa, jumlah video/sesi, teknik latihan, checkpoint, visual dan pengalaman belajar.

`README.md` adalah pintu masuk; `chapter.json` adalah metadata mesin. Keduanya bukan dokumen sumber keempat/kelima. File video, HTML, subtitle, audio, manifest dan QA adalah deliverables yang disimpan dalam folder bab.

## Aturan metode inti Matematika
Setiap bab Matematika wajib menganalisis dan menetapkan satu metode inti CADAS yang sahih dan efisien bila tersedia. Cara Cepat harus:
1. menyelesaikan tipe soal yang jelas;
2. mempunyai alasan/bukti matematis;
3. lebih ringkas/cepat daripada prosedur pembanding pada domain yang dinyatakan;
4. diuji pada variasi representatif dan kasus batas;
5. menyertakan contoh cocok, non-contoh, syarat dan risiko salah pakai;
6. mendapat persetujuan reviewer/owner sebelum status APPROVED.

Jika tidak ada shortcut yang benar-benar valid, dokumentasikan keputusan `NO_VALID_SHORTCUT` dan alasan. Jangan mengarang trik demi memenuhi label. Jawaban benar dengan cara lain tetap diterima, tetapi penguasaan metode inti dicatat terpisah dari akurasi jawaban.

## Source authority and release
Academic source repository is authoritative. Dossier production never silently replaces it. Green CI/rendered media is not academic approval. Keep Reguler and TKA separate; version every output and mark affected outputs `NEEDS_REVALIDATION` when any source document changes.


## Protokol uji efisiensi Cara Cepat (usulan untuk persetujuan owner)

Status protokol: **PROPOSED — belum disahkan owner dan belum ada hasil pilot**. Semua metode tetap `CANDIDATE_NEEDS_VALIDATION` sampai bukti dan persetujuan reviewer/owner tersedia.

1. Tetapkan satu domain sempit dan syarat penggunaan metode kandidat; siapkan pasangan soal setara yang mengukur kompetensi sama dan tingkat kesulitan sebanding.
2. Gunakan kelompok/urutan pengerjaan yang seimbang untuk mengurangi efek latihan. Catat waktu penyelesaian, akurasi, jumlah langkah yang benar-benar dilakukan, jenis kesalahan, dan kemampuan siswa menjelaskan alasan.
3. Rekomendasi ambang awal auditor (perlu persetujuan owner): pilot minimal 30 siswa; klaim efisiensi hanya dipertimbangkan bila median waktu turun sekurang-kurangnya 20% **tanpa penurunan akurasi yang bermakna** dan tanpa kenaikan miskonsepsi/risiko salah pakai.
4. Laporkan hasil per domain, bukan hanya rerata gabungan. Sertakan contoh/non-contoh, kasus batas, data mentah anonim, dan keterbatasan sampel.
5. Jika ambang tidak tercapai atau pemahaman menurun, jangan sebut metode itu lebih cepat; pertahankan sebagai strategi konsep atau nyatakan `NO_VALID_SHORTCUT`.
6. Hasil pilot bukan approval otomatis. Status `APPROVED` hanya dapat diberikan setelah reviewer/owner meninjau bukti dan mencatat keputusan.

Jangan mengadakan pilot sebelum protokol ini disetujui owner. Untuk setiap dossier, rujuk protokol ini dari bagian Cara Cepat di `raw-materials.md`.


## Numeria World Bible — continuity draft

Seluruh bab G04 berlangsung di Kota Numeria. Pemandu bukan karakter yang muncul tanpa hubungan: mereka adalah warga dan pekerja kota yang memiliki tugas berbeda, lalu bergabung dalam kepanitiaan festival pada G04-M09.

| Bab | Pemandu/peran | Hubungan dalam dunia Numeria |
|---|---|---|
| G04-M01 | Nara — penjaga arsip | Menjaga data kode dan arsip pengiriman kota. |
| G04-M02 | Petugas gudang dan kurir | Mengelola persediaan dan distribusi; berkoordinasi dengan arsip Nara. |
| G04-M03 | Perancang/pengelola pabrik | Menyusun paket dan membagi pesanan untuk gudang kota. |
| G04-M04 | Bima — pengelola festival/pola jadwal | Mengatur jadwal lampu, susunan kursi, dan pola dekorasi festival. |
| G04-M05 | Lila — penjaga Studio Rasa | Menyiapkan resep dan konsumsi untuk kegiatan kota. |
| G04-M06 | Raka — ketua ekspedisi | Mengukur jalur, logistik, dan ruang penyimpanan. |
| G04-M07 | Timo — arsitek kota | Merancang bentuk taman, papan petunjuk, dan miniatur gedung. |
| G04-M08 | Sita — reporter muda | Memeriksa laporan dan menyampaikan data yang didukung bukti. |
| G04-M09 | Tim festival Numeria | Mengumpulkan para pemandu/warga sebelumnya dalam satu misi lintas kompetensi. |

Kontinuitas ini adalah usulan naratif, bukan fakta akademik. Nama/peran yang belum tercantum eksplisit pada thematic concept harus dikonfirmasi saat finalisasi cerita; jangan menambah dialog atau latar yang mengubah cakupan matematika. Visual, nama, dan karakter dapat berkembang, tetapi istilah, angka, dan tujuan belajar tetap tunduk pada raw materials.
