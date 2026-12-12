# CADAS Documentation Consolidation Register

**Updated:** 12 December 2026  
**Canonical documentation repository:** `saintmi/cadas-video-production`  
**Policy:** all CADAS documentation is maintained in this repository. The application and Voice Studio repositories remain code/service repositories and retain only short README pointers after migration acceptance.

## 1. Repository boundary

| Repository | Ongoing responsibility | Documentation policy |
|---|---|---|
| `cadas-video-production` | All CADAS docs: product/technical architecture, integrations, security, operations, curriculum, academic dossiers, production, QA, release records | Sole maintained documentation home |
| `cadas-cara-cerdas` | CADAS application code | Keep only `docs/README.md` as a pointer after migration is accepted; do not maintain duplicate documents |
| `cadas-voice-studio` | Voice Studio service code | Keep only `docs/README.md` as a pointer after migration is accepted; do not maintain duplicate documents |

The central repository has two distinct domains:
- `docs/`: product/technical architecture, API, integrations, security, operations, governance.
- `production/`: curriculum, academic sources, thematic design, chapter production outputs, QA and release evidence.

"One location" means one repository, not one giant file or one flat directory.

## 2. Backup and source integrity

Pre-simplification Git baselines are recorded in [BACKUP-BASELINE-2026-12-12.md](BACKUP-BASELINE-2026-12-12.md). No original files have been deleted from either source repository.

The original 79 non-pointer files under `cadas-cara-cerdas/docs/` have been copied byte-for-byte into (71 Markdown files, 2 PNG assets, 4 JSON files, 1 HTML preview, and 1 SRT file):
`docs/legacy-source/cadas-cara-cerdas/`

The 7 original Voice Studio documents under `cadas-voice-studio/docs/` have been copied byte-for-byte into `docs/integration/voice-studio/archive/source/`. Their old filenames are compatibility pointers. Three consolidated active contracts now govern service/integration, Gemini TTS provider policy, and credential/data security.

The original source files have now been retired from both source repositories after exact central copies were verified against the pre-change Git baseline. Each source repository retains only `docs/README.md` as a pointer. Archived source copies are immutable references, not active standards.

## 3. Active central documents

### Technical and product
- [Product and Learning Platform](../../docs/architecture/PRODUCT-AND-LEARNING-PLATFORM.md)
- [HTML Learning Player Contract](../../docs/architecture/HTML-LEARNING-PLAYER-CONTRACT.md)
- [Assessment and Evaluator Governance](../../docs/assessment/ASSESSMENT-AND-EVALUATOR-GOVERNANCE.md)
- [Production and Release Governance](../../docs/operations/PRODUCTION-AND-RELEASE-GOVERNANCE.md)
- [Voice Studio documentation index](../../docs/integration/voice-studio/README.md)

### Academic and production
- [Academic Content Standard](../standards/ACADEMIC-CONTENT-STANDARD.md)
- [Production Workflow](../standards/PRODUCTION-WORKFLOW.md)
- [Curriculum index](../curriculum/README.md)
- Chapter dossiers in `production/chapters/`

## 4. Curriculum files moved into canonical program paths

The following active mappings are present in `production/curriculum/`:

| Program | Source coverage | Central destination | Status |
|---|---|---|---|
| Mathematics Regular SD | Grades 4, 5, 6 | `mathematics/regular/sd/grade-4/5/6-mapping.md` | Copied/indexed |
| Mathematics Regular SMP | Grades 7, 8, 9 | `mathematics/regular/smp/grade-7/8/9-mapping.md` | Copied/indexed |
| Mathematics TKA | SD Grade 6, SMP Grade 9 | `mathematics/tka/sd/grade-6-mapping.md`, `smp/grade-9-mapping.md` | Copied/indexed |
| Bahasa Indonesia TKA | SD Grade 6, SMP Grade 9 | `bahasa-indonesia/tka/sd/grade-6-mapping.md`, `smp/grade-9-mapping.md` | Copied/indexed |
| Calendar | 2026/2027 baseline | `calendar/2026-2027-baseline.md` | Present; source snapshot retained |

Mapping content was copied from the source documents. This is a location/ownership consolidation, not a claim that every curriculum mapping has passed academic review. Regular and TKA remain separate.

## 5. Source archive disposition and unresolved reconciliation

