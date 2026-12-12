# G04 Internal Backtest Report — Current Status

**Audit date:** 2026-12-12  
**Inspected repository:** `saintmi/cadas-video-production`  
**Current main baseline:** `108ea28ebb2ae94ed8d87ea2679df838571974ac`  
**Latest verified CI on this baseline:** run #535 — SUCCESS.  
**Overall result:** **NOT PASS — final production remains on HOLD.**

## Executive result

The three-batch G04 structure has been reconciled to the canonical 48-session allocation. The repository now has deterministic CI checks for session-map synchronization, arithmetic fixtures, and source-aligned HTML preview generation. Official source crosswalks are recorded for all nine chapters, M05/M07/M09 scope issues identified during review have been corrected or explicitly held, and previous production approvals have been invalidated.

These are meaningful internal improvements, but they do not establish full academic or production approval. Actual video assets and the final interactive student player do not exist yet. Activity-level time budgets remain pending. One M07 solid-property item remains held and must stay out of student release. No external LLM report has been received.

## Findings and status

### BT-G04-001 — Official source crosswalks

**Status:** PARTIAL PASS  
**Evidence:**
- All nine `references.md` files now map CADAS chapters to the official Grade 4 student book and the 2025 Mathematics Phase B guide.
- The CADAS nine-chapter sequence is explicitly documented as an operational partition/integration of the six-chapter student book, not as a one-to-one chapter mapping.
- M01–M04 crosswalk the sections of Book Chapter 1: A–D → M01, E–F → M02, G–H → M03, I → M04; M04 also uses Book Chapter 3 for patterns.
- M05 → Book Chapter 2; M06 → Book Chapter 4 plus 2025 Phase B measurement guidance; M07 → Book Chapter 5; M08 → Book Chapter 6; M09 is an integration chapter.
- M03 discrepancy is recorded: 2025 Phase B CP and the 2022 student book specify multiplication/division to 100, while the 2025 essential-material elaboration contains wording to 1,000. The conservative chapter boundary remains 100 pending an explicit academic authority decision.
- M07 solid-object recognition is classified as Fase A retrieval, not new Fase B core learning. Q07 (six square faces → cube) remains HOLD and must not enter student video/HTML/assessment until direct source evidence and reviewer approval are recorded.

**Still required:** item-by-item source claim review against the relevant official pages and human academic approval. TOC/page crosswalk verification alone is not full content verification.

### BT-G04-002 — Session architecture and synchronization

**Status:** PASS for count/ID synchronization; workload sub-gate PENDING  
**Evidence:**
- M01=4, M02=8, M03=8, M04=4, M05=8, M06=4, M07=4, M08=4, M09=4.
- Total = 48 sessions: 36 online + 12 manual.
- All 18 raw/theme dossiers contain identical session rows and IDs.
- `scripts/backtest-g04-session-map.mjs` enforces counts, row equality, online/manual types and planned video/HTML IDs in CI.
- Activity-level minutes and measured learner workload remain `PENDING_WORKLOAD_VALIDATION`; do not mark the workload sub-gate PASS.

### BT-G04-003 — Arithmetic and worked-example regression

**Status:** PASS for deterministic fixtures; academic review still required  
**Evidence:**
- `scripts/backtest-g04-arithmetic.mjs` checks the documented arithmetic/representation fixtures and verifies that the evidence strings are present in the relevant raw-material files.
- The CI arithmetic backtest passed on the current verified baseline.
- M05 Q06 was revised from unlike-denominator comparison to an in-scope same-whole equivalence model (2/4 vs 3/6).
- M09 items were revised so each integrated item combines at least two domains: operations + target comparison; area + number comparison; fractions + data comparison; division/multiplication + target comparison; shape composition + measured width.
- All deterministic fixture passes are regression evidence, not proof that every definition, diagram, rubric or alternative response is academically complete.

**Still required:** independent item-level academic audit, diagram/visual review, accepted-answer alternatives and human approval.

