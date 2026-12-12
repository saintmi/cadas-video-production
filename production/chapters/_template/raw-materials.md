# RAW MATERIALS — {{CHAPTER_CODE}}

> **Fungsi:** sumber tunggal isi akademik per bab. Dokumen ini menjadi dasar authoring video, HTML Learning Package, latihan, asesmen, teacher guide, serta metadata publik.  
> **Status awal:** DRAFT — tidak boleh dipakai untuk produksi final selama ada PENDING/BLOCKED pada bagian kritis.  
> **Sumber kebenaran:** `references.md` dan sumber kurikulum yang dipin. Konflik tidak boleh diselesaikan dengan asumsi.

## 0. Kontrol dokumen dan status
- Chapter code/title:
- Subject/program/grade/phase/semester:
- Curriculum source + immutable commit/version:
- Mapping row / competency IDs:
- Raw-material version:
- Author / academic reviewer / approver:
- Status: `SOURCE_AUDIT_REQUIRED | DRAFT | ACADEMIC_REVIEW | APPROVED`
- Affected outputs and revalidation status:

**Aturan sumber:** bedakan kutipan/sintesis sumber resmi, mapping internal CADAS, keputusan akademik, dan usulan pedagogis. Setiap klaim penting memiliki rujukan halaman/bagian/ID sumber. Jangan menciptakan nomor halaman, kompetensi, contoh “dari buku”, atau kunci yang tidak didukung sumber.

## 1. Identitas akademik, capaian, dan batas materi
- Judul akademik resmi:
- Ringkasan kompetensi:
- Learning objectives terukur (kata kerja + kondisi + bukti keberhasilan):
- Prasyarat dan diagnostik awal:
- Cakupan wajib:
- Yang dikecualikan / belum boleh diajarkan:
- Hubungan dengan bab sebelum/sesudah:
- Perbedaan jalur Reguler vs TKA (jika relevan):
- Istilah, notasi, representasi, satuan, domain:

Buat crosswalk: sumber → pernyataan/kompetensi → submateri → sesi/HTML → bukti asesmen. Tandai setiap interpretasi mapping yang belum disahkan.

## 2. Peta konsep dan urutan pengajaran
Jabarkan tiap subkonsep dalam urutan prasyarat yang masuk akal:
- apa yang harus dipahami siswa;
- representasi konkret/visual/simbolik atau bentuk evidensi sesuai mata pelajaran;
- miskonsepsi yang mungkin;
- hubungan antar-subkonsep;
- batas generalisasi dan kasus pengecualian.

Jangan mengubah urutan menjadi urutan video sebelum dependensi konsep dianalisis.

## 3. Metode pembelajaran dan prosedur
Untuk setiap metode:
- Method ID dan nama:
- Tujuan / tipe tugas:
- Kapan digunakan dan kapan tidak:
- Prasyarat:
- Langkah operasional lengkap:
- Alasan konseptual/aturan yang mendasari:
- Bukti validitas / sumber:
- Alternatif benar:
- Kasus batas, pengecualian, domain:
- Kesalahan umum dan deteksi:
- Cara memeriksa hasil:
- Status: `CANDIDATE | VALIDATED | APPROVED | RETIRED`.

### 3A. Matematika — Cara Cepat CADAS (wajib dianalisis)
Setiap bab Matematika harus mengevaluasi apakah ada metode cepat yang sahih; bukan berarti wajib mengarang shortcut.
- Target tipe soal dan batas penggunaan.
- Langkah cepat yang dapat dilakukan siswa.
- Pembuktian matematis / alasan kesetaraan.
- Contoh cocok dan non-contoh.
- Uji tanda negatif, nol, pecahan, koefisien, angka besar/kecil, satuan, bentuk khusus sesuai topik.
- Perbandingan soal setara dengan metode standar: jumlah langkah, waktu beberapa percobaan, akurasi, kemampuan menjelaskan.
- Risiko miskonsepsi dan aturan fallback ke metode standar.
- Bukti pilot/benchmark, sampel dan prosedur pengukuran.
- Status metode dan persetujuan reviewer.

Gunakan `NO_VALID_SHORTCUT` beserta alasan ketika tidak ada metode yang benar-benar lebih efisien. Metode kandidat bukan metode resmi. Metode alternatif benar tetap diterima; akurasi jawaban dan penguasaan metode resmi dinilai terpisah.

## 4. Contoh kerja dan demonstrasi
Untuk setiap kompetensi inti siapkan beberapa contoh bertingkat:
1. contoh konsep/representasi;
2. contoh prosedural langkah demi langkah;
3. contoh Cara Cepat CADAS (hanya bila APPROVED);
4. contoh non-contoh / kesalahan sengaja;
5. contoh transfer dalam konteks baru.

Setiap contoh memuat soal/stimulus lengkap, informasi diketahui, target, penalaran, tiap langkah, hasil, verifikasi, kemungkinan alternatif sah, dan apa yang harus terlihat pada visual. Soal yang akan muncul pada video ditandai ID; soal latihan HTML harus merupakan item berbeda atau variasi transfer yang benar-benar menguji pemahaman, bukan sekadar salin angka.

