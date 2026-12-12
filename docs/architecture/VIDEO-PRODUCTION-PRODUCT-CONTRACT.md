# CADAS Video — Dokumen Acuan Utama Aplikasi

**Status dokumen:** baseline produk v1  
**Repositori:** `saintmi/cadas-video-production`  
**Branch kerja:** `main`  
**Pemilik sumber kebenaran produksi:** CADAS Video

## 1. Tujuan produk

CADAS Video adalah aplikasi utama khusus produksi video pembelajaran. Sistem mengelola proses dari materi pembelajaran sampai paket video yang sudah diaudit dan disetujui untuk digunakan siswa. Produk ini ditujukan untuk produksi banyak video secara konsisten, dapat diulang, dapat diaudit, dan tidak mengorbankan ketepatan akademik demi kecepatan.

CADAS Video bukan sekadar antarmuka render MP4. Ia adalah *production control plane* dengan manajemen proyek, versi aset, pemeriksaan otomatis, preview, antrean pekerjaan, rendering deterministik, audit pascarender, dan kontrol rilis.

## 2. Arsitektur produk dan pembagian tanggung jawab

### 2.1 ChatGPT — pusat kendali percakapan

Melalui percakapan ini, operator meminta bantuan untuk:
- menyusun/menyunting materi, naskah, storyboard, dan rencana produksi;
- menginstruksikan Canva untuk desain dan memeriksa hasil desain;
- menginstruksikan CADAS Audio untuk membuat narasi;
- mengendalikan CADAS Video untuk memvalidasi, membuat preview, merender, mengaudit, dan menyiapkan rilis;
- membaca laporan dan memutuskan revisi berikutnya.

ChatGPT adalah antarmuka kendali dan orkestrasi bagi operator. ChatGPT bukan tempat penyimpanan status produksi yang otoritatif, bukan antrean job, dan bukan proses worker yang harus tetap hidup. CADAS Video harus dapat menjalankan job dan mempertahankan state tanpa percakapan ChatGPT terbuka.

### 2.2 CADAS Video — aplikasi utama produksi

CADAS Video bertanggung jawab atas:
- project, course, lesson, session, dan video asset registry;
- hubungan materi sumber, script, storyboard, desain Canva, audio, subtitle, dan hasil render;
- versi dan hash konten;
- adapter integrasi Canva dan CADAS Audio;
- validator akademik, instruksional, visual, audio, timing, dan teknis;
- pre-render backtest dan quick preview;
- queue, worker, renderer, retry, idempotensi, dan observability;
- post-render audit atas file video aktual;
- approval akademik dan approval produksi;
- release package dan integrasi ke aplikasi CADAS pembelajaran.

### 2.3 Canva — layanan authoring visual

Canva dipakai untuk membuat slide/adegan, ilustrasi, diagram, dan elemen visual. CADAS Video menyimpan design ID, page mapping, versi, snapshot/ekspor yang digunakan, metadata halaman, dan hasil inspeksi. URL thumbnail atau link desain saja tidak cukup menjadi bukti final render. Pipeline produksi harus menggunakan file ekspor/snapshot dengan identitas versi yang jelas.

### 2.4 CADAS Audio — layanan narasi

CADAS Audio menghasilkan narasi/TTS dan mengelola konfigurasi suara. Untuk pilot yang telah ditetapkan, gunakan Gemini Charon. CADAS Video menyimpan source script, versi script, provider/model/voice, file WAV/hasil audio, checksum, durasi, dan hasil pemeriksaan. Status integrasi tidak boleh disebut sukses hanya karena environment variable tersedia; harus ada transaksi end-to-end yang tervalidasi.

### 2.5 CADAS pembelajaran — konsumen akhir

