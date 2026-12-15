# QA REPORT — G04-M01 Production Batch 1 (naskah narasi → siap render)

**Batch:** G04-M01 · 1 siklus · 3 sesi online (O1/O2/O3) + 1 klinik manual (kanonis, sudah ada di delivery map)
**Ruang lingkup batch:** naskah narasi lengkap, teks TTS Charon, storyboard, slide plan (Canva-ready), metadata editorial + thumbnail resmi, manifest produksi per sesi.
**Batas batch:** audio Charon nyata, MP4 final, subtitle terukur, publikasi YouTube, dan approval akademik TIDAK termasuk (lihat bagian 5).
**Commit basis audit:** `a1ac37b6e8ea533c31cc36d11a5b359c085edefb` (main saat produksi).

## 1. Bab dan sesi yang diselesaikan

| Sesi | Jenis | Video kanonis | Durasi target | Status batch |
|---|---|---|---|---|
| M01-C1-O1 | Online O1 — Explain (membaca/menulis bilangan, nol penjaga posisi) | V-G04-M01-C1-O1 | 6 menit | PRODUCTION_PREPARED |
| M01-C1-O2 | Online O2 — Guided Practice (nilai digit, komposisi/dekomposisi) | V-G04-M01-C1-O2 | 5 menit | PRODUCTION_PREPARED |
| M01-C1-O3 | Online O3 — Apply & Reason (banding, urut, estimasi) | V-G04-M01-C1-O3 | 6 menit | PRODUCTION_PREPARED |
| M01-C1-MANUAL | Teacher Clinic 60 menit | — (tanpa video wajib) | 60 menit | KANONIS — panduan lengkap sudah ada di `G04-SESSION-STUDENT-DELIVERY-MAP.md`; tidak diduplikasi (aturan anti-duplikasi PRODUCTION-WORKFLOW) |

Sumber konten: `raw-materials.md` (Bagian 2A–2E, strategi Bagian 3, miskonsepsi Bagian 5), `thematic-concept.md` (identitas Numeria, Nara, delivery video, art direction), delivery map kanonis. Naskah memakai HANYA angka kanonis; tugas mandiri/transfer siswa tidak pernah ditampilkan/dibocorkan.

## 2. Daftar file yang dihasilkan

Per sesi (di `outputs/sessions/<M01-C1-Ox>/`):
1. `narration-script.md` — naskah narasi lengkap bersegmen (visual + teks layar + narasi).
2. `narration-tts.txt` — teks narasi murni (input persis untuk Charon via `scripts/generate-narration.mjs`).
3. `storyboard.md` — peta segmen ↔ slide ↔ timecode target (kontigu, total = target kanonis).
4. `slide-plan-canva.md` — spesifikasi slide siap-Canva sesuai art direction (palet, aksesibilitas, reduced-motion).
5. `youtube-package/` (hasil `scripts/youtube-package.mjs`): `youtube-thumbnail.png` (1280×720, logo CADAS resmi), `youtube-metadata.json`, `youtube-title.txt`, `youtube-description.txt`, `youtube-tags.csv`, `youtube-upload-checklist.json`, `input-snapshot.json`, `youtube-package-report.json`.
6. `session-production-manifest.json` — status, hash SHA-256 semua sumber terkunci + artefak, gate terbuka.

**Catatan artefak:** thumbnail PNG dan berkas turunan lainnya adalah artefak hasil generate (bukan media produksi final); identitasnya dikunci lewat SHA-256 pada `session-production-manifest.json` + `youtube-package-report.json` dan dapat diregenerasi deterministik dengan `npm run youtube:build -- outputs/sessions/<ID>/youtube-package/input-snapshot.json <target-dir>` (input regenerasi == `input-snapshot.json`; identitas terverifikasi lewat SHA-256 yang sama). Repo menyimpan input + metadata inti; media final (audio/MP4) masuk penyimpanan privat saat tahap release sesuai standar.

Perubahan pipeline (di `scripts/`):
- `backtest-g04-m01-narration.mjs` (baru) — QA deterministik batch.
- `youtube-package.mjs` — dua perbaikan kecil: fallback subjudul konsep pada judul metadata + parameter ilustrasi per bab (lihat bagian 4).

## 3. Hasil validator / backtest

