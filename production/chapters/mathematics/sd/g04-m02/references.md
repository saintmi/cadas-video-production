# REFERENCES — G04-M02

## Identitas
- Judul akademik: Penjumlahan dan pengurangan sampai 1.000.
- Jalur: Matematika Reguler · Kelas 4 SD · Fase B.
- Mapping pengendali: makna operasi, strategi mental, algoritma, regrouping, estimasi, soal cerita satu dan dua langkah.
- Status: SOURCE CROSSWALK VERIFIED — Buku Siswa Bab 1 E–F (pp. 28–38) dan CP Fase B 2025 telah dipetakan; spesifikasi CADAS terpisah tidak ditemukan pada commit mapping yang dipin; audit item-level pending.

## Sumber CADAS
- Repository: [saintmi/cadas-cara-cerdas](https://github.com/saintmi/cadas-cara-cerdas)
- Commit: `cfd5aedd94476c491748a7e391342fe54757540e`
- Mapping: [MATERIAL-MAPPING-KELAS-4.md](https://github.com/saintmi/cadas-cara-cerdas/blob/cfd5aedd94476c491748a7e391342fe54757540e/docs/materi/reguler/matematika/SD/Kelas%204/MATERIAL-MAPPING-KELAS-4.md)

## Catatan penelusuran sumber
Pada commit tersebut ditemukan satu paket akademik rinci untuk *Bab 1 — Bilangan Cacah sampai 10.000* dengan bagian A–I. Tidak ditemukan folder/dokumen bab terpisah bernama Bab 2 atau paket akademik khusus penjumlahan-pengurangan. Mapping CADAS menempatkan kompetensi penjumlahan/pengurangan dalam G04-M02. Maka contoh dan uraian operasional dalam `raw-materials.md` adalah draft yang disusun dari cakupan mapping dan prinsip matematika, bukan kutipan spesifikasi bab terpisah.

## Referensi primer yang tercantum dalam paket Bab 1
1. Hobri dkk. (2022), *Matematika untuk SD/MI Kelas IV*, Pusat Perbukuan, Bab 1. PDF resmi: https://repositori.kemendikdasmen.go.id/35863/1/Matematika-BS-KLS-IV.pdf
2. Pusat Kurikulum dan Pembelajaran (2025), *Panduan Mata Pelajaran Matematika Fase A–F*, revisi 3, Fase B. PDF resmi: https://repositori.kemendikdasmen.go.id/33608/1/5.%20Final%20Panduan%20Mata%20Pelajaran%20Matematika_12_09_2025_Revisi%203.pdf

## Guardrail
- Jangan menyebut draft sebagai kutipan buku atau canonical source.
- Regrouping harus dijelaskan sebagai pertukaran nilai tempat.
- Kompensasi harus mempertahankan kesetaraan dan tanda koreksi.
- Soal cerita tidak boleh diselesaikan hanya dari kata kunci.
- Cara Cepat tetap CANDIDATE sampai pengujian dan approval.
- Reguler bukan TKA; jangan memperluas cakupan tanpa mapping.
- Perubahan sumber memicu NEEDS_REVALIDATION pada output terkait.


## Official curriculum and textbook crosswalk — verified 2026-12-12

### Current curriculum authority
- **Panduan Mata Pelajaran Matematika Fase A–F**, Badan Standar, Kurikulum, dan Asesmen Pendidikan, Kemendikdasmen, 2025. Official PDF: https://repositori.kemendikdasmen.go.id/33608/1/5.%20Final%20Panduan%20Mata%20Pelajaran%20Matematika_12_09_2025_Revisi%203.pdf
- Fase B CP is in printed p. 13. The essential-material elaboration for Fase B is in printed pp. 58 onward. Use CP as the binding phase boundary; document any discrepancy with elaboration rather than silently broadening the chapter.

### Official Grade 4 student textbook
- **Matematika untuk SD/MI Kelas IV**, Hobri dkk., Pusat Perbukuan, 2022, ISBN 978-602-244-908-9. Official repository record: https://repositori.kemendikdasmen.go.id/35863/ . PDF: https://repositori.kemendikdasmen.go.id/35863/1/Matematika-BS-KLS-IV.pdf
- The official table of contents confirms six book chapters and printed page ranges. CADAS has nine operational chapters; the mapping below is a deliberate instructional partition/integration, not a claim that the official book has nine chapters.

**CADAS crosswalk:** Buku Siswa Bab 1, bagian E–F, printed pp. 28–38: penjumlahan dan pengurangan bilangan cacah sampai 1.000. Bab 1 is partitioned across M01–M04 in the CADAS sequence.

### Verification status and guardrails
- Section headings and printed page ranges above were checked against the official PDF table of contents and relevant section headings on 2026-12-12.
- This confirms the source crosswalk, not yet every individual definition, worked example, assessment item or answer key in this dossier. Those still require item-level academic backtest.
- Do not cite an official page as support for a concept outside the stated section. If an item is an original CADAS transfer task, label it as CADAS-authored and map it to the relevant CP/section rather than implying it is copied from the book.
- CADAS mapping remains pinned at `saintmi/cadas-cara-cerdas@cfd5aedd94476c491748a7e391342fe54757540e`. The 2025 Fase B guide is the curriculum scope authority; the 2022 book is a learning-resource/crosswalk source.

## Audit status — current

**Internal content audit: PASS — 2026-12-12.** INTERNAL PASS. Penjumlahan/pengurangan, regrouping lintas nol, kompensasi dengan koreksi tanda, soal multi-langkah, dan transfer telah diperiksa; contoh 199+36=235, 503−198=305, 602−298=304, 701−398=303, 425+138−267=296 konsisten. Kompensasi tetap CANDIDATE_NOT_APPROVED. EXTERNAL REVIEW REQUIRED: verifikasi sumber rinci karena mapping CADAS tidak memiliki spesifikasi bab terpisah; workload/pilot belum dilakukan.

**Release gate:** internal pass is not external academic approval. Do not mark final production approved until the external audit and required human/owner approvals are recorded.