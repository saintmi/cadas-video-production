# CADAS Documentation Migration Register

**Updated:** 13 December 2026  
**Production documentation home:** `saintmi/cadas-video-production`  
**Final CADAS roadmap:** `saintmi/cadas-cara-cerdas/docs/ROADMAP.md`  
**Current policy:** production-owned curriculum, academic dossiers, material standards, generator, media QA and supplier evidence live in `cadas-video-production`; application-owned roadmap, application contracts, auth/runtime/database/security and final integration acceptance live in `cadas-cara-cerdas`. The 12 December 2026 centralization statement below is a historical migration snapshot and is superseded by this explicit repository ownership boundary.

## 1. Repository boundary

| Repository | Responsibility | Documentation policy |
|---|---|---|
| `cadas-video-production` | Production supplier documentation and evidence | Production roadmap, curriculum/source dossiers, academic standards, production workflow, generator, media/HTML QA, release and supplier qualification evidence |
| `cadas-cara-cerdas` | Final CADAS roadmap and application | `docs/ROADMAP.md` is the final cross-repository/product authority; app-owned contracts, auth, API, database/security, runtime, supplier integration and final acceptance remain here; runtime templates remain with app code |
| `cadas-voice-studio` | Voice capability/service | Service implementation; no separate technical documentation project unless explicitly required. Operator instructions remain in production workflow/QA |

Documentation is split by ownership, not centralized into one repository: one final CADAS roadmap in the application repo, one production roadmap and material/QA evidence system in the production repo. This is not duplication: each document governs a distinct domain.

## 2. Historical centralization snapshot and backup baseline

The original 12 December 2026 centralization pass treated `cadas-video-production` as the single documentation home. That was an interim migration arrangement, not the final operating model. It is superseded by the owner-confirmed split: the application roadmap is the final CADAS authority; the production repo is the material supplier and owns its production roadmap and academic/production evidence. Preserve the historical file-migration records for provenance; do not use their former 'sole documentation home' wording as current governance.

The following Git snapshots were recorded before simplification:

