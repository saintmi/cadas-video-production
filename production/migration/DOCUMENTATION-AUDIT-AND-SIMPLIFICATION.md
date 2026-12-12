# Audit Dokumentasi CADAS dan Rekomendasi Penyederhanaan

**Tanggal audit:** 12 Desember 2026  
**Cakupan inventaris:** `cadas-cara-cerdas`, `cadas-video-production`, `cadas-voice-studio` pada branch `main`.  
**Tujuan:** menghilangkan dokumen ganda/bertentangan dan menetapkan satu rumah dokumentasi CADAS.  
**Status:** audit struktur dan substansi prioritas; belum merupakan persetujuan akademik isi setiap bab.

## 1. Kesimpulan eksekutif

Masalah utama bukan hanya dokumen tersebar di beberapa repo. Masalah yang lebih besar adalah **terlalu banyak dokumen yang mencampur fungsi berbeda dan saling mengklaim sebagai sumber kebenaran**.

Inventaris saat audit:
- `cadas-cara-cerdas`: 80 file di bawah `docs/` (termasuk panduan aplikasi yang sangat besar, dokumen materi, produksi, assessment, integrasi, dan aset).
- `cadas-video-production`: 469 file dokumentasi/Markdown di seluruh repo (termasuk dossier bab dan artefak QA). Jumlah ini bukan berarti 469 dokumen kebijakan; sebagian besar adalah file per bab dan bukti produksi.
- `cadas-voice-studio`: 7 dokumen di `docs/` ditambah README.

**Rekomendasi utama:** seluruh dokumen CADAS dipusatkan di repository `cadas-video-production`, tetapi jangan dipaksa menjadi satu folder atau satu dokumen raksasa. Satu repo menjadi rumah dokumentasi; di dalamnya hanya ada pembagian fungsi yang jelas:
- `docs/` untuk arsitektur, integrasi, API, keamanan, deployment, operasional dan tata kelola sistem;
- `production/` untuk kurikulum, acuan akademik, materi bab, konsep tematik, hasil produksi dan bukti QA.

Repo aplikasi dan Voice Studio menjadi repo kode/layanan. Keduanya hanya menyimpan README teknis singkat yang menunjuk ke dokumen kanonis di repo video; tidak menyimpan salinan editable dari dokumentasi CADAS.

## 2. Temuan audit prioritas

### A. Tiga standar raw materials/thematic concepts saling tumpang tindih — P0

Dokumen yang dibandingkan:
- `docs/RAW-MATERIALS-GENERATION-STANDARD.md` — menyatakan governing authoring standard, versi 1.0.0.
- `docs/THEMATIC-CONCEPT-GENERATION-STANDARD.md` — menyatakan governing creative/instructional standard, versi 1.0.0.
- `production/standards/UNIVERSAL-RAW-AND-THEMATIC-STANDARD.md` — satu standar gabungan, tetapi statusnya masih DRAFT.
- `docs/ACADEMIC-MATERIAL-PIPELINE.md` — mendefinisikan tiga dokumen kerja per bab dan tahapan pipeline.

Temuan:
- Dua standar terpisah sudah mengatur aturan isi raw materials dan thematic concept.
- Standar universal mengulang sebagian besar kontrak yang sama tetapi masih berstatus draft.
- Pipeline mengulang struktur dossier, aturan sumber, dan quality gates.
- Status otoritas menjadi ambigu: dua dokumen menyebut governing standard, sedangkan dokumen gabungan lebih baru secara struktur tetapi masih draft.

**Keputusan yang direkomendasikan:**
1. Satukan isi yang masih berlaku ke satu dokumen: `production/standards/ACADEMIC-CONTENT-STANDARD.md`.
2. Di dalamnya cukup ada dua bagian besar: Raw Materials dan Thematic Concept, ditambah aturan bersama (traceability, IDs, approval, student/teacher separation, accessibility).
3. Pindahkan alur kerja, tahapan, dan status gate dari `ACADEMIC-MATERIAL-PIPELINE.md` menjadi bagian workflow singkat pada dokumen yang sama atau `production/README.md`.
4. Dokumen tiga standar lama diubah menjadi arsip/redirect satu kali, lalu dihapus setelah seluruh tautan dan CI diperbarui.
5. Status DRAFT/GOVERNING harus diselaraskan; satu standar tidak boleh sekaligus menjadi draft dan governing.

