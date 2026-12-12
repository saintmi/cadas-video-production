# THEMATIC CONCEPT — G04-M04

## 1. Identitas tema
- **Judul akademik:** Faktor, kelipatan, pola bilangan.
- **Judul siswa:** **Kota Numeria: Festival Pola dan Mesin Kelipatan**.
- **Premis:** Festival kota akan dibuka, tetapi lampu panggung, kios, dan jalur pengunjung harus disusun dengan pola yang konsisten. Siswa menjadi *Pattern Engineer* yang menemukan susunan berulang, memeriksa faktor dan kelipatan, serta memperbaiki kode pola yang hilang.
- **Janji belajar:** “Temukan aturan di balik susunan, buktikan dengan pasangan dan lompatan, lalu pecahkan bagian yang hilang.”
- **Pembeda:** bab ini tentang struktur pengelompokan dan keteraturan; bukan menghitung stok (M02) atau membagi paket (M03).

## 2. Dunia, karakter, progres
Pemandu: Bima, teknisi festival. Tantangan: lampu harus menyala pada interval yang tepat; kursi harus dapat disusun menjadi baris sama panjang; pola ubin harus berlanjut konsisten. Lencana: Detektif Faktor, Penjelajah Kelipatan, Pembaca Pola, Pemecah Kode Kosong. Reward visual tidak menggantikan bukti akademik.

## 3. Arsitektur sesi dan media
Usulan tiga sesi online dan satu klinik manual mengikuti ritme operasional CADAS, bukan keputusan final kalender. Satu video utama 4–5 menit cukup untuk memperkenalkan hubungan faktor-kelipatan melalui array; animasi pola dan kotak kosong dapat dijelaskan sebagai micro-demonstration di HTML. Tambahkan video kedua hanya bila uji pemahaman menunjukkan satu video tidak cukup.
- H01: Peta Pasangan — faktor.
- H02: Jadwal Lampu — kelipatan dan pola berulang.
- H03: Kode Festival — pola aditif dan nilai hilang.
- Pemetaan lencana → sesi: Detektif Faktor → H01; Penjelajah Kelipatan → H02; Pembaca Pola → H03; Pemecah Kode Kosong → H03 (checkpoint persamaan) dan klinik transfer.

**Guardrail naskah:** konteks dua lampu hanya pengantar kelipatan bersama. Gunakan frasa “kelipatan yang sama pertama”; jangan menyebut atau mengajarkan istilah KPK/FPB formal pada materi siswa kelas 4.
- Klinik: transfer lintas representasi.
- **Refleksi/debrief penutup:** siswa menjelaskan aturan yang dipakai, menunjukkan bukti pasangan faktor atau lompatan, lalu menyebut satu contoh baru dan satu batas penerapan. Guru mencatat alasan yang masih keliru sebagai tindak lanjut.


## 4. Video utama
**“Mengapa Lampu Festival Menyala Bersamaan?”**
1. Hook: dua lampu berkedip tiap 3 dan 4 langkah; kapan keduanya menyala pada langkah yang sama? (Gunakan ini sebagai pengantar pola kelipatan, jangan memperluas ke KPK formal).
2. Demonstrasi array 12 kursi: susun baris dan kolom untuk menemukan pasangan faktor.
3. Bedakan faktor (membentuk 12) dengan kelipatan (3,6,9,…).
4. Checkpoint HTML: klasifikasikan contoh baru dan jelaskan alasan.
5. Transisi: siswa membuat pola sendiri dan menemukan nilai yang hilang.

## 5. Mekanik latihan
- **Meja Susun Kursi:** buat array; sistem menerima orientasi baris/kolom yang ekuivalen.
- **Panel Jadwal Lampu:** lompatan sama pada garis bilangan; siswa memilih angka yang termasuk kelipatan.
- **Jalur Ubin:** hitung pertambahan unit pada pola visual; lanjutkan dua tahap.
- **Ruang Kode Kosong:** isi kotak dalam kalimat matematika lalu verifikasi substitusi.
Hint bertahap mengarahkan siswa memeriksa pasangan, selisih, atau hubungan; tidak langsung memberi hasil.

## 6. Visual dan bahasa
Festival malam yang cerah, bukan layar gelap. Visual lampu, ubin, kursi, dan garis bilangan harus menunjukkan jumlah secara akurat. Beri label angka/teks; jangan mengandalkan warna. Instruksi pendek: “Temukan pasangan”, “Uji jarak lompatan”, “Buktikan aturanmu”. Hindari timer pada pengenalan awal.

## 7. Peta pengalaman
| Sesi | Hook dan tujuan | Demonstrasi | Checkpoint/evidence |
|---|---|---|---|
| H01 | “Bisakah 12 kursi dibagi menjadi baris sama panjang?” | Array dan pasangan perkalian | Daftar faktor dengan alasan |
| H02 | “Lampu mana yang menyala tiap 4 langkah?” | Kelipatan dan lompatan | Klasifikasi faktor vs kelipatan |
| H03 | “Pola ubin kehilangan dua bagian.” | Selisih tetap dan kotak kosong | Aturan + verifikasi suku berikut |
| Klinik | “Rancang pola baru untuk festival.” | Transfer ke objek/konteks lain | Penjelasan tertulis/lisan |

## 8. Gate
Tema PROPOSED. Finalisasi setelah review akademik, uji metode pasangan faktor, uji beban sesi, dan validasi seluruh item terhadap raw materials.


## 9. Revisi choreography video → HTML

Video bukan penjelasan satu arah. Untuk tiap teknik, tampilkan soal lengkap, ajukan prompt pikir singkat, lanjutkan langsung ke demonstrasi, jelaskan alasan, cek jawaban, tunjukkan kesalahan umum, lalu variasikan. HTML memberikan soal berbeda, hint bertahap, dan feedback yang menjelaskan alasan.

- **Faktor:** video menyelesaikan 30 benda dalam kelompok 6; HTML meminta siswa menguji 4 sebagai faktor 28. Jangan memakai akar kuadrat dalam instruksi siswa.
- **Kelipatan:** video melompat tiap 4 pada garis bilangan; HTML meminta lima kelipatan positif pertama dari 6.
- **Pola:** video melanjutkan 4,9,14; HTML melanjutkan 7,11,15.
- **Nilai hilang:** video menyelesaikan 38+□=60 dengan cek substitusi; HTML menyelesaikan □−9=17.

Tiap video menunjukkan kesalahan nyata (misalnya menyebut 8 faktor 30 tanpa uji pembagian tepat, atau menganggap faktor sama dengan kelipatan), bukan sekadar menampilkan jawaban benar. Jangan tampilkan kunci guru pada layar siswa.
