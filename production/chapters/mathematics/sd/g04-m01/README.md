# G04-M01 — Bilangan cacah sampai 10.000

**Matematika · Reguler · Kelas 4 SD**

Dossier ini dibuat dari mapping sumber yang dipin. HTML kandidat dan seluruh evidence QA otomatis harus tetap dihasilkan serta dikirim ke Dashboard Latihan Soal aplikasi utama, termasuk saat audit berstatus HOLD/FAIL. Status audit adalah evidence, bukan gerbang persetujuan produksi. Keputusan revisi, PASS guru/siswa trial, kuorum, dan Full Release hanya dikelola aplikasi utama.

## Tiga dokumen kerja
- [references.md](references.md) — sumber, cakupan, prasyarat, keputusan.
- [raw-materials.md](raw-materials.md) — isi akademik, metode inti, soal/kunci dan feedback.
- [thematic-concept.md](thematic-concept.md) — tema, jumlah media/sesi, delivery, visual dan teknik latihan.

## Status produksi
- Mapping: SOURCE_PINNED; keterlacakan ke sumber resmi tetap harus diverifikasi auditor.
- Materi dan metode: DRAFT AKADEMIK; belum academic lock.
- Tema: PROPOSED; implementasi visual pilot “Operasi Arsip Rahasia: Buka Kode Kota Numeria” tersedia.
- HTML: draft preview terintegrasi; generator `scripts/build-g04-student-html.mjs` menyuntikkan scene Numeria untuk M01, materi inti, tiga sesi online, latihan, hint, penyimpanan progres lokal, dan fallback aktivitas bila MP4 belum tersedia. Fallback tidak menandai video sebagai selesai.
- **Historical CI note:** #1166/#1175 are obsolete for the current Batch 1 candidate. The latest candidate before this README refresh is PR [#4](https://github.com/saintmi/cadas-video-production/pull/4), head `344b4edcfb6e5da3f722ddecd98df8621f5bf6fe`, verified by CI [#1524](https://github.com/saintmi/cadas-video-production/actions/runs/49724743162) PASS 5/5. This evidence applies to that exact head; every later commit must be checked against its own run. CI PASS is not academic approval.
- Batch 1 produksi sesi (naskah narasi O1/O2/O3, teks TTS Charon, storyboard, slide plan Canva-ready, metadata editorial + thumbnail resmi, manifest per sesi): PREPARED — lihat [QA report batch](qa/BATCH1-PRODUCTION-QA-REPORT.md) dan `outputs/sessions/`. QA deterministik batch: `node scripts/backtest-g04-m01-narration.mjs` (PASS 3/3).
- Audio Charon nyata: PENDING kredensial (`CADAS_AUDIO_BASE_URL`, `CADAS_AUDIO_TOKEN`); naskah TTS (`outputs/sessions/*/narration-tts.txt`) siap dikirim ke Voice Studio begitu kredensial tersedia.
- Combined owner-provided video/audio files are available as candidate assets; do not label them final/release-approved until captions, listening, slide synchronization and actual media QA pass.
- **Combined audio candidate (2026-12-29):** owner-uploaded MP3 is now present at [`outputs/media/Operasi_Arsip_Rahasia_audio.mp3`](outputs/media/Operasi_Arsip_Rahasia_audio.mp3) (07:15.749, mono 44.1 kHz, 192 kb/s). Automatic SRT has 189 cues and ends 3.749 seconds before the audio tail; it is **not final captions**. Mathematics check is partial pass; listening/forced-alignment and final render QA remain open. See [audio cross-check](outputs/media/OPERASI-ARSIP-RAHASIA-AUDIO-CROSSCHECK.md) and combined PDF slide audit in the O3 slide plan.
- YouTube: belum ada publikasi nyata yang diverifikasi.
- Candidate delivery: wajib masuk Dashboard Latihan Soal di `cadas-cara-cerdas`; HOLD/FAIL tetap terlihat sebagai evidence. Eksekusi HTML hanya diizinkan setelah app-side automatic safety/integrity gate menyatakan aman.
- Final release: hanya diputuskan aplikasi utama setelah kuorum trial minimum 2 guru + 2 siswa pada hash artefak yang sama; tidak ada persetujuan manusia di repository produksi.