### B. Dua template metadata bab — P0

Ditemukan:
- `production/chapters/_template/chapter.json` — schemaVersion 1.1.0, memuat `workingDocuments` dan `designDecisions`.
- `production/chapters/_template/chapter.template.json` — schemaVersion 1.0.0, struktur berbeda dan lebih lama.

**Rekomendasi:** tetapkan `chapter.json` sebagai satu template metadata. Hapus `chapter.template.json` setelah memeriksa generator/validator dan semua referensi. Validator harus memvalidasi satu schema version, bukan dua format paralel. Jangan mengubah metadata bab yang sudah ada secara massal sebelum skema final disetujui.

### C. G04: dokumen inti sudah berada di dossier, tetapi peta sesi penting masih di root docs — P0

Dokumen yang ada:
- Dossier M01–M09 di `production/chapters/mathematics/sd/g04-m01` sampai `g04-m09`, masing-masing telah memiliki `references.md`, `raw-materials.md`, `thematic-concept.md`, dan `chapter.json`.
- `production/chapters/mathematics/sd/G04-INTEGRATED-AUDIT.md`.
- Lima dokumen lintas bab/session/player masih berada di `docs/`: `G04-CROSS-CHAPTER-COHERENCE.md`, `G04-HTML-VIDEO-PLAYER.md`, `G04-SESSION-ARCHITECTURE.md`, `G04-SESSION-DELIVERY-MAP.md`, `G04-SESSION-STUDENT-DELIVERY-MAP.md`.

Temuan:
- Integrated audit sendiri menunjuk ke `docs/G04-SESSION-...` sebagai canonical session sources. Jadi pusat materi belum sepenuhnya mandiri di `production/`.
- Teacher delivery map dan student-safe delivery map berbeda tujuan keamanan; keduanya tidak boleh digabung menjadi satu file yang berisiko mengekspos answer key.
- Session architecture berpotensi mengulang isi delivery maps.
- Cross-chapter coherence adalah bukti audit, bukan standar permanen.
- HTML/video player contract adalah kontrak teknis produksi/integrasi, bukan raw materials.

**Keputusan yang direkomendasikan:**
- Pindahkan kelima dokumen ke satu folder G04 lintas bab, misalnya `production/chapters/mathematics/sd/g04-shared/` atau `production/chapters/mathematics/sd/g04-program/`.
- Pertahankan dua delivery maps sebagai master teacher dan derived student-safe data; nyatakan dengan jelas sumber mana yang boleh dibaca generator siswa.
- Ringkas `G04-SESSION-ARCHITECTURE.md` menjadi ringkasan keputusan atau gabungkan informasi uniknya ke integrated audit; jangan simpan peta sesi ketiga.
- Pindahkan cross-chapter coherence menjadi bagian dari QA integrated audit, bukan standar.
- Pindahkan HTML/video player contract ke kontrak produksi teknis G04 atau dokumen integrasi sistem jika berlaku lintas bab.
- Update semua generator, backtest, dan tautan dalam satu perubahan atomik. File tidak boleh dipindahkan sebelum path dependency diperbarui.

### D. Panduan Pengembangan Materi Matematika 58 KB — P0

`cadas-cara-cerdas/docs/materi/reguler/matematika/PANDUAN_PENGEMBANGAN_MATERI_MATEMATIKA.md` berstatus *Discussion Draft 0.3*, tetapi berkembang menjadi dokumen besar yang mencampur:
- falsafah/metode akademik;
- aturan paket HTML;
- penilaian dan peran guru/AI;
- mapping kelas 4–9;
- TKA SD/SMP;
- kalender Balikpapan;
- keputusan operasional owner;
- prompt/alur produksi dan integrasi aplikasi.

