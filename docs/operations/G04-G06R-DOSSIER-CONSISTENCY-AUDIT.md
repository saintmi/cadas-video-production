# G04–G06R Dossier Consistency Audit

**Audit date:** 2026-12-20  
**Repository:** `saintmi/cadas-video-production`  
**Audited baseline:** `main` at `0a1061eea58b8111f04d61c5d98190345f53998b`  
**Scope:** 26 active Mathematics Regular chapter dossiers: G04-M01–M09, G05-M01–M09, G06R-M01–M08.

## 1. Executive disposition

**AUDIT REPORT: COMPLETE / CONTROL RECONCILIATION: DOCUMENTED / ACADEMIC APPROVAL: NOT ESTABLISHED / MEDIA AND RELEASE: HOLD.**

The repository contains 26 active dossiers with a shared planning baseline, but dossier metadata and review-state semantics are not yet uniform enough to support a safe bulk automation or release decision. The audit does not promote any chapter to academic PASS, media PASS or release PASS.

## 2. Allocation reconciliation

| Program | Dossiers | Cycles | Online sessions | Manual clinics | Total |
|---|---:|---:|---:|---:|---:|
| G04 | 9 | 12 | 36 | 12 | 48 |
| G05 | 9 | 12 | 36 | 12 | 48 |
| G06R | 8 | 13 | 39 | 13 | 52 |
| **Total** | **26** | **37** | **111** | **37** | **148** |

The consolidated authority for current allocation is `production/curriculum/mathematics/regular/grade-4-9-session-planning.md`. The 148 figure is an allocation count, not evidence that 148 separate HTML or video files exist. The G04 player contract specifies one integrated HTML per chapter with addressable online sessions; preserve this distinction.

## 3. Findings

### F-01 — G04 internal audit status is narrower than whole-grade readiness

`G04-INTEGRATED-AUDIT.md` records an internal content audit PASS dated 2026-12-12. The same document explicitly says external academic audit has not run and final production is on HOLD. The cross-chapter coherence matrix is still marked REVIEW REQUIRED and says its content-level verification is incomplete. It also records unresolved item/session source-sync and overlap work. Therefore the historic internal PASS cannot be represented as current comprehensive G04 approval.

**Disposition:** retain the dated historical PASS and scope; current overall status is `INTERNAL_AUDIT_HISTORICAL_PASS / CROSS_CHAPTER_RECONCILIATION_OPEN / EXTERNAL_AUDIT_NOT_RUN / RELEASE_HOLD`.

### F-02 — G04 owner/academic approval invalidation must be respected

G04 dossier metadata records review invalidation after raw-material, thematic-concept or session revisions. Prior approval must not be inherited after those changes. Re-review must be explicitly recorded against the revised artifact/version.

**Disposition:** invalidated review remains `INVALIDATED` until a new documented review. Do not backfill PASS.

### F-03 — Missing review fields in G05/G06R are not approvals

G05 and G06R dossiers do not consistently carry the same owner-review, academic-review and external-audit fields found in G04. Where fields are absent, the state is unknown/unrecorded, not PASS and not necessarily NOT_RUN.

**Disposition:** represent absent fields as `UNRECORDED` in audit summaries. Do not silently add an approval value.

### F-04 — Historical source pins and active allocation authority are different concepts

The consolidated session-planning document is the current authority for cycle and online/manual allocation. Some dossier source references preserve historical curriculum mapping commits while other metadata fields point to the consolidated plan. G06R-M06 explicitly distinguishes its historical source mapping from current allocation authority. Treating these as one interchangeable `sourceOfTruth` field creates apparent divergence and risks erasing provenance.

**Disposition:** separate at least:
- `curriculumMappingSource`: historical/official mapping provenance (repository, ref/commit, path);
- `sessionAllocationAuthority`: active planning document and revision/commit;
- `dossierContentSources`: raw materials, thematic concept and references.

Do not rewrite historical refs merely to make dossiers uniform.

### F-05 — Video cardinality is ambiguous