### BT-G04-004 — Video/HTML preview alignment

**Status:** PASS for preview synchronization; final player NOT IMPLEMENTED  
**Evidence:**
- `scripts/build-g04-student-html.mjs` now reads the latest raw-materials, thematic-concept and chapter metadata rather than relying on the stale production package as its content authority.
- It generates an explicitly labelled DRAFT PREVIEW / NOT FOR STUDENT RELEASE.
- The preview includes academic/student titles, scope, learning text, canonical session rows, planned video IDs and distinct HTML task IDs.
- `scripts/backtest-g04-html-preview.mjs` checks all nine chapters, all 48 session rows, theme titles, video/task IDs and the release-hold banner.
- The preview correctly states that final video assets are not available.

**Still required:** playable embedded video, synchronized captions/transcript, actual guided input, progressive interactive hints, explanatory feedback, independent practice, transfer, student evidence/progress handling, accessibility browser tests and teacher-private answer-key separation. A planning preview is not a final student player.

### BT-G04-005 — Thematic and cross-chapter coherence

**Status:** PARTIAL PASS  
**Evidence:**
- `docs/G04-CROSS-CHAPTER-COHERENCE.md` records prerequisites, scope boundaries, M09 dependency closure and the Numeria shared universe.
- Nara is established as recurring city guide; Danu is the M02 warehouse specialist; Dira is the M03 factory specialist; Bima/Lila/Raka/Timo/Sita remain local specialists; Nara returns for M09.
- M04 festival preparation is distinguished from M09 festival culmination.
- M09 raw/theme session examples have been synchronized after the cross-domain revisions.

**Still required:** complete content-level review of all story beats, character use, visual metaphors, chapter-to-chapter handoffs and every planned video/HTML item against the matrix.

### BT-G04-006 — Cara Cepat CADAS

**Status:** NOT PASS / PENDING  
Some methods remain candidate or untested. Do not force a shortcut into a chapter. Each method must be proven, benchmarked on edge cases and approved, or explicitly recorded as `NO_VALID_SHORTCUT`.

### BT-G04-007 — Production approval and derivatives

**Status:** HOLD  
- All nine `chapter.json` records now invalidate prior owner production approvals because the governing raw/theme/session maps changed.
- All nine `PRODUCTION-PACKAGE.md` files are marked HOLD and require regeneration/revalidation after academic gates pass.
- No final Canva/video/HTML production or student release is authorized.

## Current gate matrix

| Gate | Result | Evidence / open condition |
|---|---|---|
| Structural dossier CI | PASS | Latest verified run #535 SUCCESS |
| Official source crosswalk | PARTIAL PASS | Nine chapter crosswalks recorded; item-level source claims and human review pending |
| Session count and raw/theme IDs | PASS | 48 total; 36 online; 12 manual; CI validator |
| Activity minutes/workload | PENDING | Timed workload has not been measured |
| Arithmetic regression fixtures | PASS | Dedicated CI backtest |
| Full academic correctness | NOT PASS | Item/visual/rubric audit and human academic approval outstanding |
| Thematic continuity | PARTIAL PASS | Shared Numeria bridge documented; full content-level audit outstanding |
| Planned video → HTML mapping | PARTIAL PASS | IDs/tasks/hints/feedback plan synchronized |
| Final video assets | NOT IMPLEMENTED | No final G04 video files found |
| Final interactive student HTML | NOT IMPLEMENTED | Current output is a non-release preview, not the required player |
| Cara Cepat CADAS | NOT PASS | Candidate methods remain unapproved |
| External LLM audit | BLOCKED / NOT RUN | Vercel AI Gateway returned HTTP 403; no external report exists |
| Human academic approval | PENDING | Must be recorded separately |

## Decision

**G04 overall: NOT PASS. Batch 1: NOT PASS. Batch 2: NOT PASS. Batch 3: NOT PASS.**

Do not release or generate final video/HTML from the current preview. Continue internal correction and source/item review. External LLM acceptance is not complete.