**Masalah:** satu dokumen memegang terlalu banyak domain. Sebagian isinya sudah dipecah menjadi mapping kurikulum, chapter session planning, pipeline, dan dossier bab. Jika dipindah utuh, duplikasi akan bertambah.

**Rekomendasi:**
- Jangan jadikan dokumen ini acuan aktif.
- Ambil hanya prinsip akademik yang masih berlaku ke standar akademik universal.
- Mapping kelas dan TKA masuk ke `production/curriculum/`.
- Keputusan khusus bab masuk ke dossier bab.
- Kontrak aplikasi masuk ke `docs/` teknis.
- Pertanyaan diskusi lama, asumsi yang sudah diputuskan, dan keputusan yang sudah digantikan dikeluarkan dari dokumen aktif; simpan sebagai arsip historis jika dibutuhkan untuk audit.

### E. Panduan Produksi Materi CADAS 113 KB — P0

`cadas-cara-cerdas/docs/produksi/PANDUAN_PRODUKSI_MATERI_CADAS.md` mencampur workflow produksi, kontrak HTML/Player, integrasi aplikasi, audio/video/YouTube, prompt library, acceptance gates, serta catatan status pilot H01.

**Masalah:** ini monolit yang tumpang tindih dengan pipeline akademik, dua standar authoring, dokumen integrasi teknis, dan dossier H01/G04. Bagian status H01 bersifat historis dan tidak cocok menjadi SOP universal.

**Rekomendasi:**
- Jangan pindahkan dokumen utuh sebagai panduan aktif.
- Ekstrak workflow ringkas (input → academic lock → design → produce → QA → approve → release) ke satu SOP produksi.
- Ekstrak kontrak teknis ke `docs/INTEGRATION-CONTRACTS.md` atau dokumen teknis yang sudah ada.
- Ekstrak prompt yang masih dipakai ke satu `production/prompts/` dengan versi dan tujuan; hapus prompt duplikat/obsolete setelah pemeriksaan.
- Catatan H01, hasil audit, dan status pilot dipindahkan ke dossier bab dan QA.
- Seluruh bagian yang hanya mengulang standar akademik dihapus dari SOP produksi.

### F. Chapter Session Planning 39 KB dan Audit Urutan 8 KB — P1

`CHAPTER-SESSION-PLANNING-MATEMATIKA-KELAS-4-9.md` memuat alokasi sesi, aturan desain, tema/cerita per bab, brief kreatif, dan quality gate. `AUDIT-URUTAN-MATEMATIKA-KELAS-4-9.md` memuat temuan audit mapping dan urutan prasyarat.

**Rekomendasi:**
- Pertahankan satu dokumen kurikulum lintas bab yang ringkas: mapping, prasyarat, dan asumsi kalender.
- Session count/ID/jenis sesi final disimpan di dossier bab dan `chapter.json`; jangan diulang di dokumen mapping, planning, thematic concept, dan README.
- Tema/judul/cerita per bab hanya di `thematic-concept.md`; jangan menyimpan daftar tema paralel dalam session planning.
- Temuan audit yang sudah ditutup menjadi keputusan ringkas di mapping/references; laporan audit panjang masuk arsip QA, bukan acuan aktif.
- Pisahkan Regular dan TKA dengan jelas; jangan gabungkan scope meskipun level kelas sama.

### G. G04 Bab 1 di repo aplikasi — beberapa dokumen master yang bertumpang tindih — P1

Paket lama Bab 1 memuat `MASTER_MATERI_BAB1`, `REKONSTRUKSI_AKADEMIK_BAB1`, `CANONICAL_LESSON_DATA`, matriks validasi, blueprint evidence, handoff, SOP produksi/QA, storyboard dan naskah video versi 1.0/1.1, HTML preview dan release manifest.