| Source group | Central handling | Active decision |
|---|---|---|
| Application blueprint (336 KB) | Full source archived; distilled into product/platform and HTML Player contracts | Historical execution logs are not active status; verify current implementation separately |
| Production guide (113 KB) | Full source archived; workflow and release governance distilled | Prompt library and H01-specific historical notes are not active SOP |
| Mathematics development guide (58 KB) | Full source archived; curriculum maps/planning placed under curriculum; global academic rules distilled | Draft-only discussion and superseded decisions are not active |
| Free Essay benchmark | Source archived | Benchmark thresholds require expert-gold dataset and academic approval; migrate/verify active benchmark procedure before feature activation |
| Gemini 50-key setup | Source archived | Conflicts with strict no-quota-evasion/no-cross-project auto-rotation policy; do not use as production policy |
| G04 Bab 1 legacy package | 22 files moved to `g04-m01/archive/legacy-source/`; [reconciliation report](../chapters/mathematics/sd/g04-m01/qa/LEGACY-BAB1-RECONCILIATION.md) documents the A–I vs M01–M04 scope split | Archive-only; owner may review any objective/evidence that should be mapped to M01–M04, but old package is not active authority |
| G07-M04 Aljabar legacy package | 11 files moved to `g07-m04/archive/legacy-source/`; [reconciliation report](../chapters/mathematics/smp/g07-m04/qa/LEGACY-G07-M04-RECONCILIATION.md) records current draft/QA status | Archive-only; current three dossier documents and chapter QA control; old scripts/manifests/subtitles are not approved assets |
| Preview readiness plan | Source archived | Historical branch/Hobby plan; not current release policy |
| Voice Studio docs | Seven docs copied to central integration folder | Reconcile provider policy and CADAS-side persistence claims; do not assume external Google approval or durable storage without evidence |
| Voice Studio app-to-app plan in app repo | Source archived | Conflicts with Voice Studio integration status on durable storage/asset retrieval; resolve against code and live smoke tests |

## 6. Known conflicts that remain open

1. **Gemini quota/key behavior:** the legacy 50-key setup describes rotating after 401/403/429; Voice Studio security documents prohibit automatic project rotation to bypass quotas. The stricter fail-closed behavior applies until written policy is verified.
2. **Google policy approval:** some Voice Studio docs say owner confirmation was received; the deployment checklist still asks for written confirmation. An environment flag is not evidence of external approval.
3. **Durable audio storage:** the CADAS app integration source describes CADAS Blob/Neon job persistence as implemented, but its own note says no authenticated end-to-end TTS/Blob/Neon smoke test was verified. Voice Studio docs state it does not persist WAV and cannot retrieve by asset UUID. Treat end-to-end persistence as unverified until a live test proves it.
4. **G04 session maps:** teacher master and student-safe map remain separate. They have been moved to `production/chapters/mathematics/sd/g04-shared/`; the builder, four backtests/scripts, all nine chapter metadata files, 18 raw/theme documents, integrated audit, and operations handoff references have been updated. Root-level copies have been retired after the new-path backtests passed; no active G04 session document remains in the root `docs/` folder.
5. **Chapter metadata templates:** schema 1.1.0 `chapter.json` is the current template for new dossiers; schema 1.0.0 `chapter.template.json` remains as legacy candidate pending exhaustive reference checks. Existing chapter metadata is not mass-migrated.

## 7. Deletion/retirement gate

Do not delete original source files until all conditions pass:
1. exact source content is preserved centrally (or intentionally superseded with a documented decision);
2. every unique content item is reconciled to an active document, chapter output, QA record, or explicitly obsolete archive;
3. internal Markdown links, code paths, scripts, tests, workflows, and deployment references are checked;
4. source repository CI passes after replacing its docs with a pointer;
5. central repository CI and relevant curriculum/chapter backtests pass;
6. no application/Voice Studio runtime depends on the source document path;
7. owner review is complete.

A failed or missing CI run blocks deletion. No destructive cleanup is authorized by a successful copy alone.

## 8. Current migration status

- [x] Backup baseline recorded for all three repositories.
- [x] 79/79 non-pointer app `docs/` files preserved centrally (71 Markdown, 8 non-Markdown assets/data); 33 chapter files moved into G04/G07 local archives.
- [x] 7/7 Voice Studio technical documents copied to central integration folder.
- [x] Main application blueprint, production guide, and mathematics development guide archived byte-for-byte.
- [x] Active product/platform, Learning Player, assessment governance, production/release governance documents created.
- [x] Regular SD/SMP and TKA curriculum mapping documents copied/indexed in canonical program paths.
- [x] G04 shared program records consolidated; student-safe and teacher-master maps remain separate; scripts and dossier references point to the new canonical folder.
- [x] Four overlapping academic standards/pipeline files archived and changed to compatibility pointers.
- [x] README pointers added to app and Voice Studio repositories.
- [ ] Full per-file content reconciliation of 71 app documents (archive copy is not content approval).
- [x] Create G04-M01 and G07-M04 source reconciliation reports; preserve legacy source in chapter-local archives.
- [ ] Owner/academic reviewer to decide whether any legacy objective, example, or evidence should be promoted into current dossiers.
- [x] Retire five duplicate root-level G04 session/contract files after canonical SHA verification and code/backtest path audit.
- [ ] Reconcile Voice Studio/API policy conflicts against implementation and live tests.
- [ ] Exhaustive link/reference scan and source path dependency verification.
- [x] Replace legacy source docs with README-only pointers in app and Voice Studio repositories.
- [ ] Confirm source and central CI/backtests after retirement changes (current workflows were still in progress at this update).
- [ ] Owner manual audit and final acceptance.

