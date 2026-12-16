# Production chapter dossiers


## Mandatory Mathematics session planning reference

For all Mathematics Regular Grades 4–9 and TKA Grades 6/9, **read the [single canonical Session Planning and Curriculum Mapping](../curriculum/mathematics/regular/grade-4-9-session-planning.md) before beginning chapter authoring or HTML production**. It decides the baseline chapter/domain scope and allocation, including how many online sessions—and therefore how many integrated HTML packages—a chapter requires. Each dossier must record this source and its specific class/program/chapter row, cycle count, online/manual session count, target window, prerequisite, exclusions, and O1 focus. Do not maintain parallel grade-wise mapping documents or invent session/HTML counts in a dossier.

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
For CADAS final product and cross-repository decisions, `cadas-cara-cerdas/docs/ROADMAP.md` is the final authority. Within the production domain, official curriculum/source references and approved academic decisions govern content; `cadas-video-production` owns the current active dossier and supplier evidence. Legacy source pins identify provenance, not an alternative current authoring location. Dossier production never silently overrides an official source or approved academic decision. Green CI/rendered media is not academic approval. Keep Reguler and TKA separate; version every output and mark affected outputs `NEEDS_REVALIDATION` when any source document changes.


## Protokol evaluasi strategi efisien/Cara Cepat (versi revisi untuk persetujuan owner)

**Status: PROPOSED — belum disahkan owner, belum dijalankan pada siswa, dan belum menghasilkan bukti efektivitas empiris.** Backtest komputer hanya memeriksa konsistensi matematis pada kasus yang diuji; bukan bukti penghematan waktu, pemahaman, transfer, atau retensi siswa.

### A. Pisahkan tiga tingkat bukti
1. **Verifikasi matematis meja:** bukti/identitas, domain, non-contoh, kasus batas, dan perbandingan prosedur standar. Laporkan jumlah kasus dan semua kegagalan; jangan menyebutnya hasil belajar.
2. **Pilot kelayakan:** menguji apakah instruksi, item paralel, pencatatan waktu, rubrik, dan prosedur dapat dijalankan. Sampel ditentukan oleh tujuan kelayakan dan kapasitas, bukan angka ajaib. Pilot tidak dipakai untuk menyimpulkan efektivitas definitif.
3. **Studi konfirmatori:** hanya setelah pilot; ukuran sampel ditentukan melalui analisis daya berbasis efek minimum bermakna secara pendidikan, variasi hasil pilot, tingkat kesalahan, dan kehilangan data. Tidak ada N=30/45/60 yang otomatis cukup. Catat asumsi, alpha, power, efek target, dan metode perhitungan sebelum pengumpulan data. **Penanggung jawab:** seorang analis statistik/peneliti pendidikan yang kompeten, ditunjuk tertulis oleh owner/reviewer, menyiapkan dan menandatangani analisis daya sebelum rekrutmen; gunakan perangkat lunak statistik tervalidasi (mis. R dengan paket yang sesuai atau G*Power bila modelnya didukung), sertakan versi perangkat, paket, parameter, skrip, dan output yang dapat direproduksi. Reviewer metodologi memeriksa kesesuaian model daya dengan desain dan unit randomisasi.

   **Template parameter untuk diisi dan disahkan sebelum studi (contoh struktur, bukan nilai baku):** desain/unit randomisasi: `[within-student berpasangan / kelompok / klaster]`; hipotesis dan arah uji: `[ditetapkan dari pertanyaan studi]`; alpha: `[mis. 0,05 dua sisi, dengan justifikasi]`; power target: `[mis. 0,80 atau lebih, dengan justifikasi]`; efek minimum bermakna secara pendidikan: `[ditetapkan owner/reviewer sebelum studi, beserta satuan dan dasar]`; estimasi variasi/korelasi: `[dari pilot/literatur yang relevan]`; kehilangan data/attrition: `[asumsi dan dasar]`; metode/perangkat dan versi: `[nama, versi, paket]`; output wajib: `[skrip, parameter lengkap, hasil ukuran sampel, sensitivitas]`. Jangan menyalin angka contoh sebagai default otomatis; analis harus membenarkan setiap asumsi untuk desain dan hasil utama yang dipilih.