**Rekomendasi:**
- Dossier G04-M01 terbaru di repo video menjadi sumber akademik aktif; jangan menggantinya dengan master plan lama.
- `MASTER_MATERI` dan `REKONSTRUKSI_AKADEMIK` adalah dokumen perencanaan historis yang perlu dibandingkan satu kali untuk mengambil keputusan unik yang belum masuk dossier.
- `CANONICAL_LESSON_DATA` hanya dipertahankan sebagai data mesin jika generator benar-benar membutuhkannya; jika tidak, jadikan artefak turunan dari raw materials dan jangan dipelihara manual.
- Matriks validasi dan blueprint evidence digabungkan ke `references.md`/QA bila masih relevan.
- SOP Bab 1 diganti oleh SOP umum + checklist QA per bab; catatan status historis masuk QA.
- Storyboard versi lama: pilih versi final berdasarkan isi dan status review, bukan angka versi semata. Naskah/storyboard/SRT/HTML yang benar-benar dipakai tetap sebagai output produksi.
- Release manifest adalah metadata rilis, bukan dokumen akademik; simpan hanya satu manifest aktual per versi output.

### H. G07-M04 Aljabar — dokumen perencanaan dan status tersebar — P1

Folder lama Aljabar memuat konsep akademik, rancangan video/HTML, rancangan enam sesi, quality gate, status produksi, handoff Canva/Voice Studio, naskah, manifest, timecode, dan SRT.

**Rekomendasi:**
- Tiga sumber bab tetap: references, raw materials, thematic concept.
- Rancangan video/HTML dan rancangan sesi yang berisi keputusan sumber digabung ke thematic concept; jangan menjadi dokumen sumber tambahan.
- Storyboard, narration, timecode, manifest, SRT adalah output produksi dan tetap dipisah per video.
- Quality gate dan status produksi digabung menjadi satu `qa/README.md`/release checklist dengan status yang terhubung ke versi dokumen dan output.
- Handoff Canva/Voice Studio menjadi metadata atau README singkat dalam folder output video, bukan acuan akademik.

## 3. Penyederhanaan yang disarankan

### Struktur final minimum

```text
cadas-video-production/
  README.md                         # pintu masuk tunggal repo
  docs/
    README.md                       # indeks dokumentasi teknis
    architecture/                   # arsitektur sistem dan worker
    integration/                    # app, Learning Player, Voice Studio, APIs
    operations/                     # deployment, secrets, publishing, runbooks
    governance/                     # kebijakan repo, release, blocker, QA global
  production/
    README.md                       # pintu masuk materi/produksi
    standards/
      ACADEMIC-CONTENT-STANDARD.md  # satu standar akademik gabungan
      PRODUCTION-WORKFLOW.md        # satu workflow produksi ringkas
    curriculum/                     # mapping dan kalender lintas bab
    chapters/
      _template/                    # satu template metadata + 3 template sumber
      <subject>/<level>/<chapter>/
        README.md                   # status dan tautan saja
        chapter.json                # metadata mesin saja
        references.md               # sumber, mapping, batas, keputusan
        raw-materials.md            # isi akademik dan assessment
        thematic-concept.md         # pengalaman belajar dan desain delivery
        outputs/                    # storyboard, script, video, HTML, audio, SRT
        qa/                         # audit, backtest, release evidence
    theme-library/                  # pola reusable saja
    prompts/                        # prompt aktif yang benar-benar dipakai
    audio/                          # standar audio lintas bab, bila diperlukan
    migration/                      # audit dan register migrasi sementara
```

### Batas jumlah dokumen acuan aktif

- Global: 1 standar akademik + 1 workflow produksi + 1 index.
- Kurikulum: 1 mapping/sequence source per program/jenjang; jangan simpan salinan mapping di session planning.
- Setiap bab: 3 dokumen sumber + 1 metadata mesin + 1 README ringkas.
- QA: satu kumpulan evidence per tahap/rilis; jangan membuat laporan status duplikat yang isinya sama.
- Output: boleh banyak file karena tiap file adalah artefak produksi, bukan dokumen kebijakan.

## 4. Aturan versi dan konflik

