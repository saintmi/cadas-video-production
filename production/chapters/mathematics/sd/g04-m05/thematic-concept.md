# THEMATIC CONCEPT — G04-M05

## 1. Identitas tema
- **Judul akademik:** Pecahan awal, desimal, persen.
- **Judul siswa:** **Studio Rasa Numeria: Resep, Potongan, dan 100 Kotak**.
- **Premis:** Tim studio kuliner menyiapkan resep dan dekorasi kue. Semua pembagian harus adil: potongan sama besar, resep dibandingkan pada satu keseluruhan yang sama, lalu pola arsiran diterjemahkan ke kisi 100 kotak.
- **Janji belajar:** “Buktikan bagian mana yang lebih besar, temukan pecahan yang nilainya sama, dan baca hubungan pecahan-desimal-persen.”
- **Batas:** persen diperkenalkan sebagai per seratus secara visual, bukan rumus diskon/rasio.

## 2. Karakter dan progres
Siswa adalah *Recipe Designer*. Pemandu: Lila, penjaga studio. Misi: potong kue sama besar, samakan tampilan resep, lalu hias kisi 100 kotak. Lencana: Pemotong Adil, Pembanding Pecahan, Penemu Pecahan Senilai, Penerjemah 100 Kotak. Reward visual tidak menjadi nilai mastery.

## 3. Arsitektur pembelajaran
Usulan 3 sesi online + 1 klinik manual mengikuti ritme kalender CADAS. Satu video utama 5–6 menit dapat mengikat model strip pecahan dan kisi 100 kotak; checkpoint dipisah dalam HTML agar siswa wajib merespons. Video tambahan hanya jika uji beban membuktikan perlu.
- H01: Studio Potong Sama.
- H02: Cermin Pecahan.
- H03: Jembatan 100 Kotak.
- Klinik: audit gambar dan alasan siswa.
- **Refleksi/debrief penutup:** siswa menyatakan apakah keseluruhan dan unit bagian sudah sama, menunjukkan representasi yang membuktikan jawabannya, lalu memperbaiki satu alasan yang keliru. Guru mencatat miskonsepsi tentang penyebut dan kesetaraan untuk tindak lanjut.

## 4. Video utama — “Kue yang Tidak Boleh Dibagi Curang”
1. Hook: dua kelompok menerima kue berbeda ukuran; apakah jumlah potong sama berarti bagian sama? Bangun kebutuhan keseluruhan yang sama.
2. Demonstrasi 3/4 pada strip yang dibagi empat sama besar.
3. Bandingkan 3/8 dan 5/8 dengan unit bagian sama.
4. Lipat strip untuk memperlihatkan 1/2 = 2/4 = 4/8.
5. Ubah kisi 10×10 menjadi 25/100 = 25%; hubungkan 0,25 hanya setelah model.
6. Pause dan checkpoint item baru; jangan menampilkan jawaban sebelum siswa mencoba.

## 5. Mekanik HTML

**Gate wajib sebelum menerima jawaban perbandingan:** tampilkan pemeriksaan “Apakah penyebut kedua pecahan sama dan keseluruhannya sama?” Jika tidak, jangan menjalankan aturan banding pembilang; arahkan siswa ke model strip/representasi dan feedback yang menjelaskan perbedaan unit. Sistem tidak boleh menerima alasan “pembilang lebih besar” sebagai bukti pada penyebut berbeda.
- **Cake Cutter:** siswa membagi strip menjadi bagian sama; sistem menilai kesamaan ukuran, bukan jumlah garis semata.
- **Fraction Mirror:** dua strip ditumpuk untuk menguji kesetaraan.
- **100-Grid Decorator:** arsir sejumlah kotak lalu tulis pecahan per seratus/persen.
- **Decimal Place Lens:** bedakan 0,5 dan 0,05 melalui persepuluhan/perseratusan.
Hint menunjukkan representasi; tidak langsung mengungkap kunci.

## 6. Art direction dan aksesibilitas
Studio cerah, ilustrasi makanan generik tanpa merek. Setiap potongan diberi garis batas dan label; kontras tinggi, tidak mengandalkan warna saja. Interaksi drag punya alternatif tap/keyboard. Sediakan teks untuk narasi, reduced-motion, dan visual yang tidak memotong bagian objek.

## 7. Peta sesi
| Sesi | Hook/tujuan | Media | Aktivitas | Evidence |
|---|---|---|---|---|
| H01 | “Apakah semua potongan benar-benar sama?” | Video segmen pecahan | Potong strip, bandingkan penyebut sama | Representasi dan alasan |
| H02 | “Dua gambar, nilai sama?” | Micro-demo lipatan | Cocokkan pecahan senilai | Menjelaskan kesetaraan |
| H03 | “Berapa bagian dari 100?” | Video segmen kisi | Arsir, tulis desimal/persen | Konversi visual pada domain terpilih |
| Klinik | “Temukan kesalahan pada resep ini.” | Tanpa video wajib | Audit gambar tidak sama besar dan alasan keliru | Penjelasan lisan/tulisan |

## 8. Gate
Tema PROPOSED. Validasi batas desimal/persen, contoh penyebut sama/berbeda, aksesibilitas visual, dan beban materi sebelum produksi.


## 9. Revisi choreography video → HTML

- **Adegan 1 — Potongan adil:** tampilkan strip yang dibagi empat dengan ukuran sama. Prompt: “Apa yang membuat ini benar-benar perempat?” Langsung tunjukkan 3 bagian terpilih dari 4. Tampilkan non-contoh dengan potongan tidak sama besar dan jelaskan mengapa bukan 3/4. HTML memberi strip baru dengan 5/6.
- **Adegan 2 — Banding unit sama:** tampilkan 5/8 dan 3/8 pada keseluruhan identik. Prompt: “Apakah ukuran satu bagiannya sama?” Demonstrasikan 5 unit 1/8 vs 3 unit 1/8. HTML memberi 4/7 vs 2/7.
- **Adegan 3 — Nilai sama:** lipat strip 1/2 menjadi 2/4 lalu 4/8. Jelaskan bahwa panjang arsiran tidak berubah. Tunjukkan kesalahan menambah angka yang sama. HTML memberi 1/3=__/6.
- **Adegan 4 — Seratus kotak:** arsir 25 dari 100; langsung tunjukkan 25/100=0,25=25%. HTML memberi 50 dari 100.

Setiap segmen menampilkan jawaban dan cek setelah demonstrasi, tanpa jeda kosong panjang. Checkpoint HTML harus meminta siswa memilih representasi, memberi alasan singkat, dan menerima hint bertahap. Jawaban/kunci guru tetap privat.
