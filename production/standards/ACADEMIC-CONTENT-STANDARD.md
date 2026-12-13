# CADAS Academic Content Standard


## 0. Dokumen wajib sebelum produksi Matematika

Untuk setiap produksi bab Matematika Reguler kelas 4–9 atau TKA kelas 6/9, seluruh tim **wajib membaca** [Chapter Session Planning — Matematika CADAS Kelas 4–9](../curriculum/mathematics/regular/grade-4-9-session-planning.md) sebelum menulis atau merevisi raw materials, thematic concept, video, maupun HTML. Dokumen itu merupakan satu-satunya mapping program lintas kelas dan sumber baseline jumlah siklus/sesi.

Session planning harus dirujuk secara eksplisit dalam `references.md` dan `thematic-concept.md`. Catat program, kelas, kode bab/domain, alokasi siklus, jumlah sesi online/manual, target kalender, prasyarat, pengecualian, dan fokus O1. Jumlah HTML baseline sama dengan jumlah sesi online (jumlah siklus × 3); satu sesi online direalisasikan sebagai satu pengalaman HTML terpadu. Pengecualian wajib mengubah session planning secara terdokumentasi sebelum produksi. Produksi HTML tanpa pencatatan ini berstatus BLOCKED.

**Version:** 1.0.0  
**Status:** CONSOLIDATED WORKING STANDARD — pending owner review  
**Scope:** Semua mata pelajaran, jenjang, program Regular dan TKA (dengan pemisahan scope masing-masing).

Dokumen ini menggabungkan aturan authoring Raw Materials dan Thematic Concept. Ia menggantikan fungsi kebijakan dari dua standar authoring terpisah dan bagian akademik yang berulang di pipeline. Statusnya belum berarti seluruh bab CADAS telah disetujui.

## 1. Hierarki sumber dan otoritas

1. Sumber kurikulum resmi yang dipin secara eksplisit di `references.md`.
2. Keputusan akademik CADAS yang telah disetujui, dengan reviewer, tanggal, dan alasan.
3. `raw-materials.md` versi terbaru yang telah disetujui.
4. `thematic-concept.md` versi terbaru yang telah disetujui, tunduk pada raw materials.
5. Script, storyboard, audio, video, HTML, PDF, subtitle, dan metadata publikasi sebagai output turunan.

Tanggal atau nomor versi yang lebih baru tidak otomatis mengalahkan dokumen approved. Draft, kelengkapan dossier, izin membuat draft, dan CI hijau bukan persetujuan akademik.

## 2. Kontrak dossier bab

Setiap bab memelihara tepat tiga dokumen sumber:

- `references.md`: identitas, sumber dan immutable source pin, mapping, kompetensi, prasyarat, batas/pengecualian, keputusan akademik, approval, dan sinkronisasi.
- `raw-materials.md`: apa yang benar dan diajarkan; konsep, istilah, metode, contoh, soal, kunci, validator, miskonsepsi, feedback, asesmen, serta bahan guru.
- `thematic-concept.md`: bagaimana materi disajikan; tema, premis, pengalaman siswa, sesi, video, visual, latihan, checkpoint, feedback, dan motivasi.

`chapter.json` adalah metadata mesin; `README.md` adalah pintu masuk/status. Keduanya bukan dokumen sumber akademik tambahan. Output produksi dan bukti QA disimpan terpisah di folder bab.

## 3. Aturan bersama yang wajib

- Pertahankan wording, scope, urutan, jenjang, dan pengecualian sumber. Tandai interpretasi sebagai interpretasi.
- Pisahkan klaim sumber resmi, mapping CADAS, keputusan akademik, usulan pedagogis, dan contoh sintetis.
- Setiap klaim yang perlu bukti harus memiliki halaman/bagian/tabel/item ID. Jika belum diverifikasi, tandai `UNVERIFIED`; jangan mengarang referensi.
- Jangan memasukkan kompetensi tingkat lanjut dari kelas sebelah atau TKA ke Regular.
- Gunakan ID stabil untuk tujuan, kompetensi, contoh, item, metode, scene, dan output yang perlu ditelusuri.
- Jawaban/kunci/rubrik dan catatan reviewer harus dipisahkan dari aset siswa/publik.
- Catat versi dokumen sumber, source commit, generator/template, asset ID, dan hash pada paket turunan.
- Perubahan sumber membuat output terdampak berstatus `NEEDS_REVALIDATION`.
- Terima metode lain yang benar secara matematis/ilmiah. Nilai akurasi jawaban terpisah dari penguasaan metode inti.
- Status yang tidak didukung sumber harus `PENDING`, bukan diisi dengan asumsi.

