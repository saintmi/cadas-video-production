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
Usulan tiga sesi online dan satu klinik manual mengikuti ritme operasional CADAS, bukan keputusan final kalender. Gunakan 3 segmen video sesi O1/O2/O3 (target 6+5+6 = 17 menit per siklus). Segmen faktor, kelipatan dan pola masing-masing tertanam pada HTML sesi terkait; master/playlist bab boleh menggabungkan segmen, tetapi tidak menggantikan video ID per sesi.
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


## Canonical session map — authoritative 48-session allocation

**This addendum supersedes earlier statements that treated H01–H03 as the final session count.** H01–H03 are topic clusters only. The authoritative allocation is [G04 Session Architecture](https://github.com/saintmi/cadas-video-production/blob/main/production/chapters/mathematics/sd/g04-shared/G04-SESSION-ARCHITECTURE.md). Video and HTML IDs below are planned content IDs, not claims that final media has been produced. Activity-level minutes remain `PENDING_WORKLOAD_VALIDATION`; do not declare instructional workload PASS until timed and checked.

| Session ID | Type | Objective | Video worked example / demonstration | New HTML task | Staged hint and explanatory feedback | Evidence |
|---|---|---|---|---|---|---|
| M04-C1-O1 | Online O1 — Explain | Memaknai faktor sebagai pembagi tepat dan membedakannya dari kelipatan. | V-G04-M04-C1-O1: apakah 6 faktor dari 30? Tunjukkan 6×5=30 dan 30÷6=5. | H-G04-M04-C1-O1: HTML-M04-FAC-01, apakah 4 faktor dari 28? | Hint: cari hasil perkalian dengan 4. Feedback: 4×7=28, jadi 4 faktor dari 28. | Alasan faktor/bukan faktor. |
| M04-C1-O2 | Online O2 — Guided Practice | Menentukan kelipatan sebagai hasil penjumlahan berulang/lompatan sama. | V-G04-M04-C1-O2: lampu tiap 4 langkah; tunjukkan 4,8,12,16,20. | H-G04-M04-C1-O2: HTML-M04-MUL-01, lima kelipatan positif pertama dari 6. | Hint: mulai dari 6 dan tambah 6. Feedback: 6,12,18,24,30. | Membedakan faktor dan kelipatan. |
| M04-C1-O3 | Online O3 — Apply & Reason | Menemukan pola aditif dan nilai hilang, lalu memverifikasi aturan. | V-G04-M04-C1-O3: 4,9,14,... dan 38+□=60. | H-G04-M04-C1-O3: HTML-M04-PAT-01 (7,11,15,...) dan HTML-M04-UNK-01 (□−9=17). | Hint: uji selisih tetap dan substitusi kembali. Feedback: pola +4 menghasilkan 19,23; kotak bernilai 26. | Aturan pola dan verifikasi nilai. |
| M04-C1-MANUAL | Manual — Teacher Clinic | Menilai pembedaan faktor/kelipatan dan kemampuan menjelaskan aturan pola. | Tidak ada video wajib. | Guru memberi bilangan dan pola baru tanpa memberi tahu jenis strategi. | Hint tidak diberikan di awal; guru meminta siswa menjelaskan bukti. Feedback menanggapi alasan, bukan kecepatan. | Transfer dan keputusan penguatan. |

**Delivery invariant:** video is embedded in the same integrated HTML lesson. After each video demonstration, HTML immediately presents the different task above, then guided input, hint 1 conceptual cue, hint 2 next-step cue, hint 3 partial scaffold, explanatory feedback, independent practice and transfer. Manual sessions use stored evidence for diagnosis and intervention. Teacher keys/rubrics remain private.


## Session delivery reference

The full per-session prerequisites, video-to-guided-HTML handoff, independent practice item, transfer task, three-stage hints, explanatory feedback, estimated workload, teacher follow-up and evidence are governed by [G04-SESSION-DELIVERY-MAP.md](../g04-shared/G04-SESSION-DELIVERY-MAP.md). This is a teacher/QA reference containing answer keys; never publish its keys to student HTML. Keep every video and guided HTML ID synchronized with that delivery map.


## Canonical video packaging reconciliation — session-level segments (2026-12-12)

This section supersedes any earlier chapter-wide video count or single-video duration proposal above. The canonical delivery map assigns one session-specific video ID to each online session. Therefore this chapter uses **3 session video segments** across its 1 cycle(s), with a planning duration of **17 minutes total** (1 × 17 minutes; O1 6 min + O2 5 min + O3 6 min per cycle). A chapter playlist/master may compile the segments, but each segment remains separately addressable and embedded in its matching integrated HTML session. These are workload estimates, not final measured asset durations. No video asset is considered produced until the final storyboard, narration, captions and media QA are complete. The HTML session must hand off immediately to a different guided task, then independent practice and transfer as specified in the canonical delivery map.
