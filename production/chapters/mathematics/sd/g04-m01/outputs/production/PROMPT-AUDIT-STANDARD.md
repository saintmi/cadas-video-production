# CADAS Prompt Audit Standard — Reusable Production Reference

**Document role:** satu-satunya dokumen audit prompt lintas produksi CADAS. Dokumen ini menjadi standar yang terus direvisi berdasarkan cacat nyata dari hasil gambar/video AI.

**Companion operational prompt:** `MOVIE-MAKER-AI-PROMPT-PACKAGE.md` (untuk G04-M01). Prompt spesifik produksi berikutnya tetap berada dalam satu dokumen prompt produksi masing-masing; standar audit ini digunakan ulang dan diperbarui lintas produksi.

**Status:** ACTIVE — baseline v1.3.0; G04-M01 standalone scene/reference prompt hardening 2026-12-29  
**Prinsip:** audit prompt dan hasil render; jangan menambah dokumen audit/ledger/addendum/manifest terpisah.

---

## 1. Tujuan dan aturan penggunaan

Gunakan dokumen ini setiap kali menyiapkan atau merevisi prompt gambar, slide, ilustrasi, animasi, atau video AI. Sebelum generate, audit kelengkapan dan konsistensi prompt. Setelah generate, audit hasil visual/audio aktual. Setiap cacat baru ditambahkan sebagai aturan pencegahan di bagian yang relevan dan diterapkan kembali pada prompt produksi aktif.

Dua dokumen saja yang dipelihara untuk setiap paket produksi: (1) dokumen prompt produksi; (2) dokumen audit prompt ini sebagai standar lintas produksi. Jangan membuat dokumen ketiga untuk temuan, checklist, ledger, continuity, atau execution prompts. Detail audit produksi dicatat dalam dokumen prompt aktif atau sebagai entri revisi di sini.

## 2. P0 — Sinkronisasi narasi, angka, dan visual

- Setiap klaim yang diucapkan harus sama dengan keadaan visual pada saat yang sama. Cocokkan nilai, jumlah benda, pecahan, satuan, posisi digit, nol, perbandingan, urutan, operasi, arah, dan perubahan keadaan.
- Pecahan: penyebut = jumlah bagian sama besar; pembilang = jumlah bagian yang dipilih/diarsir. Contoh: narasi 1/4 semangka harus menunjukkan satu semangka utuh dibagi empat bagian sama besar dan tepat satu bagian dipilih. Visual setengah semangka adalah FAIL.
- Bilangan: ucapan, angka tertulis, kartu digit, kolom nilai tempat, bentuk panjang, dan kelompok benda harus mewakili nilai yang sama. Periksa titik pemisah ribuan dan seluruh nol.
- Jumlah benda harus tepat bila adegan mengklaim sedang menggambarkan jumlah tersebut. Benda dekoratif tidak boleh membuat jumlah tampak berbeda.
- Satuan dan skala harus konsisten; jangan menukar cm/m, gram/kg, menit/jam, atau skala visual.
- Perbandingan: posisi, ukuran, panah, tanda, sorotan, dan narasi tidak boleh saling bertentangan.
- Perubahan: keadaan sebelum, aksi, dan keadaan sesudah harus konsisten secara logis/matematis.
- Timing: visual harus muncul sebelum atau bersamaan dengan ucapan, bertahan cukup lama, dan tidak berpindah ke contoh berikutnya terlalu cepat.
- Jika AI tidak dapat menjamin angka/geometri, gunakan footage netral tanpa klaim jumlah dan tambahkan overlay/motion graphic deterministik di post-production.
- Tidak ada toleransi “hampir benar”. Ketidaksesuaian substansial = FAIL dan scene wajib diperbaiki.

## 3. P0 — Kebenaran akademik dan keterikatan sumber

- Setiap angka, istilah, contoh, rumus, instruksi, dan jawaban harus dapat ditelusuri ke materi kanonis produksi.
- Jangan menambahkan contoh atau klaim yang tidak terdapat pada sumber hanya karena tampak cocok secara visual.
- Jangan mengubah tingkat kesulitan, tujuan pembelajaran, atau ruang lingkup bab.
- Jika sumber belum ditemukan atau tidak jelas, tandai BLOCKED—SOURCE REQUIRED; jangan mengarang.
- Periksa ulang perhitungan secara independen, termasuk nilai tempat, dekomposisi, pembulatan, perbandingan, dan jawaban.