## 4. Raw Materials — kontrak isi akademik

Minimal mencakup:
1. Identitas, scope, mapping, crosswalk bukti, dan batas kurikulum.
2. Tujuan belajar, prasyarat, diagnostik, dan kompetensi yang dikecualikan.
3. Peta ketergantungan konsep dan urutan mengajar.
4. Definisi, notasi, representasi, kosakata, dan batas penggunaan.
5. Metode standar: alasan, langkah operasional siswa, contoh, non-contoh, dan verifikasi.
6. Contoh kerja lengkap, item bank, validator, alternatif jawaban benar, dan rubrik.
7. Miskonsepsi, hint bertahap, feedback penjelas, dan eskalasi ke guru.
8. Peta sesi, progres latihan, blueprint asesmen, serta dimensi bukti belajar.
9. Aksesibilitas, bahasa, catatan guru, status approval, dan decision log.

### Ketentuan khusus Matematika: Cara Cepat CADAS

Setiap dossier Matematika wajib menganalisis apakah ada metode yang lebih efisien dan sahih. Untuk setiap kandidat:
- tetapkan tipe soal, domain, prasyarat, pengecualian, dan failure case;
- buktikan kesetaraan/kebenaran matematis;
- uji variasi relevan, kasus batas, non-contoh, dan potensi penyalahgunaan;
- bandingkan dengan metode standar pada soal setara;
- catat akurasi, waktu dari beberapa percobaan, jumlah langkah, explainability, dan komposisi sampel;
- pisahkan akurasi jawaban dari mastery metode;
- minta reviewer akademik menyetujui sebelum status `APPROVED`.

Status metode: `NEEDS_METHOD_DISCOVERY` → `VALIDATION` → `ACADEMIC_APPROVAL` → `APPROVED`. Jika tidak ada shortcut yang terbukti benar dan lebih efisien, catat `NO_VALID_SHORTCUT` dan ajarkan metode standar paling transparan. Jangan mengarang trik. Guru memeriksa notasi, angka, tanda, diagram, dan solusi resmi.

## 5. Thematic Concept — kontrak desain pembelajaran

Tema menarik perhatian; cerita memberi alasan untuk melanjutkan; demonstrasi mengajarkan konsep; latihan membuktikan pembelajaran. Cerita adalah pembungkus, bukan pengganti isi akademik. Cantumkan subtitle akademik resmi dan jangan menjanjikan hasil ujian.

Alur instruksional yang disarankan:
Hook → tujuan/prasyarat → recall/discovery → pengajaran konsep → worked example → prompt berpikir → teknik dan alasan → kesalahan/non-contoh → variasi → guided practice → feedback → independent transfer → refleksi.

Setiap sesi mencatat judul siswa, tujuan, prasyarat, segmen video, pengajaran eksplisit, item latihan terbimbing, transfer mandiri, hint/feedback, bukti belajar, estimasi beban, dan tindak lanjut guru.

### Video

Video harus mendemonstrasikan proses berpikir dan teknik, bukan sekadar membaca slide. Untuk setiap teknik inti, sertakan stimulus/soal lengkap, prompt prediksi singkat, demonstrasi berurutan, alasan kebenaran, jawaban dan verifikasi, kesalahan umum, variasi/batas, dan handoff ke tugas HTML yang berbeda.

Setiap scene memiliki ID, tujuan, competence/method ID, narasi, teks layar, visual/aksi, item ID, estimasi durasi, subtitle cue, dan handoff HTML. Angka, simbol, dan diagram harus berasal dari data akademik terverifikasi.

Video tidak menunggu jawaban siswa dan tidak membocorkan jawaban checkpoint HTML. Interaksi, hint, dan feedback siswa berada di HTML. Hindari jeda kosong panjang.

### HTML sebagai satu pengalaman siswa

