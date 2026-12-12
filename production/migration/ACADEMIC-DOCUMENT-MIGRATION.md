# CADAS Academic Documentation Migration Register

**Effective date:** 12 December 2026  
**Destination / sole source of truth:** `saintmi/cadas-video-production/production/`  
**Policy:** academic and production documents are maintained only in this repository. Application implementation documentation remains in `saintmi/cadas-cara-cerdas/docs/aplikasi/` because it describes application code, not curriculum or lesson content.

## 1. Authority and conflict resolution

When two documents overlap, select the newest **substantive and most specific** source, using this order:

1. Latest approved chapter dossier (`references.md`, `raw-materials.md`, `thematic-concept.md`) for chapter-level content.
2. Latest approved curriculum/mapping source for cross-chapter scope.
3. Latest universal standard for format and workflow only.
4. Older drafts and implementation-era guides are historical evidence; they must not override a newer chapter decision.

A newer timestamp alone does not make a document academically approved. Compare content, review status, source pins, and recorded decisions. Where two statements conflict and approval is unresolved, mark the issue `CONFLICT — REVIEW REQUIRED`; do not silently merge incompatible requirements.

## 2. Canonical target layout

```text
production/
  README.md                         # one entry point
  standards/                        # cross-subject production standards
  curriculum/                       # cross-chapter curriculum, calendar, mappings
  chapters/<subject>/<level>/<id>/  # one dossier per chapter
    README.md
    chapter.json
    references.md
    raw-materials.md
    thematic-concept.md
    outputs/                        # video, HTML, script, audio, captions, assets
    qa/                             # evidence, backtests, audit and release checks
    versions/                       # change history only when needed
  theme-library/                    # reusable narrative patterns, not chapter content
  audio/                             # voice/audio technical and production contract
  migration/                         # one-time migration register and legacy map
```

## 3. Repository boundary

- `cadas-video-production/production/`: sole home of curriculum, academic source material, thematic design, production assets, QA evidence, audio/video/HTML lesson deliverables, academic approvals and chapter release records.
- `cadas-cara-cerdas/`: application code, runtime/API/database/security/deployment documentation only. It may link to canonical academic documents but must not retain editable copies.
- `cadas-voice-studio/`: legacy rollback source while its application code migration is completed. It is not an academic or production-document source of truth.

## 4. Source-to-destination register