The dossier set uses differing `videoCount` forms, including proposed counts and ranges, while session architecture separately allocates online sessions. G06R-M06 records a provisional 0–2 candidate videos alongside six allocated online sessions. These fields may describe different things, but their semantics are not consistently explicit.

**Disposition:** do not bulk-normalize `videoCount`. Define separate fields for planned online-session count, candidate video count, approved video count and session-to-video mapping. Only a session-level manifest can prove a video is assigned to a specific online session.

### F-06 — Production evidence is not equivalent to dossier readiness

The audited `production/chapters/mathematics/sd/` tree contained no tracked lesson MP4, WAV/MP3, subtitle or page-image media assets at the audited main snapshot. This is scoped to that tree and does not make claims about untracked/local assets elsewhere. G04 M01 has a more developed session-level output package than M02–M09; G05/G06R dossiers are primarily core dossier documents in the audited tree.

**Disposition:** no chapter is media-ready or release-ready solely because its dossier is content-draft-ready or its sessions are allocated. Require actual media, visual/page-to-scene evidence, narration/audio checks, transcript/subtitle alignment, checkpoint QA and immutable hash-bound manifests.

## 4. P0 control decisions

1. Current allocation is sourced from the consolidated session-planning document. Preserve historical mapping provenance separately.
2. Review states must be explicit: `UNRECORDED`, `PENDING`, `NOT_RUN`, `INVALIDATED`, `PASS`, `FAIL`, `HOLD`. Never infer PASS from an absent field.
3. G04's internal audit remains a dated, scoped historical result. Whole-grade cross-chapter reconciliation and external academic review remain open.
4. Video cardinality and candidate/approved state require a versioned metadata contract before mass migration.
5. Session counts do not prove HTML/video artifact counts or release readiness.
6. No 26-dossier bulk rewrite is authorized by this audit. Define and test the schema on representative G04-M05, G05-M01 and G06R-M06 dossiers first; validate migration and provenance before scaling.

## 5. Recommended metadata contract

The next controlled schema should distinguish:
- `schemaVersion`, `chapterCode`, `program`, `grade`;
- `curriculumMappingSource` (historical provenance);
- `sessionAllocationAuthority` (active authority);
- `sessionArchitecture` (`cycleCount`, `onlineSessionCount`, `manualClinicCount`, `totalSessionCount`);
- `review.owner`, `review.academic`, `review.external` with status, reviewer/authority, date, artifact revision and evidence reference;
- `production` states for content, visual assets, narration, render, media QA, app handoff, trial and release;
- `videos.plannedCandidateCount`, `videos.approvedCount`, and explicit `sessionId` to `videoId` mapping;
- immutable artifact hashes and validation evidence references.

The schema must allow partial/unrecorded states and must not require fabricated reviewer or media evidence.

## 6. Next execution sequence

| Priority | Task | Exit evidence |
|---|---|---|
| P1 | Define versioned metadata contract and validate against G04-M05, G05-M01, G06R-M06 | Schema, examples, validator tests; historical source refs preserved |
| P2 | Reconcile G04 cross-chapter overlap/source divergence | Exact session/item IDs and owner dispositions; no unresolved contradiction hidden |
| P3 | Complete M05 Canva export/pixel retrieval and visual QA | Canonical eight-page export, page inventory and inspected visual evidence |
| P4 | Resume scalable production only after contract and QA gates | Reproducible media pipeline, actual audio/video, immutable manifest and same-hash trial evidence |

## 7. CI evidence boundary

PR #99 head `110dde7e643b34111a23a51f6cae8652f0076c12` completed CI run `50607754319` successfully with all seven jobs green. This proves repository regression checks on that exact head. Synthetic HyperFrames/renderer smoke artifacts are not the actual M05 instructional video and do not prove Canva visual correctness, Charon audio, transcript synchronization or release readiness.

## 8. Final decision

The audit-reporting task is complete and the control decisions are recorded. The underlying academic, source, visual and media gates remain open as listed above. Maintain release HOLD; do not publish or promote any chapter on the strength of this audit alone.
