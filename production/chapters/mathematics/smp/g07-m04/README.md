# G07-M04 — Bentuk Aljabar dan Persamaan Linear

**Mata pelajaran:** Matematika · **Program:** Reguler · **Jenjang:** SMP · **Kelas:** 7 · **Semester:** 1

Folder ini adalah dossier produksi CADAS Video untuk satu bab. Semua hasil, versi, keputusan, dan bukti QA yang dibuat CADAS Video untuk G07-M04 harus disimpan di sini agar pengembangan berikutnya dapat membaca riwayat bab tanpa menebak dari percakapan atau folder sementara.

## Identitas dan batas sumber

- Judul akademik kanonis: **Bentuk Aljabar dan Persamaan Linear**.
- Judul tematik **Laboratorium Kode Aljabar** masih proposal kreatif, bukan judul atau tema yang telah disahkan oleh dokumen kurikulum.
- Fokus sumber: suku sejenis, sifat distributif, ekspresi ekuivalen, dan PLSV sebagai keseimbangan.
- Alokasi sumber: 2 siklus = 8 sesi (6 online + 2 manual); rancangan dua video dan enam HTML.
- Batas cakupan: jangan memasukkan SPLDV, fungsi/grafik fungsi, pertidaksamaan, atau materi lanjutan tanpa bukti mapping.

## Sumber kanonis

Sumber utama tetap berada di repositori kurikulum [saintmi/cadas-cara-cerdas](https://github.com/saintmi/cadas-cara-cerdas). CADAS Video menyimpan referensi path, ref/commit, dan salinan produksi yang dihasilkan; jangan mengedit ulang sumber akademik di sini tanpa sinkronisasi dan review.

- [Konsep akademik G07-M04](https://github.com/saintmi/cadas-cara-cerdas/blob/cfd5aedd94476c491748a7e391342fe54757540e/docs/materi/reguler/matematika/SMP/Kelas%207/Semester%201/Aljabar/00-KONSEP-AKADEMIK-G07-M04.md)
- [Rancangan dua video dan enam HTML](https://github.com/saintmi/cadas-cara-cerdas/blob/cfd5aedd94476c491748a7e391342fe54757540e/docs/materi/reguler/matematika/SMP/Kelas%207/Semester%201/Aljabar/01-RANCANGAN-VIDEO-DAN-HTML.md)
- [Rancangan enam sesi](https://github.com/saintmi/cadas-cara-cerdas/blob/cfd5aedd94476c491748a7e391342fe54757540e/docs/materi/reguler/matematika/SMP/Kelas%207/Semester%201/Aljabar/02-RANCANGAN-ENAM-SESI.md)
- [Naskah narasi Video 1](https://github.com/saintmi/cadas-cara-cerdas/blob/cfd5aedd94476c491748a7e391342fe54757540e/docs/materi/reguler/matematika/SMP/Kelas%207/Semester%201/Aljabar/02-Video/video-1-bentuk-aljabar/NASKAH-NARASI-VIDEO-1.md)
- [Manifest produksi Video 1](https://github.com/saintmi/cadas-cara-cerdas/blob/cfd5aedd94476c491748a7e391342fe54757540e/docs/materi/reguler/matematika/SMP/Kelas%207/Semester%201/Aljabar/02-Video/video-1-bentuk-aljabar/PRODUCTION-MANIFEST.json)

## Struktur dossier

- `chapter.json` — identitas bab, sumber kanonis, cakupan, status dan peta output.
- `references/source-index.md` — daftar sumber eksternal dan aturan sinkronisasi.
- `references/decisions.md` — keputusan kreatif/akademik, status, alasan, dan dampaknya.
- `outputs/creative-brief.json`, `outputs/lesson-storyboard.json` — hasil generator tematik.
- `outputs/youtube-package/` — thumbnail, metadata, tags, deskripsi, checklist dan report.
- `outputs/video-01/`, `outputs/video-02/` — deck export, naskah, audio, subtitle, manifest, MP4 dan checksum per video.
- `outputs/H01`–`outputs/H06` — HTML, aset, checkpoint, dan hasil uji per unit.
- `qa/` — audit akademik, visual, audio, render, browser, approval, dan regression.
- `versions/CHANGELOG.md` — jejak setiap iterasi produksi.

## Aturan produksi

1. Setiap bab memiliki folder sendiri dan `chapterCode` unik.
2. Semua artefak harus punya versi, status (draft/review/approved/released), tanggal, checksum bila berupa binary, dan hubungan ke input/sumbernya.
3. Jangan menimpa hasil approved/released. Simpan revisi sebagai versi baru; catat alasan dan apa yang berubah.
4. Hasil yang dibuat ulang harus merekam generator version, input snapshot, themeId, prompt/template version, serta sumber kurikulum.
5. Tema yang dipakai harus merujuk `reusableThemeId` dari `production/theme-library/`; setiap bab boleh menurunkan adaptasi sendiri tanpa mengubah master theme.
6. Jika sumber kurikulum berubah, tandai output yang bergantung padanya sebagai `needs_revalidation`; jangan diam-diam mengubah materi yang telah disetujui.
7. Judul tematik adalah lapisan kreatif. Judul akademik, kompetensi, contoh, notasi dan kunci tetap mengikuti sumber akademik.
8. Dilarang mengarang status approval atau menyebut proposal sebagai tema resmi.

## Perintah membuat paket

Dari root repo:

```bash
npm run youtube:build -- examples/youtube-g07-m04.json
```

Jika `chapterCode` terdaftar, output otomatis diarahkan ke dossier bab pada `outputs/youtube-package/`. Untuk eksperimen, output directory eksplisit tetap dapat diberikan, tetapi paket resmi bab harus disimpan di folder dossier.

## Referensi tema lintas mata pelajaran\n\nTema induk: [mission-based discovery / investigation lab](../../../theme-library/mission-based-discovery.md). Gunakan pola naratifnya sebagai referensi saja; untuk mata pelajaran lain, ganti petunjuk, alat, representasi dan bukti akademik sesuai disiplin.\n\n## Referensi pengembangan selanjutnya

Sebelum membuat video/HTML baru untuk bab ini, baca README, chapter.json, source-index, decisions, creative brief, storyboard, manifest dan changelog. Periksa status approval dan QA. Jangan mengulang keputusan yang telah dibuat tanpa alasan; bila mengubahnya, tambahkan catatan keputusan baru.
