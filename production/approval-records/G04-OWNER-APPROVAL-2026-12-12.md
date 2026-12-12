# G04 Owner Review & Production Authorization

- **Decision date:** 2026-12-12
- **Owner / academic reviewer:** Application owner and teacher (approval recorded from explicit instruction in ChatGPT conversation).
- **Scope approved:** G04-M01 through G04-M09, Matematika Reguler Kelas 4 SD.
- **Reviewed documents:** all nine `raw-materials.md` and all nine `thematic-concept.md` files.
- **Decision:** APPROVED_FOR_PRODUCTION.
- **Decision scope:** authorize preparation and production work for student HTML, storyboards, narration scripts, Canva scene assets, subtitles, and draft video renders based on the reviewed dossier revisions.
- **Not authorized by this record:** public student release, YouTube upload/publication/scheduling, production database migration, or claiming all final artifacts have passed QA.
- **Source caveat:** this owner approval records the user's review of G04 dossier content and thematic concepts. It does not retroactively establish that every page citation in the two external primary PDFs has been independently verified by the auditor. Any unresolved source-page references remain subject to the owner's source check; do not fabricate citations.
- **Assessment caveat:** Cara Cepat methods remain in their dossier-declared state (candidate or NO_VALID_SHORTCUT). Owner approval for production does not claim empirical effectiveness or promote a candidate method to APPROVED.

## Chapter scope

| Chapter | Academic title | Owner review |
|---|---|---|
| G04-M01 | Bilangan cacah sampai 10.000 | APPROVED_FOR_PRODUCTION |
| G04-M02 | Penjumlahan dan pengurangan sampai 1.000 | APPROVED_FOR_PRODUCTION |
| G04-M03 | Perkalian dan pembagian sampai 100 | APPROVED_FOR_PRODUCTION |
| G04-M04 | Faktor, kelipatan, pola bilangan | APPROVED_FOR_PRODUCTION |
| G04-M05 | Pecahan awal, desimal, persen | APPROVED_FOR_PRODUCTION |
| G04-M06 | Pengukuran baku dan estimasi | APPROVED_FOR_PRODUCTION |
| G04-M07 | Geometri datar dan ruang awal | APPROVED_FOR_PRODUCTION |
| G04-M08 | Data dan representasi | APPROVED_FOR_PRODUCTION |
| G04-M09 | Pemecahan masalah terpadu | APPROVED_FOR_PRODUCTION |

## Production gates after this decision

1. Freeze each chapter source revision and compute a manifest/source hash.
2. Build student-facing HTML separately from teacher-only answer keys/rubrics.
3. Produce storyboard, narration, visual asset/page map, captions and timing.
4. Generate narration through CADAS Audio (Gemini Charon per product reference) and retain WAV plus metadata/checksum.
5. Ingest actual Canva exports as immutable page assets; verify every mathematical visual against the raw material.
6. Render draft MP4s; run decode/probe, audio and visual QA, subtitle/accessibility checks, and checkpoint timing tests.
7. Record production review separately from academic owner review.
8. Only after explicit release authorization, publish HTML/video to CADAS and upload/schedule YouTube.

No step may claim completion without the actual artifact and its verification evidence.
