# REFERENCES — G04-M03

## Identitas
- Judul akademik: Perkalian dan pembagian sampai 100.
- Jalur: Matematika Reguler · Kelas 4 SD · Fase B.
- Mapping pengendali: array, kelompok sama banyak, penjumlahan berulang, pembagian partitif/quotitif, hubungan kali-bagi, sisa.
- Status: SOURCE CROSSWALK VERIFIED — Buku Siswa Bab 1 G–H (pp. 39–47) dan CP Fase B 2025 telah dipetakan; ada perbedaan redaksi batas 100 vs 1.000 pada uraian materi esensial 2025; keputusan sementara tetap 100; audit item-level pending.

## Sumber CADAS
- Repository: [saintmi/cadas-cara-cerdas](https://github.com/saintmi/cadas-cara-cerdas)
- Commit: `cfd5aedd94476c491748a7e391342fe54757540e`
- Mapping: [MATERIAL-MAPPING-KELAS-4.md](https://github.com/saintmi/cadas-cara-cerdas/blob/cfd5aedd94476c491748a7e391342fe54757540e/docs/materi/reguler/matematika/SD/Kelas%204/MATERIAL-MAPPING-KELAS-4.md)

## Catatan penelusuran sumber
Pada commit tersebut ditemukan paket akademik rinci *Bab 1 — Bilangan Cacah sampai 10.000* dengan bagian A–I, tetapi tidak ditemukan dokumen bab terpisah yang khusus menguraikan G04-M03. Kompetensi G04-M03 berasal dari mapping CADAS. Contoh dan uraian operasional di `raw-materials.md` adalah draft pedagogis/matematis, bukan kutipan atau canonical chapter source.

## Referensi primer yang tercantum dalam paket Bab 1
1. Hobri dkk. (2022), *Matematika untuk SD/MI Kelas IV*, Pusat Perbukuan, Bab 1. PDF resmi: https://repositori.kemendikdasmen.go.id/35863/1/Matematika-BS-KLS-IV.pdf
2. Pusat Kurikulum dan Pembelajaran (2025), *Panduan Mata Pelajaran Matematika Fase A–F*, revisi 3, Fase B. PDF resmi: https://repositori.kemendikdasmen.go.id/33608/1/5.%20Final%20Panduan%20Mata%20Pelajaran%20Matematika_12_09_2025_Revisi%203.pdf

## Guardrail
- Array dan benda konkret/gambar mendahului simbol abstrak.
- Bedakan membagi rata (partitif) dari menentukan banyak kelompok (quotitif).
- Sisa harus ditafsirkan menurut konteks.
- Jangan menyamakan permainan dengan mastery.
- Jangan mengklaim shortcut sebelum ada bukti domain, kebenaran, efisiensi, kasus batas, dan approval.
- Reguler bukan TKA; perubahan sumber memicu NEEDS_REVALIDATION.


## Official curriculum and textbook crosswalk — verified 2026-12-12

### Current curriculum authority
- **Panduan Mata Pelajaran Matematika Fase A–F**, Badan Standar, Kurikulum, dan Asesmen Pendidikan, Kemendikdasmen, 2025. Official PDF: https://repositori.kemendikdasmen.go.id/33608/1/5.%20Final%20Panduan%20Mata%20Pelajaran%20Matematika_12_09_2025_Revisi%203.pdf
- Fase B CP is in printed p. 13. The essential-material elaboration for Fase B is in printed pp. 58 onward. Use CP as the binding phase boundary; document any discrepancy with elaboration rather than silently broadening the chapter.

### Official Grade 4 student textbook
- **Matematika untuk SD/MI Kelas IV**, Hobri dkk., Pusat Perbukuan, 2022, ISBN 978-602-244-908-9. Official repository record: https://repositori.kemendikdasmen.go.id/35863/ . PDF: https://repositori.kemendikdasmen.go.id/35863/1/Matematika-BS-KLS-IV.pdf
- The official table of contents confirms six book chapters and printed page ranges. CADAS has nine operational chapters; the mapping below is a deliberate instructional partition/integration, not a claim that the official book has nine chapters.

**CADAS crosswalk:** Buku Siswa Bab 1, bagian G–H, printed pp. 39–47: perkalian dan pembagian bilangan cacah sampai 100. Maintain the CP/textbook boundary of 100. The 2025 guide's CP section (printed p. 13) says up to 100, while its essential-material elaboration (printed p. 58) contains wording up to 1,000; do not widen CADAS M03 until this source discrepancy is resolved by academic authority.

### Verification status and guardrails
- Section headings and printed page ranges above were checked against the official PDF table of contents and relevant section headings on 2026-12-12.
- This confirms the source crosswalk, not yet every individual definition, worked example, assessment item or answer key in this dossier. Those still require item-level academic backtest.
- Do not cite an official page as support for a concept outside the stated section. If an item is an original CADAS transfer task, label it as CADAS-authored and map it to the relevant CP/section rather than implying it is copied from the book.
- CADAS mapping remains pinned at `saintmi/cadas-cara-cerdas@cfd5aedd94476c491748a7e391342fe54757540e`. The 2025 Fase B guide is the curriculum scope authority; the 2022 book is a learning-resource/crosswalk source.

## Audit status — current

**Batch 1 (M01–M03): NOT PASS / HOLD.** Crosswalk: textbook Chapter 1 sections G–H, printed pp. 39–47. Keep multiplication/division within 100 and preserve arrays, equal groups, partitive/quotitive division, inverse relationship and remainder interpretation. The 2025 Fase B CP vs elaboration discrepancy remains a scope decision; do not widen beyond the approved boundary without academic review.

Instructional rule: M03 uses two cycles with distinct O1/O2/O3 sessions and manual clinics. Check each online session has a unique worked example, immediate different HTML task, staged hints, explanatory feedback and transfer. Video segment plan is not a produced asset.
