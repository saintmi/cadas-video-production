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