## 4. P0 — Prompt harus benar-benar siap salin

- Satu adegan/gambar/klip = satu prompt lengkap yang bisa langsung disalin. Satukan subjek, aksi, komposisi, kamera, gaya, pencahayaan, referensi, output, dan semua larangan dalam satu blok.
- Jangan memaksa pengguna menggabungkan prompt positif, prompt negatif, arahan adegan, dan instruksi teknis dari beberapa lokasi.
- Sebutkan referensi yang harus dilampirkan secara eksplisit; pastikan nama/ID referensi benar-benar tersedia.
- Sebutkan durasi, rasio aspek, resolusi bila relevan, dan apakah audio/teks/karakter diizinkan.
- Hindari frasa kabur seperti “sesuai slide kanonis” tanpa menyebut nilai/aksi yang telah diverifikasi.
- Jangan menggunakan placeholder untuk detail yang seharusnya sudah tersedia. Bila detail sumber memang belum tersedia, tulis placeholder yang jelas sebagai BLOCKED, bukan instruksi seolah siap generate.

## 5. P0 — Kontinuitas visual dan gaya

- Kunci gaya visual, skala pixel/garis, palet, pencahayaan, perspektif, geometri lokasi, prop, dan komposisi.
- Untuk klip berantai, gunakan frame akhir bersih yang benar-benar diterima dari klip sebelumnya; jangan merujuk file/frame yang belum dibuat.
- Jangan mengubah desain karakter atau lokasi antarklip. Gunakan character bible/reference sheet yang telah diverifikasi; jika belum tersedia, jangan menciptakan karakter baru.
- Kamera harus stabil dan gerakan sesuai aksi; hindari flicker, strobing, blur, zoom mendadak, dan perubahan geometri.
- Visual pendidikan harus datar, frontal, bersih, terbaca, dan tidak menempatkan rumus penting pada bidang miring/foto perspektif.

## 6. P1 — Keterbacaan dan desain instruksional

- Teks/rumus memiliki kontras, ukuran, jarak, alignment, dan safe area yang memadai.
- Jangan menaruh informasi penting pada latar ramai atau area yang tertutup objek.
- Jangan mengandalkan warna saja untuk menyampaikan perbedaan.
- Jangan membocorkan jawaban sebelum checkpoint siswa selesai.
- Ilustrasi harus memperjelas isi, bukan sekadar dekorasi atau bertentangan dengan teks.
- Pastikan transisi, jeda, dan durasi tampil memungkinkan siswa membaca dan berpikir.

## 7. P1 — Cacat AI yang wajib diperiksa

- Angka/huruf palsu, pseudo-text, ejaan salah, tanda matematika salah.
- Jumlah objek berlebih/kurang, objek ganda, objek hilang, bagian bentuk tidak sama.
- Proporsi, perspektif, skala, arah gerak, atau relasi spasial salah.
- Identitas karakter, pakaian, warna, ukuran, atau posisi berubah.
- Teks/overlay menutupi objek atau tidak sesuai dengan narasi.
- Scene melompat terlalu cepat, urutan kejadian salah, atau frame awal/akhir rusak.
- Audio, narasi, subtitle, dan gerak visual tidak sinkron.

## 8. Prosedur audit dua tahap

### Sebelum generate — Prompt QA
1. Verifikasi sumber akademik dan tujuan adegan.
2. Cocokkan setiap angka/istilah/aksi dengan narasi dan materi sumber.
3. Periksa prompt mandiri: bisa langsung copy-paste tanpa menyusun ulang instruksi.
4. Periksa referensi, continuity, durasi, format, gaya, dan negative constraints.
5. Tandai setiap data yang belum ada sebagai BLOCKED; jangan generate bagian yang bergantung pada data itu.

