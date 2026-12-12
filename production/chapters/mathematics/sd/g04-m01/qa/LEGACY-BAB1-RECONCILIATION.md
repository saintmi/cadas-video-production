# G04-M01 — Reconciliation of Legacy Bab 1 Package

**Audit date:** 12 December 2026  
**Decision:** Legacy package is preserved as history; it is not the active source of truth for G04-M01.  
**Source inventory:** [File-Level Migration Inventory](../../../../../migration/FILE-LEVEL-MIGRATION-INVENTORY.md).

## 1. Why the legacy package is not copied into the active source documents

The old Bab 1 package family `CADAS-MATH-G04-S1-C01` was a draft dated 6 December 2026. Its master plan and reconstruction treated the full textbook Bab 1 A–I as one chapter/package and proposed five separate HTML masters. The current G04 dossier has since been split into M01–M09 and uses one integrated student HTML experience.

The current `g04-m01/references.md` pins the official book crosswalk and explicitly assigns:
- A–D to G04-M01;
- E–F to G04-M02;
- G–H to G04-M03;
- I to G04-M04.

The current `g04-m01/raw-materials.md` limits M01 to whole numbers up to 10,000: reading/writing, place value, comparison/order, composition/decomposition, and estimation/reasonableness. It explicitly excludes arithmetic operations, factors, and multiples from M01. Therefore importing the old A–I content into M01 would reintroduce a known scope error.

## 2. Source-by-source disposition

| Legacy source | Finding | Disposition |
|---|---|---|
| `MASTER_MATERI_BAB1_KELAS4_SEMESTER1_v1.0.md` | Draft A–I master plan; five HTML master architecture is superseded | Archive only; current M01–M04 dossiers control scope |
| `REKONSTRUKSI_AKADEMIK_BAB1_v1.0.md` | Draft A–I reconstruction; includes operations/factors in one package | Archive only; do not merge into M01 |
| `MATRIKS_VALIDASI_AKADEMIK_BAB1_v0.1.md` | Draft crosswalk and open review gates; current references document has later source verification | Historical evidence only; any unique source citation must be rechecked against current references |
| `TUJUAN_PEMBELAJARAN_DAN_BLUEPRINT_EVIDENCE_BAB1_v0.1.md` | A–I objectives include content now assigned to M02–M04; draft, not approved | Archive only; map each useful objective to the correct M01–M04 dossier only after academic review |
| `CANONICAL_LESSON_DATA_BAB1_v0.1.0.json` and `CADAS-MATH-G04-S1-C01-H01.release.json` | Legacy machine data/release metadata, not current G04-M01 package schema | Archive only; do not feed into current generator without schema migration and validation |
| `CADAS_H01_CORE_LEARNING_PREVIEW_v0.1.0.html` | Historical preview; not evidence of a releasable student package | Archive only; do not publish |
| `QA_H01_HTML5_PREVIEW_v0.1.0.md` | Preview QA evidence only; does not prove current video/HTML, security, or academic gates | Historical evidence; not current PASS |
| `STORYBOARD_H01_PRODUKSI_ULANG_v1.0.md`, `VIDEO01_STORYBOARD_DAN_NASKAH_v1.0.md`, `VIDEO01_STORYBOARD_DAN_NASKAH_v1.1.md` | Historical storyboard/script iterations; no verified final MP4/audio checksum in this package | Archive only; do not treat as final script |
| `PAKET_HANDOFF_TIM_MATERIAL_PRODUCTION_BAB1_v0.1.md`, `SOP_PRODUKSI_QA_DAN_HANDOFF_BAB1_v1.0.md` | Old handoff/SOP duplicates current global workflow and QA standards | Archive only; use current Production Workflow and Video Factory QA |

## 3. Current authoritative G04-M01 documents

- `references.md` — current source pin, official curriculum/textbook crosswalk, scope, and verification status.
- `raw-materials.md` — current M01 academic content and methods; still marked draft/not academic lock.
- `thematic-concept.md` — current Numeria learning design and session/video structure.
- `chapter.json` — metadata only.
- `outputs/production/PRODUCTION-PACKAGE.md` — explicitly HOLD; it is not authorized for final production.
- [G04 shared program records](../../g04-shared/README.md) — 48-session allocation and teacher/student delivery maps.
- [Academic Content Standard](../../../../../../production/standards/ACADEMIC-CONTENT-STANDARD.md) and [Production Workflow](../../../../../../production/standards/PRODUCTION-WORKFLOW.md).

## 4. Required next work before M01 production

1. Complete item-level academic audit and approval for M01; do not infer approval from the current crosswalk.
2. Reconcile objectives/evidence from the old A–I blueprint only where they map to M01 A–D; route E–I to M02–M04 if still valid.
3. Update the production package only after academic lock and current session map alignment.
4. Generate the integrated HTML/video experience from the current raw/theme source, not the legacy five-master design.
5. Validate final video/audio/HTML against the current Video Factory QA standard and preserve exact hashes.

**Conclusion:** No legacy Bab 1 source is promoted to active M01 authority. This is a deliberate scope and version decision, not a loss of source material. The original files remain available in the chapter-local [legacy archive](../archive/legacy-source/README.md) and are enumerated in the file-level inventory.