| # | Pemeriksaan | Perintah | Hasil |
|---|---|---|---|
| 1 | Dossier 78 bab | `npm run chapters:validate` | PASS |
| 2 | Preflight G04 (struktur, hash sumber, hold rilis) | `npm run g04:preflight` | PASS (hold rilis dinyatakan eksplisit — sesuai desain) |
| 3 | Session map (48 sesi: 36 online + 12 manual) | `node scripts/backtest-g04-session-map.mjs` | PASS |
| 4 | Delivery map (36+12, hint, workload 60') | `node scripts/backtest-g04-session-delivery-map.mjs` | PASS |
| 5 | Aritmetika 81 fixture / 8 bab | `node scripts/backtest-g04-arithmetic.mjs` | PASS |
| 6 | Video/session plan (36 video ID, 204 menit) | `node scripts/backtest-g04-video-session-plan.mjs` | PASS |
| 7 | M09 integrasi 8 item | `node scripts/backtest-g04-m09-domain-integration.mjs` | PASS |
| 8 | HTML build + preview backtest (36 slot video) | `npm run html:g04:build` + `node scripts/backtest-g04-html-preview.mjs` | PASS (RELEASE HOLD eksplisit — sesuai desain) |
| 9 | **QA narasi batch (baru)**: sinkronisasi TTS↔naskah, estimasi durasi (145 wpm ±1,3'), angka kanonis wajib, larangan angka tugas siswa (anti-bocor), frasa klaim narasi, sinkronisasi storyboard↔naskah (6/6 segmen per sesi, rentang kontigu, total 360/300/360 s), slide plan 10/9/10 | `node scripts/backtest-g04-m01-narration.mjs` | **PASS 3/3 sesi** (O1 825 kata ≈ 5,7'; O2 680 ≈ 4,7'; O3 769 ≈ 5,3') |
| 10 | Unit test pipeline metadata/thumbnail | `npx vitest run scripts/youtube-package.test.ts` | **PASS 9/9** |
| 11 | Verifikasi thumbnail (dimensi 1280×720, non-blank, inspeksi visual, logo CADAS dari aset repo) | sharp stats + inspeksi visual | PASS 3/3 |
| 12 | Klaim aritmetika narasi dihitung program (bukan diasumsikan): 2.150=2.000+100+50+0; 6.849; 7.304; digit 6@4.062=60; 4.582>4.528; 7.406<7.409; 5.308<5.380; urutan 3.590<3.950<4.509<4.905; jarak 4.860→4.900=40 vs 5.000=140 | `scripts/backtest-g04-m01-narration.mjs` (internal computation) | PASS |

Total: **12 pemeriksaan PASS, 0 FAIL** pada kondisi akhir batch. CI workflow repo dijalankan otomatis pada push commit batch ini; status run aktual dicatat pada laporan lanjutan/roadmap.

## 4. Temuan yang diperbaiki selama batch (ditemukan oleh QA, bukan laporan naratif)

| Temuan | Severity | Perbaikan |
|---|---|---|
| F1 — Thumbnail template memakai ilustrasi aljabar hard-coded "3x + 2x = 5x" untuk video kelas 4 SD nilai tempat (objek matematika salah konteks; melanggar standar "objek matematika harus benar") | P1 | `youtube-package.mjs` menerima `illustrationBoardLines` + `illustrationTiles` tervalidasi fail-closed; M01 memakai board 7.003 / 2.150 / 4.582 sesuai bab; default lama dipertahankan untuk kompatibilitas G07-M04; 9/9 unit test PASS |
| F2 — Judul metadata tidak menyertakan subjudul konsep pada jalur non-registrasi (standar: subjudul konsep wajib) | P2 | Fallback `input.academicSubtitle` pada konstruksi judul; regenerasi 3 paket |
| F3 — Rentang waktu segmen 2–3 naskah O2 tidak sinkron dengan storyboard setelah pengayaan konten (0:40–1:55 vs 0:40–2:10) | P2 | Heading naskah O2 diselaraskan; checker kini membandingkan agregat per segmen + kontiguitas antar-baris storyboard |
| F4 — Header naskah belum mengikat ID video kanonis `V-G04-M01-C1-Ox` secara eksplisit | P3 | Header tiga naskah kini memuat binding ID video kanonis; checker menegaskannya |
| F5 — Bug asersi internal checker (`4062 % 100 === 60` salah; digit puluhan yang dimaksud) | P3 | Asersi diganti perhitungan digit puluhan yang benar |
| F6 — Scan kebocoran angka tugas siswa semula memindai seluruh file (baris metadata "dilarang menyebut 6.080" ikut terhitung) | P3 | Scan difokuskan ke teks narasi (blok kutip) + `narration-tts.txt`; baris metadata produsen bukan payload siswa |

## 5. Temuan belum selesai / gate terbuka (jujur — bukan PASS)

1. **Audio Charon nyata: BELUM ADA.** `scripts/generate-narration.mjs` memerlukan `CADAS_AUDIO_BASE_URL` + `CADAS_AUDIO_TOKEN` (token ≥32 karakter). Kredensial tidak tersedia di lingkungan produksi ini. Tidak ada audio yang digenerate atau diklaim.
2. **MP4 final: BELUM ADA.** Render membutuhkan audio terukur + aset slide; jalur render permanen juga tunduk pada gate RUN-003/004 (antrean masih `RENDER_QUEUE_DISABLED`).
3. **Subtitle/penyelarasan timing (PROV-003): BELUM DIMULAI** — menunggu durasi audio nyata; timestamp metadata saat ini adalah rencana produksi (sudah ditandai dalam deskripsi).
4. **Deck Canva: SPESIFIKASI SAJA.** Akses edit Canva tidak tersedia pada jalur ini; slide plan siap-Canva disediakan, atau dirender via toolchain SVG/HTML (Canva opsional per GOV-005/PROV-001).
5. **Approval akademik independen + approval owner (Q10/Q11, G04-002/003): masih HOLD** — tidak dapat disetujui oleh pelaksana produksi.
6. **Workload/bobot sesi: masih estimasi** (`PENDING_WORKLOAD_VALIDATION`) — butuh pilot berwaktu atau keputusan owner.
7. **Tautan situs:** standar repo memakai `https://lescadas.site` (menurut pipeline resmi). Instruksi menyebut `lescadas.net` — perlu keputusan owner bila domain yang dimaksud berbeda; pipeline mengikuti standar repo saat ini.
8. **Sisa batch:** M02–M09 (33 sesi online) mengikuti setelah gate M01; sekuens "M01 dulu" pada roadmap tetap berlaku.

## 6. Referensi
- Delivery map kanonis: `production/chapters/mathematics/sd/g04-shared/G04-SESSION-STUDENT-DELIVERY-MAP.md`
- Standar produksi: `production/standards/PRODUCTION-WORKFLOW.md` · `production/standards/VIDEO-FACTORY-QA.md`
- CI: dijalankan otomatis pada push commit batch ini (workflow repo; hasil aktual diperiksa pasca-push).