### Setelah generate — Render QA
1. Tonton/periksa hasil aktual, bukan hanya prompt atau storyboard.
2. Periksa frame pada saat klaim narasi disebut; gunakan OCR/vision untuk membantu, tetapi verifikasi matematis secara deterministik.
3. Cocokkan audio dan visual pada timeline yang sama.
4. Periksa frame awal, tengah, akhir, transisi, jumlah benda, bentuk, angka, teks, dan kontinuitas.
5. Cacat P0 = FAIL dan regenerate/edit; P1 = perbaiki sebelum final; P2 = catat jika tidak memengaruhi pembelajaran/identitas.

Pemeriksaan otomatis boleh berjalan paralel (validasi teks/angka, OCR, pemeriksaan frame, metadata, durasi, rasio aspek). Pemeriksaan ini adalah QA internal, bukan persetujuan guru/siswa. Pemilik proyek tetap memegang keputusan akademik dan visual akhir; tidak ada human gate guru/siswa yang menghambat proses pengembangan.

## 9. Klasifikasi hasil

| Status | Definisi |
|---|---|
| PASS | Semua P0 dan P1 terpenuhi; hasil render aktual sudah diperiksa. |
| PASS WITH NOTES | P0 terpenuhi; catatan P2 tidak mengganggu makna, akurasi, atau keterbacaan. |
| FAIL | Ada satu saja cacat P0, atau cacat P1 yang mengganggu pembelajaran/hasil. |
| BLOCKED | Sumber, narasi/audio, referensi, atau aset wajib belum tersedia sehingga verifikasi tidak mungkin dilakukan. |
| NOT TESTED | Belum ada hasil render aktual yang diperiksa. Prompt yang tampak benar tidak otomatis PASS. |

## 10. Riwayat pembelajaran audit — G04-M01

| ID | Temuan nyata / pola risiko | Aturan pencegahan yang dimasukkan | Status awal |
|---|---|---|---|
| AUD-G04-01 | Narasi pecahan dapat menyebut 1/4 tetapi visual AI menunjukkan 1/2. | Cocokkan pembilang, penyebut, pembagian sama besar, dan bagian terpilih; mismatch = FAIL. | RULE ACTIVE |
| AUD-G04-02 | Visual angka/nilai tempat dapat tidak sesuai ucapan atau overlay. | Sinkronisasi klaim per scene dan waktu; gunakan overlay deterministik. | RULE ACTIVE |
| AUD-G04-03 | Instruksi “sesuai slide kanonis” tidak cukup untuk prompt mandiri. | Cantumkan nilai/aksi persis yang telah diverifikasi atau tandai BLOCKED. | RULE ACTIVE |
| AUD-G04-04 | Kumpulan paket/objek dekoratif dapat memberi kesan jumlah yang tidak dimaksud. | Tegaskan objek dekoratif tidak mewakili jumlah; angka pasti hanya di overlay. | RULE ACTIVE |
| AUD-G04-05 | Klaim audit prompt/storyboard bisa disalahartikan sebagai validasi hasil video. | Prompt QA dan Render QA terpisah; jangan PASS sebelum memeriksa render aktual. | RULE ACTIVE |
| AUD-G04-06 | Instruksi review dua orang dapat menjadi human gate yang tidak diinginkan. | Gunakan dua jalur QA teknis; tidak mensyaratkan persetujuan guru/siswa. | RULE ACTIVE |
| AUD-G04-07 | Prompt O1-09 sebelumnya menandai 8.070 dan 6.570 sebagai belum terverifikasi, padahal keduanya tercantum dalam naskah narasi dan slide plan O1. | Gunakan angka dan kalimat persis dari narasi: 8.070 dan 6.570; perlihatkan pola nol masing-masing dengan benar. | FIXED IN PROMPT v0.4.0; source checked |
| AUD-G04-08 | O2-06 hanya berkata “tampilkan aritmetika sesuai slide kanonis”, sehingga prompt tidak mandiri dan tidak siap salin. | Cantumkan perbandingan eksplisit 6+8+4+9=27 versus 6.000+800+40+9=6.849. | FIXED IN PROMPT v0.4.0; source checked |
| AUD-G04-09 | O3-07 menampilkan 4.860 paket tetapi tumpukan paket dapat terbaca sebagai representasi jumlah yang tidak tepat. | Tegaskan paket hanya dekorasi non-countable; kuantitas 4.860 hanya pada overlay deterministik. | FIXED IN PROMPT v0.4.0 |
| AUD-G04-10 | O3-08 sebelumnya melarang garis bilangan proporsional, bertentangan dengan naskah/slide plan yang meminta garis bilangan 4.800–5.000 dan jarak 60/40. | Gunakan garis bilangan berskala proporsional: jarak 60 harus 1,5× jarak 40; 4.860 berada 60% dari 4.800 ke 4.900. | FIXED IN PROMPT v0.4.0; arithmetic checked |
| AUD-G04-11 | Template video dan QA masih merujuk Sync Ledger terpisah, meski kebijakan dua dokumen melarangnya. | Semua rujukan diarahkan ke scene-level sync record di prompt utama. | FIXED IN PROMPT v0.4.0 |
| AUD-G04-12 | Prompt masih merujuk continuity addendum dan clip-plan JSON yang sudah dihapus; nomor bagian juga berulang/tidak urut. | Konsolidasikan aturan klip/continuity di prompt utama dan hapus rujukan file yang tidak ada. | FIXED IN PROMPT v0.4.0 |
| AUD-G04-13 | Status prompt menyebut source-aligned meski ada mismatch detail scene; metadata tidak membedakan prompt QA dan render QA. | Status diubah menjadi PROMPT_QA_REVISED; RENDER_QA_NOT_TESTED. | FIXED IN PROMPT v0.4.0 |