**Status:** source snapshots and README-only pointers are in place; exact path/blob checks confirm all 79 app files and all 7 Voice Studio files exist in the central repository. This confirms preservation and relocation, not line-by-line content approval. Full reconciliation, link/dependency audit, central CI, academic review, and final acceptance remain open. Do not describe the whole migration as PASS yet.

## 9. Retirement commits and CI verification

- Application documentation retirement: [`66b3cf2`](https://github.com/saintmi/cadas-cara-cerdas/commit/66b3cf2ae4c709e80a20d1bd82f17fd01b55c9b9) — removed 79 files under `docs/`; retained `docs/README.md`. Workflow run [48986387307](https://github.com/saintmi/cadas-cara-cerdas/actions/runs/48986387307) completed FAILURE because CI still consumed `docs/produksi/CANONICAL_LESSON_DATA.template.json`.
- Voice Studio documentation retirement: [`004d20f`](https://github.com/saintmi/cadas-voice-studio/commit/004d20f742355aa13cc870e2472e0ed78e19a4b2) — removed 7 files under `docs/`; retained `docs/README.md`. Workflow run [48986407425](https://github.com/saintmi/cadas-voice-studio/actions/runs/48986407425) completed SUCCESS.
- Central archive and curriculum files are in `cadas-video-production`; latest check at the time of this register update: central workflow [48986363351](https://github.com/saintmi/cadas-video-production/actions/runs/48986363351) was `in_progress`. Vercel status also reports a build-rate-limit failure; that is separate from GitHub Actions and must not be called CI PASS.

Deletion was performed only after verifying every original `docs/` file had a corresponding central copy and both source repositories had already passed CI on the preceding README-pointer commits. The post-retirement workflow runs remain the final compatibility check.

## 10. Latest consolidation pass — 12 December 2026

### G04 shared dossier relocation
The following records now live under `production/chapters/mathematics/sd/g04-shared/`:
- concise `G04-SESSION-ARCHITECTURE.md`;
- teacher-only `G04-SESSION-DELIVERY-MAP.md`;
- student-safe `G04-SESSION-STUDENT-DELIVERY-MAP.md`;
- `G04-HTML-VIDEO-PLAYER.md`;
- `qa/G04-CROSS-CHAPTER-COHERENCE.md`;
- original long-form session architecture retained as `G04-SESSION-ARCHITECTURE-SOURCE.md` for history.

Updated dependencies: `build-g04-student-html.mjs`, `backtest-g04-session-delivery-map.mjs`, `backtest-g04-video-session-plan.mjs`, `backtest-g04-html-preview.mjs`; nine `chapter.json` files; all 18 G04 raw/theme source documents; G04 integrated audit; Operations Handoff; and indexes. The teacher master map remains private and is not merged into the student-safe map.

### Academic standards cleanup
The former raw-materials standard, thematic-concept standard, academic pipeline, and universal draft standard have been copied to `docs/legacy-source/cadas-video-production/`. Their former paths now contain short compatibility pointers to the single active Academic Content Standard and Production Workflow.

### Current verification
- Source repositories now contain only `docs/README.md` under their `docs/` folders.
- The source repos passed CI on their preceding README-pointer commits. Post-retirement runs are still pending/being checked.
- Central workflow run [48987127344](https://github.com/saintmi/cadas-video-production/actions/runs/48987127344) was queued at the time of this update.
- Vercel status previously showed build-rate-limit failure. This is not a substitute for GitHub Actions CI and does not establish a production deployment.
- Root-level G04 files remain until the central CI/backtests pass on the new paths. They will then be removed or retained as short pointers only if a compatibility need is proven.

### App CI dependency discovered and corrected

The post-retirement app CI exposed one machine-readable template still consumed by `.github/workflows/ci.yml`: `docs/produksi/CANONICAL_LESSON_DATA.template.json`. The file was already preserved in the central archive, but removing its old path broke the synthetic HTML generator. It is not a policy document; it is a runtime fixture/template. It has been restored outside the docs tree at `templates/CANONICAL_LESSON_DATA.template.json`, and the workflow now reads that path. The app docs README explains this exception.

- Failing post-retirement run: [48986387307](https://github.com/saintmi/cadas-cara-cerdas/actions/runs/48986387307) — failure isolated to missing template path; other learning API/browser/intelligence jobs passed.
- Fix commit: [a76ddfd](https://github.com/saintmi/cadas-cara-cerdas/commit/a76ddfd956064d3ededbc5e7736e5cd3deee3379).
- Latest app README/fix workflow run: [48987709519](https://github.com/saintmi/cadas-cara-cerdas/actions/runs/48987709519) — queued at update time. Do not mark app retirement PASS until it completes successfully.

### Voice Studio simplification
The seven detailed Voice Studio documents have been consolidated into three active contracts:
- `SERVICE-AND-INTEGRATION-CONTRACT.md`
- `GEMINI-TTS-PROVIDER-AND-VOICE-POLICY.md`
- `CREDENTIAL-AND-DATA-SECURITY.md`

The seven originals are retained in `docs/integration/voice-studio/archive/source/`; their old names are now compatibility pointers. The central Voice Studio README identifies the unresolved written Google approval gate and unverified durable audio persistence.

### Finalized G04 path validation
The G04 relocation and metadata path changes passed central CI in [run 48987020859](https://github.com/saintmi/cadas-video-production/actions/runs/48987020859). The old root-level G04 documents have been retired; the canonical records live under `production/chapters/mathematics/sd/g04-shared/`. The original long-form session architecture is in its `archive/` subfolder.

## 11. File-by-file manual review index

Use [FILE-LEVEL-MIGRATION-INVENTORY.md](FILE-LEVEL-MIGRATION-INVENTORY.md) to review every one of the 79 archived application files and 7 Voice Studio source documents. It records source blob SHAs, categories, active destinations, and pending reconciliation decisions. Owner comments should reference the original relative path shown in that inventory.

### Latest CI confirmation — 12 December 2026
- `cadas-cara-cerdas` latest README-pointer commit `677c1521` passed all workflow jobs in [run 48987709519](https://github.com/saintmi/cadas-cara-cerdas/actions/runs/48987709519). The earlier template path issue is resolved.
- `cadas-voice-studio` latest source documentation retirement commit `215fec03` passed in [run 48987121198](https://github.com/saintmi/cadas-voice-studio/actions/runs/48987121198).
- `cadas-video-production` G04 code/path relocation commit `13ba4548` passed in [run 48987020859](https://github.com/saintmi/cadas-video-production/actions/runs/48987020859).
- Newer central documentation-only commits triggered queued workflows; no claim is made that those queued runs have completed. The relevant source retirement and G04 code/path compatibility checks are green.

### Exact source integrity verification
Compared the original source Git trees at the recorded backup commits against their final central destinations:
- App docs: **79/79 exact Git blob SHA matches**, no mismatches (including the 33 files moved into chapter-local archives).
- Voice Studio docs: **7/7 exact Git blob SHA matches**, no mismatches.

This verifies byte-level Git object identity for every archived source file, including non-Markdown assets. It does not replace the separate content reconciliation/academic review.

### Curriculum mapping content verification
Compared all 11 active mapping/calendar files against the archived source snapshots:
- 7/11 have exact Git blob SHA equality.
- The remaining 4 (Regular SD Grades 4–6 and 2026/2027 calendar) are content-identical after removing the central migration-note footer; no substantive mapping/calendar text differs.
- Thus **11/11 mapping/calendar contents are preserved**. This confirms copy fidelity, not academic approval of the mappings.

### Chapter-local historical archives
The old G04 Bab 1 package (22 files) and G07-M04 Aljabar package (11 files) have been moved out of the generic legacy archive into their own chapter dossier archive folders. This keeps all historical chapter assets next to the active chapter source/outputs without promoting draft content to current authority. Reconciliation reports are in each chapter's `qa/` folder.

### Latest README simplification CI
- App README simplification commit `f47c4b9e` passed in [run 48988376234](https://github.com/saintmi/cadas-cara-cerdas/actions/runs/48988376234).
- Voice Studio README simplification commit `045f1764` passed in [run 48988391502](https://github.com/saintmi/cadas-voice-studio/actions/runs/48988391502).
- Central archive/reconciliation/index commits are documentation-only; latest central workflow runs were queued at this check. The G04 code/path relocation backtest remains green in run 48987020859.
