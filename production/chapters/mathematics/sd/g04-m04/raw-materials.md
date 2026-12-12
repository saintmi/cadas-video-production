# RAW MATERIALS — G04-M04

**Judul akademik:** Faktor, kelipatan, pola bilangan  
**Status:** DRAFT AKADEMIK BERBASIS MAPPING — belum academic lock.  
**Sumber pengendali:** `references.md`

## 1. Cakupan dan batas
Mapping CADAS menetapkan: faktor dan kelipatan sederhana; pola gambar/objek dan pola bilangan membesar/mengecil berbasis tambah-kurang; nilai yang belum diketahui dalam kalimat matematika. Prasyarat: perkalian/pembagian sebagai kelompok sama banyak; membaca urutan; membedakan perubahan tetap dari perubahan yang tidak tetap.

**Tidak termasuk:** faktorisasi prima formal, KPK/FPB algoritmik formal, pola perkalian berpangkat, aturan aljabar formal, bilangan negatif, atau generalisasi simbolik di luar kalimat matematika sederhana. Materi itu tidak boleh disisipkan hanya karena istilah faktor/kelipatan muncul.

## 2. Materi inti
### Faktor sebagai pembagi tanpa sisa
Faktor dari suatu bilangan adalah bilangan yang membagi bilangan itu tepat tanpa sisa. Contoh: 12 dapat disusun menjadi 1×12, 2×6, dan 3×4; pasangan faktor positifnya 1 dan 12, 2 dan 6, 3 dan 4. Tekankan makna pasangan susunan, bukan hafalan daftar.

Cara memeriksa: gunakan pasangan perkalian yang hasilnya sama dengan bilangan target. Jika 12 ÷ 5 menyisakan 2, maka 5 bukan faktor 12. Faktor tidak boleh lebih besar dari bilangan positif yang sedang dicari faktornya.

### Kelipatan sebagai hasil kelompok berulang
Kelipatan 4: 4, 8, 12, 16, 20, … karena 1×4, 2×4, 3×4, dan seterusnya. Gunakan lompatan sama pada garis bilangan atau kelompok benda. Bilangan 0 dapat muncul sebagai 0×4 pada pembahasan perluasan, tetapi daftar awal siswa dimulai dari 4 kecuali instruksi menyatakan mulai dari 0.

Bedakan: faktor 4 adalah 1,2,4; kelipatan 4 adalah 4,8,12,16,… . Keduanya bukan daftar yang sama.

### Pola gambar dan bilangan
Pola aditif membesar/mengecil dengan perubahan tetap. Contoh: 5, 8, 11, 14 bertambah 3; 20, 16, 12, 8 berkurang 4. Siswa harus menyatakan aturan perubahan dan memeriksa lebih dari satu langkah. Pola gambar dibaca dengan menghitung unit yang bertambah/berkurang, bukan hanya menebak bentuk visual.

### Nilai yang belum diketahui dalam kalimat matematika
Contoh: 27 + □ = 40. Pikirkan “berapa yang perlu ditambahkan ke 27 agar menjadi 40?”; selisihnya 13. Periksa dengan 27+13=40. Untuk □−8=15, nilai kotak 23 dan periksa 23−8=15. Simbol kotak mewakili nilai yang harus memenuhi hubungan, bukan hiasan atau selalu jawaban setelah tanda sama dengan.

**Keamanan materi guru:** kunci dan rubrik hanya untuk area privat guru; tidak dimasukkan ke HTML/video publik siswa.

## 3. Cara Cepat CADAS — analisis kandidat

