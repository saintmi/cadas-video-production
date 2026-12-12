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

**Batch 1 (M01–M03): NOT PASS / HOLD.** Official chapter-level source crosswalk is recorded. The place-value proof has been corrected; comparing left to right is classified as the standard place-value procedure, not a separate Cara Cepat. Remaining work: exact item-to-source traceability, complete numeric/key audit, learner timing and human academic review. M02's multi-step/context content and M03's partitive/quotitive division, remainders and scope must be checked item by item.

Instructional rule: each online cycle contains O1 Explain, O2 Guided Practice, O3 Apply & Reason, plus a manual clinic. Video/HTML examples, item IDs and evidence must match the canonical delivery map. The cycle's video segments are planned 6/5/6 minutes; planned duration is not a produced asset or validated workload.