Urutan otoritas:
1. Sumber kurikulum resmi yang dipin pada `references.md`.
2. Keputusan akademik yang sudah disetujui dan memiliki reviewer/tanggal.
3. Raw materials terbaru yang sudah disetujui.
4. Thematic concept terbaru yang sudah disetujui, tunduk pada raw materials.
5. Output turunan yang mengikuti versi sumber yang tercatat.
6. Draft/brainstorm/laporan lama hanya bukti historis.

Jika dokumen baru belum disetujui, dokumen lama yang telah disetujui tetap menjadi acuan sampai konflik ditutup. Jangan memilih versi hanya berdasarkan tanggal commit atau angka versi.

## 5. Urutan pelaksanaan yang direkomendasikan

| Prioritas | Tindakan | Alasan | Syarat selesai |
|---|---|---|---|
| P0 | Bekukan pembuatan dokumen baru di repo aplikasi dan Voice Studio; arahkan ke repo video | Menghentikan pertambahan duplikasi | README tiap repo menunjuk ke lokasi kanonis |
| P0 | Satukan 3 standar authoring + pipeline menjadi 1 standar akademik | Konflik governing/draft | Satu standar, satu status, seluruh link diperbarui |
| P0 | Pilih satu template chapter JSON dan validasi generator | Dua schema bersaing | Validator dan generator memakai schema yang sama |
| P0 | Relokasi dokumen G04 lintas bab dan update path generator/backtest atomik | Sumber sesi G04 masih di docs root | Semua backtest G04 dan CI PASS |
| P0 | Audit konflik Bab 1 lama vs G04-M01 dossier baru | Mencegah konten lama hidup kembali | Semua informasi unik ditangani; hanya dossier baru aktif |
| P1 | Pecah dua panduan monolit menjadi standar/workflow/teknis/arsip | Mengurangi beban baca dan kontradiksi | Tidak ada salinan aktif; informasi unik tidak hilang |
| P1 | Konsolidasikan session planning dan mapping lintas kelas | Menghindari jumlah sesi/tema ganda | Sesi final hanya di dossier bab |
| P1 | Konsolidasikan QA/status per bab | Mengurangi laporan status duplikat | Satu status aktual dengan bukti tertaut |
| P2 | Pindahkan seluruh dokumen teknis Voice Studio ke repo video | Satu pusat dokumentasi | Kontrak, deployment, security, API dan CI terdokumentasi |
| P2 | Hapus salinan lama dari repo aplikasi setelah verifikasi | Menutup sumber ganda | Tidak ada link rusak; CI app tetap PASS |

## 6. Hal yang tidak boleh disederhanakan secara keliru

- Jangan gabungkan Regular dan TKA menjadi satu mapping.
- Jangan gabungkan teacher master dan student-safe map jika itu menghilangkan batas keamanan jawaban.
- Jangan hapus storyboard, SRT, script, manifest atau HTML yang merupakan output aktual dan bukti produksi.
- Jangan menghapus log audit jika berisi keputusan atau bukti yang tidak ada di dossier.
- Jangan memindahkan G04 maps tanpa memperbarui generator/backtest yang membacanya.
- Jangan menyebut dokumen approved hanya karena CI hijau.
- Jangan menjadikan satu file raksasa sebagai pengganti 20 file kecil; yang dibutuhkan adalah satu rumah dan satu sumber aktif per fungsi.

## 7. Status audit

- [x] Inventaris struktur ketiga repo.
- [x] Identifikasi konflik standar raw/thematic/pipeline.
- [x] Identifikasi duplikasi template chapter metadata.
- [x] Audit prioritas dokumen Matematika, produksi, G04, dan G07-M04 dari isi/heading/status.
- [x] Rekomendasi target struktur dan batas dokumen aktif.
- [ ] Pemeriksaan seluruh isi 80 dokumen aplikasi satu per satu.
- [ ] Pemeriksaan seluruh referensi internal/eksternal dan path generator sebelum relokasi.
- [ ] Implementasi konsolidasi P0 dan pengujian.
- [ ] Migrasi dan verifikasi semua dokumen Voice Studio.
- [ ] Penghapusan/arsip sumber lama setelah bukti PASS.