Evaluasi efisiensi dan persetujuan metode wajib mengikuti protokol di [production/chapters/README.md](../../../README.md); hasil hitung komputer bukan bukti kecepatan belajar siswa.
**Kandidat A: pasangan faktor berpasangan (uji sampai pasangan bertemu).**
- Tipe: menemukan seluruh faktor positif dari bilangan kecil dalam domain kelas 4.
- Prosedur: uji pembagi dari 1 ke atas; setiap pembagian tepat menghasilkan pasangan faktor (n ÷ d). Berhenti ketika d melewati pasangan yang sudah bertemu (secara praktis saat d×d > n).
- Alasan: jika n=d×q dan d>√n, maka q<√n; pasangan q sudah ditemukan ketika pengujian q dilakukan. Jadi tidak ada pasangan baru setelah titik pertemuan.
- Contoh: 24 → 1×24, 2×12, 3×8, 4×6; setelah 4×6, pasangan bertemu. Faktor: 1,2,3,4,6,8,12,24.
- Batas penting: prinsip berhenti ini benar secara matematis, tetapi notasi akar kuadrat dan pembuktian formal mungkin melampaui kesiapan siswa. Untuk kelas 4, ajarkan secara visual “pasangan mulai berulang/berbalik” hanya jika reviewer menyetujui pendekatan; jangan meminta siswa menghitung akar.
- Status: CANDIDATE — perlu uji keterpahaman, waktu, rentang bilangan, dan persetujuan guru. Jika pendekatan pasangan bertemu belum sesuai perkembangan, gunakan tabel pasangan perkalian biasa tanpa mengklaim shortcut.
- **Aturan siswa yang diuji:** lanjutkan pasangan sampai pasangan mulai berulang/berbalik; jangan memakai notasi akar kuadrat sebagai instruksi siswa. Pada kuadrat sempurna tulis faktor tengah satu kali; pada bilangan prima tetap tulis pasangan 1×n; untuk n=1 tulis {1}.
- **Kasus batas wajib:** n=36 (kuadrat sempurna; faktor 6 hanya sekali), n=17 dan 97 (prima; faktor {1,n}), serta n=1 (faktor {1}). Tandai sebagai NEEDS_TEST pada pilot pemahaman.

| Kasus batas | Hasil yang harus diverifikasi | Status |
|---|---|---|
| n=36 | Faktor 6 hanya sekali; seluruh pasangan faktor lengkap | NEEDS_TEST |
| n=17 dan n=97 | Bilangan prima; daftar faktor hanya {1,n} | NEEDS_TEST |
| n=1 | Daftar faktor {1} | NEEDS_TEST |

**Kandidat B: pola aditif dengan selisih tetap.** Cari selisih dua suku berurutan; uji selisih yang sama pada pasangan berikutnya. Ini bukan shortcut baru, melainkan strategi inspeksi yang efisien. Jangan gunakan jika selisih berubah atau pola bukan aditif.

## 4. Contoh soal draft dan validator
| ID | Soal | Kunci dan alasan | Validator |
|---|---|---|---|
| G04-M04-Q01 | Apakah 6 faktor dari 30? | Ya; 30÷6=5 tanpa sisa. | 6×5=30 |
| G04-M04-Q02 | Tuliskan semua faktor positif 18. | 1,2,3,6,9,18. | Pasangan 1×18, 2×9, 3×6 |
| G04-M04-Q03 | Tulis lima kelipatan positif pertama dari 7. | 7,14,21,28,35. | Kelipatan 7×1 sampai 7×5 |
| G04-M04-Q04 | Lengkapi 4, 9, 14, __, __. | 19,24. | Selisih +5 konsisten |
| G04-M04-Q05 | Lengkapi 31, 27, 23, __. | 19. | Selisih −4 |
| G04-M04-Q06 | 38 + □ = 60. | 22. | 38+22=60 |
| G04-M04-Q07 | Sebuah pola ubin: baris 1 ada 4 ubin, baris 2 ada 7, baris 3 ada 10. Berapa ubin baris 5 jika pola tetap? | 16. | Bertambah 3 setiap baris; 13 lalu 16 |

Semua soal adalah rancangan CADAS, bukan kutipan buku. Bank ini harus diperluas setelah audit sumber; jangan menganggap tujuh item sebagai paket asesmen final.

## 5. Miskonsepsi, hint, feedback
| ID | Respons salah | Hint | Feedback |
|---|---|---|---|
| E01 | Menyebut 8 sebagai faktor 12 | Periksa 12÷8 atau pasangan perkalian | 8×1=8 dan 8×2=16; tidak ada hasil 12, jadi 8 bukan faktor 12. |
| E02 | Menyamakan faktor 4 dengan kelipatan 4 | Tanyakan “bilangan yang membagi 4?” vs “hasil 4 dikali bilangan asli?” | Faktor adalah pembagi tepat; kelipatan adalah hasil perkalian berulang. |
| E03 | Meneruskan pola 2,5,8 menjadi 12 | Bandingkan selisih dua pasang pertama dan uji suku berikut | Selisih tetap +3, sehingga suku berikut 11, bukan 12. |
| E04 | Menulis □=27 pada 27+□=40 | Ubah menjadi pertanyaan “27 ditambah berapa?” | Kotak harus membuat kalimat benar; uji kembali ke persamaan awal. |

Diagnosis harus berdasarkan pola dari beberapa soal, bukan satu respons.

