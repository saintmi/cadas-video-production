# CADAS Prompt Audit Standard — Reusable Production Reference

**Document role:** satu-satunya dokumen audit prompt lintas produksi CADAS. Dokumen ini menjadi standar yang terus direvisi berdasarkan cacat nyata dari hasil gambar/video AI.

**Companion operational prompt:** `MOVIE-MAKER-AI-PROMPT-PACKAGE.md` (untuk G04-M01). Prompt spesifik produksi berikutnya tetap berada dalam satu dokumen prompt produksi masing-masing; standar audit ini digunakan ulang dan diperbarui lintas produksi.

**Status awal:** ACTIVE — baseline v1.0.0  
**Prinsip:** audit prompt dan hasil render; jangan menambah dokumen audit/ledger/addendum/manifest terpisah.

---

## 1. Tujuan dan aturan penggunaan

Gunakan dokumen ini setiap kali menyiapkan atau merevisi prompt gambar, slide, ilustrasi, animasi, atau video AI. Sebelum generate, audit kelengkapan dan konsistensi prompt. Setelah generate, audit hasil visual/audio aktual. Setiap cacat baru ditambahkan sebagai aturan pencegahan di bagian yang relevan dan diterapkan kembali pada prompt produksi aktif.

Dua dokumen saja yang dipelihara untuk setiap paket produksi: (1) dokumen prompt produksi; (2) dokumen audit prompt ini sebagai standar lintas produksi. Jangan membuat dokumen ketiga untuk temuan, checklist, ledger, continuity, atau execution prompts. Detail audit produksi dicatat dalam dokumen prompt aktif atau sebagai entri revisi di sini.

## 2. P0 — Sinkronisasi narasi, angka, dan visual

- Setiap klaim yang diucapkan harus sama dengan keadaan visual pada saat yang sama. Cocokkan nilai, jumlah benda, pecahan, satuan, posisi digit, nol, perbandingan, urutan, operasi, arah, dan perubahan keadaan.
- Pecahan: penyebut = jumlah bagian sama besar; pembilang = jumlah bagian yang dipilih/diarsir. Contoh: narasi 1/4 semangka harus menunjukkan satu semangka utuh dibagi empat bagian sama besar dan tepat satu bagian dipilih. Visual setengah semangka adalah FAIL.
- Bilangan: ucapan, angka tertulis, kartu digit, kolom nilai tempat, bentuk panjang, dan kelompok benda harus mewakili nilai yang sama. Periksa titik pemisah ribuan dan seluruh nol.
- Jumlah benda harus tepat bila adegan mengklaim sedang menggambarkan jumlah tersebut. Benda dekoratif tidak boleh membuat jumlah tampak berbeda.
- Satuan dan skala harus konsisten; jangan menukar cm/m, gram/kg, menit/jam, atau skala visual.
- Perbandingan: posisi, ukuran, panah, tanda, sorotan, dan narasi tidak boleh saling bertentangan.
- Perubahan: keadaan sebelum, aksi, dan keadaan sesudah harus konsisten secara logis/matematis.
- Timing: visual harus muncul sebelum atau bersamaan dengan ucapan, bertahan cukup lama, dan tidak berpindah ke contoh berikutnya terlalu cepat.
- Jika AI tidak dapat menjamin angka/geometri, gunakan footage netral tanpa klaim jumlah dan tambahkan overlay/motion graphic deterministik di post-production.
- Tidak ada toleransi “hampir benar”. Ketidaksesuaian substansial = FAIL dan scene wajib diperbaiki.

## 3. P0 — Kebenaran akademik dan keterikatan sumber

- Setiap angka, istilah, contoh, rumus, instruksi, dan jawaban harus dapat ditelusuri ke materi kanonis produksi.
- Jangan menambahkan contoh atau klaim yang tidak terdapat pada sumber hanya karena tampak cocok secara visual.
- Jangan mengubah tingkat kesulitan, tujuan pembelajaran, atau ruang lingkup bab.
- Jika sumber belum ditemukan atau tidak jelas, tandai BLOCKED—SOURCE REQUIRED; jangan mengarang.
- Periksa ulang perhitungan secara independen, termasuk nilai tempat, dekomposisi, pembulatan, perbandingan, dan jawaban.

