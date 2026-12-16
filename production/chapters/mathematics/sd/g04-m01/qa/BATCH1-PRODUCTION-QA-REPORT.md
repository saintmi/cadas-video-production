# QA REPORT — G04-M01 Production Batch 1 (audit koreksi pelafalan)

**Batch:** G04-M01 · 1 siklus · 3 sesi online O1/O2/O3 + 1 klinik manual kanonis.  
**Status saat laporan ini dibuat:** VALIDASI OTOMATIS PASS PADA HEAD TERBARU (CI #1502, 5/5 jobs); PRODUKSI MEDIA (AUDIO/CANVA/MP4) DAN AKREDITASI AKADEMIK TETAP HOLD.  
**Branch:** `g04-m01-batch1-production-prep`.  
**Batas bukti:** laporan ini hanya menyatakan pemeriksaan yang benar-benar dilakukan. PASS CI lama tidak dipindahkan ke commit revisi.

## 1. Audit langsung terhadap PR #4

PR #4 sebelumnya masih memuat bentuk pelafalan bilangan utuh yang salah, misalnya “tiga titik dua delapan enam”, “tujuh titik tiga nol empat”, dan “empat titik sembilan ratus”. Pemisah titik pada notasi ribuan tidak dibaca sebagai kata “titik” ketika menyebut nama bilangan utuh.

Revisi dilakukan langsung pada tiga naskah dan tiga file TTS:
- O1: 3.286, 1.025, 8.070, dan 6.570 kini dibaca dengan nama bilangan dan nilai tempat yang benar.
- O2: 2.150, 6.849, 7.304, dan 4.062 kini dibaca dengan nama bilangan dan nilai tempat yang benar.
- O3: seluruh bilangan pada perbandingan, pengurutan, dan estimasi kini dibaca sebagai bilangan utuh. Sisa satu bentuk salah pada urutan O3 ditemukan saat pemeriksaan ulang dan ikut diperbaiki.
- Pembacaan digit satu per satu, misalnya “tujuh, nol, nol, tiga”, tetap dipertahankan ketika konteksnya identifikasi digit.
- Non-contoh miskonsepsi yang memang sedang dikoreksi kepada siswa tetap dipertahankan jika tidak menggunakan pemisah “titik” sebagai nama bilangan.

## 2. Pemeriksaan sinkronisasi yang benar-benar dijalankan

| Sesi | Kata TTS saat ini | Blok narasi dan TTS | Kata “titik” di TTS |
|---|---:|---|---:|
| M01-C1-O1 | 895 | SINKRON | 0 |
| M01-C1-O2 | 682 | SINKRON | 0 |
| M01-C1-O3 | 824 | SINKRON | 0 |

Jumlah kata dihitung dengan tokenisasi whitespace yang sama dengan validator; isi TTS sama persis dengan gabungan blok kutip narasi setelah normalisasi spasi dan huruf. Ini adalah pemeriksaan konten/sinkronisasi, **bukan** pengukuran durasi audio Charon.

## 3. Perubahan validator

`scripts/backtest-g04-m01-narration.mjs` diperbarui untuk:
- menolak 21 contoh pelafalan bilangan utuh yang salah;
- menjalankan 24 positive self-tests agar pembacaan bilangan benar dan identifikasi digit tidak ditolak;
- menolak penggunaan kata “titik” pada narasi TTS bilangan utuh;
- mewajibkan frasa pelafalan kanonis yang benar;
- mempertahankan pemeriksaan TTS↔naskah, angka tugas siswa, storyboard, slide plan, dan klaim aritmetika.

**Status validator:** sudah diperbarui, tetapi belum boleh disebut PASS sampai perintah dijalankan pada checkout repository yang sama dan hasilnya tercatat.

## 4. Integritas manifest

Hash SHA-256 dan ukuran byte untuk naskah serta TTS diperbarui pada ketiga `session-production-manifest.json`. Status deterministic backtest di manifest diubah menjadi pending revalidasi, bukan mempertahankan klaim PASS lama.

## 5. Status pengujian

- Pemeriksaan langsung TTS↔naskah: **PASS 3/3**.
- Kata “titik” pada TTS: **0 kemunculan pada 3/3 sesi**.
- Backtest narasi terbaru: **PENDING CI / eksekusi lokal**.
- Full CI untuk head revisi: **BELUM TERBUKTI**. CI lama pada head sebelumnya tidak membuktikan commit revisi.
- Pemeriksaan status Vercel untuk head terbaru: status gagal karena batas build/rate limit Vercel; ini bukan hasil uji akademik dan tidak boleh disamakan dengan kegagalan backtest narasi.

## 6. Gate produksi yang masih terbuka

1. Audio Charon nyata: belum dibuat; memerlukan `CADAS_AUDIO_BASE_URL` dan `CADAS_AUDIO_TOKEN` pada lingkungan aman.
2. Durasi audio terukur: belum ada.
3. Subtitle dan sinkronisasi audio: belum dapat diuji sebelum audio nyata tersedia.
4. Deck Canva: yang tersedia saat ini adalah slide plan; deck final belum diverifikasi.
5. MP4 final dan post-render QA: belum ada.
6. Raw materials masih berstatus draft akademik; academic review independen masih pending.
7. Owner approval sebelumnya telah invalidated oleh revisi sumber; persetujuan baru harus terikat hash sumber dan output yang tepat.
8. Workload siswa masih estimasi; perlu pilot berwaktu atau keputusan owner yang terdokumentasi.
9. PR #4 belum di-merge; review dan branch protection tetap berlaku.

## 7. Keputusan

Batch 1 **belum final dan belum release-ready**. Revisi pelafalan serta regenerasi teks TTS telah dilakukan, dan sinkronisasi teks terverifikasi. Batch hanya dapat dinaikkan ke status technical PASS setelah backtest dan full CI pada commit terbaru lulus. Status akademik dan produksi final tetap HOLD sampai gate pada Bagian 6 ditutup.

M02–M09 tetap menunggu penyelesaian gate M01 sesuai urutan roadmap.


## 8. Temuan akademik tambahan — batas 10.000 belum terwakili (P1 / HOLD)

Raw materials menetapkan cakupan “bilangan cacah sampai 10.000”, tetapi contoh dan model visual/narasi saat ini menggunakan empat posisi (ribuan, ratusan, puluhan, satuan). Bilangan 10.000 sendiri memerlukan posisi puluh ribuan. Naskah O1 juga menyebut “kode empat digit sampai sepuluh ribu”, yang secara representasi tidak konsisten jika 10.000 termasuk nilai yang diajarkan. Ini belum diperbaiki karena keputusan akademiknya harus eksplisit: (a) cakupan benar-benar sampai 10.000 dan model/penjelasan menambah posisi puluh ribuan; atau (b) batas materi adalah sampai 9.999 dan seluruh sumber kanonis diselaraskan. Sampai keputusan ini disahkan reviewer akademik/owner, M01 tetap HOLD dan tidak boleh dinyatakan tuntas secara akademik.


## 9. Hasil CI setelah validator narasi dimasukkan ke workflow

- CI #1464 / run `49594366099` pada head `f99274ae21582e8c33bdf88c0de57c16df2dee9c`: **PASS 5/5 jobs**. Run ini belum menjalankan validator narasi khusus.
- Validator `scripts/backtest-g04-m01-narration.mjs` kemudian ditambahkan sebagai langkah wajib pada `.github/workflows/ci.yml`.
- CI #1466 / run `49597964915` menjalankan langkah tersebut dan menemukan kegagalan nyata: file `slide-plan-canva.md` untuk O1 tidak ada pada branch, meskipun storyboard dan spesifikasi pada paket eksternal menyediakannya.
- File slide plan O1 telah dipulihkan ke path sesi kanonis dari paket Batch 1. Perubahan ini belum dinyatakan PASS; CI harus dijalankan ulang pada head sesudah pemulihan.
- Karena validator berhenti pada pemeriksaan file yang hilang, belum ada klaim bahwa seluruh pemeriksaan lanjutan validator lulus pada run #1466.


## 10. Keputusan batas 10.000 — owner confirmed, implementation underway

Owner mengonfirmasi bahwa batas sumber “sampai 10.000” harus dipertahankan dan 10.000 termasuk materi. Implementasi akademik: bilangan 0–9.999 menggunakan paling banyak empat posisi; bilangan tepat 10.000 memakai posisi kelima puluh ribuan dengan empat nol pada posisi ribuan/ratusan/puluhan/satuan. O1 naskah, slide plan, storyboard, raw materials, thematic concept, dan references telah diselaraskan. TTS diregenerasi langsung dari blockquote naskah dan sinkron kembali; validator kini memeriksa 10.000, frasa “puluh ribuan”, serta menolak redaksi lama. Hash sumber pada manifest O1/O2/O3 dan hash/ukuran artefak O1 diperbarui. HTML rebuild/backtest dan CI pada head baru masih menunggu. Keputusan ini tidak mengubah status academic review, external audit, workload pilot, atau owner production approval.


## 12. CI baseline and current 10.000 change boundary

CI #1469 / run `49598325848` completed SUCCESS, all five jobs PASS (`verify`, `renderer-container-smoke`, `database-migration-smoke`, `api-container-smoke`, `player-browser-smoke`) on commit `2ed2ef6de6c377af51d71337a2577b06f7614284`. This validates the post-O1-slide-plan-recovery head only. The subsequent inclusive-10.000 source/narration/validator/manifest commits are newer and have no returned workflow run yet. Do not call them CI PASS. O1 TTS is synchronized with narration blockquotes; real Charon audio and all downstream media gates remain open.


## 13. Fresh CI #1475 findings and corrective commits

CI #1475 / run `49653629480` ran against commit `c407a5aea24cace97e95e04d25199da42a231136` and failed in two places:

1. Narration validator false-positive: it scanned the entire O1 Markdown file and matched the prohibited legacy phrase in the QA note, not in spoken narration. Corrected by restricting the guard to the derived spoken blockquote/TTS text (`7cc8cd0`).
2. Integrated HTML browser smoke: expanding the place-value scanner from four to five positions shifted the hundreds column from data index 1 to 2; the old browser assertion still expected four racks. Corrected the zero-position assertion, added an explicit 10.000 interaction test, and updated the mobile rack count to five (`afce8d9`).
3. HTML preview backtest's expected decomposition string was corrected to match the generated JavaScript text (`92a3494`).

The run's `verify` and `player-browser-smoke` jobs therefore reflect pre-fix code. The latest branch head contains the corrective commits; a new CI run on that exact head is required. Do not reuse CI #1469 or #1475 as a PASS for the current head.


## 14. YouTube provenance and CI #1483 correction record

- Added G04-M01 to `src/creative/thematic-chapters.mjs` with canonical title, proposed thematic title, reusable theme `mission-lab-investigation`, source mapping/spec paths, and O1/O2/O3/Manual1 session arc. Added an automated YouTube-package test for G04-M01 provenance and session-specific title retention.
- Bound O1/O2/O3 `input-snapshot.json` files to `chapterCode: G04-M01`; enabled session-specific titles so the chapter-level theme does not overwrite each video's distinct title. O1 metadata/description now explains four positions through 9.999 and the fifth puluh-ribuan position for 10.000.
- Filled previously null chapter provenance fields in all three YouTube package reports; added matching `chapter-provenance.json` and `theme-reference.json` files. All three report/provenance/theme references were checked for consistency. Packages remain `prepared_not_published` and upload checklists still require operator review.
- CI #1483 / run `49654612678` ran on the pre-fix commit and failed: `verify` due a missing comma after the G07 catalog entry; player browser smoke due an expected four-place decomposition while the new scanner correctly includes a leading zero in the fifth position. Fixed the catalog separator (`c07b24a`) and changed the expected 7.003 decomposition to `0 + 7.000 + 0 + 0 + 3` (`9c97f23`).
- The current branch head includes subsequent YouTube provenance/title and workflow updates. No CI run has yet been returned for the exact latest head. Do not mark PASS based on #1483.
- `G04 AI Source Audit` workflow was adjusted to allow dispatch on `g04-m01-batch1-production-prep` and check out the selected branch, rather than hard-coding `main`. It still requires the owner-configured `GEMINI_API_KEY` repository secret.


## 15. CI #1490 and Gemini audit run #4: root causes and fixes

- CI #1490 / `49655059316` failed only one Vitest assertion in `scripts/youtube-package.test.ts` (97/98 tests passed; 18/19 files passed). The new G04-M01 session-title assertion had been inserted into the G07-M04 permanent-dossier test and attempted to read `youtube-metadata.json` from the temporary output directory. Moved the assertion into the dedicated G04-M01 package test and asserted the exact session title `Kode yang Salah Rak` (`80f17f0`, `9db31c5`). Other CI jobs, browser smoke, migration/API/renderer smoke, G04 deterministic backtests, typecheck and npm audit passed in #1490.
- Gemini AI audit run #4 / `49679497280` did find the repository secret and checked out the requested branch. It failed on a transient Gemini API response `503 UNAVAILABLE`, not a missing/invalid key and not a source-audit finding. The client now retries only HTTP 503, at most twice after the initial request with bounded 1s/2s backoff; 429/quota errors remain fail-closed and are not retried (`7a6e366`, test `7f57051`).
- AI audit workflow runtime changed from Node 24 to Node 22 to comply with package engine `>=22.12 <23` (`c1766f3`).
- New CI and Gemini workflow runs must verify the latest branch head; no PASS claim is made until results are returned. Gemini report must be inspected for substantive findings after a successful API response.


## 16. CI failure on head `086924c`: root cause fixed and packages made deterministic

**Failure reproduced locally first.** `verify` / "Unit and contract tests" failed at `scripts/youtube-package.test.ts:187`: the assertion expected the generated public title to be `Kode yang Salah Rak`, but the generator composes the session-framed public title. The assertion compared against the input's lesson title, not the composed output — the same semantic mistake recorded in Section 15, moved but not fixed by `086924c`.

**Root causes fixed:**
1. Generator precedence: for session packages (`useSessionTitle === true`) the chapter-level `academicSubtitle` overrode the session-level one in the composed title once G04-M01 was registered in the chapter catalog. Fixed so the session-level `academicSubtitle` wins, mirroring the thumbnail composition. The three committed session titles are preserved exactly:
   - O1: `G04-M01 · Sesi 1 dari 3 · Kode yang Salah Rak — Membaca Bilangan sampai 10.000 | CADAS`
   - O2: `G04-M01 · Sesi 2 dari 3 · Nilai di Balik Digit — Nilai Tempat, Komposisi dan Dekomposisi | CADAS`
   - O3: `G04-M01 · Sesi 3 dari 3 · Gerbang Duel Kode — Membandingkan, Mengurutkan dan Mengestimasi | CADAS`
2. Determinism: `chapter-provenance.json` no longer embeds `generator`/`generatedAt` (unverified runtime timestamps were already removed from committed artifacts; the generator still emitted them, silently breaking byte-identical regeneration). Provenance is now fully deterministic.
3. Test: the dedicated G04-M01 package test now asserts the three exact committed session titles (regenerating O1/O2/O3 from their committed input snapshots), so any future drift between generator and committed packages fails CI instead of being asserted away.

**Affected artifacts regenerated** from the committed `input-snapshot.json` files with the fixed generator: the three `youtube-metadata.json`, `youtube-description.txt` and `youtube-package-report.json` files, plus `creative-brief.json` and `lesson-storyboard.json` now emitted for the registered chapter. Descriptions gain the registered-chapter mission-story block (additive; consistent with the G07-M04 standard asserted in CI); no approved sentence was removed. Full-package rerun is byte-identical.

**Thumbnail verification (visual QA, 3/3 PASS):** O1 — 7.003 read as "tujuh ribu tiga" with two zero place-keeper tiles; O2 — 2.150 = 2.000 + 100 + 50 + 0 with digit 5 = 50; O3 — 4.582 vs 4.528 duel highlighting the tens digits 8 and 2. All three: correct math, session subtitle, CADAS branding, 1280x720. The recorded report `sha256` values match the regenerated PNGs byte-for-byte (`bb994d4c…`, `0cf53e3b…`, `c281d9a9…`).

**Local verification at the new head (executed, not inherited):** all seven G04 backtests PASS; full Vitest suite 21 files / 107 tests PASS (the two compiled `dist-server` duplicates run only locally, CI executes 19 files); typecheck, lint, vite build, worker/player/server builds PASS; `html:g04:build` + HTML preview backtest + YouTube-HTML backtest PASS; G07-M04 sample package assertion PASS. CI on the pushed head is the remaining confirmation and must return before any PASS claim for the remote head.

**Push limitation recorded:** the execution sandbox has no git credentials, so commits reach GitHub through the repository API (text files only). Not part of these API commits: the three thumbnail PNG binaries and the `roadmap.md` section 0.0.3.8 append (the file is ~305 KB, beyond what the API commit path can carry reliably). The PNGs regenerate byte-identically from the committed input snapshots (`node scripts/youtube-package.mjs <session>/youtube-package/input-snapshot.json <session>/youtube-package`) and their sha256 values are pinned in the committed reports; the roadmap text is preserved in the QA report above. An owner-side `git push` of the prepared patch lands both; this is a storage convenience, not a gate — the sha256 records make the expected pixels verifiable anywhere.

**Status unchanged:** audio, Canva decks, MP4, subtitles, academic audit and owner approval remain open gates (Section 6).


## 17. Continuation session evidence: CI green on every pushed head; audio and Canva inventory (2026-12-16)

**CI evidence (real runs, not inherited):** every commit pushed to the branch through the repository API has its own CI run, and all are green: CI #1498 (`43fb1d4`, generator/test fix), #1499 (`a0fec4c`, O1 package), #1500 (`7a66791`, O2 package), #1501 (`2c43158`, O3 package), #1502 (`44d3339`, this report) — each 5/5 jobs PASS (`verify`, `player-browser-smoke`, `api-container-smoke`, `renderer-container-smoke`, `database-migration-smoke`). Combined with the local backtest battery, the *technical* PASS condition from Section 7 is now met on head `44d3339`. Academic review, media production and owner approval remain HOLD.

**Charon audio (Priority 1) — blocked, no fake success:** the execution environment has neither `CADAS_AUDIO_BASE_URL` nor `CADAS_AUDIO_TOKEN` (both absent from the process environment; `GEMINI_API_KEY` likewise absent). The tool is ready and fail-closed: `npm run voice:generate` (`scripts/generate-narration.mjs`) refuses to run without a base URL and a 32+ character token, and `src/integrations/cadas-audio.ts` `inspectWav` validates the RIFF/WAVE response plus `x-cadas-*`/`x-tts-*` provenance headers. The three session TTS texts (`outputs/sessions/M01-C1-O1/O2/O3/narration-tts.txt`, 895/682/824 words per Section 2) are ready to send unchanged. **No audio was generated in this session.** Request to owner: provide the two environment variables (token must match the Voice Studio automation token; never paste it into chat) in a secure execution environment, then run generation and record real durations.

**Canva (Priority 2) — decks exist as drafts, none matches the per-session final spec; creation not possible from this session:** the connected Canva account (ANTHANOSIUS KOEN BROTO DRIYATMO) was queried directly. Findings per deck (page thumbnails downloaded and inspected one by one):

| Design ID | Title | Pages | Created / updated (UTC) | Assessment |
|---|---|---|---|---|
| `DAHdyjj_Kcs` | Operasi Arsip Rahasia | 12 | 2026-12-15 10:23 / 2026-12-15 21:36 | Chapter-level overview in the clean light/dark style; math and pronunciation correct (3.286 "tiga ribu dua ratus delapan puluh enam", 7.003 "tujuh ribu tiga", inclusive 10.000 boundary). Not per-session; uses forbidden number 4.052 on page 8; no jeda-prediksi screens; no CADAS logo. |
| `DAHdfNU7f6M` | Operasi Arsip Rahasia | 8 | 2026-12-12 04:50 / 2026-12-15 10:22 | Older dark-navy draft; on-screen title reads "MISI ARSIP NUMERIA" (crossed naming); uses 4.052 on page 7; no logo, no jeda. |
| `DAHdx2MgOTg` | Arsip Rahasia Numeria | 11 | 2026-12-15 08:00 / 2026-12-15 08:05 | Warm-orange chapter overview; correct math/pronunciation/10.000 boundary; uses 4.052 on page 8; page 11 lists HTML mission numbers (5.070, 4.206, 6.407/6.470); no logo, no jeda. |

None of the three matches `slide-plan-canva.md` per session (O1 = 10 slides ending in the 9.005 jeda + Lencana Pembaca Kode; O2 = 9 slides ending in the 4.062 jeda + Lencana Ahli Posisi; O3 = 10 slides ending in the 5.308-vs-5.380 jeda + two badges; light palette `#F5F8FF`, CADAS logo top-right, forbidden numbers 4.052/2.083/5.040/8.206 on O2 and 3.905/3.509/2.604/2.640/2.046/3.480 on O3). **Final per-session decks therefore remain MISSING.** The Canva integration available to the executor is read-only (list/metadata/pages only) — deck creation cannot be done from this session even though the account connection works. Two page-1 thumbnails failed to download (expired search-listing signatures); pages 2+ verified instead. Request to owner: either build the three final decks in Canva from the slide plans, or grant a write-capable Canva integration, then record design IDs per session in the manifests.

## 18. Gemini AI Source Audit #5 — findings and current disposition (2026-12-16)

**Run:** GitHub Actions `G04 AI Source Audit` #5, run ID `49693492624`, input commit `27bf2c2d1fff7db3abf26bc47c7ed3913adcc65a`, model `gemini-3.8-flash`. Result artifact: `g04-ai-source-audit-G04-M01-27bf2c2d1fff7db3abf26bc47c7ed3913adcc65a` (JSON, SHA-256 `f050bac2fc70ebac309d7d847462b32313cbce9e57554009034b39636c07fa58`). Overall disposition: **HOLD**. This was a scoped source-dossier audit, not a full independent academic/software audit; `chapter.json` therefore correctly remains `externalAudit=NOT_RUN`. The run #5 source hashes predate the subsequent 6.004 guided-task correction and reference cleanup; do not reuse run #5 as a PASS for the revised source. A fresh source-audit run is required on the latest PR head.

| Finding | Severity | Current disposition | Evidence / remaining gate |
|---|---|---|---|
| AUD-001 — O1 guided task repeated video example 7.003 | P1 | **FIXED** | Replaced guided item D01 with 6.004 in raw materials and thematic map; added 6.004 narration leak guard and exact HTML prompt assertion. CI #1520/#1521 passed 5/5. |
| AUD-002 — rounding to tens/hundreds is not an explicit formal CP/textbook competency | P2 | **GUARDRAIL RETAINED / VERIFY** | Rounding remains CADAS-authored contextual estimation, not core mastery. Midpoint conventions must not be scored until school convention and reviewer-approved rubric exist. |
| AUD-003 — online activity minutes not empirically validated | P1 | **HOLD** | Timed Grade-4 learner pilot remains outstanding. Manual clinic structure is 60 minutes: warm-up/evidence 5, teacher instruction/demo 10, student practice 30, feedback/discussion 10, transfer recheck 5. Deterministic delivery-map backtest confirms the structure; it does not replace a learner pilot. |
| AUD-004 — teacher answer/key leakage risk | P2 | **TECHNICAL BOUNDARY IN PLACE; INDEPENDENT SENTINEL REVIEW PENDING** | Builder extracts only permitted student sections and fails closed if the teacher-only boundary is absent/ambiguous; HTML backtest checks known teacher-only phrases, regression bullets and answer phrases. Independent mutation/sentinel test remains required. |
| AUD-005 — duplicate inclusive-10,000 reference block | P3 | **FIXED** | Duplicate block removed; current `references.md` contains one owner-decision block. |

**Post-audit verification:** source/task correction commit `b36222cc1715d2c695320d72ef4a08d5a17f8985` passed CI #1520 / run `49724086790` (5/5). The run confirms narration backtest PASS 3/3 (895/682/824 words), 36 online + 12 manual session-map backtest PASS, 81 arithmetic fixtures PASS, 60-minute manual timing PASS, HTML preview backtest PASS across nine chapter players and 36 online video slots, YouTube-HTML fixture PASS, 99 tests PASS, typecheck/lint/build and all container smoke tests. Refreshed-manifest commit `9c7b45cb8cc20d943cf9261f263d3fce374a4138` passed CI #1521 / run `49724144117` (5/5).

**Status remains HOLD:** the source audit is not the formal independent audit; academic approval is PENDING, owner review is INVALIDATED pending renewed approval, workload pilot is not done, and Charon audio, final per-session decks, measured subtitles, MP4, post-render QA, and verified YouTube publication remain open.


## 19. Cross-document material audit — correction implementation (2026-12-16)

This section records the three academic corrections implemented in the current PR branch. It does not grant academic approval or change the owner/academic review state.

1. **O3 nearest-hundred feedback — CORRECTION APPLIED / RE-TEST REQUIRED.** The canonical source now compares the adjacent hundreds 4.800 (distance 60) and 4.900 (distance 40); the correct nearest-hundred result is 4.900. Delivery map, raw materials, thematic concept, narration, TTS, storyboard and slide plan have been aligned. Deterministic checks require both adjacent hundreds and reject the old 5.000 comparator. Full CI and a fresh independent academic audit on the new hashes are still required.
2. **Inclusive 10.000 boundary — SOURCE ALIGNMENT APPLIED / RENDERED AUDIT REQUIRED.** Delivery-map hints and transfer prompt now explicitly require the fifth puluh-ribuan position; raw materials and thematic concept specify the five-position table; the HTML browser smoke verifies that 10.000 occupies the fifth position and retains four zeroes. Re-run HTML generation/browser smoke and inspect the actual rendered five-column interaction and assessment. The 10.000 exception must never be called a four-digit number.
3. **Place-value decomposition notation — CORRECTION APPLIED / VISUAL RE-TEST REQUIRED.** Raw materials and the HTML interaction now show `10.000 = 1 × 10.000 + 0 × 1.000 + 0 × 100 + 0 × 10 + 0 × 1`, explicitly representing all five digit × place-value contributions. The thematic visual specification requires the same labels. The deterministic arithmetic and browser backtests must pass on the current head; actual rendered visual inspection remains required.
4. **Source pin semantics — DOCUMENTATION GUARDRAIL.** The legacy CADAS mapping commit `cfd5aedd94476c491748a7e391342fe54757540e` is provenance for the original mapping/specification. The active authoring and session-allocation authority is the current production curriculum plan and chapter dossier. Do not treat the old application repository path as a live parallel source.
5. **Approval boundary — UNCHANGED HOLD.** CI #1524 / run `49724743162` passed 5/5 on PR #4 head `344b4edcfb6e5da3f722ddecd98df8621f5bf6fe`. The scoped AI source audit #5 remains HOLD and predates the latest source hashes. `ownerReview` remains invalidated, `academicReview` remains PENDING, and formal `externalAudit` remains NOT_RUN. No media or learner release is authorized by this technical CI result.

**Disposition:** all three source-level corrections are implemented in this branch. Re-run every dependent deterministic/browser backtest and a fresh two-cycle AI source audit on the exact resulting hashes. Renew owner and qualified academic approval before `SUPPLIER_QUALIFIED`.


## 20. Layered AI source audit #11 — new student-experience blockers and remediation (2026-12-16)

**Run:** GitHub Actions G04 AI Source Audit #11, run ID `49776564083`, input head `c658c303dc5801cdf40af8b519e46b216522068e`. Retained report artifact: [g04-layered-ai-source-audit-G04-M01-full-ad442a486b5f5c55485774316e64d7a61ee02aff](https://github.com/saintmi/cadas-video-production/actions/runs/49776564083/artifacts/16988147481), artifact ID `16988147481`, ZIP SHA-256 `d847d32fc73edbe84c5759fb548f4696704d8675be400d76e842e62059d4978a`.

Cycle 1 completed with `gemini-3.8-flash`, 47,486 prompt tokens, 2,874 candidate tokens, 5,931 thought tokens and disposition **HOLD**. All five deterministic suites passed before the model call: 83 arithmetic fixtures; 9-chapter/48-session map; delivery map; integrated HTML preview; and M01 narration/TTS/storyboard checks.

Cycle 2 attempted the distinct `gemini-4-carbon` evaluator but stopped with HTTP 429 `RESOURCE_EXHAUSTED` after one request. The provider response explicitly reported quota exhaustion. This is not a completed adversarial audit. No key rotation or quota bypass was attempted. The combined report is therefore HOLD and must not be represented as a two-cycle academic disposition.

| Finding | Severity | Cycle-1 disposition | Remediation applied in this PR branch | Verification state |
|---|---|---|---|---|
| AUD-001 — O3 guided HTML contained an internal placeholder and its feedback revealed the 3.480 transfer answer | P0 | FIX | Replaced guided practice with a separate 3.860 example (3.800 distance 60; 3.900 distance 40). Transfer remains 3.480. Feedback no longer reveals the transfer answer. The HTML builder strips internal H-G04 task IDs and no longer displays the technical ID in the learner heading. | Deterministic delivery-map, HTML-preview and Chromium checks added. CI #1634 / run 49779216225 passed 5/5 on the source/test head, including the G04 delivery-map backtest and integrated HTML Chromium smoke. The three session manifests were then refreshed with this technical PASS. CI #1637 / run 49779588733 passed 5/5 on the exact latest manifest/report head 334160e574a8a758c9f62a6a7b54dbf7615f965b. |
| AUD-002 — O1 prompt asked students to read 6.004 while hints/feedback taught 10.000 | P1 | FIX | O1 hint ladder and feedback now address the two internal zeros in 6.004. O1 transfer is also about zero-position meaning. The 10.000 boundary is taught in O2 instead. | Deterministic delivery-map and browser checks added; exact-head CI pending. |
| AUD-003 — O2 guided prompt exposed internal D02/T04 identifiers | P1 | FIX | Replaced the prompt with a complete student instruction: identify the place and value of digit 5 in 4.052, then decompose 10.000 using five named positions. The builder removes the internal H-G04 identifier before rendering. | HTML preview and Chromium assertions added. CI #1634 / run 49779216225 passed 5/5 on the source/test head; exact latest manifest-head CI is re-running. |
| AUD-004 — scanner showed a leading zero in the ten-thousands rack for four-digit numbers | P2 | FIX | Four-digit examples now contain four digit/value entries and render four racks. The fifth rack is hidden by default and shown only when 10.000 is selected. | Browser assertions cover 3.286, 7.003 and 10.000. Chromium player smoke passed in CI #1634 / run 49779216225; exact latest manifest-head CI is re-running. |
| AUD-005 — activity workload has not been timed with Grade-4 learners | P2 | VERIFY | No change: the proposed 20–25 minute online allocation is not empirical evidence. | HOLD until a representative learner timing trial is completed. |
| AUD-006 — nearest-hundred rounding is CADAS contextual enrichment, not a separate formal textbook/CP competency | P3 | NO_CHANGE | Retain the existing guardrail: contextual estimation only; do not treat mechanical rounding as core mastery or score midpoint cases without an approved school convention/rubric. | Keep this scope note in teacher/student materials and external review. |

**Source changes invalidate the cycle-1 report as closure evidence.** After the new source hashes pass deterministic/browser CI and Gemini quota is available, run a fresh full two-cycle audit on the exact new head. Only after a completed two-cycle report and any authorized corrections may the targeted third-cycle closure mode be run. The prior artifact cannot be reused as a PASS or as a two-cycle parent report.

**Disposition remains HOLD.** No academic approval, owner approval, external audit, supplier qualification or student release is granted by this remediation work.


**Verification update (2026-12-16):** CI #1634 / run `49779216225` passed all 5 jobs on source/test head `2c93767ac809fc9ad6535b2103c3f780b84ec545`. The `verify` job passed the 83-fixture arithmetic suite, 48-session map, student delivery-map checks, HTML preview, narration/TTS/storyboard checks, and lint/build. The `player-browser-smoke` job passed the integrated G04 Chromium smoke, including four visible racks for four-digit values, five racks for 10.000, and O1/O2/O3 learner-facing prompt/feedback assertions. API, renderer and database migration container smoke jobs also passed. The three session manifests were subsequently refreshed with the exact source hashes and deterministic CI evidence. CI #1637 / run 49779588733 passed all 5 jobs on the resulting exact latest head 334160e574a8a758c9f62a6a7b54dbf7615f965b.

**Current academic disposition remains HOLD:** AUD-005 requires a real timed Grade-4 learner trial; cycle 2 must be re-run after Gemini quota/billing is restored; qualified academic review, renewed owner approval and separate-provider external academic audit remain outstanding.


**Exact-head technical status:** CI #1637 / run `49779588733` is PASS 5/5 on head `334160e574a8a758c9f62a6a7b54dbf7615f965b`. The integrated G04 Chromium smoke passed the revised student prompts and scanner positions. This does not close the Gemini cycle-2 quota block, AUD-005 learner workload trial, formal external academic audit, qualified academic review or owner re-approval.