## 5. Bank item dan answer/rubric specification
Gunakan ID stabil. Tiap item:
- Item ID / versi / kompetensi / tingkat kesulitan;
- stimulus lengkap (termasuk bacaan/tabel/gambar/data yang diperlukan);
- prompt dan format respons;
- jawaban yang diharapkan;
- langkah/metode yang diterima;
- validator deterministik bila memungkinkan;
- rubrik dan aturan kredit parsial;
- miskonsepsi yang diukur / distraktor rationale;
- feedback benar/salah dan hint berjenjang;
- alternatif jawaban/metode yang sah;
- confidence / teacher-review condition;
- status review dan sumber asal (official / adapted / authored / synthetic).

Kunci jawaban, rubrik internal, dan bahan penilaian guru bersifat privat; jangan dimasukkan ke aset video publik, HTML siswa, metadata YouTube, atau manifest publik.

## 6. Miskonsepsi, hint, feedback dan diferensiasi
Untuk setiap error pattern, catat bukti respons (bukan dugaan diagnosis dari satu jawaban), kemungkinan penyebab, hint 1→2→3, koreksi konseptual, item lanjutan, serta kapan perlu intervensi guru. Bedakan kesalahan konsep, prosedur, hitung, bahasa/interpretasi, dan input.

## 7. Peta sesi dan desain asesmen
Jumlah video, sesi online, sesi manual, durasi dan soal **ditentukan dari analisis kompetensi dan kalender yang disetujui**, bukan template angka tetap.
Untuk tiap sesi tulis:
- Session ID/title;
- tujuan dan prasyarat;
- konsep/metode yang diajarkan;
- materi bacaan/visual;
- video + segmen yang relevan;
- guided practice;
- independent practice;
- challenge/transfer;
- bukti yang disimpan dan asesmen;
- kebutuhan teacher clinic/intervensi;
- beban waktu realistis.

Bedakan CADAS Regular (pemahaman, latihan bertahap, retensi) dari TKA Intensive (blueprint, diagnosis, strategi ujian, timer terkonfigurasi, simulasi) tanpa menghapus keterkaitan kompetensi.

## 8. Bukti penguasaan (dimensi harus dipisah)
Rancangkan bukti terpisah untuk:
- Concept Mastery;
- Standard Method Mastery;
- Fast Method Mastery (bila metode disetujui);
- Independent Problem Solving;
- Exam Fluency (bila relevan);
- Retention.

Pilih instrumen sesuai kompetensi: MCQ, multiple answer, true/false, matching, ordering, short answer, numeric, structured essay, oral/practical, interactive/timed. Jangan menyimpulkan mastery dari menonton video atau satu soal.

## 9. Paket data pembelajaran untuk HTML
Siapkan spesifikasi konten terstruktur:
- tujuan, materi, ilustrasi, metode, contoh dan video YouTube embed;
- latihan, soal baru, hint, feedback, asesmen dan konfigurasi timer bila relevan;
- Package ID, Subject ID, Competency IDs, version, assessment config, asset refs, status dan reviewer/approver;
- jawaban dan rubrik guru dipisah secara privat;
- batas copy/paste dan translation mengikuti kebijakan Learning Player; jangan mengandalkan HTML semata untuk kontrol keamanan;
- save/resume, autosave, submit, event, offline/reconnect dan progress mengikuti kontrak aplikasi.

HTML adalah pengalaman tunggal siswa. Video, bacaan, metode, latihan, dan asesmen tidak boleh menjadi tugas terpisah. AI bukan guru; materi dan feedback pembelajaran ditetapkan dan disetujui manusia. AI membantu penilaian/analisis sesuai kewenangan aplikasi.

## 10. Aksesibilitas, bahasa dan keselamatan belajar
- Bahasa sesuai usia, eksplisit dan tidak ambigu.
- Semua informasi audio juga tersedia lewat caption/transkrip.
- Rumus, gambar, tabel, grafik memiliki deskripsi tekstual yang relevan.
- Keyboard/tap, fokus terlihat, label jelas, kontras dan pembesaran teks.
- Drag/drop memiliki alternatif; animasi memiliki kontrol/reduced motion.
- Timer opsional/terkonfigurasi sesuai paket dan kebijakan guru, bukan tekanan default.
- Feedback tidak menghukum atau mempermalukan; retry dan hint tersedia.

## 11. Pemeriksaan, approval dan perubahan
Checklist wajib:
- [ ] Sumber dan versi diverifikasi langsung; page/section pin akurat.
- [ ] Mapping, kompetensi, prasyarat dan pengecualian lengkap.
- [ ] Konsep/notasi/perhitungan/kunci/rubrik diverifikasi akademik.
- [ ] Cara Cepat dianalisis; bukti validasi/approval atau NO_VALID_SHORTCUT dicatat.
- [ ] Contoh video dan item HTML saling berbeda namun berkorespondensi.
- [ ] Hint/feedback dan alternatif benar diperiksa.
- [ ] Teacher-only materials dipisah.
- [ ] HTML data contract, aksesibilitas dan Learning Player policy dipenuhi.
- [ ] Human academic approval terikat ke versi/hash dokumen.
- [ ] Perubahan sumber membatalkan approval/output terkait sampai revalidation.

## 12. Riwayat keputusan
| Date | Decision ID | Decision/change | Evidence | Approver | Affected outputs |
|---|---|---|---|---|---|
| | | | | | |