**Kesimpulan status:** rekomendasi struktur dan konsolidasi sudah ditetapkan, tetapi audit penuh semua 80 dokumen dan perubahan kode/path masih belum selesai. Jangan menyatakan migrasi atau CI sudah PASS sebelum bukti per commit tersedia.

## 8. Implementasi awal — 12 Desember 2026

### Sudah dikerjakan
- [x] Backup baseline Git ketiga repository dicatat di [BACKUP-BASELINE-2026-12-12.md](BACKUP-BASELINE-2026-12-12.md).
- [x] Draft konsolidasi authoring dibuat di `production/standards/ACADEMIC-CONTENT-STANDARD.md`.
- [x] Workflow produksi ringkas dibuat di `production/standards/PRODUCTION-WORKFLOW.md`.
- [x] `production/README.md` diarahkan ke dua dokumen konsolidasi dan backup.
- [x] `docs/README.md` menjelaskan dokumen lama sebagai bahan konsolidasi sementara, bukan tempat menambah aturan baru.
- [x] Template README menyatakan `chapter.json` schema 1.1.0 sebagai template kerja baru dan `chapter.template.json` schema 1.0.0 sebagai legacy candidate yang belum boleh dipakai untuk dossier baru.

### Belum dilakukan — sengaja ditahan sampai bukti kompatibilitas tersedia
- [ ] Menghapus atau mengubah empat dokumen standar/pipeline lama menjadi redirect. Sumber asli dipertahankan agar owner dapat membandingkannya.
- [ ] Menghapus `chapter.template.json`. Pencarian referensi otomatis belum memberikan bukti cukup untuk memastikan tidak ada pemakai eksternal.
- [ ] Memindahkan dokumen G04 lintas bab. Dua delivery map masih dibaca langsung oleh generator dan backtest melalui path `docs/`; pemindahan harus atomik bersama perubahan path dan pengujian.
- [ ] Migrasi penuh seluruh dokumen aplikasi dan Voice Studio. Inventaris telah dilakukan, tetapi audit isi per dokumen dan verifikasi referensi belum selesai.
- [ ] Menghapus salinan lama di repo aplikasi/Voice Studio.
- [ ] Menyatakan CI PASS. Workflow untuk commit konsolidasi terakhir masih berjalan saat pencatatan ini dibuat.

### Catatan kompatibilitas G04
Script `build-g04-student-html.mjs` membaca student-safe delivery map. Backtest `backtest-g04-session-delivery-map.mjs` memeriksa master map dan student-safe map serta memastikan generator hanya membaca student-safe map. Backtest `backtest-g04-video-session-plan.mjs` membaca master map. Karena itu dua map tidak boleh digabung dan tidak boleh dipindahkan tanpa memperbarui semua path tersebut dalam satu perubahan.

### Status review owner
Dokumen konsolidasi berstatus working draft. Owner dapat memberi komentar per dokumen; perubahan berikutnya harus diterapkan pada sumber kanonis, lalu dokumen pembanding disinkronkan atau ditutup setelah persetujuan.

## 9. Pelaksanaan lintas repository — 12 Desember 2026

### Pemusatan dokumen aplikasi dan Voice Studio
- 79/79 file di `cadas-cara-cerdas/docs/` (71 Markdown/teks + 8 JSON/HTML/SRT/PNG) dipertahankan byte-for-byte di repository pusat; 46 file berada di `docs/legacy-source/`, 22 file G04 Bab 1 di arsip dossier G04-M01, dan 11 file G07-M04 di arsip dossier G07-M04.
- 7/7 dokumen teknis di `cadas-voice-studio/docs/` disalin ke `docs/integration/voice-studio/`.
- Kedua repo sumber sekarang hanya menyisakan `docs/README.md` sebagai pointer. File duplikat dipensiunkan setelah verifikasi salinan pusat.
- Backup Git awal ketiga repo tetap menjadi titik pemulihan sebelum restrukturisasi.

