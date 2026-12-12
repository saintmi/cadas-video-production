# Standard Universal Produksi Materi — Semua Mata Pelajaran

**Status: DRAFT STANDARD untuk diterapkan lintas jenjang dan mata pelajaran; perubahan khusus mata pelajaran harus dicatat sebagai addendum, bukan menghapus standar umum.**

Standar ini mengatur dua dokumen sumber utama setiap bab: `raw-materials.md` dan `thematic-concept.md`. Dokumen `references.md` tetap menjadi pengendali sumber akademik. Ketiganya harus saling tertaut dan memiliki ID stabil.

## 1. Prinsip pengendali
1. **Source-first:** kompetensi, batas, istilah, dan kedalaman mengikuti sumber kurikulum/ATP/buku yang dipin. Jangan menambah atau mengurangi cakupan secara diam-diam.
2. **Teach-to-learn:** setiap konsep harus berakhir pada kemampuan yang dapat diamati, bukan hanya paparan informasi.
3. **Evidence traceability:** setiap tujuan belajar ditautkan ke penjelasan, contoh, latihan transfer, umpan balik, dan bukti mastery.
4. **Age and level fit:** bahasa, beban kognitif, prasyarat, durasi, dan representasi sesuai jenjang.
5. **No invented efficacy:** metode baru/teknik cepat tidak boleh diklaim efektif sebelum bukti dan review yang sesuai.
6. **Separate academic and media approval:** CI hijau, visual bagus, dan video selesai bukan bukti kebenaran akademik.
7. **Accessibility and inclusion:** materi tidak boleh bergantung pada satu kanal sensorik atau satu cara interaksi saja.

## 2. Kontrak minimum `raw-materials.md`
Setiap bab wajib memiliki bagian berikut.

### A. Identitas dan batas
- Kode, judul akademik, jenjang/fase, versi, status.
- Sumber pengendali dan tautan ke `references.md`.
- Kompetensi/tujuan belajar yang terukur.
- Cakupan yang termasuk dan tidak termasuk.
- Prasyarat wajib dan diagnostik singkat.
- Istilah resmi, definisi operasional, serta istilah yang harus dihindari/diperkenalkan kemudian.

### B. Materi inti
Untuk setiap kompetensi:
- Penjelasan konsep dengan bahasa sesuai usia.
- Representasi yang relevan (teks, diagram, benda konkret, audio, demonstrasi, data, atau contoh kontekstual).
- Contoh worked example lengkap: masalah, keputusan/strategi, langkah, alasan, hasil, dan verifikasi.
- Non-contoh atau batas penggunaan bila berpotensi terjadi salah konsep.
- Variasi bertahap: dasar, sedang, transfer, dan bila sesuai non-rutin.
- Kesalahan umum, diagnosis berbasis pola respons, hint bertingkat, feedback korektif, dan tindak lanjut.
- Kunci/rubrik/validator untuk area guru yang terpisah dari materi publik siswa.

### C. Standar latihan dan asesmen
- Setiap item memiliki ID, kompetensi, tingkat kesulitan, prompt, jawaban/kriteria, alasan, validator, dan status review.
- Item video dan item HTML tidak boleh identik bila HTML dimaksudkan menguji transfer; gunakan konteks/angka/data berbeda dengan konsep sasaran sama.
- Hint tidak langsung membocorkan jawaban; feedback menjelaskan mengapa respons benar/salah dan langkah berikutnya.
- Asesmen harus mengukur tujuan yang dinyatakan; jangan mengklaim mastery dari satu item.
- Tetapkan kriteria mastery, percobaan ulang, bantuan, remediasi, dan bukti penguasaan sebelum produksi.
- Jumlah item dan latihan mandiri mengikuti kebijakan program/jenjang yang terdokumentasi, bukan asumsi umum.

### D. Metode/strategi khusus mata pelajaran
- Nyatakan prosedur standar dan strategi alternatif yang sah.
- Jika mengajukan teknik efisien/Cara Cepat: jelaskan domain, bukti, pembanding, prasyarat, contoh, non-contoh, kasus batas, risiko, dan cara verifikasi.
- Labeli CANDIDATE sampai diuji dan disetujui; gunakan NO_VALID_SHORTCUT bila tidak ada teknik khusus yang valid.
- Jangan memaksa semua mata pelajaran memiliki shortcut.
- Pada Bahasa, IPA, IPS, Seni, dan mata pelajaran lain, strategi dapat berupa teknik membaca, observasi, argumentasi, analisis sumber, eksperimen, atau proses kreasi—bukan harus algoritma cepat.

### E. Validasi dan status
Setiap klaim/soal memiliki status: DRAFT, CHECKED, REVIEW_REQUIRED, APPROVED, atau REJECTED.
Pisahkan hasil hitung otomatis, verifikasi sumber, review ahli, pilot siswa, dan persetujuan owner.
Sertakan tanggal, reviewer, versi sumber, keputusan, dan alasan.

## 3. Kontrak minimum `thematic-concept.md`
Dokumen ini menerjemahkan isi akademik menjadi pengalaman belajar; tema tidak boleh mengubah atau menambah kompetensi.

### A. Konsep kreatif
- Judul yang menarik bagi usia sasaran namun tetap menjelaskan misi/masalah.
- Premis dunia/cerita dan relevansinya dengan kehidupan siswa.
- Karakter/pemandu, tujuan, motivasi, hubungan antarkarakter, dan kontinuitas antarbab bila serial.
- Konflik/tantangan yang hanya dapat diselesaikan dengan kompetensi bab.
- Visual identity: lokasi, objek, warna, ikon, properti, dan aturan kesinambungan.
- Hindari tema dekoratif yang tidak memperkuat tujuan belajar atau stereotip yang tidak perlu.