## External LLM execution blocker

An attempt to invoke Anthropic Claude Sonnet 4.6 through the connected Vercel AI Gateway was rejected with HTTP 403. The provider response states that a payment method must be added in the Vercel dashboard to enable AI Gateway credits. No audit response was produced; no report has been written or represented as PASS. A plugin-directory search did not surface a direct Claude/Anthropic repository-audit connector.

For the requested *direct repository inspection*, the reliable fallback is to run the existing batch prompts in Claude Code with this repository opened and GitHub access enabled. The prompts are in `docs/G04-ITERATIVE-AUDIT-PROTOCOL.md`. Alternatively, after Vercel AI Gateway credits are enabled, the model can audit exact file snapshots fetched automatically from GitHub, but that method must be labelled snapshot-fed rather than live repository browsing.


---

## Addendum — internal retest after delivery-map integration

**Retest commit:** `ee902563ce5289e59104ea74ffa24b2322a8462f`  
**CI:** run #559 — **SUCCESS** (all five jobs: verify, player-browser-smoke, api-container-smoke, renderer-container-smoke, database-migration-smoke).

### Additional verified evidence

- Raw/theme session tables were fetched and compared directly: **18/18 dossiers** have identical session rows (IDs, type, objective, video plan, HTML handoff, hint/feedback and evidence).
- Chapter session counts: M01=4, M02=8, M03=8, M04=4, M05=8, M06=4, M07=4, M08=4, M09=4; **48 unique sessions**.
- Delivery master: **36 online + 12 manual**; 144 distinct online delivery IDs across video, guided HTML, independent practice and transfer.
- Every online delivery row has prerequisites, separate independent/transfer prompts, H1/H2/H3 and explanatory feedback, workload estimate, teacher follow-up and evidence.
- A separate `G04-SESSION-STUDENT-DELIVERY-MAP.md` now carries prompt/scaffold data without teacher-key columns. The student preview generator reads this file and does not read the teacher/QA master delivery map.
- CI validates the delivery map and generated preview, and all jobs passed on the retest commit.

### Limits and blockers that remain

- CI success proves deterministic repository checks, not source correctness or academic approval.
- The 20/25-minute online and 60-minute manual workloads are estimates, not measured learner-pilot results.
- Generated HTML remains a labelled draft preview, not the required interactive player: it does not yet implement answer input, response-triggered hints/feedback, evidence persistence or final embedded video.
- The student-safe map and preview generator are separated from the teacher/QA master. The remaining relevant check is to inspect learner-facing generated HTML/preview artifacts for answer-key leakage; repository visibility is not an acceptance blocker.
- All nine chapters still have `academicReview.status=PENDING` and `externalAudit.status=NOT_RUN`. The three batches therefore remain NOT PASS for academic/release acceptance.

**Internal retest decision:** PASS for the new structural/session/delivery-map/preview CI sub-gates only. Overall G04 and all three batch acceptance decisions remain **NOT PASS / HOLD**.


## Addendum — final internal verification of current G04 changes

**Current audited baseline:** `c76f002ec997bdad878f3b829012be83ddd89dae`  
**CI run #568:** **SUCCESS** — all five jobs passed, including verify, Chromium player smoke, API container, renderer container and database migration smoke.

Additional checks completed:
- 18/18 raw-materials/thematic-concept session tables are identical row-for-row.
- Canonical distribution is 4/8/8/4/8/4/4/4/4 = 48 unique sessions (36 online + 12 manual).
- Master delivery map contains 144 unique online delivery IDs (video, guided HTML, independent item, transfer item).
- Student-safe delivery map has 36 online rows and is cross-checked against the teacher master for exact prompts/IDs while omitting teacher-key columns.
- Student preview generator reads only the student-safe map, not the teacher/QA master.
- M09 fraction/data prompts now state mutually exclusive choices; regression guards passed.
- Internal arithmetic, cross-domain integration, dossier standards, session synchronization, delivery map, preview generation, unit/contract tests, lint, build and browser/container smoke checks passed.