### Dokumen aktif hasil penyederhanaan
- `docs/architecture/PRODUCT-AND-LEARNING-PLATFORM.md`
- `docs/architecture/HTML-LEARNING-PLAYER-CONTRACT.md`
- `docs/assessment/ASSESSMENT-AND-EVALUATOR-GOVERNANCE.md`
- `docs/assessment/FREE-ESSAY-BENCHMARK.md`
- `docs/operations/PRODUCTION-AND-RELEASE-GOVERNANCE.md`
- `production/standards/ACADEMIC-CONTENT-STANDARD.md`
- `production/standards/PRODUCTION-WORKFLOW.md`
- `production/standards/VIDEO-FACTORY-QA.md`

Tiga panduan monolit aplikasi/produksi/matematika disimpan sebagai snapshot historis, bukan sumber aktif. Isi yang perlu dipertahankan diringkas ke kontrak yang sesuai domainnya. Rekonsiliasi struktur dan disposisi Bab 1 G04 serta G07-M04 sudah dicatat dalam laporan chapter-local; promosi konten unik ke materi aktif tetap menunggu keputusan reviewer akademik/owner.

### G04 shared records
Lima dokumen G04 lintas bab dipindahkan dari root `docs/` ke `production/chapters/mathematics/sd/g04-shared/`. Arsitektur sesi panjang disederhanakan menjadi satu allocation summary; versi panjang dipertahankan di folder archive. Teacher master map dan student-safe map tetap dua file terpisah. Path pada builder, backtests, metadata chapter, raw/theme, integrated audit, dan operations handoff sudah diperbarui. Root-level files belum dihapus sampai CI/backtests membuktikan jalur baru.

### Konflik yang terdeteksi saat audit isi
1. Gemini 50-key legacy setup menganjurkan rotasi key ketika 429, sementara Voice Studio security melarang perpindahan project untuk melewati kuota. Kebijakan fail-closed yang lebih ketat berlaku.
2. Dokumen Gemini/Voice Studio tidak konsisten mengenai bukti persetujuan Google; flag environment bukan bukti eksternal.
3. CADAS app integration plan menyebut Blob/Neon persistence implemented tetapi tidak memiliki live end-to-end smoke test; Voice Studio API mengembalikan WAV dan tidak menyimpan aset secara durable. Persistence end-to-end tetap UNVERIFIED.
4. Preview readiness plan berisi branch/Hobby policy historis yang tidak boleh menjadi instruksi aktif.
5. G04 student HTML harus membaca student-safe map saja; teacher master map memuat answer key.

### Verifikasi
- App source CI pada pointer commit: PASS; Voice Studio source CI pada pointer commit: PASS.
- Post-retirement source workflows dan central G04 relocation workflow masih perlu final confirmation pada commit terbaru.
- Vercel check pernah melaporkan build-rate-limit failure; itu status deployment, bukan hasil GitHub Actions.
- Tidak ada klaim bahwa audit akademik eksternal, learner pilot, atau final media release telah PASS.

### Status berikutnya
Audit struktur dan konsolidasi tingkat pertama sudah diterapkan. Yang masih terbuka adalah pemeriksaan isi unik Bab 1/G07-M04, penyelesaian konflik integrasi TTS, pemeriksaan semua link lama, penghapusan root-level G04 copies setelah CI, dan final CI/backtests. Audit manual owner tetap menjadi gate penerimaan akhir.

