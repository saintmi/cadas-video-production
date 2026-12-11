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
