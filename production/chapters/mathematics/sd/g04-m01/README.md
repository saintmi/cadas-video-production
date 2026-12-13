# G04-M01 — Bilangan cacah sampai 10.000

**Matematika · Reguler · Kelas 4 SD**

Dossier ini dibuat dari mapping sumber yang dipin. Preview HTML animasi G04-M01 sudah berhasil dibangun dan lolos automated/browser QA; statusnya tetap DRAFT, bukan persetujuan akademik atau rilis siswa.

## Tiga dokumen kerja
- [references.md](references.md) — sumber, cakupan, prasyarat, keputusan.
- [raw-materials.md](raw-materials.md) — isi akademik, metode inti, soal/kunci dan feedback.
- [thematic-concept.md](thematic-concept.md) — tema, jumlah media/sesi, delivery, visual dan teknik latihan.

## Status produksi saat ini
- Mapping: SOURCE_PINNED.
- Materi dan metode: masih memerlukan item-level academic audit dan renewed human approval.
- Tema: PROPOSED; implementasi visual pilot “Operasi Arsip Rahasia: Buka Kode Kota Numeria” sudah tersedia.
- HTML: animated draft preview berhasil dibangun; generator `scripts/build-g04-student-html.mjs` menyuntikkan scene Numeria untuk M01.
- QA: CI run [49058533937](https://github.com/saintmi/cadas-video-production/actions/runs/49058533937) PASS, termasuk HTML backtest dan Chromium desktop/mobile checks.
- Video MP4 final: NOT AVAILABLE; tiga slot video masih menunggu aset produksi. HTML menyediakan fallback animasi/aktivitas saat MP4 belum tersedia.
- Release: HOLD — external audit, academic review, owner/teacher approval, dan final media QA belum selesai.

Tracking utama: [EDU3D / G04 animated HTML implementation plan](../../../../../EDU3D-G04-ANIMATED-HTML-IMPLEMENTATION-PLAN.md).

Cara Cepat CADAS wajib dianalisis, dibuktikan benar, dan terbukti lebih efisien sebelum rilis. Jangan mengarang trik; bila tidak ada shortcut valid, dokumentasikan keputusan dan alasannya.

## Audit dan sumber historis
- [Rekonsiliasi paket Bab 1 lama](qa/LEGACY-BAB1-RECONCILIATION.md) — menjelaskan mengapa paket A–I lama tidak dipakai sebagai sumber M01.
- [G04 shared program records](../g04-shared/README.md) — alokasi 48 sesi dan delivery map.
- Arsip lama yang relevan tercatat pada [file-level migration inventory](../../../../migration/FILE-LEVEL-MIGRATION-INVENTORY.md).

## YouTube publishing and HTML playback

- The G04 HTML builder now embeds a YouTube player and direct watch link only when a verified publication record exists at `outputs/youtube-publications/<SESSION-ID>.json`.
- Create that record only after a successful upload using `npm run youtube:publish -- <final.mp4> <youtube-metadata.json> production/chapters/mathematics/sd/g04-m01/outputs/youtube-publications/<SESSION-ID>.json`.
- The publisher verifies the authorized channel ID and uploaded video resource, uploads the thumbnail, assigns the configured playlist, and records the source MP4 hash. It defaults to the privacy value explicitly configured in the operator environment; public release additionally requires `YOUTUBE_PUBLIC_RELEASE_APPROVED=true`.
- Required secure environment values: `YOUTUBE_CLIENT_ID`, `YOUTUBE_CLIENT_SECRET`, `YOUTUBE_REFRESH_TOKEN`, `YOUTUBE_EXPECTED_CHANNEL_ID`, `YOUTUBE_PRIVACY_STATUS`, `YOUTUBE_MADE_FOR_KIDS`; never commit these values.
- No final MP4/audio is currently present and no YouTube upload has yet been performed. Academic and human release approval remain pending; status is HOLD.