### Dependency discovered during post-retirement CI
App CI exposed that `docs/produksi/CANONICAL_LESSON_DATA.template.json` was not merely documentation: the workflow consumed it as a generator fixture. It was restored as `templates/CANONICAL_LESSON_DATA.template.json` outside the documentation tree, and the workflow path was updated. The failed run [48986387307](https://github.com/saintmi/cadas-cara-cerdas/actions/runs/48986387307) passed the learning API, browser E2E, and learning-intelligence jobs; the validate job failed only when it could not open that template. The correction is in commit [a76ddfd](https://github.com/saintmi/cadas-cara-cerdas/commit/a76ddfd956064d3ededbc5e7736e5cd3deee3379). The latest app workflow [48987709519](https://github.com/saintmi/cadas-cara-cerdas/actions/runs/48987709519) was queued, so application retirement is not yet declared PASS.

Voice Studio post-retirement CI [48986407425](https://github.com/saintmi/cadas-voice-studio/actions/runs/48986407425) passed. Central G04 path-change CI [48987020859](https://github.com/saintmi/cadas-video-production/actions/runs/48987020859) passed. Newer central docs workflow runs are still queued.

### Voice Studio document simplification
Seven source documents are now consolidated into three active contracts: service/integration, Gemini TTS provider/voice policy, and credential/data security. The originals are preserved under `docs/integration/voice-studio/archive/source/`; old filenames are compatibility pointers. The audit made two explicit fail-closed decisions: no automatic cross-project quota rotation, and no Gemini production activation until the written external policy approval is evidenced. Durable audio storage and later asset retrieval remain unverified.

### CI verification update
- App template relocation fix commit [a76ddfd](https://github.com/saintmi/cadas-cara-cerdas/commit/a76ddfd956064d3ededbc5e7736e5cd3deee3379) passed all four CI jobs in [run 48987677227](https://github.com/saintmi/cadas-cara-cerdas/actions/runs/48987677227). The original missing-template failure is corrected.
- Voice Studio documentation retirement passed [run 48986407425](https://github.com/saintmi/cadas-voice-studio/actions/runs/48986407425).
- G04 relocation and backtests passed [central run 48987020859](https://github.com/saintmi/cadas-video-production/actions/runs/48987020859). Root-level G04 files have been retired; canonical shared records and historical source now live under the G04 chapter folder.
- App's subsequent README-only pointer commit run [48987709519](https://github.com/saintmi/cadas-cara-cerdas/actions/runs/48987709519) and newer central documentation-only runs were still in progress/queued at the time of the check. The code/template compatibility fix itself is verified.

### Latest source and G04 CI results
- App source repository README-pointer commit passed all jobs in [48987709519](https://github.com/saintmi/cadas-cara-cerdas/actions/runs/48987709519); the generator template now resides outside `docs/`.
- Voice Studio documentation-retirement commit passed in [48987121198](https://github.com/saintmi/cadas-voice-studio/actions/runs/48987121198).
- G04 path relocation and backtests passed in central [48987020859](https://github.com/saintmi/cadas-video-production/actions/runs/48987020859).
- Newer central docs-only runs were queued; those do not invalidate the successful code/path backtest but remain to be observed.

### Chapter-local legacy reconciliation
- 22 file legacy Bab 1 telah dipindahkan ke `production/chapters/mathematics/sd/g04-m01/archive/legacy-source/`. [Reconciliation report](../chapters/mathematics/sd/g04-m01/qa/LEGACY-BAB1-RECONCILIATION.md) menjelaskan scope lama A–I yang kini dipecah M01–M04; file lama tidak dipromosikan sebagai sumber M01.
- 11 file legacy G07-M04 telah dipindahkan ke `production/chapters/mathematics/smp/g07-m04/archive/legacy-source/`. [Reconciliation report](../chapters/mathematics/smp/g07-m04/qa/LEGACY-G07-M04-RECONCILIATION.md) menjelaskan bahwa naskah, subtitle, manifest, dan quality gate lama tetap draft/historical; current QA Canva masih REVIEW.
- 79/79 app source files tetap cocok pada blob SHA asli setelah pemindahan chapter-local; 7/7 Voice Studio source docs juga cocok.

### Final README simplification CI
The app README simplification passed in [48988376234](https://github.com/saintmi/cadas-cara-cerdas/actions/runs/48988376234); the Voice Studio README simplification passed in [48988391502](https://github.com/saintmi/cadas-voice-studio/actions/runs/48988391502). Central documentation-only commits remain queued, while G04 path/backtest validation passed in [48987020859](https://github.com/saintmi/cadas-video-production/actions/runs/48987020859).