## 6. Peta sesi dan bukti
| Sesi | Fokus | Latihan | Bukti penguasaan |
|---|---|---|---|
| H01 — Peta Pasangan | Faktor melalui susunan/perkalian | Susun array dan temukan pasangan faktor | Menjelaskan mengapa suatu bilangan faktor/bukan faktor |
| H02 — Jalur Kelipatan | Kelipatan dan pola berulang | Lompatan garis bilangan, pola objek | Menulis aturan kelipatan dan membedakannya dari faktor |
| H03 — Kode yang Hilang | Pola aditif dan kotak kosong | Prediksi suku, lengkapi persamaan, verifikasi | Menyatakan aturan dan memeriksa jawaban |
| Klinik guru | Transfer campuran | Masalah baru tanpa petunjuk jenis | Siswa memilih strategi dan memberi alasan |

Alokasi 3 online + 1 manual adalah baseline mapping kalender CADAS; beban aktual wajib diuji.

## 7. Review
Mapping: tersedia dan mengendalikan cakupan. Contoh/soal: draft. Kandidat metode: belum approved. Perlu validasi khusus bahwa strategi pasangan faktor sesuai perkembangan kelas 4. Tidak ada klaim mastery atau academic approval.

## Persyaratan aksesibilitas media dan HTML

- Semua video menyediakan caption/subtitel yang disinkronkan dan transkrip teks; informasi penting tidak hanya disampaikan melalui audio.
- Semua kontrol interaktif dapat dioperasikan dengan keyboard, memiliki fokus yang terlihat, label instruksional yang jelas, dan urutan fokus yang logis; drag-and-drop wajib memiliki alternatif tap/keyboard.
- Jangan menggunakan warna sebagai satu-satunya pembeda; pastikan kontras teks/kontrol memadai dan teks dapat diperbesar tanpa kehilangan isi.
- Visual matematika memiliki teks alternatif atau deskripsi yang menyampaikan informasi matematisnya; tabel/grafik menyediakan ringkasan tekstual.
- Animasi tidak boleh menjadi satu-satunya cara memahami konsep; sediakan jeda/kontrol gerak dan hormati preferensi reduced-motion.
- Uji checkpoint, hint, dan feedback dengan keyboard serta pembaca layar; kesalahan harus dapat diperbaiki tanpa bergantung pada warna atau suara.


## 8. Kontrak demonstrasi video dan latihan HTML (revisi)

Setiap teknik utama harus memakai urutan yang sama, tanpa jeda kosong panjang:

| Cluster topik | Soal video dan demonstrasi | Kesalahan yang dibongkar | Variasi baru di HTML | Hint dan feedback |
|---|---|---|---|---|
| Faktor | “Apakah 6 faktor dari 30?” Tampilkan 30 benda; bentuk 6 kelompok berisi 5; tulis 6×5=30 dan 30÷6=5. | Menganggap 8 faktor dari 30 tanpa memeriksa hasil bagi tepat. | HTML-M04-FAC-01: apakah 4 faktor dari 28? Jelaskan dengan pasangan perkalian. | Hint: cari bilangan yang jika dikalikan 4 menghasilkan 28. Feedback: 4×7=28, jadi ya. |
| Kelipatan | “Lampu menyala setiap 4 langkah. Langkah apa saja?” Demonstrasikan lompatan 4, 8, 12, 16, 20 pada garis bilangan. | Menyamakan faktor 4 dengan kelipatan 4. | HTML-M04-MUL-01: lima kelipatan positif pertama dari 6. | Hint: mulai dari 6 dan tambah 6 berulang. Feedback: 6,12,18,24,30. |
| Pola aditif | “4, 9, 14, __.” Minta siswa pikir singkat, lalu tunjukkan selisih +5 dan uji pada suku berikutnya. | Menebak +4 atau hanya melihat satu pasangan. | HTML-M04-PAT-01: 7, 11, 15, __, __. | Hint: hitung selisih dua pasangan; feedback: +4 tetap, hasil 19,23. |
| Nilai hilang | “38+□=60.” Tunjukkan pertanyaan 38 ditambah berapa; hitung selisih dan substitusi kembali. | Menganggap kotak selalu angka yang ditulis setelah tanda sama dengan. | HTML-M04-UNK-01: □−9=17. | Hint: nilai awal harus 9 lebih besar dari 17; feedback: 26−9=17. |

**Cara Cepat CADAS:** pasangan faktor bertemu adalah kandidat strategi guru. Untuk siswa kelas 4, instruksi tidak boleh memakai akar kuadrat. Gunakan tabel pasangan perkalian yang terlihat dan hentikan saat pasangan mulai berbalik/berulang hanya setelah uji keterpahaman; jika tidak, gunakan daftar pasangan biasa dan catat NO_VALID_SHORTCUT untuk siswa.