| Repository | Branch | Baseline commit |
|---|---|---|
| `cadas-video-production` | main | [`18e07ea`](https://github.com/saintmi/cadas-video-production/commit/18e07ea5af4ee9b42a4273c13e955ad636118519) |
| `cadas-cara-cerdas` | main | [`c506feb`](https://github.com/saintmi/cadas-cara-cerdas/commit/c506febc112d4be3d07ad8702c30b0585343ab73) |
| `cadas-voice-studio` | main | [`4430267`](https://github.com/saintmi/cadas-voice-studio/commit/44302675d7b6dbcd0dd6d8bfd0b83e44e1fd5a47) |

See [Backup Baseline](BACKUP-BASELINE-2026-12-12.md) for restore instructions.

## 3. Source files preserved

Exact source Git blob comparison against the backup commits:

- Application repository: **79/79** files preserved byte-for-byte.
  - 46 files remain in `docs/legacy-source/cadas-cara-cerdas/`.
  - 22 G04 Bab 1 files are in `production/chapters/mathematics/sd/g04-m01/archive/legacy-source/`.
  - 11 G07-M04 files are in `production/chapters/mathematics/smp/g07-m04/archive/legacy-source/`.
- Voice Studio: **7/7** documents were byte-preserved during the original migration. Per owner direction, Voice Studio technical documentation is not an active deliverable and the central Voice Studio folder has now been removed from `docs/`.
- Original source copies remain recoverable from the pre-change Git baseline commit; they are not surfaced as active CADAS documentation.

The complete original path, final destination, blob SHA, and disposition for every source file are recorded in [File-Level Migration Inventory](FILE-LEVEL-MIGRATION-INVENTORY.md).

## 4. Active canonical documentation

### Academic and production standards
- [Academic Content Standard](../standards/ACADEMIC-CONTENT-STANDARD.md) — one active authoring standard for references, raw materials, thematic concepts, Cara Cepat CADAS, video, HTML, assessment, accessibility, and approval.
- [Production Workflow](../standards/PRODUCTION-WORKFLOW.md) — one active end-to-end production workflow.
- [Video Factory QA](../standards/VIDEO-FACTORY-QA.md) — consolidated pre-production, academic, visual, audio, caption, timing, rendered MP4, fixtures, severity, and release gates.

### Technical documentation
- [Architecture index](../../docs/architecture/README.md)
- [Integration index](../../docs/integration/README.md)
- [Operations index](../../docs/operations/README.md)
- [Assessment index](../../docs/assessment/README.md)

### Voice/audio generation
Voice generation is a production capability only. Operator steps required to generate narration should be described briefly where used in the main Production Workflow and Video Factory QA; no separate Voice Studio technical documentation is maintained.

## 5. G04 and G07 chapter consolidation

### G04 Mathematics SD Grade 4
- Cross-chapter records are under [g04-shared](../chapters/mathematics/sd/g04-shared/README.md).
- Teacher master and student-safe delivery maps remain separate.
- Builder/backtests, nine chapter metadata files, 18 raw/theme files, integrated audit, and operations references point to the new location.
- Old long-form session architecture is retained under the shared folder's `archive/`.
- The old Bab 1 A–I package is preserved in the M01 chapter-local archive. [M01 reconciliation](../chapters/mathematics/sd/g04-m01/qa/LEGACY-BAB1-RECONCILIATION.md) explains why it is not current M01 authority: A–D now belongs to M01, E–F M02, G–H M03, I M04.

### G07 Mathematics SMP M04 Aljabar
- Eleven old planning/production/QA files are preserved in the G07-M04 chapter-local archive.
- [G07-M04 reconciliation](../chapters/mathematics/smp/g07-m04/qa/LEGACY-G07-M04-RECONCILIATION.md) identifies old scripts, timecodes, manifest, SRT, and quality gate as historical drafts.
- Current Canva preflight remains REVIEW, not full-render approval; final video/audio release is not declared complete.

## 6. Source-repository retirement and CI

- App docs were retired after central copy verification. A machine-readable lesson template was discovered as a CI dependency and moved to `cadas-cara-cerdas/templates/CANONICAL_LESSON_DATA.template.json`; workflow path updated.
- Voice Studio docs were retired after central copy verification.
- Both source repositories now retain only `docs/README.md` in their docs folders.

Verified workflows:
- App: **4/4 PASS** — [run 48988376234](https://github.com/saintmi/cadas-cara-cerdas/actions/runs/48988376234): validate, learning HTTP API, browser E2E, learning intelligence.
- Voice Studio: **1/1 PASS** — [run 48988391502](https://github.com/saintmi/cadas-voice-studio/actions/runs/48988391502).
- Central G04 path relocation: **5/5 PASS** — [run 48987020859](https://github.com/saintmi/cadas-video-production/actions/runs/48987020859): database migration smoke, renderer container smoke, player browser smoke, API container smoke, repository verify.

Newer central documentation-only workflow runs were queued at the latest check. No code/path changes occurred after the green G04 path run. Vercel previously reported a build-rate-limit failure; this is separate from GitHub Actions and is not a CI result.

## 7. Open conflicts and approval gates

1. Gemini external policy approval is not evidenced consistently in the old source docs. An environment flag is not written approval. Keep production Gemini disabled until the exact approval/scope is recorded and verified.
2. The legacy 50-key rotation setup conflicts with no-quota-evasion requirements. No automatic cross-project rotation; use explicit credential selection and provider-compliant backoff.
3. Voice Studio returns WAV bytes/checksum but does not persist WAV for later retrieval. CADAS-side durable storage/asset registry/end-to-end smoke test remain unverified.
4. Free Essay Evaluator requires expert-gold data, rubric agreement, critical-error set, and academic approval.
5. `chapter.json` schema 1.1.0 is the current new-dossier template. `chapter.template.json` schema 1.0.0 remains legacy candidate until exhaustive reference checks are complete.
6. CI PASS, file migration, or a generated video does not equal academic approval or release approval.

## 8. Owner/manual review checklist

- [ ] Review all rows in the file-level inventory and comment against the original relative path.
- [ ] Decide whether any legacy Bab 1 objective/example/evidence should be promoted to the correct G04-M01–M04 dossier.
- [ ] Review G07-M04 Cara Cepat, examples, Canva findings, narration, and final assets.
- [ ] Confirm curriculum mappings and calendar assumptions.
- [ ] Resolve Gemini external approval and prove durable audio persistence end-to-end.
- [ ] Supply/approve Free Essay expert-gold benchmark data.
- [ ] Complete chapter template 1.0.0 reference scan before retiring it.
- [ ] Final owner acceptance.

**Migration status:** centralization, exact source preservation, source-repo retirement, first-level document consolidation, and tested G04 path relocation are complete. Academic approval, external provider policy, durable audio integration, and owner review remain explicitly open.


## Owner-directed documentation scope update — 13 December 2026

- Voice Studio technical documentation is not an active CADAS documentation deliverable. Voice generation is treated as a production capability; operator-facing steps belong in the relevant production workflow/QA only. The former central Voice Studio documentation directory has been removed from `docs/`.
- `production/curriculum/mathematics/regular/grade-4-9-session-planning.md` is the single active Mathematics mapping/session-planning source for Regular Grades 4–9 and TKA Grades 6/9. The eight prior grade-wise mapping files now contain pointers only; their substantive mapping content was consolidated into Appendix A of the session-planning document.
- The session-planning document is a mandatory pre-production read. `production/README.md`, Academic Content Standard, Production Workflow, chapter dossier rules, and curriculum indexes state this gate. The online-session allocation is the baseline for the number of integrated HTML packages per chapter; exceptions require a documented academic decision.
- Calendar-baseline page is to be retired from active navigation after its relevant assumptions have been preserved in session planning. Historical snapshots remain in the legacy archive for audit/recovery.
- Content consolidation is a working baseline pending owner/academic approval. CI runs triggered by the final file changes were queued at the last check; no all-green CI claim is made.


## 12. Owner-directed simplification — 13 December 2026

- The single active mathematics curriculum/mapping/session-planning source is [Chapter Session Planning — Matematika CADAS Kelas 4–9](../curriculum/mathematics/regular/grade-4-9-session-planning.md). Appendix A contains the previous eight Regular and TKA grade mappings; all former grade-wise mapping files are pointer-only.
- The same document includes calendar operating assumptions and target windows. The standalone 2026–2027 calendar file has been converted to a historical pointer; active curriculum navigation no longer lists it as a separate source.
- Reading the full session-planning document is mandatory before Mathematics chapter design and HTML production. Online-session allocation is the baseline number of integrated HTML packages per chapter; deviations require a recorded academic decision.
- Voice Studio documentation is removed from the active `docs/` tree. Voice generation remains available as a production capability; no architecture/API/security/deployment documentation is required as a separate CADAS documentation deliverable.
- Latest central GitHub Actions workflows triggered by the file-level operations were queued at the last check; final CI and local-link/dependency verification remain pending. No overall PASS is claimed.
