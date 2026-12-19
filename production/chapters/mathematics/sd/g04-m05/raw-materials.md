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
**Langkah 0 — periksa penyebut dan keseluruhan terlebih dahulu:** aturan membandingkan pembilang hanya digunakan jika penyebut dan keseluruhan sama. Jika penyebut atau keseluruhan berbeda, jangan menerapkan aturan pembilang dan jangan mengajarkan algoritma penyamaan penyebut pada bab ini. Gunakan gambar/strip hanya untuk menunjukkan bahwa ukuran unitnya berbeda; tandai perbandingan algoritmik beda penyebut sebagai di luar target bab.

**Strategi efisien yang layak diuji:** hanya setelah langkah 0 lolos, untuk pecahan dengan penyebut sama dan keseluruhan yang sama, bandingkan pembilang saja.
- Alasan: unit bagian (1/n) sama besar pada kedua pecahan; lebih banyak unit berarti nilai lebih besar.
- Contoh: 5/8 > 3/8.
- Catatan guru (bukan item siswa): 2/3 dan 3/5 tidak boleh diputuskan hanya dari pembilang; ukuran unit berbeda. Jangan meminta siswa membandingkan penyebut berbeda karena bukan target bab ini.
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
| G04-M05-Q06 | Dua pita sama panjang: pita A diarsir 2 dari 4 bagian sama, pita B diarsir 3 dari 6 bagian sama. Apakah bagian yang diarsir sama? Jelaskan dengan model. | Ya; 2/4 = 3/6 = 1/2, sehingga panjang bagian yang diarsir sama. | Pastikan keseluruhan sama panjang dan setiap pita dibagi sama besar; bandingkan panjang arsiran. |

Catatan Q06: item ini menguji pecahan senilai melalui dua model visual; jangan mengubahnya menjadi perbandingan algoritmik pecahan beda penyebut.

### Rubrik mini Q06 (penilaian alasan, 0–2)
- **0 — Belum ada bukti:** jawaban hanya menyebut sama/berbeda tanpa alasan, atau menyatakan berbeda dengan membandingkan pembilang saja.
- **1 — Alasan sebagian:** menyatakan kedua arsiran sama atau menghubungkan 2/4 dan 3/6, tetapi belum membuktikannya dengan keseluruhan dan model visual.
- **2 — Bukti lengkap:** menjelaskan bahwa kedua pita memiliki keseluruhan sama panjang, setiap pita dibagi menjadi bagian sama besar, dan arsiran 2/4 serta 3/6 menempati panjang yang sama; menghubungkan keduanya dengan 1/2.
Setiap respons dinilai pada satu level tertinggi yang seluruh deskriptornya terpenuhi; level tidak dijumlahkan.

## 5. Miskonsepsi dan feedback
| ID | Kesalahan | Hint | Feedback |
|---|---|---|---|
| E01 | Mengira penyebut lebih besar selalu berarti pecahan lebih besar | Bayangkan satu pizza sama dibagi 2 atau 8 | Jika keseluruhan sama, lebih banyak potongan berarti tiap potongan lebih kecil. |
| E02 | Membandingkan pembilang pada penyebut berbeda | Samakan model/lihat garis bilangan | Pembilang saja tidak cukup karena ukuran bagian berbeda. |
| E03 | Membuat bagian tidak sama besar | Tampilkan batas lipatan | Pecahan membutuhkan bagian yang sama besar. |
| E04 | Menganggap 1/2 = 1/3 | Bandingkan dua strip dengan panjang keseluruhan sama | Setengah lebih besar dari sepertiga karena tiap bagian pada pembagian dua lebih besar. |
| E05 | Menyamakan 0,5 dengan 0,05 | Gunakan tabel persepuluhan/perseratusan | 0,5 adalah lima persepuluh; 0,05 lima perseratus. |

## 6. Peta sesi dan bukti — H01–H03 are topic clusters; canonical allocation is 2 cycles (8 sessions)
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

