# REFERENCES — G04-M01

## Identitas dan batas
- Judul akademik: Bilangan cacah sampai 10.000.
- Jalur: Matematika Reguler · Kelas 4 SD · Fase B.
- Mapping pengendali: membaca/menulis, nilai tempat, membandingkan/mengurutkan, komposisi/dekomposisi, estimasi dan kewajaran.
- Status: mapping dipin; crosswalk buku resmi Bab 1 A–I telah diverifikasi pada TOC/PDF dan dipartisi CADAS: A–D ke M01, E–F ke M02, G–H ke M03, I ke M04. Audit item-level masih pending.

## Sumber CADAS yang dipin
- Repository: [saintmi/cadas-cara-cerdas](https://github.com/saintmi/cadas-cara-cerdas)
- Commit: `cfd5aedd94476c491748a7e391342fe54757540e`
- Mapping: [MATERIAL-MAPPING-KELAS-4.md](https://github.com/saintmi/cadas-cara-cerdas/blob/cfd5aedd94476c491748a7e391342fe54757540e/docs/materi/reguler/matematika/SD/Kelas%204/MATERIAL-MAPPING-KELAS-4.md)
- Spesifikasi: `docs/materi/reguler/matematika/SD/Kelas 4/Semester 1/Bab 1 - Misi Kurir Angka/00-Academic-Spec/`
  - `MASTER_MATERI_BAB1_KELAS4_SEMESTER1_v1.0.md`
  - `MATRIKS_VALIDASI_AKADEMIK_BAB1_v0.1.md`
  - `TUJUAN_PEMBELAJARAN_DAN_BLUEPRINT_EVIDENCE_BAB1_v0.1.md`
  - `REKONSTRUKSI_AKADEMIK_BAB1_v1.0.md`
  - `CANONICAL_LESSON_DATA_BAB1_v0.1.0.json`

## Referensi akademik primer yang tercatat dalam sumber
1. Hobri dkk. (2022), *Matematika untuk SD/MI Kelas IV*, Pusat Perbukuan, Bab 1, bagian A–I. PDF resmi: https://repositori.kemendikdasmen.go.id/35863/1/Matematika-BS-KLS-IV.pdf
2. Pusat Kurikulum dan Pembelajaran (2025), *Panduan Mata Pelajaran Matematika Fase A–F dan Fase F Tingkat Lanjut*, revisi 3, bagian Fase B. PDF resmi: https://repositori.kemendikdasmen.go.id/33608/1/5.%20Final%20Panduan%20Mata%20Pelajaran%20Matematika_12_09_2025_Revisi%203.pdf

## Crosswalk dan batas interpretasi
Buku siswa Bab 1 memuat A–I, sedangkan mapping CADAS memisahkan G04-M01 sampai G04-M04. Dossier G04-M01 ini mengembangkan cakupan bilangan A–D; operasi dan faktor/kelipatan tidak boleh diduplikasi di bab ini. Review akademik harus memastikan halaman/aktivitas buku yang mendukung batas operasional tersebut. Dokumen master dan rekonstruksi sumber berstatus DRAFT, bukan academic lock.

## Status verifikasi sumber halaman
Crosswalk halaman cetak buku resmi telah diperiksa ulang pada 2026-12-12 melalui daftar isi dan judul bagian pada PDF resmi: A–D pp. 4–27; E–F pp. 28–38; G–H pp. 39–47; I mulai p. 48. Rentang ini memverifikasi lokasi bagian, bukan persetujuan setiap definisi, contoh, soal, kunci, atau aktivitas CADAS. Item-level verification dan pemetaan setiap aktivitas tetap wajib sebelum academic lock.

## Guardrail
- Jangan menambah kompetensi di luar mapping.
- Nol pada posisi tengah/akhir wajib diuji.
- Bentuk dekomposisi ekuivalen yang benar harus dipertimbangkan.
- Shortcut hanya kandidat sampai bukti, efisiensi, edge cases, dan persetujuan reviewer tersedia.
- Reguler bukan TKA.
- Jika sumber berubah, catat commit baru dan tandai output terdampak NEEDS_REVALIDATION.


## Official curriculum and textbook crosswalk — verified 2026-12-12

### Current curriculum authority
- **Panduan Mata Pelajaran Matematika Fase A–F**, Badan Standar, Kurikulum, dan Asesmen Pendidikan, Kemendikdasmen, 2025. Official PDF: https://repositori.kemendikdasmen.go.id/33608/1/5.%20Final%20Panduan%20Mata%20Pelajaran%20Matematika_12_09_2025_Revisi%203.pdf
- Fase B CP is in printed p. 13. The essential-material elaboration for Fase B is in printed pp. 58 onward. Use CP as the binding phase boundary; document any discrepancy with elaboration rather than silently broadening the chapter.

### Official Grade 4 student textbook
- **Matematika untuk SD/MI Kelas IV**, Hobri dkk., Pusat Perbukuan, 2022, ISBN 978-602-244-908-9. Official repository record: https://repositori.kemendikdasmen.go.id/35863/ . PDF: https://repositori.kemendikdasmen.go.id/35863/1/Matematika-BS-KLS-IV.pdf
- The official table of contents confirms six book chapters and printed page ranges. CADAS has nine operational chapters; the mapping below is a deliberate instructional partition/integration, not a claim that the official book has nine chapters.

**CADAS crosswalk:** Buku Siswa Bab 1, bagian A–D, printed pp. 4–27: membaca/menulis; nilai tempat; membandingkan/mengurutkan; komposisi/dekomposisi. Bab 1 bagian E–I is deliberately allocated to M02–M04, not M01.

### Verification status and guardrails
- Section headings and printed page ranges above were checked against the official PDF table of contents and relevant section headings on 2026-12-12.
- This confirms the source crosswalk, not yet every individual definition, worked example, assessment item or answer key in this dossier. Those still require item-level academic backtest.
- Do not cite an official page as support for a concept outside the stated section. If an item is an original CADAS transfer task, label it as CADAS-authored and map it to the relevant CP/section rather than implying it is copied from the book.
- CADAS mapping remains pinned at `saintmi/cadas-cara-cerdas@cfd5aedd94476c491748a7e391342fe54757540e`. The 2025 Fase B guide is the curriculum scope authority; the 2022 book is a learning-resource/crosswalk source.

## Audit status — current

**Internal arithmetic/logic spot-check: PARTIAL PASS — 2026-12-12.** Kasus contoh yang ditelusuri tidak menunjukkan kesalahan hitung; ini bukan audit item-level penuh. Matriks `NEEDS_TEST` pada raw materials tetap terbuka sampai seluruh kasus batas, item, kunci, dan miskonsepsi diuji satu per satu. Academic lock, traceability semua item ke sumber, workload/pilot siswa, dan persetujuan akademik masih PENDING. Tidak ada shortcut khusus yang disetujui.

**Release gate:** internal pass is not external academic approval. Do not mark final production approved until the external audit and required human/owner approvals are recorded.

## Page-level source evidence — G04-M01 pilot verification (2026-12-14)

The official Grade 4 student book was checked directly against the cited section headings and instructional examples. This verifies the source anchors below; it does **not** certify every CADAS-authored item, answer key, visual, or teaching script.

| CADAS learning claim | Official source anchor | Disposition |
|---|---|---|
| Read/write whole numbers through 10,000; read zeros as place holders | *Matematika untuk SD/MI Kelas IV* (Hobri et al., 2022), Chapter 1 section A, printed pp. 4–11; examples include 3.286, 7.003 and 6.570 | VERIFIED as source anchor |
| Place value (thousands, hundreds, tens, ones) and value of a digit | Same book, Chapter 1 section B, printed pp. 12–15; printed p. 14 explicitly works through 2.150 | VERIFIED as source anchor |
| Compare/order four-digit numbers by checking place values from left to right | Same book, Chapter 1 section C, printed pp. 16–23; examples compare 4.352/4.365 and 4.352/4.355 | VERIFIED as source anchor |
| Compose/decompose numbers by place value | Same book, Chapter 1 section D, printed pp. 24–27; examples include 6.348 and 6.849 | VERIFIED as source anchor |
| Estimate and judge reasonableness | 2025 *Panduan Mata Pelajaran Matematika Fase A–F*, Fase B essential-material elaboration, printed p. 58; number-sense examples explicitly include estimation | VERIFIED as curriculum/pedagogical anchor; CADAS examples are original |
| Round 4.860 to the nearest hundred | CADAS-authored application of the Fase B estimation/number-sense objective; no matching rounding lesson was identified in book Chapter 1 sections A–D | CADAS-authored; keep as an application, not a textbook quotation |

### Source authority and boundary

- The binding Fase B CP is in the 2025 Mathematics guide, printed p. 13. It includes number sense through 10,000, reading/writing/comparing/ordering, place value, composition and decomposition.
- The 2025 guide's printed p. 58 elaborates estimation and reasonable estimates as part of Fase B number sense. Use this for the estimation objective; do not attribute the CADAS rounding example to the student book.
- The 2022 student book is a learning-resource crosswalk. Its Chapter 1 A–D sections support the four-digit number content above. The book's later E–I sections are allocated to other CADAS chapter dossiers and must not be duplicated in M01.
- The official PDF's table of contents and the relevant section text were inspected directly on 2026-12-14. Official source: https://repositori.kemendikdasmen.go.id/35863/1/Matematika-BS-KLS-IV.pdf . Official 2025 guide: https://repositori.kemendikdasmen.go.id/33608/1/5.%20Final%20Panduan%20Mata%20Pelajaran%20Matematika_12_09_2025_Revisi%203.pdf .

**Disposition:** source-anchor verification PARTIAL PASS for G04-M01. Remaining: trace each student-facing claim, worked example, independent/transfer item, key, hint and feedback to a source anchor or explicitly mark it CADAS-authored; then qualified academic review and owner approval. Do not change academicReview, externalAudit, ownerReview or productionStatus from their current HOLD/PENDING values.

## Inspected official source excerpts — claim-level evidence (2026-12-14)

The official PDFs below were opened and the cited printed pages inspected directly. These short excerpts anchor the relevant concepts; they do not imply that CADAS-authored exercises or answer keys are copied from the books.

### Hobri dkk. (2022), *Matematika untuk SD/MI Kelas IV*

Official PDF: https://repositori.kemendikdasmen.go.id/35863/1/Matematika-BS-KLS-IV.pdf

| M01 claim | Printed page | Short source excerpt / inspected evidence | Disposition |
|---|---:|---|---|
| Read/write numbers; zeros preserve place | 6 | “Jika menemukan angka nol, maka tidak perlu dibaca.” The section demonstrates 3.286, 7.003 and 6.570. | VERIFIED source concept |
| Compare numbers from highest place | 18 | The worked example compares 8.750 and 7.500 by checking thousands first. | VERIFIED source concept |
| Decompose by place value | 26 | “6.849 = 6.000 + 800 + 40 + 9.” | VERIFIED source example |

The book's printed contents place sections A–D on pp. 4–27. Sections E–I begin at pp. 28, 34, 39, 44 and 48 respectively; they are outside M01 and remain mapped to later CADAS chapters. These page boundaries were checked against the PDF contents and section headings.

### Pusat Kurikulum dan Pembelajaran (2025), *Panduan Mata Pelajaran Matematika Fase A–F dan Fase F Tingkat Lanjut*, Revisi 3

Official PDF: https://repositori.kemendikdasmen.go.id/33608/1/5.%20Final%20Panduan%20Mata%20Pelajaran%20Matematika_12_09_2025_Revisi%203.pdf

| M01 claim | Printed page | Inspected evidence | Disposition |
|---|---:|---|---|
| Fase B number sense through 10,000, reading/writing/comparing/ordering, place value, composition/decomposition | 58 | The Fase B section explicitly names these concepts and the decimal place-value structure. | VERIFIED curriculum scope anchor |
| Estimation and reasonableness | 58 | The guide explicitly describes estimating results by rounding to the nearest thousand and using number sense. | VERIFIED curriculum/pedagogical anchor; CADAS rounding examples remain CADAS-authored |
| Binding Fase B Capaian Pembelajaran | 13 | Use the CP statement as the binding phase boundary; page 58 is elaboration, not a replacement for CP. | CURRICULUM AUTHORITY |

**Verification boundary:** this evidence closes the missing-source-content input gap for the concepts above. It does not close item-level traceability for every draft task, independent qualified review, owner approval, or the M01 workload pilot. Those remain separate gates.



## Direct verbatim excerpts for the two previously pointer-only claims — 2026-12-14

The following short quotations were checked against the official PDFs. Printed page numbering is the page number shown in each publication, not the zero-based PDF viewer index.

### Fase B Capaian Pembelajaran — 2025 guide, printed page 13

Official source: [Panduan Mata Pelajaran Matematika Fase A–F dan Fase F Tingkat Lanjut, Revisi 3](https://repositori.kemendikdasmen.go.id/33608/1/5.%20Final%20Panduan%20Mata%20Pelajaran%20Matematika_12_09_2025_Revisi%203.pdf).

> “Memiliki pemahaman dan intuisi bilangan (number sense) pada bilangan cacah sampai 10.000”

The same CP paragraph explicitly includes reading, writing, comparing and ordering numbers; determining and using place value; and composing/decomposing whole numbers through 10,000. This CP statement is the binding Fase B boundary. The wording above is a short excerpt, not a substitute for the complete CP.

### Place-value example — Hobri dkk. (2022), printed page 14

Official source: [Matematika untuk SD/MI Kelas IV](https://repositori.kemendikdasmen.go.id/35863/1/Matematika-BS-KLS-IV.pdf).

> “2.150 dibaca: dua ribu seratus lima puluh”

> “Angka 5 menempati nilai tempat ‘puluhan’”

> “Angka 0 menempati nilai tempat ‘satuan’”

This directly supports the M01 example that digit 5 in 2.150 has place value tens and the zero occupies the ones place. The page was visually inspected in the official PDF on 2026-12-14. These excerpts close the prior pointer-only evidence gap for this specific claim; they do not replace item-level review of all CADAS-authored questions, keys, hints or feedback.


## Explicit boundary interpretation — inclusive 10,000 (owner decision, 2026-12-16)

The mapped scope “bilangan cacah sampai 10.000” is inclusive. Numbers 0–9.999 use up to four decimal place positions (ribuan, ratusan, puluhan, satuan); the endpoint 10.000 uses a fifth position, puluh ribuan, with zero in the other four positions. Do not describe 10.000 as a four-digit number. The owner confirmed this interpretation on 2026-12-16. This implementation note preserves the existing Fase B scope and does not claim that every textbook example in Chapter 1 A–D explicitly teaches the endpoint; the endpoint explanation is a CADAS-authored clarification aligned to the curriculum scope.


## Explicit boundary interpretation — inclusive 10,000 (owner decision, 2026-12-16)

The mapped scope “bilangan cacah sampai 10.000” is inclusive. Numbers 0–9.999 use up to four decimal place positions (ribuan, ratusan, puluhan, satuan); the endpoint 10.000 uses a fifth position, puluh ribuan, with zero in the other four positions. Do not describe 10.000 as a four-digit number. The owner confirmed this interpretation on 2026-12-16. This implementation note preserves the existing Fase B scope and does not claim that every textbook example in Chapter 1 A–D explicitly teaches the endpoint; the endpoint explanation is a CADAS-authored clarification aligned to the curriculum scope.