| Source in `cadas-cara-cerdas/docs/` | Canonical destination in this repository | Decision |
|---|---|---|
| `materi/KALENDER_AKADEMIK_CADAS_2026-2027_BASELINE.md` | `production/curriculum/calendar/2026-2027-baseline.md` | Migrate as cross-program calendar baseline; update only against authoritative annual calendars. |
| `materi/reguler/matematika/AUDIT-URUTAN-MATEMATIKA-KELAS-4-9.md` | `production/curriculum/mathematics/regular/grade-4-9-sequence-audit.md` | Migrate as cross-chapter audit; retain phase-vs-grade caveat. |
| `materi/reguler/matematika/CHAPTER-SESSION-PLANNING-MATEMATIKA-KELAS-4-9.md` | `production/curriculum/mathematics/regular/grade-4-9-session-planning.md` | Migrate as cross-chapter planning baseline; chapter-specific newer session maps take precedence. |
| `materi/reguler/matematika/PANDUAN_PENGEMBANGAN_MATERI_MATEMATIKA.md` | `production/standards/subject/mathematics-content-development.md` | Treat as historical discussion draft; reconcile against the current academic pipeline and chapter dossiers before adopting any rule. |
| `materi/reguler/matematika/SD/Kelas 4/MATERIAL-MAPPING-KELAS-4.md` | `production/curriculum/mathematics/regular/sd/grade-4-mapping.md` | Migrate as mapping baseline; chapter dossiers and newer owner decisions supersede conflicting details. |
| `materi/reguler/matematika/SD/Kelas 5/MATERIAL-MAPPING-KELAS-5.md` | `production/curriculum/mathematics/regular/sd/grade-5-mapping.md` | Migrate as mapping baseline. |
| `materi/reguler/matematika/SD/Kelas 6/MATERIAL-MAPPING-KELAS-6-REGULER.md` | `production/curriculum/mathematics/regular/sd/grade-6-mapping.md` | Migrate as regular mapping; do not merge with TKA. |
| `materi/reguler/matematika/SMP/Kelas 7/MATERIAL-MAPPING-KELAS-7.md` | `production/curriculum/mathematics/regular/smp/grade-7-mapping.md` | Migrate as regular mapping. |
| `materi/reguler/matematika/SMP/Kelas 8/MATERIAL-MAPPING-KELAS-8.md` | `production/curriculum/mathematics/regular/smp/grade-8-mapping.md` | Migrate as regular mapping. |
| `materi/reguler/matematika/SMP/Kelas 9/MATERIAL-MAPPING-KELAS-9-REGULER.md` | `production/curriculum/mathematics/regular/smp/grade-9-mapping.md` | Migrate as regular mapping; do not merge with TKA. |
| `materi/TKA/matematika/SD/Kelas 6/MATERIAL-MAPPING-TKA-MATEMATIKA-KELAS-6.md` | `production/curriculum/mathematics/tka/sd/grade-6-mapping.md` | Migrate as separate TKA mapping. |
| `materi/TKA/matematika/SMP/Kelas 9/MATERIAL-MAPPING-TKA-MATEMATIKA-KELAS-9.md` | `production/curriculum/mathematics/tka/smp/grade-9-mapping.md` | Migrate as separate TKA mapping. |
| `materi/TKA/bindo/SD/Kelas 6/MATERIAL-MAPPING-TKA-BAHASA-INDONESIA-KELAS-6.md` | `production/curriculum/bahasa-indonesia/tka/sd/grade-6-mapping.md` | Migrate as separate TKA mapping. |
| `materi/TKA/bindo/SMP/Kelas 9/MATERIAL-MAPPING-TKA-BAHASA-INDONESIA-KELAS-9.md` | `production/curriculum/bahasa-indonesia/tka/smp/grade-9-mapping.md` | Migrate as separate TKA mapping. |
| `materi/reguler/matematika/SD/Kelas 4/Semester 1/Bab 1 - Misi Kurir Angka/**` | `production/chapters/mathematics/sd/g04-m01/**` | Reconcile file-by-file; newer chapter dossier wins. Preserve unique HTML/media evidence in chapter outputs/QA; do not overwrite newer source files. |
| `materi/reguler/matematika/SMP/Kelas 7/Semester 1/Aljabar/**` | `production/chapters/mathematics/smp/g07-m04/**` | Reconcile file-by-file; keep unique scripts, SRT, manifests and QA as outputs in the chapter dossier. |
| `produksi/PANDUAN_PRODUKSI_MATERI_CADAS.md` | `production/standards/production-workflow.md` | Historical operational guide; current pipeline + universal standard take precedence when newer. Merge still-valid details once, never retain a second active guide. |
| `produksi/CANONICAL_LESSON_DATA.template.json` | `production/chapters/_template/` | Reconcile schema with current chapter/template contracts; keep one machine-readable canonical template. |
| `video-production/LEARNING-VIDEO-FACTORY-SPEC.md` | `production/standards/video-factory.md` | Migrate as production system specification; reconcile with current runtime implementation truth. |
| `assessment/AI_FREE_ESSAY_BENCHMARK.md` | `production/assessment/free-essay-benchmark.md` | Migrate as assessment-engineering benchmark contract, not student material. |
| `assessment/GEMINI_50_KEY_BACKTEST_SETUP.md` | `production/assessment/gemini-key-pool-backtest.md` | Migrate as secure test procedure; never migrate secrets. |
| `VOICE-STUDIO-APP-TO-APP.md` | `production/audio/cadas-voice-studio-integration.md` | Migrate as audio production/integration contract; keep technical implementation pointers to app repo. |
| `produksi/PLAN_PREVIEW_READINESS_VERCEL_HOBBY.md` | `cadas-cara-cerdas/docs/operations/` | Application deployment plan, NOT academic/production content; must remain in application repository, outside the academic source of truth. |
| `aplikasi/PANDUAN_UTAMA_APLIKASI_CADAS.md` | `cadas-cara-cerdas/docs/aplikasi/` | Application documentation; intentionally remains in application repo. |
| `assets/brand/cadas-logo.png` and `cadas-logo.png` | `cadas-video-production/assets/brand/` or shared asset registry | Brand asset, not academic document; keep one binary copy in the appropriate shared asset location. |

## 5. Already canonical in the video-production repository

- `production/chapters/**`: active per-chapter dossiers and outputs.
- `production/standards/UNIVERSAL-RAW-AND-THEMATIC-STANDARD.md`: current cross-subject draft standard; chapter decisions remain authoritative for subject/chapter specifics.
- `docs/ACADEMIC-MATERIAL-PIPELINE.md`: current chapter workflow contract; consolidate under `production/standards/` after all references are updated.
- `docs/G04-*.md`: current G04 technical/session references, but their generators and tests have path dependencies. Relocate only as an atomic code+documentation migration; never leave generators pointing to removed paths.
- Existing `production/chapters/mathematics/sd/g04-m01` through `g04-m09` dossiers supersede older G04 material copies in the application repo where they conflict.

## 6. Migration controls

No source document may be deleted until:
1. its destination file exists and is reviewed;
2. unique content is preserved and conflicts are resolved;
3. repository-wide references, generators, tests, workflow files and deployment inputs are updated;
4. CI and relevant backtests pass on the destination commit;
5. the application repository contains only a short pointer where a link is needed.

Migration status is tracked in the single checklist at the end of this file. Do not create per-batch migration plans.

## 7. Checklist

- [x] Establish one production entry point in video-production.
- [x] Define one repository boundary: academic and lesson-production documentation belongs only to video-production.
- [ ] Migrate all 80 files under application `docs/` through the source-to-destination map and complete conflict checks.
- [ ] Update all application references and code/test path dependencies.
- [ ] Remove editable academic/production copies from application repo after verified migration.
- [ ] Merge Voice Studio code and its technical docs into video-production and verify runtime/deployment before retiring the legacy repo.
- [ ] Verify CI and chapter backtests; record PASS/FAIL by exact commit and scope.

**Important:** A checked migration-policy item is not evidence that all files have already been moved. The unchecked items above remain incomplete until their evidence is recorded.