## 11. Template entri revisi berikutnya

Tambahkan baris baru hanya jika ditemukan pola cacat atau peningkatan yang dapat digunakan ulang pada produksi selanjutnya.

| Tanggal | Produksi/adegan | Cacat atau risiko teramati | Akar masalah | Aturan prompt/audit yang direvisi | Status verifikasi render |
|---|---|---|---|---|---|
| YYYY-MM-DD | [ID] | [deskripsi singkat] | [akar masalah] | [aturan reusable] | NOT TESTED / PASS / FAIL |

## 12. Kebijakan pemeliharaan

- Dokumen ini terus direvisi; jangan membuat dokumen audit baru untuk tiap bab atau produksi.
- Setiap aturan baru harus bersifat reusable dan ditulis ringkas, tidak mengulang seluruh prompt produksi.
- Temuan spesifik yang hanya berlaku pada satu scene ditulis di dokumen prompt produksi, bukan menambah dokumen pendukung.
- Setiap revisi dokumen prompt harus memicu audit ulang terhadap prompt terkait dan pemeriksaan render aktual jika aset sudah ada.
- Jangan menghapus aturan lama yang mencegah cacat berulang; tandai superseded jika aturan berubah.
- Semua pekerjaan dilakukan pada branch `main`; jangan membuat branch baru.

## 13. Hasil audit prompt G04-M01 — 2026-12-29

**Cakupan:** dokumen prompt utama, naskah narasi O1/O2/O3, slide plan O1/O2/O3, dan sumber raw-materials/thematic-concept. Audit ini memeriksa keselarasan teks dan spesifikasi prompt. Tidak ada render gambar/video atau audio final yang diperiksa pada audit ini.

| Area | Hasil | Catatan |
|---|---|---|
| Scope akademik M01 | PASS (source text) | Tetap pada baca/tulis, nilai tempat, banding/urut, komposisi/dekomposisi, estimasi/kewajaran; operasi hitung tidak dijadikan kompetensi inti. |
| O1-09 angka 8.070 dan 6.570 | PASS setelah revisi | Keduanya terkonfirmasi di naskah dan slide plan; instruksi visual diperjelas. |
| O2-06 digit vs nilai tempat | PASS setelah revisi | Prompt kini memuat angka, operasi, dan hasil persis, bukan rujukan kabur ke slide plan. |
| O3-07 jumlah paket | PASS setelah revisi prompt | Tumpukan paket ditetapkan sebagai dekorasi non-countable; jumlah tepat hanya overlay. Render masih harus diperiksa. |
| O3-08 garis bilangan dan jarak | PASS secara matematis setelah revisi | 60 dan 40; segmen 60 harus 1,5× segmen 40. Render geometri belum diuji. |
| Sinkronisasi narasi dan scene | PARTIAL | Konten scene cocok dengan sumber yang diperiksa, tetapi timecode masih target storyboard; audio Charon nyata belum tersedia untuk pengukuran durasi final. |
| Prompt copy-paste | PARTIAL | Template umum lengkap, tetapi masih perlu menurunkan satu prompt final per klip dengan referensi aset yang benar-benar tersedia. |
| Continuity dan referensi | BLOCKED | Referensi Numeria/karakter belum diverifikasi melalui inspeksi visual; jangan generate karakter. |
| Render QA | NOT TESTED | Belum ada render aktual yang dapat diperiksa. |