CADAS pembelajaran menerima hanya paket video yang sudah berstatus approved/released. Integrasi menyertakan identitas course/lesson/session, video MP4, subtitle, poster/thumbnail, durasi, checksum, dan checkpoint yang ditangani oleh HTML/player. Video tidak boleh membocorkan jawaban checkpoint yang semestinya dijawab siswa di player.

## 3. Pengguna dan kewenangan

Peran logis minimal:
- **Producer**: mengelola project, aset, versi, dan job.
- **Academic reviewer**: memeriksa kebenaran akademik dan memberi/menolak persetujuan akademik.
- **Production reviewer**: memeriksa mutu visual, audio, sinkronisasi, aksesibilitas, dan kelayakan teknis.
- **Administrator**: mengelola akun, integrasi, kebijakan, dan konfigurasi.

Satu akun dapat memiliki beberapa peran sesuai kebijakan deployment, tetapi persetujuan akademik dan produksi harus tercatat sebagai keputusan terpisah. Untuk produksi kritis, satu orang tidak boleh diam-diam memenuhi dua gate tanpa aturan eksplisit yang tercatat.

## 4. Entitas inti

- **Project**: wadah produksi satu mata pelajaran/kursus/seri.
- **Lesson**: tujuan belajar dan materi akademik.
- **Video**: satu artefak pembelajaran yang diproduksi.
- **Source package**: materi sumber yang dibekukan untuk versi tertentu.
- **Script**: narasi terstruktur per adegan.
- **Scene**: unit adegan dengan tujuan, durasi, media, narasi, subtitle, dan transisi.
- **Design asset**: Canva design/page, export, snapshot, dan versi.
- **Audio asset**: narasi per adegan atau gabungan, metadata TTS, dan checksum.
- **Validation run**: hasil pemeriksaan dengan versi validator dan input hash.
- **Preview render**: render terbatas untuk inspeksi sebelum full render.
- **Render job**: antrean proses rendering dengan status, retry, worker, dan log.
- **Video artifact**: MP4 dan keluaran terkait (subtitle, poster, audio master).
- **Audit run**: pemeriksaan file hasil render aktual.
- **Approval**: keputusan reviewer untuk scope dan hash artefak tertentu.
- **Release**: paket immutable yang boleh dikonsumsi aplikasi pembelajaran.

## 5. Lifecycle dan status

Lifecycle tingkat tinggi:

`draft → prepared → validating → validation_failed | preview_ready → preview_approved → render_queued → rendering → rendered → post_audit → audit_failed | awaiting_approval → approved → released`

Status turunan dapat ditambahkan, tetapi sistem tidak boleh melompati gate. Perubahan materi, script, page export, audio, scene timing, renderer, atau konfigurasi output setelah validasi membatalkan validasi dan approval terkait melalui perubahan hash/version. Artefak lama tetap disimpan sebagai riwayat, bukan ditimpa tanpa jejak.

## 6. Validasi sebelum full render

Sebelum render penuh, CADAS Video menjalankan:

1. **Academic validation**: tujuan belajar, definisi, langkah penyelesaian, rumus, contoh, jawaban, satuan, notasi, dan konsistensi materi dengan sumber.
2. **Script validation**: kesesuaian isi dengan materi, urutan penjelasan, kejelasan bahasa, istilah, kata per menit, dan estimasi durasi.
3. **Timing validation**: panjang narasi aktual/estimasi, waktu baca visual, jeda berpikir, transisi, checkpoint, dan total durasi.
4. **Canva validation**: kecocokan setiap halaman dengan scene brief dan script, ketepatan rumus/diagram/label, keterbacaan, kepadatan visual, rasio aspek, dan page coverage.
5. **Audio validation**: script-to-audio alignment, durasi, kelengkapan, clipping/silence, pengucapan istilah, volume, noise, dan konsistensi voice.
6. **Cross-asset validation**: scene, page, narration, subtitle, dan timecode mempunyai relasi satu-ke-satu atau relasi eksplisit yang tervalidasi.
7. **Preview**: render sampel/scene atau low-resolution preview untuk inspeksi praktis.

