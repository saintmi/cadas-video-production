# G04-M01 — Bilangan cacah sampai 10.000

**Matematika · Reguler · Kelas 4 SD**

Dossier ini dibuat dari mapping sumber yang dipin. Keputusan owner 2026-12-15: pekerjaan developer engine dan produksi G04-M01 diselesaikan terlebih dahulu secara end-to-end. Review akademik oleh guru Les CADAS dilakukan setelah paket materi lengkap tersedia; review guru bukan blocker untuk pekerjaan developer dan tidak boleh diminta berulang kali selama pengembangan. Status teknis dan status review guru harus tetap dibedakan.

## Tiga dokumen kerja
- [references.md](references.md) — sumber, cakupan, prasyarat, keputusan.
- [raw-materials.md](raw-materials.md) — isi akademik, metode inti, soal/kunci dan feedback.
- [thematic-concept.md](thematic-concept.md) — tema, jumlah media/sesi, delivery, visual dan teknik latihan.

## Status produksi
- Mapping: SOURCE_PINNED; keterlacakan ke sumber resmi tetap harus diverifikasi auditor.
- Materi dan metode: sumber dan struktur materi sedang dalam penyelesaian developer; review akademik guru Les CADAS: DEFERRED — POST-COMPLETION.
- Tema: PROPOSED; implementasi visual pilot “Operasi Arsip Rahasia: Buka Kode Kota Numeria” tersedia.
- HTML: draft preview terintegrasi; generator `scripts/build-g04-student-html.mjs` menyuntikkan scene Numeria untuk M01, materi inti, tiga sesi online, latihan, hint, penyimpanan progres lokal, dan fallback aktivitas bila MP4 belum tersedia. Fallback tidak menandai video sebagai selesai.
- Implementasi source/delivery-map/HTML saat ini: [CI #1327](https://github.com/saintmi/cadas-video-production/actions/runs/49487615841) PASS 5/5 pada commit `7790dc20ce8c78098b7bd89354a5501626e6c803`. Roadmap-head verification: [CI #1328](https://github.com/saintmi/cadas-video-production/actions/runs/49487868452) SUCCESS pada commit `35171bb67e7c8f742d837507852fe3aa0401b748`. CI PASS membuktikan pemeriksaan teknis yang dijalankan saja; bukan review guru atau bukti hasil belajar.
- Video MP4/audio final: NOT AVAILABLE pada bukti repository yang diperiksa; skrip/storyboard O1–O3 telah dibuat, tetapi WAV, SRT/VTT, MP4, dan post-render QA masih harus diselesaikan.
- YouTube: belum ada publikasi nyata yang diverifikasi.
- Release: HOLD.

## Audit independen — siap dijalankan
- [External Audit Prompt](qa/EXTERNAL-AUDIT-PROMPT.md) adalah instruksi audit independen, evidence-first, untuk **repository `saintmi/cadas-video-production` saja**. Audit mencakup item matematika, kurikulum, pedagogi, cross-map, keamanan HTML, aksesibilitas, media, YouTube, dan uji mutasi validator.
- Auditor harus mengaudit commit terbaru, menjalankan perintah repo sendiri, dan menulis hasil ke [qa/EXTERNAL-AUDIT-REPORT.md](qa/EXTERNAL-AUDIT-REPORT.md).
- Prompt meminta auditor tidak meminta owner melakukan audit manual dan tidak mengklaim PASS untuk pengujian yang tidak dijalankan.
- Status “instruksi tersedia” berarti ruang lingkup dan instruksi audit sudah disiapkan; bukan bukti audit telah berjalan atau materi sudah lulus. Review guru Les CADAS dijadwalkan setelah seluruh paket developer selesai.

## Paket produksi aktual
- [Production Package](outputs/production/PRODUCTION-PACKAGE.md) — status dan daftar deliverable terkini; menggantikan paket historis yang superseded.
- [Video Script & Storyboard](outputs/production/M01-VIDEO-SCRIPT-STORYBOARD.md) — skrip O1/O2/O3 mengikuti ID dan prompt kanonis.
- [Teacher Clinic Resource](outputs/production/M01-TEACHER-CLINIC-RESOURCE.md) — panduan klinik manual 60 menit untuk handoff setelah produksi selesai.
- Canva deck produksi baru: [Operasi Arsip Rahasia — 12 halaman](https://www.canva.com/d/u-cgntpJk5DNCsR) (design `DAHdyjj_Kcs`, 1920×1080). Pemeriksaan teks 12 halaman PASS untuk cakupan utama: empat nilai tempat; 3.286; nol pada 7.003; batas 10.000 bukan bilangan empat angka; nilai digit 5; 2.150; 4.052; perbandingan 4.582 dan 4.528; prosedur urut kiri-ke-kanan; estimasi 4.860 menuju 4.900; dan penutup/handoff HTML. Deck lama 8 halaman dipertahankan sebagai referensi, bukan master produksi. **Belum visual-QA per halaman, belum ekspor, belum checksum, dan belum terikat ke timeline O1/O2/O3.**

## Standar QA jangka panjang
Target CADAS adalah satu pipeline QA reusable untuk setiap bab: schema/source validation → item-level independent answer verification → cross-artifact referential checks → student/teacher leakage tests → generated HTML/browser/accessibility tests → real media QA → release manifest. Setiap validator harus memiliki positive dan negative fixtures serta mutation tests untuk membuktikan bahwa kegagalan nyata terdeteksi. Gate harus fail-closed: status akademik, external audit, media QA, dan publication tidak boleh naik hanya karena metadata atau CI umum berwarna hijau. Hasil tiap bab harus menyimpan commit SHA, versi tool, perintah, log, artefak, coverage, temuan, dan bukti penerimaan.

Yang dapat diotomatisasi penuh: hitungan/aritmetika deterministik, schema, ID/relasi, durasi rencana, sinkronisasi data, leakage probes, build, browser checks, media integrity, metadata publikasi, dan gate CI. Yang tidak boleh dipalsukan sebagai hasil otomatis: validitas sumber yang tidak tersedia, persetujuan akademik formal, serta waktu/beban nyata dan respons belajar anak. Uji empiris tersebut dicatat sebagai batas bukti, bukan diubah menjadi PASS semu.

Tracking implementasi animasi: [EDU3D / G04 animated HTML implementation plan](../../../../../EDU3D-G04-ANIMATED-HTML-IMPLEMENTATION-PLAN.md).

Cara Cepat CADAS wajib dianalisis, dibuktikan benar, dan terbukti lebih efisien sebelum rilis. Jangan mengarang trik; bila tidak ada shortcut valid, dokumentasikan keputusan dan alasannya.

## Audit dan sumber historis
- [Rekonsiliasi paket Bab 1 lama](qa/LEGACY-BAB1-RECONCILIATION.md).
- [G04 shared program records](../g04-shared/README.md) — alokasi 48 sesi dan delivery map.
- Arsip lama tercatat pada [file-level migration inventory](../../../../migration/FILE-LEVEL-MIGRATION-INVENTORY.md).

## YouTube publishing and HTML playback
- G04 HTML builder embeds a YouTube player and direct watch link only when a verified publication record exists at `outputs/youtube-publications/<SESSION-ID>.json`.
- Create that record only after successful upload using `npm run youtube:publish -- <final.mp4> <youtube-metadata.json> production/chapters/mathematics/sd/g04-m01/outputs/youtube-publications/<SESSION-ID>.json`.
- Publisher checks authorized channel ID, uploaded resource, thumbnail, playlist, and source MP4 hash. Public release additionally requires `YOUTUBE_PUBLIC_RELEASE_APPROVED=true`.
- Required secure environment values: `YOUTUBE_CLIENT_ID`, `YOUTUBE_CLIENT_SECRET`, `YOUTUBE_REFRESH_TOKEN`, `YOUTUBE_EXPECTED_CHANNEL_ID`, `YOUTUBE_PRIVACY_STATUS`, `YOUTUBE_MADE_FOR_KIDS`. Never commit these values.
- No final MP4/audio or verified YouTube upload currently exists. Academic and human release approvals remain pending; status is HOLD.


## Bukti QA visual terbaru
- [M01 HTML Visual QA — 2026-12-15](outputs/production/M01-HTML-VISUAL-QA-2026-12-15.md): screenshot Chromium desktop dan mobile dari CI #1341 telah diperiksa; layout responsif PASS untuk draft preview saja. MP4 masih belum tersedia dan status release tetap HOLD.