## Audit independen — siap dijalankan
- [External Audit Prompt](qa/EXTERNAL-AUDIT-PROMPT.md) adalah instruksi audit independen, evidence-first, untuk **repository `saintmi/cadas-video-production` saja**. Audit mencakup item matematika, kurikulum, pedagogi, cross-map, keamanan HTML, aksesibilitas, media, YouTube, dan uji mutasi validator.
- Auditor harus mengaudit commit terbaru, menjalankan perintah repo sendiri, dan menulis hasil ke [qa/EXTERNAL-AUDIT-REPORT.md](qa/EXTERNAL-AUDIT-REPORT.md).
- Prompt meminta auditor tidak meminta owner melakukan audit manual dan tidak mengklaim PASS untuk pengujian yang tidak dijalankan.
- Status “siap diaudit” berarti ruang lingkup dan instruksi audit sudah disiapkan; **bukan** berarti materi sudah lulus atau siap rilis.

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
- Candidate media MP4/audio now exist in owner-supplied form; no verified YouTube upload. Candidate presence is not final media approval. Production does not collect academic or owner approvals. Academic audit evidence is forwarded with the candidate; app-side trial workflow owns all human decisions and final Full Release.


## Video renderer and visual asset status — 2026-12-17
- HyperFrames 0.10.46 is the candidate final compositor; the isolated worker, deterministic composition builder, queue routing, and synthetic MP4 smoke are implemented in the video-production repository. Existing FFmpeg remains the default renderer until the pilot release gates pass.
- Canva Connect PNG export/import is implemented as a candidate preparation command. It stores immutable S3 assets with SHA-256 and page provenance; it does not use temporary thumbnails as render input. Live export still requires approved Canva credentials.
- Canva design `DAHdPUEymow` is G07-M04 algebra and `DAHdfAIXTks` is multiplication/division. Neither is a G04-M01 visual source. No matching G04-M01 Canva deck was found. The current 10-page Canva-ready slide plan remains the design source; direct HTML/SVG templates may be used under the existing deterministic-render policy if Canva is unavailable.
- **Source alignment correction (2026-12-17):** thematic-concept section 5 was stale: it placed 2.150 in O1 even though the canonical delivery map assigns O1 to reading/writing and O2 to place value. Section 5 now explicitly maps O1 (3.286/7.003 and zero-place reading/writing), O2 (2.150 and five-place 10.000), and O3 (comparison/estimation) to the delivery map. The O1 script's additional reading/writing examples (1.025, 8.070, 6.570) are drawn from raw-materials and remain within O1 scope. This resolves the identified cross-document mismatch, but not academic approval, full item-level traceability, human workload validation or final media QA. Do not promote candidate render status to academic PASS.
- Charon audio is still pending real CADAS Voice Studio credentials. A synthetic renderer smoke is not a substitute for the real narration/timing test.


## HyperFrames template candidate for O1
The structured visual scene candidate is [hyperframes-scene-plan.json](outputs/sessions/M01-C1-O1/hyperframes-scene-plan.json). It maps the existing O1 storyboard into 11 reusable template scenes (title, story, place-value, decomposition, comparison, checkpoint and recap). It is CANDIDATE_HOLD only: it is not a production manifest, has no real Charon audio, and does not override the academic/source-alignment gates above.

## Movie Maker AI production handoff

- [Movie Maker AI Prompt Package](outputs/production/MOVIE-MAKER-AI-PROMPT-PACKAGE.md) — derived production candidate containing O1/O2/O3 scene prompts, environment/prop reference-image prompts, global visual lock, HTML experience blueprint, and explicit source-alignment holds. It does not supersede the canonical raw materials, references, thematic concept, or session delivery map.