## 4. P0 — Prompt harus benar-benar siap salin

- Satu adegan/gambar/klip = satu prompt lengkap yang bisa langsung disalin. Satukan subjek, aksi, komposisi, kamera, gaya, pencahayaan, referensi, output, dan semua larangan dalam satu blok.
- Jangan memaksa pengguna menggabungkan prompt positif, prompt negatif, arahan adegan, dan instruksi teknis dari beberapa lokasi.
- Sebutkan referensi yang harus dilampirkan secara eksplisit; pastikan nama/ID referensi benar-benar tersedia.
- Sebutkan durasi, rasio aspek, resolusi bila relevan, dan apakah audio/teks/karakter diizinkan.
- Hindari frasa kabur seperti “sesuai slide kanonis” tanpa menyebut nilai/aksi yang telah diverifikasi.
- Jangan menggunakan placeholder untuk detail yang seharusnya sudah tersedia. Bila detail sumber memang belum tersedia, tulis placeholder yang jelas sebagai BLOCKED, bukan instruksi seolah siap generate.

## 5. P0 — Kontinuitas visual dan gaya

- Kunci gaya visual, skala pixel/garis, palet, pencahayaan, perspektif, geometri lokasi, prop, dan komposisi.
- Untuk klip berantai, gunakan frame akhir bersih yang benar-benar diterima dari klip sebelumnya; jangan merujuk file/frame yang belum dibuat.
- Jangan mengubah desain karakter atau lokasi antarklip. Gunakan character bible/reference sheet yang telah diverifikasi; jika belum tersedia, jangan menciptakan karakter baru.
- Kamera harus stabil dan gerakan sesuai aksi; hindari flicker, strobing, blur, zoom mendadak, dan perubahan geometri.
- Visual pendidikan harus datar, frontal, bersih, terbaca, dan tidak menempatkan rumus penting pada bidang miring/foto perspektif.

## 6. P1 — Keterbacaan dan desain instruksional

- Teks/rumus memiliki kontras, ukuran, jarak, alignment, dan safe area yang memadai.
- Jangan menaruh informasi penting pada latar ramai atau area yang tertutup objek.
- Jangan mengandalkan warna saja untuk menyampaikan perbedaan.
- Jangan membocorkan jawaban sebelum checkpoint siswa selesai.
- Ilustrasi harus memperjelas isi, bukan sekadar dekorasi atau bertentangan dengan teks.
- Pastikan transisi, jeda, dan durasi tampil memungkinkan siswa membaca dan berpikir.

## 7. P1 — Cacat AI yang wajib diperiksa

- Angka/huruf palsu, pseudo-text, ejaan salah, tanda matematika salah.
- Jumlah objek berlebih/kurang, objek ganda, objek hilang, bagian bentuk tidak sama.
- Proporsi, perspektif, skala, arah gerak, atau relasi spasial salah.
- Identitas karakter, pakaian, warna, ukuran, atau posisi berubah.
- Teks/overlay menutupi objek atau tidak sesuai dengan narasi.
- Scene melompat terlalu cepat, urutan kejadian salah, atau frame awal/akhir rusak.
- Audio, narasi, subtitle, dan gerak visual tidak sinkron.

## 8. Prosedur audit dua tahap

### Sebelum generate — Prompt QA
1. Verifikasi sumber akademik dan tujuan adegan.
2. Cocokkan setiap angka/istilah/aksi dengan narasi dan materi sumber.
3. Periksa prompt mandiri: bisa langsung copy-paste tanpa menyusun ulang instruksi.
4. Periksa referensi, continuity, durasi, format, gaya, dan negative constraints.
5. Tandai setiap data yang belum ada sebagai BLOCKED; jangan generate bagian yang bergantung pada data itu.

### Setelah generate — Render QA
1. Tonton/periksa hasil aktual, bukan hanya prompt atau storyboard.
2. Periksa frame pada saat klaim narasi disebut; gunakan OCR/vision untuk membantu, tetapi verifikasi matematis secara deterministik.
3. Cocokkan audio dan visual pada timeline yang sama.
4. Periksa frame awal, tengah, akhir, transisi, jumlah benda, bentuk, angka, teks, dan kontinuitas.
5. Cacat P0 = FAIL dan regenerate/edit; P1 = perbaiki sebelum final; P2 = catat jika tidak memengaruhi pembelajaran/identitas.