## Canonical session map — authoritative 48-session allocation

**This addendum supersedes earlier statements that treated H01–H03 as the final session count.** H01–H03 are topic clusters only. The authoritative allocation is [G04 Session Architecture](https://github.com/saintmi/cadas-video-production/blob/main/production/chapters/mathematics/sd/g04-shared/G04-SESSION-ARCHITECTURE.md). Video and HTML IDs below are planned content IDs, not claims that final media has been produced. Activity-level minutes remain `PENDING_WORKLOAD_VALIDATION`; do not declare instructional workload PASS until timed and checked.

| Session ID | Type | Objective | Video worked example / demonstration | New HTML task | Staged hint and explanatory feedback | Evidence |
|---|---|---|---|---|---|---|
| M04-C1-O1 | Online O1 — Explain | Memaknai faktor sebagai pembagi tepat dan membedakannya dari kelipatan. | V-G04-M04-C1-O1: apakah 6 faktor dari 30? Tunjukkan 6×5=30 dan 30÷6=5. | H-G04-M04-C1-O1: HTML-M04-FAC-01, apakah 4 faktor dari 28? | Hint: cari hasil perkalian dengan 4. Feedback: 4×7=28, jadi 4 faktor dari 28. | Alasan faktor/bukan faktor. |
| M04-C1-O2 | Online O2 — Guided Practice | Menentukan kelipatan sebagai hasil penjumlahan berulang/lompatan sama. | V-G04-M04-C1-O2: lampu tiap 4 langkah; tunjukkan 4,8,12,16,20. | H-G04-M04-C1-O2: HTML-M04-MUL-01, lima kelipatan positif pertama dari 6. | Hint: mulai dari 6 dan tambah 6. Feedback: 6,12,18,24,30. | Membedakan faktor dan kelipatan. |
| M04-C1-O3 | Online O3 — Apply & Reason | Menemukan pola aditif dan nilai hilang, lalu memverifikasi aturan. | V-G04-M04-C1-O3: 4,9,14,... dan 38+□=60. | H-G04-M04-C1-O3: HTML-M04-PAT-01 (7,11,15,...) dan HTML-M04-UNK-01 (□−9=17). | Hint: uji selisih tetap dan substitusi kembali. Feedback: pola +4 menghasilkan 19,23; kotak bernilai 26. | Aturan pola dan verifikasi nilai. |
| M04-C1-MANUAL | Manual — Teacher Clinic | Menilai pembedaan faktor/kelipatan dan kemampuan menjelaskan aturan pola. | Tidak ada video wajib. | Guru memberi bilangan dan pola baru tanpa memberi tahu jenis strategi. | Hint tidak diberikan di awal; guru meminta siswa menjelaskan bukti. Feedback menanggapi alasan, bukan kecepatan. | Transfer dan keputusan penguatan. |

**Delivery invariant:** video is embedded in the same integrated HTML lesson. After each video demonstration, HTML immediately presents the different task above, then guided input, hint 1 conceptual cue, hint 2 next-step cue, hint 3 partial scaffold, explanatory feedback, independent practice and transfer. Manual sessions use stored evidence for diagnosis and intervention. Teacher keys/rubrics remain private.


## Cara Cepat CADAS — decision gate

**Status: CANDIDATE_NOT_APPROVED — factor-pair scan.** Listing factor pairs in increasing order can reduce duplicate work, but it is a systematic search method, not a shortcut approved for students.

- Proof: each accepted pair must multiply exactly to the target; examples include 12 = 1×12 = 2×6 = 3×4 and 30 = 1×30 = 2×15 = 3×10 = 5×6.
- Edge cases: prime target (only 1 and itself), square target (central pair repeats), target 1, and stopping before duplicate/reversed pairs. Do not introduce square roots or formal prime factorization.
- Benchmark/approval: compare pair-scan steps with a complete multiplication table for small targets; check omissions and duplicates. No student pilot or human approval is recorded; keep as candidate only.


## Session delivery reference

The full per-session prerequisites, video-to-guided-HTML handoff, independent practice item, transfer task, three-stage hints, explanatory feedback, estimated workload, teacher follow-up and evidence are governed by [G04-SESSION-DELIVERY-MAP.md](../g04-shared/G04-SESSION-DELIVERY-MAP.md). This is a teacher/QA reference containing answer keys; never publish its keys to student HTML. Keep every video and guided HTML ID synchronized with that delivery map.