Satu sesi online disajikan dalam satu paket HTML terpadu: tujuan, materi, visual, metode, contoh, video tertanam, latihan, hint, feedback, dan asesmen sesuai kebutuhan. Video bukan tugas terpisah dan HTML bukan kuis generik.

- Setelah demonstrasi, berikan tugas baru yang paralel, bukan mengulang soal video.
- Pilih bentuk respons sesuai kompetensi: numerik, langkah kerja, urutan, matching, atau penjelasan terstruktur.
- Hint 1 berupa petunjuk konsep; hint 2 petunjuk langkah berikut; hint 3 scaffold parsial.
- Tampilkan worked explanation setelah percobaan/progres yang sesuai.
- Lanjutkan ke item mandiri dan transfer yang mengubah struktur/konteks.
- Jangan memaksa esai panjang jika jawaban dan satu baris alasan sudah cukup; jangan hanya memakai pilihan ganda jika kompetensi menuntut proses.
- Progress, save/resume, submission, event, dan keamanan mengikuti kontrak Learning Player terkini.

## 6. Tema, media, aksesibilitas, dan publikasi

Catat theme ID/status, judul, peran siswa, premis, alur misi, motif visual, tone, kesesuaian usia, janji akademik, pola reusable, dan adaptasi bab. Tema berstatus proposed sampai disetujui. Jangan memaksakan jumlah video/sesi tetap; hitung dari konsep baru, metode, beban kognitif, mapping sumber, kalender, dan beban latihan.

Visual harus mendukung pembacaan; persamaan penting tidak boleh muncul terlalu singkat. Narasi menjelaskan keputusan, bukan membaca slide. Subtitle harus sinkron dengan audio final; sediakan transkrip dan deskripsi tekstual diagram. Dukung keyboard/tap, focus terlihat, label, kontras, text scaling, dan reduced motion. Timer bukan default saat belajar konsep; gunakan hanya untuk tujuan fluency/TKA yang sesuai. Feedback harus hormat dan mendorong retry.

Metadata YouTube mengikuti kebijakan platform dan dokumen publikasi yang berlaku. Semua field diturunkan dari fakta lesson/video yang approved; jangan keyword stuffing, menjanjikan skor, atau memasukkan identitas siswa, private link, checkpoint answer, answer key, dan reviewer note. Timecode harus berasal dari durasi final terukur. Audience/Made for Kids dan visibility adalah pilihan operator, bukan inferensi otomatis. Status hasil generasi adalah `prepared_not_published`; pembuatan metadata tidak berarti upload atau publikasi.

## 7. Bukti belajar dan approval

Jangan menyimpulkan mastery dari view video, penyelesaian sesi, atau satu item. Bukti dapat dipisah menjadi Concept Mastery, Standard Method Mastery, Fast Method Mastery (hanya jika approved), Independent Problem Solving, Exam Fluency bila relevan, dan Retention.

Minimum academic approval:
- inspeksi sumber dan page pin;
- review mapping, scope, prasyarat, dan pengecualian;
- kebenaran konsep/metode, contoh, kunci, alternatif, dan rubrik;
- bukti Cara Cepat atau keputusan `NO_VALID_SHORTCUT`;
- validitas feedback dan asesmen;
- pemisahan aset teacher-private dan student/public;
- identitas reviewer, keputusan, tanggal, versi, dan hash.

Hanya reviewer manusia yang berwenang dapat menetapkan `APPROVED`. Gate produksi dan gate akademik terpisah. CI hijau atau video berhasil dirender bukan approval akademik.

## 8. Status dokumen sumber lama

Dokumen berikut menjadi sumber historis untuk konsolidasi dan tidak boleh lagi dikembangkan paralel sebagai standar terpisah setelah owner menerima dokumen ini:
- `docs/RAW-MATERIALS-GENERATION-STANDARD.md`
- `docs/THEMATIC-CONCEPT-GENERATION-STANDARD.md`
- `production/standards/UNIVERSAL-RAW-AND-THEMATIC-STANDARD.md`
- bagian authoring akademik dalam `docs/ACADEMIC-MATERIAL-PIPELINE.md`

Sumber lama belum dihapus. Selama review owner, pertahankan sebagai pembanding. Setiap konflik yang belum diputuskan harus dicatat, bukan diselesaikan hanya berdasarkan tanggal.