Pemeriksaan otomatis boleh berjalan paralel (validasi teks/angka, OCR, pemeriksaan frame, metadata, durasi, rasio aspek). Pemeriksaan ini adalah QA internal, bukan persetujuan guru/siswa. Pemilik proyek tetap memegang keputusan akademik dan visual akhir; tidak ada human gate guru/siswa yang menghambat proses pengembangan.

## 9. Klasifikasi hasil

| Status | Definisi |
|---|---|
| PASS | Semua P0 dan P1 terpenuhi; hasil render aktual sudah diperiksa. |
| PASS WITH NOTES | P0 terpenuhi; catatan P2 tidak mengganggu makna, akurasi, atau keterbacaan. |
| FAIL | Ada satu saja cacat P0, atau cacat P1 yang mengganggu pembelajaran/hasil. |
| BLOCKED | Sumber, narasi/audio, referensi, atau aset wajib belum tersedia sehingga verifikasi tidak mungkin dilakukan. |
| NOT TESTED | Belum ada hasil render aktual yang diperiksa. Prompt yang tampak benar tidak otomatis PASS. |

## 10. Riwayat pembelajaran audit — G04-M01

| ID | Temuan nyata / pola risiko | Aturan pencegahan yang dimasukkan | Status awal |
|---|---|---|---|
| AUD-G04-01 | Narasi pecahan dapat menyebut 1/4 tetapi visual AI menunjukkan 1/2. | Cocokkan pembilang, penyebut, pembagian sama besar, dan bagian terpilih; mismatch = FAIL. | RULE ACTIVE |
| AUD-G04-02 | Visual angka/nilai tempat dapat tidak sesuai ucapan atau overlay. | Sinkronisasi klaim per scene dan waktu; gunakan overlay deterministik. | RULE ACTIVE |
| AUD-G04-03 | Instruksi “sesuai slide kanonis” tidak cukup untuk prompt mandiri. | Cantumkan nilai/aksi persis yang telah diverifikasi atau tandai BLOCKED. | RULE ACTIVE |
| AUD-G04-04 | Kumpulan paket/objek dekoratif dapat memberi kesan jumlah yang tidak dimaksud. | Tegaskan objek dekoratif tidak mewakili jumlah; angka pasti hanya di overlay. | RULE ACTIVE |
| AUD-G04-05 | Klaim audit prompt/storyboard bisa disalahartikan sebagai validasi hasil video. | Prompt QA dan Render QA terpisah; jangan PASS sebelum memeriksa render aktual. | RULE ACTIVE |
| AUD-G04-06 | Instruksi review dua orang dapat menjadi human gate yang tidak diinginkan. | Gunakan dua jalur QA teknis; tidak mensyaratkan persetujuan guru/siswa. | RULE ACTIVE |

## 11. Template entri revisi berikutnya

Tambahkan baris baru hanya jika ditemukan pola cacat atau peningkatan yang dapat digunakan ulang pada produksi selanjutnya.

| Tanggal | Produksi/adegan | Cacat atau risiko teramati | Akar masalah | Aturan prompt/audit yang direvisi | Status verifikasi render |
|---|---|---|---|---|---|
| YYYY-MM-DD | [ID] | [deskripsi singkat] | [akar masalah] | [aturan reusable] | NOT TESTED / PASS / FAIL |

## 12. Kebijakan pemeliharaan

- Dokumen ini terus direvisi; jangan membuat dokumen audit baru untuk tiap bab atau produksi.
- Setiap aturan baru harus bersifat reusable dan ditulis ringkas, tidak mengulang seluruh prompt produksi.
- Temuan spesifik yang hanya berlaku pada satu scene ditulis di dokumen prompt produksi, bukan menambah dokumen pendukung.
- Setiap revisi dokumen prompt harus memicu audit ulang terhadap prompt terkait dan pemeriksaan render aktual jika aset sudah ada.
- Jangan menghapus aturan lama yang mencegah cacat berulang; tandai superseded jika aturan berubah.
- Semua pekerjaan dilakukan pada branch `main`; jangan membuat branch baru.