Deteksi otomatis tidak boleh mengklaim kepastian semantik yang belum dapat dibuktikan. Temuan harus mempunyai severity, evidence, lokasi scene/page/timecode, confidence, dan rekomendasi. Pemeriksaan akademik dengan confidence rendah harus meminta review manusia, bukan otomatis PASS.

## 7. Validasi setelah rendering

Post-render auditor memeriksa file aktual:
- file dapat dibuka dan didekode sampai akhir;
- codec, resolusi, frame rate, aspect ratio, audio stream, dan durasi sesuai profil;
- tidak ada frame hitam/beku, missing scene, atau transisi rusak;
- narasi dan subtitle sinkron dengan visual serta timecode;
- audio tidak terpotong, terlalu pelan/keras, atau mengalami clipping;
- teks, rumus, label, dan diagram dapat dibaca;
- seluruh checkpoint muncul pada waktu yang benar tanpa membocorkan jawaban;
- sample frame dan audio segment ditinjau, ditambah pemeriksaan otomatis;
- checksum dan identitas input cocok dengan manifest render.

Post-render audit harus memeriksa video aktual, bukan hanya metadata proses render. Hasilnya disimpan sebagai bukti audit yang terikat pada checksum artefak.

## 8. Quality gate dan severity

- **P0 — critical**: informasi akademik salah, rumus/jawaban salah, diagram menyesatkan, urutan konsep berbahaya, jawaban checkpoint bocor, aset salah materi, atau audio menyatakan hal berbeda dari visual. Selalu memblokir.
- **P1 — major**: narasi terpotong, slide penting hilang, sinkronisasi rusak, teks utama tidak terbaca, audio tidak dapat dipahami, atau durasi menyebabkan penjelasan salah/tergesa. Memblokir.
- **P2 — moderate**: masalah visual/audio yang mengganggu proses belajar atau aksesibilitas secara material. Memblokir sampai diperbaiki.
- **P3 — minor**: kosmetik yang tidak mengubah pemahaman. Boleh dikecualikan hanya dengan alasan dan persetujuan reviewer yang tercatat.

Default policy: P0/P1/P2 = FAIL; P3 = REVIEW. Tidak ada auto-release.

## 9. Prinsip produksi dan integritas data

- Setiap input dan keluaran produksi memiliki versi dan SHA-256.
- Job idempotent berdasarkan source manifest hash, renderer version, dan output profile.
- Tidak ada overwrite artefak final; revisi membuat versi baru.
- Semua integrasi menggunakan credential server-side; tidak pernah menyimpan secret di browser atau repository.
- Job berat dijalankan oleh worker/container terpisah, bukan request interaktif web yang rawan timeout.
- Retry harus aman dan tidak menghasilkan duplikasi artifact/release.
- Worker menggunakan least privilege dan akses storage terbatas.
- Kegagalan satu layanan tidak boleh menghapus progress atau membuat status palsu.
- Semua status dan hasil audit dapat ditelusuri dari project dashboard.

## 10. Profil pilot dan standar visual

Pilot awal:
- G07-M04 — Bentuk Aljabar dan Persamaan Linear, SMP Kelas 7 Semester 1.
- Video 1: Bentuk Aljabar.
- Video 2: Persamaan Linear.

Standar visual pilot yang sudah disepakati:
- 16:9, 1920×1080.
- gaya papan tulis gelap, ilustrasi matematika putih seperti gambar tangan, penekanan kuning;
- narasi tenang;
- TTS Gemini Charon;
- brand CADAS dan alamat situs sesuai aset resmi;
- checkpoint dijawab melalui HTML player, bukan ditampilkan jawabannya di video.

## 10A. YouTube publishing package

