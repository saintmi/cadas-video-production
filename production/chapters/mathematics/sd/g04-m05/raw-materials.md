# RAW MATERIALS — G04-M05

**Judul akademik:** Pecahan awal, desimal, persen  
**Status:** DRAFT AKADEMIK BERBASIS MAPPING — belum academic lock.  
**Sumber pengendali:** `references.md`

## 1. Cakupan dan batas
Mapping CADAS: pecahan pembilang satu dan penyebut sama; pecahan senilai; intuisi pecahan-desimal; pengenalan pecahan sebagai desimal/persen dalam model konkret. Prasyarat: keseluruhan sama besar, pembagian sama banyak, garis bilangan sederhana.

**Batas eksplisit:** jangan mengajarkan algoritma operasi pecahan beda penyebut, perkalian/pembagian pecahan, konversi desimal kompleks, persen diskon formal, atau perbandingan rasio formal. Persen hanya dikenalkan secara konkret pada model yang sesuai (mis. 1/2 = 0,5 = 50/100 = 50%), bukan prosedur persentase umum.

## 2. Materi inti
### Pecahan sebagai bagian dari satu keseluruhan
Penyebut menyatakan banyak bagian sama besar; pembilang menyatakan banyak bagian yang dipilih. Contoh 3/4 berarti tiga dari empat bagian yang sama besar. Jika potongan tidak sama besar, gambar empat potong tidak otomatis mewakili perempat.

Pecahan satuan: 1/2, 1/3, 1/4, 1/8. Untuk keseluruhan yang sama, semakin banyak bagian sama besar, semakin kecil tiap bagian. Perbandingan harus memakai keseluruhan yang sama.

### Membandingkan pecahan berpenyebut sama
Jika keseluruhan dan penyebut sama, pembilang lebih besar menunjukkan bagian yang diambil lebih banyak: 3/8 > 2/8. Gunakan strip pecahan dan garis bilangan. Jangan generalisasi aturan pembilang saja untuk penyebut berbeda.

### Pecahan senilai
Dua pecahan senilai menunjukkan nilai yang sama meskipun pembilang/penyebut berbeda. Contoh 1/2 = 2/4 = 4/8. Model: lipat strip yang sama menjadi dua, empat, lalu delapan bagian sama; panjang yang diarsir tetap. Secara numerik, pembilang dan penyebut dikalikan bilangan yang sama (bukan ditambah angka yang sama), tetapi utamakan model visual sebelum simbol.

### Hubungan pecahan, desimal, dan persen
Pada keseluruhan yang dibagi 10 atau 100 bagian sama:
- 1/10 = 0,1 = 10/100 = 10%.
- 1/2 = 0,5 = 50/100 = 50%.
- 1/4 = 0,25 = 25/100 = 25%.
- 3/4 = 0,75 = 75/100 = 75%.
Gunakan kisi 10×10 dan uang/konteks hanya sebagai representasi. Jelaskan persen sebagai “per seratus”. Jangan menyatakan semua pecahan mudah diubah menjadi desimal berhenti.

**Keamanan materi guru:** kunci dan rubrik hanya untuk area privat guru; tidak dimasukkan ke HTML/video publik siswa.

## 3. Cara Cepat CADAS — keputusan kandidat

Evaluasi efisiensi dan persetujuan metode wajib mengikuti protokol di [production/chapters/README.md](../../../README.md); hasil hitung komputer bukan bukti kecepatan belajar siswa.
**Langkah 0 — periksa penyebut dan keseluruhan terlebih dahulu:** pastikan kedua pecahan mempunyai penyebut sama dan merujuk pada keseluruhan yang sama. Jika berbeda, JANGAN membandingkan pembilang secara langsung; gunakan model/representasi dan samakan unit secara sah sebelum membandingkan.

**Strategi efisien yang layak diuji:** hanya setelah langkah 0 lolos, untuk pecahan dengan penyebut sama dan keseluruhan yang sama, bandingkan pembilang saja.
- Alasan: unit bagian (1/n) sama besar pada kedua pecahan; lebih banyak unit berarti nilai lebih besar.
- Contoh: 5/8 > 3/8.
- Non-contoh: 2/3 dan 3/5 tidak boleh diputuskan hanya dari pembilang; ukuran unit berbeda.
- Batas: hanya penyebut sama dan keseluruhan sama; tidak berlaku otomatis untuk penyebut berbeda.
- Efisiensi: menghindari konversi ke desimal atau penyebut sama karena tidak diperlukan pada domain ini.
- Status: CANDIDATE — strategi matematis sah pada domain terbatas, tetapi belum diukur manfaat pedagogis dan belum disetujui reviewer. Tidak disebut shortcut universal.