### B. Desain dan pengendalian bias
- Utamakan desain within-student crossover bila kedua strategi dapat dipelajari tanpa carryover yang merusak: setiap siswa mengerjakan dua set item paralel, satu dengan strategi kandidat dan satu dengan prosedur pembanding.
- Acak dan seimbangkan urutan strategi (AB/BA); acak urutan item; gunakan item paralel yang tidak identik agar hafalan jawaban tidak menjadi keuntungan.
- Berikan instruksi dan waktu latihan yang sama; catat paparan/pengalaman awal, kemampuan prasyarat, kelas, dan kondisi pelaksanaan.
- Lakukan pra-tes prasyarat. Tetapkan aturan eksklusi, data hilang, bantuan guru, dan penghentian sebelum melihat hasil.
- Jika carryover tidak dapat dikendalikan, gunakan kelompok paralel dengan randomisasi yang layak, baseline kemampuan, dan analisis yang menyesuaikan baseline/klaster. Jangan mengatribusikan selisih kelompok yang tidak setara pada metode.

### C. Ukuran hasil wajib
Catat per siswa dan per item: (1) akurasi; (2) waktu dengan aturan mulai/berhenti seragam; (3) langkah yang benar-benar dilakukan; (4) jenis/tingkat kesalahan; (5) kemampuan menjelaskan mengapa strategi berlaku; (6) soal transfer baru/non-rutin; dan (7) retensi tertunda bila diklaim.
- Kecepatan bukan hasil utama bila akurasi/pemahaman turun. Laporkan distribusi waktu dan median; jelaskan penanganan jawaban salah/timeout.
- Rubrik alasan/transfer harus memiliki deskriptor teramati, contoh jangkar, dan pelatihan penilai. Gunakan dua penilai independen pada sampel memadai; laporkan persentase kesepakatan dan Cohen's kappa/weighted kappa sesuai skala. Nilai ≥0,70 adalah sinyal minimum untuk meninjau reliabilitas, bukan jaminan universal; bila lebih rendah, revisi rubrik dan nilai ulang.
- Tetapkan margin non-inferioritas akurasi/pemahaman bersama reviewer sebelum studi. Jangan menetapkan margin setelah melihat data.

### D. Analisis dan keputusan
- Untuk desain berpasangan, analisis selisih dalam siswa; laporkan estimasi efek, interval kepercayaan (mis. bootstrap berpasangan), distribusi, dan hasil per domain/tingkat kemampuan. Untuk desain berkelompok, gunakan analisis sesuai struktur randomisasi/klaster.
- Klaim lebih efisien hanya dipertimbangkan bila waktu membaik dan interval ketidakpastian mendukung manfaat, sementara akurasi/pemahaman tidak melewati margin penurunan dan miskonsepsi tidak meningkat. Ambang manfaat praktis ditetapkan owner/reviewer sebelum studi; 20% bukan ambang universal.
- Jika interval lebar, hasil tidak konsisten, transfer/retensi gagal, atau keamanan akademik diragukan, simpulkan BELUM KONKLUSIF / PERLU REVISI, bukan EFISIEN.
- Simpan data anonim, protokol, instrumen, skrip analisis, versi materi, dan deviasi. Data siswa memerlukan izin sesuai kebijakan dan perlindungan identitas.
- Hasil pilot/studi bukan approval otomatis. Status tetap CANDIDATE sampai reviewer/owner meninjau bukti dan mencatat keputusan. Metode yang tidak memenuhi syarat domain/efisiensi diturunkan menjadi strategi konsep atau NO_VALID_SHORTCUT.

### E. Prasyarat persetujuan
Sebelum pilot, owner/reviewer menyetujui tertulis: domain, pembanding, item paralel, desain/randomisasi, ukuran sampel dan alasannya, hasil utama/sekunder, margin non-inferioritas, rubrik, analisis, etika/izin, dan aturan keputusan. Setiap dossier wajib merujuk protokol ini dari bagian strategi/Cara Cepat di raw-materials.md.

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