Untuk setiap video pembelajaran yang lolos audit produksi, CADAS Video menyiapkan paket publikasi YouTube secara lokal:
- Thumbnail PNG 1280×720, 16:9, dengan logo CADAS resmi yang dibundel di repository.
- Preset identitas visual: math chalkboard, concept spotlight, practice challenge, general learning.
- Judul, deskripsi Indonesia, tujuan belajar, tags, hashtags, kategori Education, playlist suggestion dan chapter timecodes apabila data waktu tersedia.
- Berkas JSON, TXT, CSV dan laporan checksum thumbnail.
- Semua output berstatus draft/prepared dan tidak otomatis diunggah atau dipublikasikan.

Metadata publik tidak boleh menyertakan identitas siswa, tautan sumber privat, jawaban checkpoint, atau catatan reviewer. Producer wajib memeriksa ejaan, kebenaran materi, keterbacaan thumbnail, hak aset, serta kesesuaian judul/deskripsi sebelum mengunggah. Logo resmi berada pada `assets/branding/cadas-logo.png`; runtime generator tidak mengambil logo dari jaringan.

## 11. Kriteria keberhasilan produk

CADAS Video baru layak disebut siap produksi jika:
- project dapat dikelola lewat UI dan API;
- Canva dan CADAS Audio dapat dihubungkan dengan health/credential checks dan E2E test;
- validator menangkap fixture kesalahan yang sudah diketahui;
- pre-render backtest dapat memblokir full render;
- preview dapat diproduksi dan diperiksa;
- renderer menghasilkan video deterministik;
- post-render auditor memeriksa MP4 aktual;
- perubahan sumber membatalkan approval lama;
- dua pilot video lolos review akademik dan produksi;
- release package dapat diambil oleh CADAS pembelajaran;
- batch queue dapat dipakai tanpa kehilangan job atau menghasilkan duplikasi.

## 12. Batasan dokumen

Dokumen ini mendefinisikan perilaku produk, bukan klaim bahwa seluruh fitur telah tersedia. Status implementasi harus dirujuk pada delivery plan, test report, dan source code. Jangan menyatakan layanan terintegrasi atau video selesai tanpa bukti transaksi dan artefak yang dapat diperiksa.


## 12. Thematic learning experience

Every lesson has two linked identities:
1. **Thematic invitation** — a short, memorable mission title and a story world that makes the student curious.
2. **Academic promise** — a clear subtitle that names the actual mathematics being learned.

The creative layer must serve the academic layer. A lesson should move from a curiosity hook to concrete discovery, explicit concept teaching, guided practice with useful hints, a transfer challenge, and reflection on how mathematics solved the problem. Students should feel capable and increasingly interested in mathematics, not merely entertained by a video.

For the G07-M04 pilot:
- Theme: **Laboratorium Kode Aljabar**
- Academic subtitle: **Bentuk Aljabar dan Persamaan Linear**
- Learner role: **Analis Kode Junior**
- Story world: **Laboratorium teknologi CADAS**

The story must never hide mathematical information, introduce an untaught concept as a surprise, or override verified values. All numbers, diagrams, worked examples, and keys remain tied to source evidence and academic checks. Game mechanics use retry, progressive hints, and optional timing; no compulsory timer, punitive scoring, or humiliating feedback.


## 13. Chapter dossier and cross-subject theme reuse

Each chapter owns a permanent dossier under `production/chapters/<subject>/<level>/<grade>-<chapter-code>/`. The dossier keeps its canonical source references, chapter brief, creative decisions, generated assets, versions, QA evidence and approvals. Generated packages include the exact input snapshot and pinned source provenance so a later revision can determine what produced an asset.

Reusable narrative patterns live separately under `production/theme-library/`. A chapter selects a stable theme ID, then records its own adaptation. Reuse the story structure, not the academic content: Mathematics uses quantities/models/equations; Science uses observations/data/variables; language uses text evidence and communication. Every subject adaptation requires its own academic review. Official chapter titles and objectives remain controlled by the curriculum source.