**Strategi kesetaraan:** mengalikan pembilang dan penyebut dengan faktor yang sama mempertahankan nilai karena ⁠(a×k)/(b×k)=a/b untuk k≠0. Ajarkan dengan model; jangan menjadikan manipulasi simbol tanpa makna sebagai teknik cepat.

## 4. Contoh soal draft dan validator
| ID | Soal | Kunci dan alasan | Validator |
|---|---|---|---|
| G04-M05-Q01 | Sebuah pita dibagi 4 bagian sama, 3 diwarnai. Pecahannya? | 3/4 | 3 dari 4 bagian setara |
| G04-M05-Q02 | Mana lebih besar, 5/8 atau 3/8? | 5/8 | Penyebut dan keseluruhan sama; bandingkan pembilang |
| G04-M05-Q03 | Lengkapi 1/2 = __/8. | 4/8 | Kedua bagian menunjukkan setengah yang sama |
| G04-M05-Q04 | Kisi 100 kotak, 25 diarsir. Tulis pecahan per seratus dan persen. | 25/100 dan 25% | 25 dari 100 |
| G04-M05-Q05 | Hubungkan 0,5 dengan pecahan sederhana dan persen. | 1/2 dan 50% | Lima per sepuluh sama dengan setengah |
| G04-M05-Q06 | Apakah 2/3 lebih besar dari 3/5 karena 3>2? | Tidak; 2/3 > 3/5 tetapi alasan itu salah. | Gunakan model/pecahan senilai: 10/15 > 9/15 |

Catatan Q06: kunci menilai alasan, bukan hanya pilihan. Contoh ini sengaja menguji kesalahan penalaran yang kebetulan menghasilkan kesimpulan benar.

### Rubrik mini Q06 (penilaian alasan, 0–2)
- 0: hanya menyebut benar/salah tanpa penjelasan yang relevan.
- 1: menyatakan bahwa alasan pembilang saja tidak cukup, tetapi belum menjelaskan keseluruhan/penyebut yang berbeda.
- 2: menjelaskan bahwa 2/3 dan 3/5 memiliki ukuran bagian berbeda; pembilang tidak dapat dibandingkan langsung ketika penyebut berbeda, dan menyebut atau menunjukkan model/penyebut sama.

## 5. Miskonsepsi dan feedback
| ID | Kesalahan | Hint | Feedback |
|---|---|---|---|
| E01 | Mengira penyebut lebih besar selalu berarti pecahan lebih besar | Bayangkan satu pizza sama dibagi 2 atau 8 | Jika keseluruhan sama, lebih banyak potongan berarti tiap potongan lebih kecil. |
| E02 | Membandingkan pembilang pada penyebut berbeda | Samakan model/lihat garis bilangan | Pembilang saja tidak cukup karena ukuran bagian berbeda. |
| E03 | Membuat bagian tidak sama besar | Tampilkan batas lipatan | Pecahan membutuhkan bagian yang sama besar. |
| E04 | Menganggap 1/2 = 1/3 | Bandingkan dua strip dengan panjang keseluruhan sama | Setengah lebih besar dari sepertiga karena tiap bagian pada pembagian dua lebih besar. |
| E05 | Menyamakan 0,5 dengan 0,05 | Gunakan tabel persepuluhan/perseratusan | 0,5 adalah lima persepuluh; 0,05 lima perseratus. |

## 6. Peta sesi dan bukti
| Sesi | Fokus | Aktivitas | Bukti |
|---|---|---|---|
| H01 — Studio Potong Sama | Makna pecahan, pecahan satuan, penyebut sama | Strip/lipat/kisi; bandingkan | Gambar pecahan dan penjelasan keseluruhan |
| H02 — Cermin Pecahan | Pecahan senilai | Strip dan garis bilangan | Menemukan dan menjelaskan pecahan senilai |
| H03 — Jembatan 100 Kotak | Desimal/persen konkret | Kisi 10×10 dan garis bilangan | Menghubungkan pecahan-desimal-persen pada contoh yang dipelajari |
| Klinik guru | Transfer dan diagnosis | Soal dengan gambar salah/penyebut berbeda | Menolak generalisasi yang tidak sah |