### B. Struktur setiap video/pelajaran
Setiap video harus memiliki storyboard per segmen:
1. Hook singkat: masalah/pertanyaan yang memancing rasa ingin tahu.
2. Tujuan: kemampuan yang akan dikuasai.
3. Prompt aktif: siswa diminta memprediksi/mencoba sebentar.
4. Demonstrasi berpemandu: penyaji segera memperagakan langkah dan alasan; jangan menahan siswa dalam jeda kosong panjang.
5. Verifikasi: hasil diperiksa dengan cara yang sesuai konsep.
6. Miskonsepsi: tampilkan kesalahan yang realistis dan koreksinya.
7. Variasi/transfer: satu contoh tambahan yang menguji apakah strategi dipahami.
8. Ringkasan: aturan inti dan kapan strategi berlaku.
9. Jembatan ke HTML: tantangan baru yang berbeda dari contoh video.

Untuk setiap segmen cantumkan ID, durasi, visual, narasi, teks layar/caption, aksi siswa, jawaban/penjelasan, serta referensi kompetensi/item di raw materials. Durasi ditetapkan berdasarkan beban konsep dan kalender, bukan angka seragam.

### C. Pengalaman HTML/interaktif
- HTML memperluas pembelajaran video melalui tugas transfer, bukan sekadar mengulang jawaban.
- Setiap aktivitas memuat tujuan, instruksi, input, hint bertingkat, feedback, validasi, kriteria selesai, dan penyimpanan progres.
- Kontrol harus aksesibel: keyboard, fokus terlihat, label jelas, urutan logis, alternatif drag-and-drop, kontras, pembesaran teks.
- Sediakan teks/transkrip/caption untuk informasi audio dan alternatif nonwarna untuk informasi visual.
- Jelaskan kapan siswa boleh lanjut, kapan perlu remediasi, dan apa yang disimpan.
- Hindari timer atau gamifikasi yang menghukum siswa tanpa alasan pedagogis.

### D. Kontinuitas serial
- Buat story bible untuk karakter, latar, aturan dunia, istilah, dan kronologi.
- Catat cameo/rujukan bab sebelumnya dan alasan naratifnya.
- Tema lintas mata pelajaran boleh serupa hanya jika kompetensi dan konteksnya relevan; jangan sekadar mengganti label karakter.
- Simpan output, sumber proyek, versi, aset, subtitle, audio, HTML, dan QA di folder bab masing-masing.

## 4. Peta keterlacakan wajib
Setiap bab memelihara matriks dengan kolom minimum:
`LO_ID | source_ref | raw_section | video_segment_id | worked_example_id | HTML_task_id | hint_feedback_id | mastery_evidence | reviewer_status`.
Tidak boleh ada tujuan belajar tanpa pembelajaran dan asesmen; tidak boleh ada item tanpa tujuan/sumber; setiap perubahan sumber memicu pemeriksaan dampak dan status NEEDS_REVALIDATION pada output terkait.

## 5. Penetapan jumlah sesi dan durasi
- H01/H02/H03 boleh dipakai sebagai kelompok topik sementara, bukan otomatis jumlah sesi final.
- Hitung sesi dari tujuan belajar, prasyarat, kesulitan, latihan, umpan balik, asesmen, dan kalender sekolah.
- Pisahkan sesi tatap muka, tugas online, belajar mandiri, remediasi, dan asesmen.
- Catat menit tiap aktivitas dan total beban siswa/guru; validasi terhadap ritme program yang disetujui.
- Jangan mengunci jumlah video dari jumlah sesi atau sebaliknya tanpa analisis; satu video dapat mendukung beberapa aktivitas, satu sesi dapat menggunakan beberapa media.
- Perubahan kalender atau jumlah pertemuan wajib memperbarui peta sesi dan deliverables.

## 6. Gate audit dan rilis
1. Source gate: rujukan primer, halaman/bagian, versi, dan crosswalk terverifikasi.
2. Academic gate: akurasi, kedalaman, bahasa, prasyarat, cakupan, dan kunci ditinjau ahli.
3. Instructional gate: urutan, beban, diferensiasi, feedback, transfer, dan mastery ditinjau.
4. Creative/media gate: tema, storyboard, aset, narasi, subtitle, visual, dan kontinuitas.
5. Product gate: HTML, aksesibilitas, penyimpanan progres, kompatibilitas, dan tes browser.
6. Release gate: seluruh blocker ditutup, persetujuan owner/reviewer tercatat, versi artefak dipin, dan CI/test lulus.

**PASS hanya diberikan jika seluruh gate wajib untuk tahap tersebut lulus.** Status parsial harus ditulis jelas (mis. BACKTEST PASS; SOURCE REVIEW PENDING), tidak diringkas menjadi PASS keseluruhan.

## 7. Checklist cepat reviewer
- [ ] Tujuan belajar tepat dan tertaut ke sumber.
- [ ] Tidak ada kompetensi hilang/ditambahkan tanpa keputusan.
- [ ] Istilah dan tingkat kedalaman sesuai jenjang.
- [ ] Worked example benar dan alasannya jelas.
- [ ] Video mengajak siswa berpikir dan menunjukkan demonstrasi.
- [ ] HTML memakai item transfer berbeda dan feedback bertahap.
- [ ] Kunci/rubrik terpisah dari materi publik.
- [ ] Beban dan jumlah sesi dihitung dari kalender dan workload.
- [ ] Aksesibilitas dan alternatif interaksi tersedia.
- [ ] Semua temuan, reviewer, versi, dan keputusan tercatat.