**Status keseluruhan:** `PROMPT_QA_REVISED — RENDER_QA_NOT_TESTED`. Dokumen prompt belum boleh diberi label final/production accepted sampai prompt per klip lengkap, audio terukur, dan hasil render aktual lulus pemeriksaan visual serta sinkronisasi.

**Perubahan prompt:** O1-09, O2-06, O3-07, O3-08; template sinkronisasi klip; rujukan Sync Ledger; aturan continuity; status dan struktur heading. Tidak ada dokumen ketiga yang dibuat.
## 14. Combined audio and slide-deck audit learning — 2026-12-29

| ID | Defect / risk | Required reusable prevention | Status |
|---|---|---|---|
| AUD-G04-14 | Automatic SRT can be mistaken for verified captions; cue coverage may end before the audio tail. | Keep ASR transcript labelled automatic until listened/forced-aligned; check boilerplate, spelling, thousands notation, cue boundaries, monotonic timing, and final audio tail. | RULE ACTIVE; received SRT NOT FINAL |
| AUD-G04-15 | A combined video/audio candidate can be mistaken for the canonical three-session O1/O2/O3 assets. | Explicitly distinguish combined media candidate from canonical per-session media; never divide durations or infer slide timing by equal/proportional scaling. | RULE ACTIVE |
| AUD-G04-16 | A comparison slide continues comparing lower place after first differing place already determines result. | Stop visual compare sequence at first differing position; do not show later columns as additional evidence. | FIX REQUIRED ON PDF SLIDE 13 |
| AUD-G04-17 | Five-digit boundary appears as five digits but omits explicit digit×place contributions. | For 10.000, show five named columns and all five contributions exactly. | FIX REQUIRED ON PDF SLIDE 12 |
| AUD-G04-18 | Unverified character/mascot appears in an environment-first candidate deck. | Remove characters until Character Bible reference and owner visual identity are verified. | FIX REQUIRED ON PDF SLIDES 1 AND 16 |
| AUD-G04-19 | Slide introduces an unspoken number-order sequence or app-function claim into a narrated deck. | Every numeric example must have approved source and audio/overlay mapping; story closure must not imply unverified product functionality. | FIX REQUIRED ON PDF SLIDES 14 AND 17 |
| AUD-G04-20 | Canva PDF has polished visuals but the editable Canva project/animations/export source have not been inspected. | Distinguish PDF visual inspection from editable design inspection; do not claim Canva project accepted until editable source and final export are checked. | RULE ACTIVE |


## 15. Hard acceptance thresholds — slide generation and audiovisual sync

These are measurable gates, not subjective suggestions.

| Check | PASS threshold | FAIL/BLOCKED condition |
|---|---|---|
| Exact on-screen strings | 100% character-level match for every required numeral, formula, label and Indonesian phrase | Any digit, zero, separator, symbol, spelling or wording mismatch = FAIL |
| Mathematical claims | 100% independently recomputed and equal to source | Any wrong value, place, comparison, ordering or geometry = FAIL |
| Narration mapping | Every slide has exact approved sentence mapping | Topic-only mapping or unapproved narration = BLOCKED |
| Timing | Measured final-audio in/out points; visual present by speech onset; held through full claim | Planned time only, ASR-only timing, or missing audio = BLOCKED |
| Visual semantics | Every depicted relationship agrees with spoken claim and overlay | Misleading object count, place-value, geometry or comparison = FAIL |
| Layout | 1920×1080, 16:9, 5% safe inset, minimum 64pt title/40pt required body | Clipping, overlap, unreadable or undersized required text = FAIL |
| Generated text | Zero AI-generated instructional text/digits/equations/logos | Any pseudo-text or malformed generated lettering in instructional layer = FAIL |
| Continuity | All shared visual anchors match approved references | Unverified character/prop/style drift = FAIL or BLOCKED |
| Coverage | All slides and complete audio tail accounted for | Missing slide, narration span or audio tail = BLOCKED |