**Catatan domain:** perbandingan pembilang hanya sah bila penyebut dan keseluruhan sama. Contoh penyebut berbeda 2/3 vs 3/5 hanya catatan guru untuk menjelaskan mengapa pembilang tidak boleh dibandingkan langsung; bukan target, bukan soal siswa, dan tidak boleh masuk video/HTML siswa. Pecahan-desimal-persen hanya pada contoh konkret yang dinyatakan; jangan menggeneralisasi bahwa semua pecahan menjadi desimal berhenti. Pecahan-desimal-persen hanya pada contoh konkret yang dinyatakan; jangan menggeneralisasi bahwa semua pecahan menjadi desimal berhenti.


## Canonical session map — authoritative 48-session allocation

**This addendum supersedes earlier statements that treated H01–H03 as the final session count.** H01–H03 are topic clusters only. The authoritative allocation is [G04 Session Architecture](https://github.com/saintmi/cadas-video-production/blob/main/production/chapters/mathematics/sd/g04-shared/G04-SESSION-ARCHITECTURE.md). Video and HTML IDs below are planned content IDs, not claims that final media has been produced. Activity-level minutes remain `PENDING_WORKLOAD_VALIDATION`; do not declare instructional workload PASS until timed and checked.

| Session ID | Type | Objective | Video worked example / demonstration | New HTML task | Staged hint and explanatory feedback | Evidence |
|---|---|---|---|---|---|---|
| M05-C1-O1 | Online O1 — Explain | Memahami keseluruhan, bagian sama besar, pembilang dan penyebut. | V-G04-M05-C1-O1: pita dibagi 4 bagian sama, 3 diwarnai (3/4). | H-G04-M05-C1-O1: HTML-M05-FRAC-01, 5 dari 6 bagian sama. | Hint: pastikan keseluruhan dan bagian sama besar. Feedback: 5 dari 6 bagian = 5/6. | Representasi pecahan dan alasan. |
| M05-C1-O2 | Online O2 — Guided Practice | Membandingkan pecahan berpenyebut sama dengan keseluruhan yang sama. | V-G04-M05-C1-O2: bandingkan 5/8 dan 3/8 pada strip identik. | H-G04-M05-C1-O2: HTML-M05-CMP-01, bandingkan 4/7 dan 2/7. | Hint: ukuran satu bagian sama karena penyebut dan keseluruhan sama. Feedback: empat unit 1/7 lebih besar daripada dua unit 1/7. | Alasan perbandingan berbasis model. |
| M05-C1-O3 | Online O3 — Apply & Reason | Membentuk dan menjelaskan pecahan senilai melalui model. | V-G04-M05-C1-O3: tunjukkan 1/2 = 2/4 = 4/8 pada strip yang sama. | H-G04-M05-C1-O3: HTML-M05-EQ-01, lengkapi 1/3 = __/6 dengan model. | Hint: bagi setiap bagian menjadi dua tanpa mengubah keseluruhan. Feedback: 2/6 menunjukkan panjang yang sama dengan 1/3. | Model dan alasan kesetaraan. |
| M05-C1-MANUAL | Manual — Teacher Clinic | Mendiagnosis miskonsepsi keseluruhan tidak sama, bagian tidak sama dan pecahan senilai. | Tidak ada video wajib. | Guru meminta siswa menilai gambar yang salah dan memperbaikinya. | Feedback menekankan kesamaan keseluruhan dan ukuran bagian. | Diagnosis konsep pecahan. |
| M05-C2-O1 | Online O1 — Explain | Menghubungkan pecahan yang telah dipelajari dengan desimal melalui model konkret. | V-G04-M05-C2-O1: 1/2 ditunjukkan sebagai 0,5 pada garis/kisi yang sesuai. | H-G04-M05-C2-O1: representasikan 1/4 pada kisi 100 dan tulis 0,25. | Hint: lihat bagian dari 100 yang diarsir. Feedback: 25/100 sama dengan 0,25. | Keterkaitan model pecahan-desimal. |
| M05-C2-O2 | Online O2 — Guided Practice | Mengenalkan persen sebagai per seratus pada kisi konkret. | V-G04-M05-C2-O2: 25 dari 100 kotak =25/100=25%. | H-G04-M05-C2-O2: HTML-M05-100-01, 50 dari 100 kotak =0,50=50%. | Hint: hitung kotak dari 100. Feedback: 50/100 adalah setengah kisi, 0,50 dan 50%. | Representasi persen konkret. |
| M05-C2-O3 | Online O3 — Apply & Reason | Menerapkan representasi pecahan-desimal-persen pada contoh yang didukung model; tidak menggeneralisasi algoritma. | V-G04-M05-C2-O3: modelkan 3/4 sebagai 75/100, 0,75 dan 75% pada kisi. | H-G04-M05-C2-O3: HTML-M05-REP-02, kisi 100 dengan 75 kotak diarsir; tulis 75/100, 0,75 dan 75%. | Hint: hitung kotak yang diarsir dari 100. Feedback: 75 dari 100 =75/100=0,75=75%. | Transfer representasi tanpa prosedur formal. |
| M05-C2-MANUAL | Manual — Teacher Clinic | Menilai transfer representasi dan memastikan siswa tidak memakai aturan yang tidak diajarkan. | Tidak ada video wajib. | Guru meminta siswa menjelaskan satu model baru dan mengoreksi satu representasi yang keliru. | Jangan menerima konversi hafalan tanpa bukti model. | Keputusan mastery/bridge dan catatan batas materi. |

**Delivery invariant:** video is embedded in the same integrated HTML lesson. After each video demonstration, HTML immediately presents the different task above, then guided input, hint 1 conceptual cue, hint 2 next-step cue, hint 3 partial scaffold, explanatory feedback, independent practice and transfer. Manual sessions use stored evidence for diagnosis and intervention.


## Cara Cepat CADAS — decision gate

**Status: NO_VALID_SHORTCUT (for student instruction).** Fraction size depends on the same whole and equal partition; visual strips/grids are the shortest reliable explanation. A numerator/denominator trick can create invalid comparisons.

- Standard routine: identify the whole; verify equal parts; count selected parts; compare only when the whole and unit fraction are compatible; use a model for equivalence and concrete decimal/percent examples.
- Edge cases: unequal wholes, unequal partition sizes, same denominator, equivalent fractions, and decimal/percent representations only when the model supports them.
- Benchmark/approval: no shortcut candidate to benchmark; use model accuracy and explanation as the evidence.


## Session delivery reference

The full per-session prerequisites, video-to-guided-HTML handoff, independent practice item, transfer task, three-stage hints, explanatory feedback, estimated workload, teacher follow-up and evidence are governed by the [canonical G04 session delivery map](../g04-shared/G04-SESSION-STUDENT-DELIVERY-MAP.md). Keep every video and guided HTML ID synchronized with that map.

---
## 9. Pilot latihan terpandu video — item, jawaban, dan feedback

Dua latihan berikut adalah item video-terpandu untuk pilot. Keduanya memakai kompetensi yang sudah ada di bagian 1–6. Ini bukan tambahan sesi dan bukan klaim academic lock.

### G04-M05-GV-A — short-response pause
**Tujuan:** menulis pecahan dari bagian yang dipilih pada keseluruhan yang dibagi sama besar.

**Stimulus:** satu pita utuh dibagi menjadi 8 bagian sama panjang; 5 bagian diberi arsiran/pola.

**Prompt siswa:** “Ada delapan bagian yang sama besar. Lima bagian dipilih untuk hiasan. Berapa pecahan bagian yang dipilih?”

**Jawaban:** 5/8.

**Penjelasan video setelah jeda 3 detik:**
1. Hitung semua bagian sama besar: ada 8, jadi penyebut 8.
2. Hitung bagian yang dipilih: ada 5, jadi pembilang 5.
3. Tulis pecahan 5/8 dan baca “lima per delapan”.
4. Tegaskan: penyebut bukan jumlah bagian yang diarsir; penyebut adalah jumlah seluruh bagian sama besar.

**Respons HTML:**
- response_type: fraction_text
- accepted_answers: 5/8
- feedback_correct: “Benar. Lima bagian dipilih dari delapan bagian sama besar, jadi 5/8.”
- feedback_incorrect: “Periksa dua hitungan: semua bagian sama besar untuk penyebut, bagian yang dipilih untuk pembilang.”
- hint 1: “Hitung seluruh bagian pada pita.”
- hint 2: “Hitung bagian yang diberi arsiran.”
- hint 3: “Tulis bagian diarsir di atas dan seluruh bagian di bawah.”
- Kesalahan yang didiagnosis: 8/5 (urutan terbalik), 5/6 (salah hitung keseluruhan), 5/8 tanpa memastikan bagian sama besar.

### G04-M05-GV-B — full guidance
**Tujuan:** memahami pecahan senilai dengan keseluruhan sama dan partisi sama besar.

**Stimulus:** dua pita dengan panjang keseluruhan sama. Pita A dibagi 4 bagian sama dan 2 bagian diarsir. Pita B dibagi 8 bagian sama dan 4 bagian diarsir. Ujung arsiran kedua pita harus tepat sejajar.

**Urutan bimbingan video:**
1. **Periksa keseluruhan.** Tanyakan “Apakah dua pita memiliki panjang keseluruhan yang sama?” Jeda 3 detik. Jawaban: ya. Jelaskan bahwa model harus mewakili keseluruhan yang sama agar panjang arsiran dapat dibandingkan.
2. **Periksa partisi.** Tanyakan “Apakah bagian di setiap pita sama besar?” Jeda 3 detik. Jawaban: ya, masing-masing pita dibagi menjadi bagian sama besar; ukuran satu bagian pada pita A dan B berbeda, tetapi setiap partisi di dalam pitanya sendiri setara.
3. **Hitung arsiran.** Pita A menunjukkan 2 dari 4 bagian (2/4); pita B menunjukkan 4 dari 8 bagian (4/8).
4. **Bandingkan panjang arsiran.** Tumpuk/selaraskan visual; kedua arsiran menutupi setengah panjang pita.
5. **Simpulkan.** 2/4 = 4/8 = 1/2. Nilai sama karena panjang bagian yang diarsir sama pada keseluruhan yang sama.
6. **Cek pemahaman.** Jangan menyimpulkan hanya karena angka terlihat berlipat dua; tunjukkan bukti panjang arsiran.

**Checkpoint HTML 1:** pilih syarat model yang harus dipastikan sebelum membandingkan arsiran.
- accepted: kedua keseluruhan sama panjang.
- distractors: jumlah potongan harus sama; warna pita harus sama.
- feedback: “Panjang keseluruhan harus sama agar bagian yang diarsir mewakili ukuran yang sebanding.”

**Checkpoint HTML 2:** pilih pasangan simbol dan alasan yang benar.
- accepted: 2/4 = 4/8 karena kedua arsiran menutupi setengah panjang keseluruhan yang sama.
- distractors: 2/4 < 4/8 karena 4 lebih besar dari 2; 2/4 > 4/8 karena bagian B lebih banyak potongan.
- feedback: “Jumlah potongan berbeda, tetapi panjang keseluruhan yang diarsir sama. Karena itu nilainya setara.”

**Hint bertingkat:**
- CP01: lihat panjang total pita → bandingkan ujung kiri/kanan → pilih kedua keseluruhan sama panjang.
- CP02: lihat ujung arsiran → hitung 2/4 dan 4/8 → pilih kesetaraan dengan bukti visual.

**Remediasi:** jika siswa memilih berdasarkan angka pembilang/penyebut saja, tampilkan kembali dua pita tanpa simbol; minta siswa menelusuri panjang arsiran dengan garis bantu, lalu munculkan simbol setelah bukti visual terlihat.

### Kriteria kelulusan konten latihan
- Semua strip/pita mempunyai keseluruhan yang ditetapkan jelas dan partisi sama besar.
- Tidak ada penggunaan algoritma operasi atau penyamaan penyebut.
- Video mengungkap penjelasan setelah jeda; HTML menangkap respons sebelum penjelasan.
- Feedback menyebut alasan matematis, bukan hanya “benar/salah”.
- Item HTML tidak dianggap selesai sampai diuji pada player: pause, input, feedback, hint, remediasi, resume, progress persistence, dan keyboard/touch.
- Semua angka, prompt, jawaban, dan timestamp diverifikasi terhadap hasil render dan manifest sebelum status produksi PASS.

**Status:** CONTENT_SPECIFIED; item-level automated validation and player integration pending.