## 7. Review
Soal dan contoh adalah draft. Strategi banding pembilang hanya berlaku pada penyebut sama. Review sumber perlu memastikan kedalaman representasi desimal/persen sesuai ATP kelas 4. Belum academic approval.

## Persyaratan aksesibilitas media dan HTML

- Semua video menyediakan caption/subtitel yang disinkronkan dan transkrip teks; informasi penting tidak hanya disampaikan melalui audio.
- Semua kontrol interaktif dapat dioperasikan dengan keyboard, memiliki fokus yang terlihat, label instruksional yang jelas, dan urutan fokus yang logis; drag-and-drop wajib memiliki alternatif tap/keyboard.
- Jangan menggunakan warna sebagai satu-satunya pembeda; pastikan kontras teks/kontrol memadai dan teks dapat diperbesar tanpa kehilangan isi.
- Visual matematika memiliki teks alternatif atau deskripsi yang menyampaikan informasi matematisnya; tabel/grafik menyediakan ringkasan tekstual.
- Animasi tidak boleh menjadi satu-satunya cara memahami konsep; sediakan jeda/kontrol gerak dan hormati preferensi reduced-motion.
- Uji checkpoint, hint, dan feedback dengan keyboard serta pembaca layar; kesalahan harus dapat diperbaiki tanpa bergantung pada warna atau suara.


## 8. Kontrak demonstrasi video dan latihan HTML (revisi)

| Cluster topik | Soal video dan demonstrasi | Kesalahan yang dibongkar | Variasi HTML baru | Hint/feedback |
|---|---|---|---|---|
| Makna bagian | “Pita dibagi 4 bagian sama, 3 diwarnai.” Tunjukkan keseluruhan, partisi sama, lalu 3/4. | Empat bagian dengan ukuran berbeda disebut perempat. | HTML-M05-FRAC-01: 5 dari 6 bagian sama pada strip baru. | Hint: periksa ukuran keseluruhan dan bagian; feedback: 5/6. |
| Banding penyebut sama | Bandingkan 5/8 dan 3/8 pada dua strip identik; tunjukkan unit 1/8 yang sama. | Menggunakan aturan pembilang pada penyebut berbeda. | HTML-M05-CMP-01: bandingkan 4/7 dan 2/7; beri alasan. | Hint: apakah ukuran satu bagian sama? Feedback: 4/7 lebih besar karena empat unit 1/7 dibanding dua unit 1/7. |
| Pecahan senilai | Lipat satu strip menjadi 2, 4, 8 bagian; tunjukkan panjang arsiran setara untuk 1/2,2/4,4/8. | Menambah angka yang sama pada pembilang dan penyebut. | HTML-M05-EQ-01: lengkapi 1/3=__/6 dengan model. | Hint: bagi keseluruhan menjadi dua kali lebih banyak bagian; feedback: 2/6. |
| Desimal/persen | Arsir 25 dari 100 kotak; tulis 25/100, 0,25, 25%; jelaskan “per seratus”. | Membaca 0,25 sebagai 25 atau 0,025. | HTML-M05-100-01: arsir 50 dari 100 kotak; hubungkan 50/100, 0,50, 50%. | Hint: berapa kotak dari 100; feedback: setengah kisi, 0,50 dan 50%. |

Setiap adegan: soal → prompt pikir singkat → demonstrasi langsung → alasan representasi → jawaban dan verifikasi → kesalahan umum → variasi. HTML tidak mengulang soal video; ia memberi item transfer baru.

**Catatan domain:** perbandingan pembilang hanya sah bila penyebut dan keseluruhan sama. Contoh 2/3 vs 3/5 tidak boleh diselesaikan dengan melihat pembilang; gunakan model yang sama besar atau pecahan senilai yang sah. Pecahan-desimal-persen hanya pada contoh konkret yang dinyatakan; jangan menggeneralisasi bahwa semua pecahan menjadi desimal berhenti.