**Important limitation:** OCR/vision can detect candidate defects but cannot certify meaning by itself. Mathematical truth is checked deterministically; semantic agreement is checked against the narration and source; final timing is checked against the actual audio waveform/listening or validated forced alignment. Prompt-text QA never equals rendered-slide QA.

## 16. Prompt-package audit update — 2026-12-29 (revision 0.7.0)

**Scope:** `MOVIE-MAKER-AI-PROMPT-PACKAGE.md` for G04-M01 only. The source-level checks found two corrections and one execution-readiness gap. This update records the reusable rules and the exact state of verification.

| ID | Finding | Required rule / correction | Status |
|---|---|---|---|
| AUD-G04-21 | O1 scene O1-03 taught the five-place 10.000 boundary even though canonical session allocation places the five-position model in O2. | O1 uses four positions only for 0–9.999. Teach the five-position 10.000 boundary in O2 only. | FIXED IN PROMPT v0.7.0; source map checked |
| AUD-G04-22 | O3-05/O3-06 used 4.905, 3.590, 4.509 and 3.950 from a regression fixture as if they were approved teaching examples. | Do not promote regression fixtures into teaching examples. O3 prompts now use only the source-backed comparison pairs 4.582/4.528 and 7.406/7.398; do not imply a four-number sorting exercise. | FIXED IN PROMPT v0.7.0; source raw-materials checked |
| AUD-G04-23 | Generic video and reference templates still required the operator to combine global style, negative prompt, scene action and technical details manually. | Every reference image and scene beat must have one standalone fenced prompt block containing style, action, camera, output, exclusions, exact overlay handoff and reference dependency. | PROMPT BLOCKS ADDED IN v0.7.0 |
| AUD-G04-24 | Storyboard beat windows are much longer than the provider's 10-second generation ceiling and could be mistaken for AI clip durations. | Generate short modular clips; storyboard windows are edit/narration windows. Fill remaining time with deterministic graphics or clean holds; never claim sync before measured audio. | RULE ACTIVE IN PROMPT v0.7.0 |
| AUD-G04-25 | Prompt text could be mistaken for approved reference assets or successful render evidence. | Separate `PROMPT_COMPLETE`, `REFERENCE_ASSET_NOT_YET_GENERATED_OR_APPROVED`, `AUDIO_SYNC_BLOCKED` and `RENDER_QA_NOT_TESTED`. | RULE ACTIVE IN PROMPT v0.7.0 |

### Updated G04-M01 audit result

| Area | Result | Evidence / limitation |
|---|---|---|
| Academic scope O1/O2 | PASS (source-text alignment) | O1 now uses four positions; O2 retains the five-position 10.000 boundary. |
| O3 example provenance | PASS (source-text alignment) | The regression-only four-number fixture is removed from the scene prompts. Two existing source-backed comparison pairs remain. |
| Standalone reference prompts | PROMPT COMPLETE | Ten independent prompts are present; the actual reference images have not yet been generated or visually approved. |
| Standalone scene prompts | PROMPT COMPLETE | Each storyboard beat has one independent 8-second clip prompt. This is not a complete 17-minute rendered video; edit holds/graphics and measured narration remain required. |
| Reference continuity | BLOCKED | No actual approved reference image files have been attached/inspected yet. |
| Narration/audio synchronization | BLOCKED | Exact approved narration and measured audio timecodes are still required. |
| Render QA | NOT TESTED | No actual generated reference image or scene clip was inspected in this audit. |

**Overall status:** `PROMPT_TEXT_QA_REVISED — REFERENCE_ASSETS_NOT_GENERATED — AUDIO_SYNC_BLOCKED — RENDER_QA_NOT_TESTED`. Do not label G04-M01 production-ready or media-accepted yet.