**Scope of this PASS:** internal deterministic backtests and CI only. It does not equal external audit, full academic approval or release approval.

**Overall decision remains NOT PASS / HOLD for all three batches** because source/item-level academic review, workload pilot validation, external LLM reports and human academic approval remain open. The HTML remains a draft preview; final video assets and the interactive student player are not complete. Repository visibility is not an acceptance blocker for this academic/learning-quality audit.


## Addendum — G04 academic/source and session-media reconciliation (2026-12-12)

The latest internal work reconciled the earlier stale source and media findings:
- Official textbook page crosswalks are now recorded in all M01–M08 reference dossiers: M01 A–D pp. 4–27; M02 E–F pp. 28–38; M03 G–H pp. 39–47; M04 Chapter 1 I pp. 48–54 plus Chapter 3 pp. 85–102; M05 Chapter 2 pp. 55–84; M06 Chapter 4 pp. 103–138; M07 Chapter 5 pp. 139–176; M08 Chapter 6 pp. 177–194. M09 is explicitly integrated from M01–M08. These ranges establish source location, not item-level academic approval.
- 48-session baseline remains 36 online + 12 manual, distributed 4/8/8/4/8/4/4/4/4.
- Workload estimates: online O1 20 min, O2 20 min, O3 25 min; manual 60 min. Manual direct teacher explanation/demo is now capped at 15 min, with at least 45 min for student practice, technical discussion, feedback and transfer recheck.
- Video plan now reconciles 36 unique session-level segments and 204 planned video minutes across all nine chapters. CI includes a dedicated segment-count/duration regression.
- M01's incorrect “10 times” place-value proof was corrected. Its left-to-right comparison is classified as a standard place-value routine, not a separate shortcut.
- M05's unlike-denominator comparison guardrail was tightened; 2/3 vs 3/5 is teacher-only context, not a student task or algorithm.
- The student HTML generator continues to read the student-safe map; learner-facing output must still be checked for answer-key leakage.

Internal CI run #583 on commit `6f05574b37c596e576c90ba8830967be025d8af7` completed SUCCESS. Run #585 on commit `ffabfa1ad719225058c60057fa4a6b2c2c70fe8f` passed its verify job, including all deterministic backtests and the new manual-time/video-plan guards; the full workflow was still running when this note was prepared. Do not treat the verify job alone as full CI success.

**Overall G04 remains NOT PASS / HOLD.** Batch 1 needs item-level source/academic review; Batch 2 needs M05 mapping interpretation and M06 terminology/scope decisions; Batch 3 needs Q07 source resolution and M09 rubric-policy approval. All batches still require learner-pilot timing, independent external LLM review and human academic approval. External Claude audit was attempted but Vercel AI Gateway returned HTTP 403 due payment-method requirement; no external report was produced. Final video assets and final interactive player are not yet produced.


## Final internal CI verification — 2026-12-12

- Code baseline: `21673aa9df700916d3599fdfda183d7660b4f288`.
- CI run #586: **SUCCESS across all five jobs** — verify, player-browser-smoke, API container smoke, renderer container smoke, and database migration smoke.
- Verify job passed: dossier standards, raw/theme synchronization, arithmetic/worked examples, M09 cross-domain integration, 48-session delivery map, 36 video segment IDs/counts/durations, 12 manual-session 15-minute teacher-instruction cap, HTML preview synchronization and release hold.
- The transient CI failure in run #584 was caused by a malformed newline in the new manual-session regression script; the script was corrected in the next commit, and run #586 passed the corrected checks.
- Documentation-only baseline after the verified code commit: `132fe43e76d6ddb69db768005e40619846aa64f8` (CI run #587 was queued/in progress when this report was prepared).

**Internal CI: PASS. G04 academic acceptance: NOT PASS / HOLD.** CI does not replace external LLM review, learner pilot or human academic approval.
