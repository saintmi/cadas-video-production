## 24.20 PR #44 — session-focused HTML for all G04 chapters (2026-12-17)

**PR #44:** [Focus all G04 student lessons by session objective](https://github.com/saintmi/cadas-video-production/pull/44), merged to `main` as `94149416047850b29ceba75d5ac1902251833b84`.

**Defect corrected:** all nine G04 chapters previously repeated the chapter's complete student-material section in each standalone online-session HTML. Session tasks/objectives were different, but instructional content was not focused to the session. The builder now uses an explicit, fail-closed session-to-subsection map derived from each chapter's canonical raw materials and session delivery objectives.

**Coverage:**
- G04-M01: O1 reading/writing; O2 place value + composition/decomposition; O3 comparison/order + estimation.
- G04-M02: operation meaning, place-value algorithm/regrouping, mental strategy/estimation and story problems distributed across six sessions.
- G04-M03: multiplication/array, partitive/quotitive division, inverse relation and remainder distributed across six sessions.
- G04-M04: factors, multiples, additive patterns and unknown values.
- G04-M05: fraction meaning, equal-denominator comparison, equivalence, decimal and percent models.
- G04-M06: length, mass/estimation, and area/volume through units.
- G04-M07: plane-shape properties, composition/decomposition, and 3D shape retrieval.
- G04-M08: tables, pictograms, bar charts and responsible interpretation.
- G04-M09: shared Baca → Pilah → Rencanakan → Kerjakan → Periksa → Jelaskan framework remains available across integrated transfer sessions.

**Student/teacher boundary correction:** removed the M07-Q07 hold note from the student-facing section 2 while retaining the excluded item and its source-review hold in the teacher/QA item bank. The 36-session backtest now checks the expected section mapping for every online session and rejects M07-Q07 leakage.

**Retained artifact:** [G04 student HTML candidate artifact 17127093610](https://github.com/saintmi/cadas-video-production/actions/runs/50078002046), SHA-256 `f881b3e9fc7ef0763120eed031fe5021518b8f81958834c8a02cb438e5a62dbc`. Independent inspection confirms 36 standalone HTML sessions across nine chapters, 54 files total, and no M07-Q07/“enam bidang persegi”/HOLD-SOURCE-CHECK text in student M07 HTML.

**CI:** PR #44 workflow [#50077690433](https://github.com/saintmi/cadas-video-production/actions/runs/50077690433) completed **SUCCESS 6/6**. Post-merge main workflow [#50078002046](https://github.com/saintmi/cadas-video-production/actions/runs/50078002046) completed **SUCCESS 6/6**.

**Status boundary:** this closes session-content routing and student HTML packaging defects at technical/CI level. It does not mean G04 is ready for student release. All nine dossiers remain academic HOLD/PENDING; final Charon audio, instructional MP4, verified YouTube processing/publication, timed student workload/trial and fresh academic/owner disposition remain outstanding. No real Gemini provider call, production migration, AI queue activation, worker deployment or spend occurred.


---

## 24.19 PR #41 — session-specific G04-M01 student lesson content (2026-12-17)

**PR #41:** [Render session-specific G04-M01 lesson content](https://github.com/saintmi/cadas-video-production/pull/41), merged to `main` as `333ea532f99e0eccd50b86d57c446602669b06ba`.

**Defect corrected:** standalone M01 O1/O2/O3 HTML pages previously repeated the complete chapter-level material panel. The guided task and objective differed, but the instructional explanation was not scoped to the session. This weakened the intended progression and repeated unrelated content on every session page.

**Implementation:**
- O1 contains section A: reading/writing whole numbers and zero as a place holder.
- O2 contains sections B and D: place value plus composition/decomposition.
- O3 contains sections C and E: comparison/ordering plus estimation/reasonableness.
- The chapter-level preview retains the complete material; only standalone M01 session pages are focused.
- Missing/unknown session focus or missing source subsection fails the build rather than silently emitting incomplete content.
- Teacher-only answer material remains excluded from the student HTML.

**Regression evidence:** the G04 HTML package backtest now checks the exact section-to-session mapping for all three M01 sessions. The complete build still produces exactly **36 standalone G04 online-session HTML files** across 9 chapters (36 online + 12 manual canonical allocation). The M01 session pages were independently inspected from the retained artifact: O1=[A], O2=[B,D], O3=[C,E]; no teacher-only answer boundary text appeared in the student pages.

**CI:** PR workflow [#50075202244](https://github.com/saintmi/cadas-video-production/actions/runs/50075202244) completed **SUCCESS 6/6**. Post-merge main workflow [#50075672185](https://github.com/saintmi/cadas-video-production/actions/runs/50075672185) completed **SUCCESS 6/6**. The retained student HTML artifact is [artifact 17125504915](https://github.com/saintmi/cadas-video-production/actions/runs/50075202244), SHA-256 `14a306ad8ee1a7cbb12e88b662a11718c6e26a2259d876a5cb8f0a1cc5cf9723`.

**Status boundary:** this closes the session-content routing defect and proves the HTML build/browser pipeline. It does **not** make G04-M01 academically approved or release-ready. The output remains a draft preview. Real Charon audio, final instructional MP4, verified YouTube processing/publication, workload/student trial and renewed academic/owner decisions remain outstanding. No Gemini provider call, production DB migration, worker deployment, queue activation or spend occurred.

---

## 24.18 PR #37 — block duplicate paid calls when provider usage is ambiguous (2026-12-17)

**PR #37:** [Quarantine AI jobs when provider spend is ambiguous](https://github.com/saintmi/cadas-video-production/pull/37), merged to `main` as `a61d00789937ee513f1a7c517fe7e35ef3a0278d`.

**Exact-head CI:** run [#50058393018](https://github.com/saintmi/cadas-video-production/actions/runs/50058393018) completed **SUCCESS 6/6**. Disposable PostgreSQL specifically verified:
- Migration 0014 applies and replays after 0012–0013.
- `mark_ai_authoring_provider_request_started` is present and callable by the signed worker.
- A completed provider response with unreconciled usage returns terminal `blocked_usage`.
- A worker lease expiring after provider-request start is quarantined and cannot be claimed by another worker; the smoke test verifies no duplicate claim and attempt history is closed.
- Expired leases before provider-request start remain reclaimable.
- Existing queue, budget, private-RLS, S3 artifact and API/outbox smoke tests continue to pass.

**Post-merge CI:** run [#50058671039](https://github.com/saintmi/cadas-video-production/actions/runs/50058671039) completed **SUCCESS 6/6** (verify, API container, renderer container, AI worker container, PostgreSQL migration/queue smoke, Chromium player). Vercel preview status on this documentation/runtime merge is rate-limited by the current free plan; GitHub CI is green and no production deployment occurred.

**Runtime safety now enforced:** worker records `provider_request_started_at` immediately before invoking Gemini. Automatic client timeout retries are disabled. A timeout or transport failure after dispatch writes an explicit unknown-usage sidecar; the worker records `GEMINI_USAGE_RECONCILIATION_REQUIRED`. If the worker process crashes after provider-request start and loses its lease before finalizing usage, claim recovery moves the job to terminal `blocked_usage` rather than issuing a second paid call. Only expired leases with no provider-request start are automatically reclaimed.

**Operational consequence:** `blocked_usage` is intentionally not auto-retried. An operator must reconcile the provider request/usage and create a new job only after resolving the prior attempt. This may quarantine a job that crashed just before the provider actually received it; that conservative false positive is preferable to silently duplicating paid work. Do not bypass this hold.

**Production boundary unchanged:** migration 0014 is only applied in disposable CI. No production database migration, Gemini API call, price-policy insertion, enqueue, worker deployment or spend occurred. `AI_AUTHORING_QUEUE_ENABLED=false`; G04-M01 O1 remains draft-only and academic HOLD.

---

## 24.17 PR #35 — preserve provider usage on malformed/blocked responses (2026-12-17)

**PR #35:** [Preserve Gemini usage when structured output parsing fails](https://github.com/saintmi/cadas-video-production/pull/35), merged to `main` as `acad36f9a42ded0fb6edeb7d1c3be50dc30212ca`.

**Exact-head and post-merge verification:** PR workflow [#50055978817](https://github.com/saintmi/cadas-video-production/actions/runs/50055978817) completed SUCCESS 6/6. Post-merge workflow [#50056242460](https://github.com/saintmi/cadas-video-production/actions/runs/50056242460) also completed SUCCESS 6/6. The post-merge Vercel check for this commit is **SUCCESS**; this supersedes the earlier preview rate-limit failures on older commits.

**Cost-recovery behavior now covered:**
- On HTTP 200 responses that have no usable candidate, an empty structured response, or invalid JSON, the Gemini client attaches provider usage metadata, response ID, model and project context to the thrown error.
- The generator persists a private usage sidecar before propagating those failures.
- When the metadata is reconcilable, the worker charges prompt tokens and candidate + thinking output tokens even though the job fails to produce a usable draft.
- When metadata is missing or includes unpriced categories, the worker records `GEMINI_USAGE_RECONCILIATION_REQUIRED`, response ID and raw token metadata for follow-up. It does not silently mark the job successful or invent a price.
- A mocked-provider regression test verifies usage and request identity survive a malformed JSON response.

**Remaining limitation:** if the provider returns no usage metadata at all, the exact billed amount cannot be reconstructed from the response. The job is recorded as requiring usage reconciliation, with provider request ID where available. This is intentionally distinct from a zero-cost result.

**Production activation remains blocked:** no actual Gemini generation, pricing-policy insertion, production enqueue, persistent database migration or worker deployment was performed. `AI_AUTHORING_QUEUE_ENABLED=false`; G04-M01 O1 remains draft-only and academic HOLD. Before first paid pilot, owner approval must confirm the effective-dated Standard paid pricing policy and per-job cap; current official rates are recorded in section 24.16.

---

## 24.16 PR #32 merged; post-merge CI and Gemini pricing/cost audit (2026-12-17)

**PR #32:** merged to `main` as `cc07f7d6085b9809616b12d7dab85b469b57ff78`. The squash-merge tree exactly matched the tested PR head tree at `84c76afedf033dc558383549cc19f413f5dada73`; no code differences were introduced by the merge. Post-merge workflow run [#50053937262](https://github.com/saintmi/cadas-video-production/actions/runs/50053937262) completed **SUCCESS, 6/6**: verify, database migration smoke, API container, renderer container, AI authoring worker container and Chromium player. Vercel preview returned the free-plan build-rate-limit failure; this is not a production deployment and does not invalidate GitHub CI.

**Provider model and pricing source checked:** Google's official Gemini model catalog lists stable model ID `gemini-3.8-flash`. The official Gemini Developer API pricing page currently lists Standard paid-tier rates per 1M tokens:
- Through 2026-12-31: input **$0.75**, output **$3.75** (output price includes thinking tokens).
- From 2027-01-01: input **$1.50**, output **$7.50**.
- Batch has a separate 50%-lower rate, but CADAS's current worker calls synchronous `generateContent`; Batch rates must not be applied to this runtime.
- Free tier is not selected for private student/teacher material because Google's pricing page says free-tier content may be used to improve products; paid tier says content is not used to improve products.

Official references: [Gemini models](https://ai.google.dev/gemini-api/docs/models), [Gemini Developer API pricing](https://ai.google.dev/gemini-api/docs/pricing). Pricing is a dated source snapshot, not an approved database policy. The immutable pricing table should receive two separately approved records with non-overlapping effective windows only after the owner approves model, service tier and spending limits. No rates have been inserted into production.

**P0 billing defect discovered after PR #32:** the worker previously passed `candidatesTokenCount` alone as billable output. Gemini 3.8 Flash output price includes `thoughtsTokenCount`; ignoring it can understate actual cost and budget consumption. Google documents `maxOutputTokens` as a combined cap for candidate plus thinking tokens on Gemini 3.8 Flash. The worker's database cost function already calculates whatever output count it receives, so the missing piece is accurate normalization and propagation from provider metadata.

**Remediation:** PR [#33 — include Gemini thinking tokens in AI authoring cost accounting](https://github.com/saintmi/cadas-video-production/pull/33) adds strict usage normalization:
1. Billable output = `candidatesTokenCount + thoughtsTokenCount`; preserve both raw counts and reconciled total in the generation manifest/private sidecar.
2. Enforce output-token ceilings against the combined billable output, not only visible candidate text.
3. Charge the combined value in normal completion and failure-sidecar recovery, so academic validation failure does not lose the thinking-token cost.
4. Reject non-zero tool-use or cached-content token categories until separately priced; reject missing/inconsistent usage rather than silently recording an understated amount.
5. Add deterministic unit tests for explicit thinking usage, reconciliation fallback, zero thinking, invalid metadata and unsupported billing categories.

PR #33 merged to `main` as `f1d0a935ef8344f7ee782000ea8ef7665a635dcc`; exact-head CI and post-merge main CI both completed SUCCESS 6/6 (post-merge run [#50054956295](https://github.com/saintmi/cadas-video-production/actions/runs/50054956295)). Vercel preview remains rate-limited by the free plan; no production deployment was attempted. No Gemini provider call, pricing-policy registration, production enqueue, production migration or worker deployment is performed. `AI_AUTHORING_QUEUE_ENABLED` remains false; G04-M01 O1 remains draft-only and academic HOLD.

---

## 24.15 AI authoring worker integration — implementation and verification (2026-12-17)

**Implementation:** PR [#32](https://github.com/saintmi/cadas-video-production/pull/32), dedicated Gemini AI authoring worker, authenticated enqueue/status/pricing API, deterministic G04-M01 O1 source pin, dedicated worker container, and migration 0013 budget preflight. This section supersedes the earlier PR-head snapshots in the feature branch's development history.

**Exact-head verification before base synchronization:** commit `5c5bf99740607962eb8c824a528828b4429f6540`; workflow run [#50045541539](https://github.com/saintmi/cadas-video-production/actions/runs/50045541539) completed **SUCCESS, 6/6** (`verify`, `database-migration-smoke`, `api-container-smoke`, `renderer-container-smoke`, `player-browser-smoke`, `ai-authoring-worker-container-smoke`). Vercel preview check for the same commit was SUCCESS/READY. No production deployment is implied.

**Merge-base synchronization:** main had advanced one commit beyond PR #32's original base because PR #31 merged the canonical roadmap and migration documentation. The PR branch is being synchronized with that exact main commit using a two-parent merge commit; do not squash or merge until the synchronized head receives a fresh full CI and Vercel pass. The repository ruleset `protect-main` requires five exact check contexts: `verify`, `api-container-smoke`, `renderer-container-smoke`, `database-migration-smoke`, and `player-browser-smoke`. The separate AI worker container smoke is additionally required by the workflow, even though it is not one of the five ruleset contexts. Do not bypass the ruleset.

**Implementation facts:** migration 0013 adds signed-worker budget preflight; the dedicated worker verifies pinned source/prompt hashes and Google Cloud project mapping, enforces attempt/token/budget limits, invokes Gemini only when actually run, compiles a draft HTML candidate, and stores student/teacher-private/manifest/HTML artifacts separately. API enqueue is disabled by default. The deterministic fingerprint command does not call Gemini.

**Remaining integration-test gap:** the current CI demonstrates disposable PostgreSQL lifecycle/migration, S3-compatible artifact registration/read-back, worker image build, API/container and Chromium checks. It does not yet establish full crash/failure injection for partial multi-artifact upload, lease loss during provider generation, duplicate delivery across worker restarts, or an end-to-end live Gemini response with usage reconciliation. Add isolated mocked-provider and disposable-storage tests for these cases before treating worker failure recovery as fully proven.

**Operational and academic boundary:** no persistent database migration, production worker deployment, production queue enablement, real Gemini call, price policy registration, or spend occurred. No prices or Google Cloud project IDs are guessed. G04-M01 O1 remains a draft-only pilot and academic `HOLD`; source-level academic review, teacher/student answer boundary, equivalent-answer grading, human approval and final media evidence remain required. Do not expand to other sessions until the pilot is accepted.

---

# CADAS Automatic Material Generator — Master Execution Roadmap

**Document role:** Single source of truth for the CADAS-wide Automatic Material Generator across all subjects, grades, curricula and future material domains, including academic source refinement, AI backtesting, video, integrated HTML, release operations and change control.  
**Repository:** saintmi/cadas-video-production  
**Product owner:** CADAS owner  
**Execution owner:** CADAS production lead  
**Status:** REFINEMENT BASELINE — G04-M01 session-specific HTML routing fixed and CI-verified (PR #41); academic/media/release HOLD remains. G04 has 36 draft HTML session packages; not approved for student release.  
**Audit snapshot:** 2026-12-17 (independent full audit dated 2026-12-14 retained as historical baseline; implementation evidence refreshed through PR #41).  
**Current `main` baseline:** `333ea532f99e0eccd50b86d57c446602669b06ba`.  
**Latest verified full CI for `main`:** Run #50075672185 — SUCCESS, 6/6 jobs PASS at `333ea532f99e0eccd50b86d57c446602669b06ba`. G04-M01 session-specific HTML routing is merged; academic, real-media and release gates remain open.  
**Independent audit:** `CADAS-Independent-Audit-Report` dated 2026-12-14; audit inspected `c6b527b0` and executed the local test battery in a scratch copy. Its findings are reconciled in Section 0.0.2 below.  
**Historical CI:** Run 1033 / 49129267208 at `6309d64b89dbd28ba008765a98d817da7f8bec72`; Run #1113 / 49235070162 at `faf5090ce67eb98541dd51a151692fde32b22c3b`; both 5/5 PASS at their respective commits. Run #1111 root cause is recorded in Section 0.0.1; runs #1147–#1151 were later failed privacy-backtest/delivery-map iterations and were superseded by passing runs from #1152 onward through #1166.  
**Branch policy:** main only, as currently declared by repository governance  
**Release rule:** No student-facing package may be released until the exact source, assets, QA evidence, and required human approvals are bound to one immutable release manifest.

## 0.0.1 — Audit and corrective action, 2026-12-14

**Scope:** G04-M01 student-HTML answer-key boundary, owner-accepted repository exposure risk, and roadmap evidence freshness.

- **Root cause confirmed for CI #1111:** `scripts/backtest-g04-html-preview.mjs` compared every teacher-master answer-key cell as a literal substring against the complete student HTML. The short key `80` is also valid student-facing feedback ("8 pada puluhan bernilai 80"), so the test produced a false positive. This is a validator defect; it is not evidence that the builder imported the teacher master.
- **Corrective change:** replace bare-answer substring matching with structural checks: builder source must read only `G04-SESSION-STUDENT-DELIVERY-MAP.md`, student map header must not declare answer-key columns, and student HTML must not serialize private answer-key field names. Retain the three teacher-master rows as a fixture, but do not reject common numerical values solely because they occur in student learning content.
- **Repository exposure — ACCEPTED RISK, NOT A RELEASE BLOCKER:** repository visibility is PUBLIC (`private:false`) and teacher/QA source materials include answer keys. The owner has clarified that this is an ordinary learning/practice product for SD/SMP students, not a high-stakes national examination; the low likelihood of students searching the repository does not justify blocking production. Keep this exposure documented as an accepted operational risk. No repository visibility change, key relocation, or history rewrite is required for M01 progression unless the owner later changes this decision. The separate student-delivery boundary remains mandatory: generated student HTML/video/public lesson assets must not expose teacher-only answer keys or private rubrics.
- **Release/academic gates remain OPEN:** M01 has no measured Grade-4 pilot evidence, no renewed owner approval for the current dossier hashes, no independent academic approval, and no verified final MP4/YouTube publication records. The previous owner approval was invalidated by later source/session revisions.
- **Backtest result:** CI #1113 / 49235070162 completed SUCCESS with 5/5 jobs PASS. The `verify` job passed chapter standards, G04 preflight, session/raw-theme synchronization, arithmetic fixtures, M09 integration, session delivery map, video/session plan, dependency audit, typecheck, unit tests, lint, production build, worker compilation, HTML build, HTML privacy backtest, and YouTube HTML backtest. The player-browser job also passed both checkpoint-player Chromium and integrated G04 HTML Chromium tests. API container, renderer container and database migration smoke jobs passed. CI #1112 / 49235038930 independently passed `verify` after the validator correction; #1113 validates the full main-head commit including this roadmap record. A green CI is technical evidence only and must not change academic or release status.
- **Disposition:** G04-M01 remains `HOLD` for academic and production evidence only: source traceability/review, measured learner workload, fresh owner approval for current hashes, qualified academic review, and verified final media/release evidence. Public-repository visibility is not a blocker under the owner's accepted-risk decision. M02 remains blocked by the user's sequencing rule until M01's required academic and production gates are closed. The student HTML answer-key boundary remains a technical acceptance criterion.

**Required evidence for M01 closure:** (1) latest CI run and logs; (2) independent inspection of generated M01 HTML and student/teacher source boundary; (3) measured student pilot report or owner-approved disposition of pilot requirement; (4) fresh owner and qualified academic approvals bound to exact source hashes; (5) final media verification and release manifest. Repository privacy remediation is not required under the accepted-risk decision.

## 0.0.2 — Independent full audit and roadmap reconciliation, 2026-12-14

**Audit source:** `CADAS-Independent-Audit-Report` (33-page PDF and DOCX), read-only audit of `main` at `c6b527b0b1f5303dd25e04c7cbc117e0d5ca10e3`. The auditor inspected the full 2,828-line roadmap, maintained documentation (excluding content review of the 56-file legacy-source archive), 509 files under `production/`, 17 Vitest files (89 cases), 9 executable validators/backtests, 2 Playwright browser smokes, both CI workflows and migrations 0001–0007. It ran the local test battery in an isolated scratch copy and independently recomputed 85 arithmetic claims. Three subsequent main commits (`c3ad5c2`, `8199815`, `107e129`) updated the blocker register, operations handoff and arithmetic fixture count; those commits are documentation changes and do not constitute fixes for the code/runtime findings below.

**Evidence boundary:** audit findings are verified against the audited implementation commit unless explicitly marked otherwise. The latest verified full CI remains #1166 at parent commit `c6b527b0`; it is not evidence that the three later documentation commits passed CI. External YouTube, Vercel, Voice Studio and Neon service state was not inspected. The auditor did not read the 56 archived legacy-source documents in full and did not inspect the external legacy MP4. Thematic-concept files were checked mainly by inventory and synchronization tests, not all read in full. Treat those limitations as open verification boundaries, not negative findings.

### 0.0.2.1 — Audit verdict

- **Architecture:** RETAIN AND CORRECT. Do not rewrite the architecture. Existing dossier corpus, deterministic validators, fail-closed HTML builder, player, API, database migrations and FFmpeg renderer are valuable foundations; the audit found specific wiring, lifecycle, reproducibility and authorization defects.
- **G04 structure:** VERIFIED — 9 chapters, 48 sessions, 36 online + 12 manual.
- **Academic arithmetic:** VERIFIED within the audit scope — 85 independently recomputed arithmetic claims passed; repository arithmetic backtest contains 81 labeled fixtures across 8 arithmetic-relevant chapters. M07 is geometry-focused and is not included in arithmetic fixture coverage.
- **Student HTML:** Draft HTML for all nine chapters was generated and Chromium-tested in the audit; mobile and desktop viewport checks found no horizontal overflow. The literal Markdown emphasis asterisks in “*Codebreaker*” remain a cosmetic rendering defect (B-22). Draft HTML is not a release.
- **Production media:** NOT READY. The audit found no audio or video media files in the repository and no accepted final student package. A legacy MP4 is documented outside the repository but was not inspected. No real G04 Charon WAV, final MP4, verified YouTube publication record or real-video HTML binding was evidenced.
- **Academic approval:** NOT APPROVED. All nine chapter metadata records remain pending/invalidated for formal approval; M01 Gemini disposition is HOLD. Internal arithmetic/content checks do not replace qualified independent academic review, owner approval or workload evidence.
- **Control plane:** NOT PRODUCTION-READY. The audit identified an artifacts INSERT RLS-policy regression in migration 0006, missing lifecycle transitions and no durable queue consumer. These claims require corrective regression tests before the control plane can be treated as production-capable.
- **Fresh install:** FAIL at audited commit. A fresh `npm ci` failed because the committed lockfile was out of sync; CI regenerated the lockfile and therefore masked this reproducibility defect.

### 0.0.2.2 — Consolidated findings and required dispositions

The external report's B-IDs are retained as audit traceability identifiers. They are not a second task registry; implementation work must be assigned to existing roadmap task IDs where possible.

| Audit ID | Priority | Finding at audited commit | Roadmap disposition / required action |
|---|---|---|---|
| B-01 | P0 | No valid qualified independent academic approval for any G04 chapter; prior owner record invalidated by source/session revisions. | Keep G04-001/G04-003 and all chapter release gates HOLD until hash-bound independent academic review and fresh owner approval. |
| B-02 | P0 | No accepted final learning media; no real G04 WAV/MP4/publication/HTML package evidenced. | Keep PROV-002, MEDIA-001–006 and REL-003 open until one real M01 session is produced and verified end-to-end. |
| B-03 | P0 | Claim-level source verification incomplete, especially M02–M09; M01 source excerpts improved but revised-hash re-audit remains. | Continue G04-002 chapter-by-chapter; do not treat source references alone as claim-level verification. |
| B-04 | P0 | Audit finding: migration 0006 removed the worker artifact INSERT policy. Forward-only migration 0008 now introduces signed worker identity, non-login NOBYPASSRLS worker role, isolated function owner, lease-bound artifact policy, and queue-driven lifecycle transitions; CI #1202 is the first runtime verification. | Require CI #1202 5/5 and retain real persistent-environment security review before production migration. Do not rewrite migrations 0001–0007 or migrate production without approval. |
| B-05 | P0 | Roadmap/board inconsistencies and stale evidence at audited commit. | Reconciled in this update: baseline/CI evidence, fixture count, duplicate G04-000 row and aggregate task statuses are corrected. |
| B-06 | P1 | Lockfile drift was corrected and CI now uses committed-lockfile `npm ci`. CI #1182 passed 5/5 on the workflow with no regeneration step. | CLOSED — retain committed-lockfile `npm ci` as a required CI gate. |
| B-07 | P1 | Duplicate/dead YouTube integration implementations across `src/youtube/` and scripts. | Consolidate only after call-graph verification; keep one tested implementation per concern. Defer until it is needed for the real publication path; no blind deletion. |
| B-08 | P1 | No measured Grade-4 learner workload evidence. | Keep M01 workload gate open; run the approved timed pilot or obtain explicit owner-approved disposition, without inventing timings. |
| B-09 | P1 | Persistent runtime/storage not provisioned or verified. | Keep RUN-001–005 gated by explicit owner authorization and the minimum pilot requirement; do not provision services as part of documentation reconciliation. |
| B-10 | P1 | Public repository exposure was still listed as a release blocker in the old register. | Corrected in blocker register commit `c3ad5c2`: accepted operational risk; student-facing answer-key separation remains mandatory. |
| B-11 | P1 | Three maintained documents referenced the deleted teacher-master delivery map. | Integrated audit reference corrected in commit `10c9d5c`; verify any remaining references by repository-wide search before closing. |
| B-12 | P2 | `GET /api/releases/:id` lacked project-membership/role scoping in the audited code. | Add an IDOR negative test and scope the route consistently with neighboring project-scoped endpoints before release. |
| B-13 | P2 | Some scripts/creative assets are G04-specific. | Do not generalize prematurely; parameterize only when the second subject/program is actually onboarded. |
| B-14 | P2 | Preflight approval gaps warn rather than fail. | Preserve developer preflight behavior; add a distinct release-time approval-enforcement gate before MEDIA-001/REL-003. |
| B-15 | P2 | Stale CI claims in several operations documents. | Blocker register and handoff have been refreshed by commits `c3ad5c2` and `8199815`; update the EDU3D plan's stale in-flight run note. |
| B-16 | P2 | VIDEO-FACTORY-QA lists gates without executable command mapping. | Add a concise gate-to-command mapping to the existing standard; do not duplicate the policy. |
| B-17 | P2 | Archived legacy preview HTML contains teacher answers and a third-party video, but is stamped do-not-publish and is not used by the active generator. | Keep archived and excluded; add/verify a release-time rule that archive paths cannot enter student packages. |
| B-18 | P2 | Several tests are mock-heavy or inspect SQL text rather than runtime behavior. | Prioritize real regression coverage for RLS, lockfile integrity and release-route authorization; retain useful mocks as unit tests. |
| B-19 | P2 | No durable queue consumer claims render jobs; worker was only a CLI/renderer component at the audit baseline. | CLOSED at source/CI level by the DB-backed worker consumer, private S3-compatible adapter and CI #1233 end-to-end render/recovery proof. Keep persistent deployment gates separate. |
| B-20 | P2 | YouTube HTML backtest writes fixtures into the repository tree during execution, then restores them. | Move fixtures to a temporary copy to make tests side-effect-free. |
| B-21 | P2 | Session-row parser duplicated across four scripts; prior parser drift caused CI failures. | Extract one shared parser with positive/negative fixtures when correcting the parser/test path; avoid unrelated refactor. |
| B-22 | P3 | Markdown emphasis markers appear literally in rendered M01 text. | Correct builder text normalization and add a regression assertion. |
| B-23 | P3 | M06 Q08 table row has an extra cell. | Correct the table structure and validate column counts. |
| B-24 | P3 | M03 shortcut-status labels are inconsistent. | Harmonize labels without changing the academic scope decision. |
| B-25 | P3 | Fixture count was recorded as 64 rather than 81. | Corrected in this update and companion integrated-audit document commit `107e129`. |
| B-26 | P3 | Several modules appear unused/dead in the audited call graph. | Verify references/build outputs before removal; do not delete based only on search count. |
| B-27 | P3 | GitHub Actions use mutable major tags and workflow Node versions differ. | Pin action SHAs and align Node versions through a separately tested maintenance task. |
| B-28 | P3 | Duplicate sentence in M05 domain note. | Remove during the next scoped M05 content correction. |
| B-29 | P3 | HTML player contract describes generated output paths that are not committed source artifacts. | Clarify that these paths are generated/CI artifacts until an approved release package is stored. |

### 0.0.2.3 — Findings not to misinterpret

1. **No redesign:** the audit explicitly recommends retaining the architecture and correcting specific defects.
2. **No public-repository remediation:** owner-accepted repository visibility risk is settled. Keep the separate student-output privacy gate.
3. **No blanket deletion:** B-07 and B-26 require call-graph/build verification before any module removal.
4. **No premature generalization:** G04-specific constants are acceptable for the first pilot unless they block a second subject/program; the product architecture and roadmap remain CADAS-wide.
5. **No external service claim:** YouTube, Voice Studio, Vercel and Neon were not live-tested by the auditor.
6. **No production approval:** a generated HTML page, screenshot, synthetic render, successful CI or arithmetic recomputation does not constitute academic approval or production release.

### 0.0.2.4 — Batch 0 reconciliation state

The following documentation corrections are already present in main after the audited implementation commit:
- `docs/operations/BLOCKER-REGISTER.md` refreshed to CI #1166 and owner-accepted public-repository risk (commit `c3ad5c2`).
- `docs/operations/OPERATIONS-HANDOFF.md` refreshed to CI #1166 and clarified YouTube upload/processing implementation versus unverified real-channel E2E; Canva optional and OCR non-prerequisite (commit `8199815`).
- G04 integrated audit arithmetic fixture count corrected to 81 across 8 arithmetic-relevant chapters (commit `107e129`).

Still requiring document reconciliation:
- Update the three broken canonical references identified in B-11.
- Refresh the EDU3D plan's stale CI/in-flight status (B-15).
- Add gate-to-command mapping to VIDEO-FACTORY-QA (B-16).
- Reconcile this roadmap's execution board and current baseline (this change).

**Current main HEAD before this roadmap update:** `107e1295223167595439209934a605e763256d32`. CI #1166 verifies its parent implementation baseline `c6b527b0`; a CI result for the documentation-only commits through `107e129` was not found during this audit. The updated roadmap commit must receive its own CI run before GOV-002 can claim current-HEAD CI verification.

---

---

## 0.0.3 — Corrective implementation progress after independent audit

**Main HEAD:** `5a15899461c43de5ac41d0ee4139c413191e8405`.  
**CI:** Run #1175 / 49339622551 was queued when this note was written; no PASS claim is made. Latest fully verified CI remains #1166 at the audited implementation baseline `c6b527b0`.

### Completed changes in this corrective cycle

| Finding | Change | Commit | Verification boundary |
|---|---|---|---|
| B-12 release read IDOR | `GET /api/releases/:id` now resolves the release's project and checks the caller's project membership/role before returning release details; unauthorized and missing releases both return 404. | `b70427a2160571cbdb5d0a047a88b7136d378da4` | Regression test added in `cac7e1515d34ebcf1154fe565e5e91829a948ca8`; awaiting CI #1175. |
| B-11 stale session-map reference | G04 integrated audit now points to the canonical `G04-SESSION-STUDENT-DELIVERY-MAP.md`. | `10c9d5cddaa278c46cf81d3aa588182d2cf116e0` | Link/path reconciled against current main tree. |
| B-15 stale EDU3D CI note | Replaced obsolete run #49061435544 in-flight note with the audited CI #1166 baseline and explicit requirement to verify later commits separately. | `55533031042404e633ee6114f7e9419bd2cc9819` | Documentation correction; not a new CI result. |
| B-16 QA command map | Added executable gate-to-command mapping to canonical `production/standards/VIDEO-FACTORY-QA.md`. | `5a15899461c43de5ac41d0ee4139c413191e8405` | Commands mapped to existing package scripts/CI jobs; CI pending. |

### Still open — do not mark resolved

- **B-04 (P0):** CLOSED at source/CI level after migration `0008_signed_worker_context.sql` passed CI #1212 5/5, including real disposable-PostgreSQL signed worker, NOBYPASSRLS, lease-bound artifact and lifecycle regression. Do not restore `app.worker_identity='true'`; do not apply migration to persistent production DB without approval.
- **B-06 (P1):** CLOSED after CI #1182 passed 5/5 with committed-lockfile `npm ci`; #1183 and #1184 also passed 5/5.
- **B-19 (P2):** CLOSED at source/CI level by CI #1233 / 49391145968 (5/5). The long-running worker now consumes PostgreSQL render jobs, reads checksum-pinned assets from S3-compatible storage, renders/audits MP4, persists MP4 + audit evidence, and recovers expired leases. The API enqueue flag remains disabled until persistent infrastructure is separately provisioned and verified.
- **B-01/B-03/B-08:** M01 remains academically HOLD pending revised-hash source traceability, qualified independent academic review, measured workload evidence or explicit owner-approved disposition, and fresh owner approval. These cannot be self-approved by code changes or this assistant.
- **Current CI:** CI #1212 / 49344230477 passed 5/5 on implementation commit `2a625dbe`; the roadmap/operations documentation updates after that are documentation-only and still require their own CI confirmation.

### Immediate next engineering order

1. Keep RUN-003 and RUN-004 persistent-runtime gaps separate from B-19 source/CI closure: production bucket controls, outbox downstream publisher and operator controls still need scoped decisions/evidence.
2. Keep migrations 0008–0011, worker credentials, persistent DB setup and deployment behind explicit owner authorization; do not enable `RENDER_QUEUE_ENABLED` yet.
3. Continue M01 source/academic closure in parallel; obtain qualified independent review and fresh owner approval rather than fabricating approvals.

---

## 0.0.4 — Lockfile reproducibility repair, 2026-12-14

- CI #1179 / 49339884386 passed 5/5 at `ab9600a6bc50996b0a58fb9c4b6366011cd0ea8e`, verifying the API release-read authorization correction and regression test plus documentation fixes.
- CI #1180 / 49340015920 passed 5/5 at `1ea410a25a27926a14d3b286fe4cbde08bff55e4`. During that run, npm generated a complete 150,236-character package lockfile from the current `package.json`; the lockfile was retained as a short-lived Actions artifact for inspection.
- CI #1181 / 49340217596 ran the generated-lockfile workflow and committed the resulting lockfile to main as `4bdcea943a867df7fe79923d7b21b4a9ee1b0b7d` (`chore(deps): synchronize package lockfile`). The committed lockfile root dependency declarations now match `package.json`.
- The temporary lockfile-artifact and auto-commit workflow logic was removed. CI now runs only `npm ci --no-audit --no-fund` against the committed lockfile; no dependency regeneration occurs inside the validation step.
- Workflow cleanup commit: `11827e8ec427bb9dde79666f9a72f894d26e08b0`. CI #1182 / 49340407852 passed 5/5, proving committed-lockfile `npm ci` without regeneration. CI #1183 and #1184 also passed 5/5.
- The #1179/#1180 passes do not close B-04, B-19, M01 academic approval, learner workload, or real-media production.

---

## 0.0.5 — Signed worker security correction and queue intake hold, 2026-12-14

- **CI baseline:** #1182 (49340407852), #1183 (49340542850), and #1184 (49340566830) each completed 5/5 PASS. This confirms the prior lockfile/API/documentation batch.
- **B-04 implementation:** migration `0008_signed_worker_context.sql` adds a separate worker HMAC secret, short-lived signed worker claims (`audience`, `workerId`, `expiresAt`), a non-login `NOBYPASSRLS` worker role, and a separate non-login `BYPASSRLS` function-owner role with narrow table grants. Queue claim/heartbeat/finish functions now require the authenticated worker ID. Artifact insertion is permitted only for the worker's active lease and matching job/video/manifest. Worker claim/finish updates video lifecycle states, including explicit terminal `render_failed`.
- **Regression coverage:** CI migration smoke now applies migration 0008, signs worker claims, rejects a forged worker ID, exercises claim/heartbeat/retry/reclaim, inserts an artifact as the worker role under its active lease, and finishes the job. Unit contract tests cover the migration policy and runtime test asserts enqueue is disabled by default.
- **Queue safety:** the API render enqueue path now returns `503 RENDER_QUEUE_DISABLED` unless explicitly enabled. The default remains disabled because no long-running render consumer or object-storage adapter is implemented/verified. Do not enable `RENDER_QUEUE_ENABLED=true` in a persistent environment.
- **CI correction history:** #1202 (49342704811) exposed a SQL function delimiter defect; #1206 (49343260112) exposed a missing function-owner video read privilege; #1208 (49343777727) exposed recursive RLS evaluation; #1209 (49344001794) exposed a missing safe function EXECUTE grant for API-side policy evaluation. Corrections were committed in `0d82874`, `5a282eb`, `c2d25ec`, `f09dece`, and `2a625db`. CI #1212 / 49344230477 then passed 5/5 on the exact implementation commit.
- **B-19 remains OPEN:** queue SQL primitives are not a production consumer. The missing worker service must fetch immutable source assets from object storage, invoke the renderer, persist outputs and checksums, heartbeat/cancel on lease loss, retry safely, and prove restart recovery. Do not claim end-to-end queue completion.
- **Persistent DB boundary:** migration 0008 has only been added to source and disposable CI. No persistent DB has been migrated and no worker/API production credentials have been provisioned.

---

## 0.0.6 — Worker security regression closed; runtime consumer remains gated, 2026-12-14

- **CI #1212 / 49344230477:** PASS 5/5 at implementation commit `2a625dbe146f9682301dde33e5530c471650e21b`. Jobs: verify, database-migration-smoke, api-container-smoke, renderer-container-smoke, player-browser-smoke.
- **B-04 CLOSED at source/CI level:** migration 0008 is forward-only; it authenticates worker identity using a short-lived HMAC claim, uses a non-login `NOBYPASSRLS` worker role and separate non-login `BYPASSRLS` function owner, restricts worker data visibility to an active lease, binds artifact insertion to the worker/job/video/manifest, and advances lifecycle on claim/completion/failure. PostgreSQL CI proves signed claim, retry/reclaim, artifact insertion under the active lease, and successful lifecycle completion.
- **Security regression history:** #1202 failed on SQL delimiter; #1206 on missing function-owner privilege; #1208 on recursive RLS; #1209 on missing safe function EXECUTE grant. Each was fixed and the final exact implementation commit passed #1212. Keep this failure history visible.
- **B-19 remains OPEN:** no long-running render consumer or object-storage adapter exists. API enqueue remains disabled by default and returns `503 RENDER_QUEUE_DISABLED`; do not set `RENDER_QUEUE_ENABLED=true` until real source retrieval, rendering, artifact persistence/checksum, lease-loss handling, retry/dead-letter, restart recovery and E2E tests are implemented and verified.
- **Persistent runtime remains gated:** migration 0008 is only applied in disposable CI; no persistent database migration, worker credentials, deployment, or publication was performed. CI PASS does not authorize these actions.

---

## 0.0.7 — Durable worker and object-storage consumer completed at source/CI level, 2026-12-15

- **Implementation commit:** `97e51cebce6762682ec1fbca29a8f32d5a8dca1b`.
- **CI #1233 / 49391145968:** SUCCESS, 5/5 jobs PASS: verify, database-migration-smoke, api-container-smoke, renderer-container-smoke and player-browser-smoke.
- **B-19 CLOSED at source/CI level.** The renderer is no longer only a CLI. `worker/queue-consumer.ts` runs a long-lived PostgreSQL polling loop and can also execute one job for controlled tests.
- **Object storage:** `worker/object-storage.ts` implements S3-compatible SigV4 bucket/object access. Source assets must use private `s3://<bucket>/<key>` URIs and immutable SHA-256 values. The worker verifies each downloaded source; MP4 is uploaded under a content-addressed key and the per-job JSON audit report is stored separately.
- **Render and acceptance:** worker requires a PASS `pre_render` validation whose input hash matches the exact manifest hash (migration 0011). It resolves slide/audio asset IDs, downloads assets, renders with FFmpeg, runs `auditRenderedMedia` for resolution/duration/decode/black-frame/frozen-frame/audio checks, then uploads MP4 and audit JSON. Both artifacts are registered with URI, SHA-256, MIME type, byte size and metadata.
- **Lease and security boundaries:** migration 0009 permits manifest reads only for the worker's active lease; migration 0010 permits narrowly scoped artifact reads for idempotent registration; migration 0011 permits reads only of the active job's validation record. Migration 0008 remains the signed HMAC worker identity/lease/artifact-write foundation. The worker uses a dedicated non-owner login that can assume only `cadas_video_worker`; no worker login receives BYPASSRLS.
- **E2E proof:** CI creates disposable PostgreSQL and S3-compatible storage, uploads generated slide/audio fixtures, runs the actual worker/FFmpeg path, verifies both output artifacts by downloading them again and checking SHA-256, confirms job/video lifecycle completion, and simulates a crashed worker through an expired lease that is reclaimed and completed on attempt two. Duplicate MP4 artifact registration is idempotent.
- **Remaining boundaries:** CI fixtures are synthetic integration inputs, not real G04 lesson assets. No persistent database migration, production bucket, worker credentials, service deployment, real G04 MP4, YouTube publication or student playback was performed. API enqueue remains disabled by default; do not set `RENDER_QUEUE_ENABLED=true` until the persistent environment and operational controls are explicitly authorized and verified.
- **RUN-003 remains PARTIAL:** adapter code and disposable S3 E2E pass; production private-bucket policy, versioning/Object Lock, retention, backup and restore remain unverified.
- **RUN-004 remains PARTIAL:** the PostgreSQL-backed consumer is verified. A separate outbox publisher for downstream event subscribers, operator pause/resume/cancel controls and persistent-runtime fault drills remain open. The render worker directly polls the transactional `render_jobs` table; no external message broker is introduced.
- **RUN-005 remains BLOCKED:** no production deployment or live observability setup is authorized or verified.

---

## 0.0.8 — Vercel runtime compute deployed and independently re-verified, 2026-12-15

**RUN-005 status: BLOCKED → PARTIAL (compute deployment verified; persistent infrastructure and observability remain open).**

- **Verified main/deployment alignment:** `main` is `34942dd06499e4afd7ff35ebba978a4591212234`; production deployment `dpl_DLYaZ9Ee4bKT7u8PfjpbWZqg7U7q` is READY on that exact commit. GitHub Actions run #1238 / `49433435852` completed SUCCESS; all five jobs passed.
- **Vercel compute:** `vercel.json` declares frontend and API Services, `/api/(.*)` routing to API, and a render-worker Daemon using `Dockerfile.worker`. Production checks: `GET /` = 200; `GET /api/health/live` = 200 with `mode: degraded`; `GET /api/health/ready` = 503 with missing configuration names; `GET /api/projects` = 503 fail-closed.
- **Worker remains intentionally inactive:** daemon `instances: {"iad1": 0}`. No worker instance has been started and no production jobs/data were processed.
- **Production configuration remains absent:** Vercel environment variable inventory returned zero variables. Readiness reports `DATABASE_URL`, `OIDC_ISSUER`, `OIDC_AUDIENCE`, `OIDC_JWKS_URL`, and `API_CONTEXT_SECRET` as missing. No credentials, production DB migration, private bucket, or queue enablement were performed.
- **CI limitation found in independent review:** CI #1238 `api-container-smoke` only built the API image; it did not execute the prepared degraded/configured HTTP smoke commands. The current workflow also did not invoke `scripts/validate-vercel-config.mjs`. These are follow-up CI hardening items, not evidence that #1238 tested those behaviors.
- **Documentation gap found:** `docs/operations/VERCEL-RUNTIME-CONFIGURATION.md` was not present on `main` during this review.
- **Governance:** `main` branch protection is disabled; no required status checks are configured.
- **Status boundaries:** RUN-001 and RUN-002 remain BLOCKED; RUN-003 remains PARTIAL (disposable S3 adapter/E2E only); RUN-004 remains PARTIAL (consumer source/CI verified, daemon idle; production runtime and operator controls not verified); RUN-005 is PARTIAL for Vercel compute deployment only. Academic and release gates for G04 are unchanged.

### Section 18 board correction

| Task/area | Current status | Evidence or blocker | Next action |
|---|---|---|---|
| RUN-005 Production deployment | PARTIAL — Vercel compute DEPLOYMENT_VERIFIED | Commit `34942dd`; deployment `dpl_DLYaZ9Ee4bKT7u8PfjpbWZqg7U7q` READY; live frontend/API endpoints re-verified; worker daemon remains at 0; production env inventory empty; CI #1238 PASS but API smoke job only built the image | Add executable API container health/auth smoke plus Vercel config guard; owner must separately authorize/provision persistent DB, OIDC, private storage and worker activation; add durable observability |
| GH-01 GitHub main protection | BLOCKED — integration lacks Administration permission | Repository metadata shows owner admin; connected GitHub API returns 403 for branch-protection endpoint; rulesets currently empty. | Grant GitHub App/connection Administration read/write or configure ruleset manually; require PR, five CI checks, up-to-date branch, no force-push/delete. |

---

## 0. How this roadmap governs work

### 0.1 Authority and boundaries

This roadmap is the **program-level master execution contract** for the CADAS Automatic Material Generator across all subjects, grades, curricula and future material domains. It is maintained in `saintmi/cadas-video-production`, which owns generator orchestration, production manifests, assets, QA and release workflows. It governs integrated generator work in this repository and explicitly scoped integrations in supporting CADAS repositories; each supporting repository's own product/technical contracts remain authoritative for its implementation details. It governs:
- what work is authorized;
- why the work exists;
- what is in scope and out of scope;
- execution order and dependencies;
- task owners and expected deliverables;
- acceptance criteria and required tests;
- current status, blockers, evidence, and next actions;
- approved changes to scope, priority, or architecture.

This roadmap does **not** replace canonical academic source documents or technical contracts. Those remain authoritative for their own domains:
- Academic source and production navigation: **production/README.md**.
- Curriculum/session allocation: the canonical planning document for the relevant subject/program; the existing Mathematics Regular/TKA planning document applies only to its stated Mathematics scope. Other subjects require their own canonical curriculum/session mappings and validators.
- Per-chapter academic source: each chapter's **references.md**, **raw-materials.md**, and **thematic-concept.md**.
- Production sequence: **production/standards/PRODUCTION-WORKFLOW.md**.
- Production QA: **production/standards/VIDEO-FACTORY-QA.md**.
- API/player/runtime contracts: relevant documents under **docs/architecture/** and **docs/integration/**.
- Release and operations rules: relevant documents under **docs/operations/**.

If this roadmap conflicts with an academic source, the academic source controls academic content. If it conflicts with a technical contract, the relevant technical contract controls implementation details. The roadmap must then be updated through change control; developers must not silently choose a third interpretation.

No parallel roadmap, private task list, chat message, or developer interpretation may override this document. A task can link to supporting detail, but its scope and acceptance criteria must be represented here.

### 0.2 Non-negotiable execution rules

1. Read this roadmap and the task's linked canonical contracts before starting work.
2. Every work item must have a stable task ID from this document.
3. Before implementation, verify the current code, data, artifacts, CI, and connected service. Do not recreate existing capabilities.
4. Work only within the stated scope. Anything else is a proposal, not authorized work.
5. Do not change product requirements, academic scope, architecture boundaries, priority, or acceptance criteria without an approved change record.
6. Do not mark a task PASS because code exists, a build succeeds, a mock works, or CI is green. PASS requires every criterion and its evidence.
7. Distinguish repository implementation, automated test evidence, real-provider evidence, production deployment evidence, academic approval, and release approval.
8. A failed gate blocks dependent work. Independent tasks may continue only if they do not rely on the failed result.
9. Do not silently bypass a blocker with a mock, local file, temporary URL, manual file surgery, or alternative provider.
10. Do not create duplicate source documents, parallel registries, duplicate voice documentation, or technical documents without an explicit task.
11. OCR is a QA instrument for detecting text/layout mismatches. It is not a separate product, phase, or deliverable.
12. Voice Studio's purpose in this workflow is to produce verified voice output. Do not create a separate Voice Studio documentation project.
13. Every student-facing instructional session/package MUST include its corresponding YouTube-hosted instructional video, including sessions whose main activity is guided or independent practice. Upload, processing/playability verification, canonical URL capture and automatic binding into the exact HTML lesson are mandatory—not optional distribution. The video teaches concepts, valid subject-appropriate methods/strategies (Cara Cepat where relevant), worked examples and guided application; it also gives clear step-by-step directions for students to try the method. HTML embeds it and orchestrates timestamp-aligned instructions/checkpoints/application.
14. This roadmap governs the reusable CADAS-wide Automatic Material Generator for every subject, grade, curriculum/program and future material domain. Mathematics G04 is only the first end-to-end pilot to validate the shared engine and quality gates. G04 completion is a pilot exit gate for staged generalization, not a permanent scope restriction.
15. Do not start production deployment, persistent database migration, external service provisioning, or public/student publication unless the required explicit authorization and target are recorded.
16. Preserve existing approved artifacts and history. Regeneration creates a new version; it never silently overwrites a released artifact.
17. Keep commits focused on the authorized task. Do not mix unrelated cleanup, refactoring, documentation, and feature work.
18. At task completion, update this roadmap in the same change set with status, evidence, findings, affected checkboxes, phase/sub-phase state, and next task. The P0–PF checklist in Section 4.1 is mandatory and must be reconciled after every fix, revision, audit finding or decision.
19. If implementation reveals a requirement gap, stop at the boundary, write a change proposal, and wait for approval rather than expanding scope.
20. Every new fix, revision, audit finding, test failure, dependency change or owner decision must be recorded in this roadmap; add a task/sub-phase/checklist item if no existing item covers it. Never leave execution progress only in chat, a commit message or a separate tracker.
21. The developer's final report must state the task ID, changed paths, exact test commands, results, CI run/commit, evidence links, remaining blockers, and roadmap update.

### 0.3 Status vocabulary

Statuses are mutually exclusive. Use exactly these values:

| Status | Meaning | May dependent task proceed? |
|---|---|---|
| NOT STARTED | No implementation work has begun. | No, unless dependency is explicitly optional. |
| IN PROGRESS | Authorized work is actively being implemented. | Only independent tasks. |
| BLOCKED | Work cannot proceed because a named dependency, decision, credential, or external action is missing. | No. |
| IMPLEMENTED | Code/content/artifact exists, but acceptance evidence is incomplete. | No. |
| TESTING | Required automated/manual/real-service checks are running. | No. |
| FAILED | One or more acceptance criteria failed. A fix and retest are required. | No. |
| PASS | All acceptance criteria for this task are met and evidence is recorded. | Yes, subject to approval gates. |
| APPROVED | Required human/owner authority accepted the exact version/hash. | Yes, within the approved scope. |
| RELEASED | Approved immutable package is available through the authorized student delivery path. | Yes, as a released product version. |
| SUPERSEDED | Replaced by a later approved version; retained for history. | No new work against this version. |

Additional evidence labels may be used in task notes but are not task statuses:
- CODE_PRESENT
- CI_VERIFIED
- REAL_PROVIDER_VERIFIED
- DEPLOYMENT_VERIFIED
- ACADEMIC_APPROVED
- PRODUCTION_APPROVED
- OWNER_ACCEPTED

A task is PASS only if all required evidence labels for its acceptance criteria are present. IMPLEMENTED is never equivalent to PASS. PASS is never equivalent to APPROVED or RELEASED.

### 0.4 Task specification contract

Every task in this roadmap must specify:
- **ID:** stable, unique identifier;
- **Objective:** measurable result;
- **Current state:** verified state at the audit snapshot;
- **Scope:** work explicitly authorized;
- **Out of scope:** work that must not be added;
- **Dependencies:** task IDs that must PASS/APPROVED first;
- **Owner role:** responsible role, not an assumed individual;
- **Deliverables:** exact code, data, documents, or artifacts;
- **Acceptance criteria:** objective conditions for PASS;
- **Verification:** exact automated/manual/real-service method;
- **Evidence:** commit, CI, artifact, report, or approval record;
- **Failure behavior:** what happens when a check fails;
- **Next task:** task unlocked by completion.

No task may be assigned only a vague title such as "finish AI", "complete G04", or "productionize pipeline".

### 0.5 Work reporting and roadmap update format

Every developer/agent must report in this format:

~~~text
Task ID:
Status before:
Status after:
Scope completed:
Changed paths:
Existing implementation reused:
Acceptance criteria:
Test commands:
Test results:
CI run and commit:
Real-service evidence:
Artifact/evidence links:
Blockers or exceptions:
Roadmap lines/status updated:
Next authorized task:
Out-of-scope work not performed:
~~~

If a task fails, record the exact failed criterion, reproducible command/steps, failure output and affected artifact, severity, suspected cause (clearly labeled as hypothesis until verified), corrective task ID, and invalidated dependent artifacts.

### 0.6 Change control and freeze policy

The roadmap is frozen only after the owner accepts the refinement baseline and the freeze checklist in Section 20 passes.

After freeze:
- routine progress updates are allowed and required; they do not change scope;
- status, commit SHA, CI evidence, artifact references, blocker details, and completed work may be updated;
- scope, objective, acceptance criteria, dependency, priority, release policy, architecture boundary, or phase order may not be changed without a change request;
- each change request must include ID, reason, evidence, affected tasks, scope impact, schedule/cost/risk impact, migration impact, regression tests, rollback plan, proposer, approver, and decision date;
- rejected proposals remain recorded as rejected; they do not silently disappear;
- the owner approves product/scope/academic/release changes; the technical lead may approve implementation detail changes only when they do not alter product behavior, academic meaning, security, privacy, or acceptance criteria;
- no developer may approve their own scope expansion.

"100% fixed" means the known scope is fully specified, dependencies are explicit, acceptance criteria are testable, current implementation is reconciled, and unresolved decisions are visible. It does not mean future evidence or owner-approved changes can never require an update.

---

## 1. Product objective and non-negotiable outcomes

### 1.1 Product objective

Build a repeatable, auditable production system that turns approved CADAS curriculum and chapter dossiers into complete, versioned learning packages:

**Approved curriculum/source → chapter dossier → academic validation → learning design → scene plan → visual assets + narration → video + integrated student HTML → QA/backtest → separate human approvals → immutable release → CADAS assignment**

Automation removes repetitive production effort; it does not remove academic responsibility or human release control.

### 1.2 Primary student deliverable

The primary deliverable is one integrated HTML learning experience. It must contain, as applicable to the approved session design:
- student-facing lesson explanation;
- the matching verified YouTube instructional video embedded in the HTML lesson;
- audio and captions/transcript where appropriate;
- worked examples and visual demonstrations;
- guided practice;
- independent practice;
- transfer/application tasks;
- checkpoints with student-safe prompts;
- hints and explanatory feedback;
- progress handling and completion state;
- accessible interaction and graceful fallback.

One online session normally maps to one integrated HTML package. The exact number of packages is derived from the canonical session-planning document, never guessed from a template or generator.

The YouTube-hosted video is mandatory and must teach the session's concepts, subject-appropriate methods/strategies (Cara Cepat where relevant), worked examples and guided application, with clear verbal/visual directions that guide students through applying the method. HTML embeds that exact video and adds interactive checkpoints, student instructions, practice, response capture, feedback and progress; it must not contradict the video.

### 1.3 Distribution and system boundaries

- CADAS Video Production owns production dossiers, manifests, jobs, assets, validation evidence, approval records, and release packages.
- CADAS Voice Studio generates voice output. It is not a second academic source and does not require a separate documentation project.
- Canva, Three.js, SVG, CSS/HTML animation, FFmpeg and other tools are implementation options, not mandated architecture. AI selects the most effective safe toolchain per subject, objective and scene, based on instructional value, correctness, accessibility, performance, cost, maintainability and fallback behavior. Preserve source/export bytes and provenance.
- CADAS Learning Platform (cadas-cara-cerdas) owns users, teachers, classes, assignments, access, student evidence, assessment, and mastery.
- YouTube is a mandatory instructional-media destination. The system uploads each approved video, verifies processing/playability and visibility, captures its canonical video ID/URL, and automatically binds it to the matching HTML lesson/session. HTML embeds the video and provides pause/checkpoint instructions and guided application. Private source assets remain retained in CADAS.
- ChatGPT is an operator/review interface, not the authoritative store of production state.
- OCR is one visual QA technique, not a standalone production objective.

### 1.4 Out of scope unless approved by change control

- Rebuilding the CADAS learning application inside this repository.
- Creating a second student, class, gradebook, mastery, or assignment database.
- Rewriting Voice Studio or creating a separate Voice Studio documentation suite.
- Replacing canonical academic dossiers with unreviewed AI-generated content or rendered media. AI may audit and propose evidence-backed refinements; raw materials and thematic concepts remain canonical and require controlled academic approval.
- Publishing student content automatically without exact-hash approval.
- Uncontrolled bulk production/release before the reusable engine and quality gates are validated. The system architecture and roadmap scope cover all current and future CADAS subjects from the outset.
- Adding unrelated OCR products, document digitization workflows, or generic content-management features.
- Creating a new database/project or migrating production data without explicit owner approval.
- Treating synthetic media, sample decks, thumbnails, or demo fixtures as real production evidence.

---

## 2. Verified repository baseline

### 2.1 Audit identity

| Item | Verified value |
|---|---|
| Repository | saintmi/cadas-video-production |
| Default branch | main |
| Audited implementation commit | c6b527b0b1f5303dd25e04c7cbc117e0d5ca10e3 (independent full audit) |
| Current roadmap baseline before this reconciliation | main HEAD `107e1295223167595439209934a605e763256d32`; blob `298650954998ad99e661d60d497fd6687bbe1941` |
| Latest verified implementation CI | Run #1166, ID 49306736592 at `c6b527b0b1f5303dd25e04c7cbc117e0d5ca10e3` — 5/5 PASS |
| Current main HEAD CI | Not verified for `107e129`; #1166 applies to its implementation parent `c6b527b0` only |
| Historical CI commit | `6309d64b89dbd28ba008765a98d817da7f8bec72` (Run #1033) |
| Workflow | .github/workflows/ci.yml |
| Branch policy recorded in roadmap | main only |

Pre-refinement CI #1033 jobs:
1. verify — PASS;
2. api-container-smoke — PASS;
3. database-migration-smoke — PASS;
4. renderer-container-smoke — PASS;
5. player-browser-smoke — PASS.

CI evidence: https://github.com/saintmi/cadas-video-production/actions/runs/49129267208

CI proves the checks executed in that workflow on that commit. It does not prove persistent production provisioning, real assets from the AI-selected visual provider, real Charon asset lifecycle, production worker operation, CADAS LMS integration, academic external review, or student release.

### 2.2 Current implementation inventory

| Area | Existing implementation | Verified boundary | Roadmap disposition |
|---|---|---|---|
| Chapter dossiers | production/chapters/ with references, raw materials, thematic concepts, chapter metadata | 78 registered chapters plus one _template; registry says legacy dossiers still need source audit/revision | Reuse; audit by chapter. Do not recreate dossiers. |
| Session planning | Canonical Mathematics Regular G04–G09 and TKA G06/G09 plan | 48 G04 sessions: 36 online + 12 manual; overall planning document is a working baseline pending owner/academic approval | Reuse; reconcile all counts and approvals. |
| G04 internal audit | G04-INTEGRATED-AUDIT.md and deterministic scripts | Internal content audit PASS for M01–M09; external review and final production hold remain | Preserve; close explicit holds. |
| G04 HTML builder | scripts/build-g04-student-html.mjs | Builds draft HTML for nine G04 chapters from raw/theme and student delivery map; CI artifact is not an immutable production release | Reuse and extend only where acceptance gaps exist. |
| G04 M01 animated experience | scripts/g04-m01-animated-experience.mjs | One chapter-specific animated experience path exists; it does not prove all G04 chapters have equivalent approved video/HTML | Reuse as pilot evidence; do not generalize without tests. |
| Academic backtests | G04 session, arithmetic, M09 integration, delivery-map, video-plan and HTML-preview scripts | Covered by verify job in CI #1033 | Reuse and add tests only for identified gaps. |
| Student player | src/player/, build script, Chromium smoke | Checkpoint pause/response, local progress, active learner reset, parent messaging are tested; LMS server persistence is not connected | Reuse; integrate only after package contract. |
| Control-plane API | src/server/, auth, role-scoped routes, manifest, validation, approvals, release endpoints | OIDC/JWKS verification, signed actor context, project scope, RLS tests, transactional outbox enqueue exist in code/tests | Reuse; not a live production service. |
| Database | db/migrations/0001–0007 | Disposable PostgreSQL migration/replay/RLS checks pass in CI; no persistent CADAS Video DB is provisioned by repository implementation | Do not repeat migrations; provision only after authorization. |
| Renderer | worker/render.ts, worker/audit.ts, Dockerfile and smoke | Isolated FFmpeg worker builds and synthetic render/audit run in CI; no durable queue consumer or production storage integration | Reuse; connect to real queue/storage. |
| Canva adapter | src/integrations/canva.ts | Normalizes design/page metadata and temporary thumbnails; evidence level explicitly metadata_and_thumbnails | Do not call export integration complete. Implement/agree immutable export ingestion. |
| Voice integration | src/integrations/cadas-audio.ts, scripts/generate-narration.mjs | Authenticated TTS call, Gemini provider check, WAV validation, checksum comparison, FFprobe duration, local asset manifest/output | Reuse; real production E2E, durable storage/retrieval and queue integration remain unverified. |
| YouTube package | scripts/youtube-package.mjs and metadata helpers | Local metadata/thumbnail package generation | Reuse. |
| YouTube upload | scripts/youtube-publish.mjs | OAuth refresh, channel identity check, MP4 validation, resumable upload/publication record code exists | Do not claim upload code absent. Real channel upload, processing verification, durable record, retry/recovery and HTML binding E2E remain to be evidenced. |
| Theme generation | src/creative/ and theme library | Initial G07-M04 theme-aware brief/storyboard integration; not a full subject-wide pattern library | Reuse and validate patterns; build reusable theme-selection capability for all subjects, while curating each subject's patterns through its own academic and age-fit review. |
| AI Material/Learning Director | No dedicated subject-agnostic planner, academic refinement loop or benchmark suite verified | G04-specific fixtures exist; cross-subject capability remains unverified | Build reusable capability; validate first on G04, then expand through subject adapters. |
| Asset storage | No production private immutable object-storage adapter/service verified | Local files and manifests are not durable production storage | P0 runtime dependency. |
| Worker/outbox consumer | Database queue/outbox functions exist; no connected long-running publisher/consumer verified | CI validates disposable DB and worker container build/synthetic render only | P0 runtime dependency. |
| Reviewer UI | API approval routes exist | No complete live reviewer workflow verified | Build only after real evidence and release contracts are ready. |
| CADAS app integration | Package contract described in docs | No verified release/import/assignment/progress E2E | P1 after G04 package and control plane. |

### 2.3 Repository inventory and count rules

The current tree contains:
- 79 chapter.json files;
- 1 of those is production/chapters/_template/chapter.json;
- 78 actual chapter dossiers;
- 54 Mathematics Regular dossiers;
- 16 Mathematics TKA dossiers;
- 8 Bahasa Indonesia TKA dossiers.

The authoritative list of 78 codes is production/chapters/CHAPTER-REGISTRY.md. Never count _template as a chapter. Never infer readiness from directory presence.

### 2.4 G04 current academic and production status

Verified G04 facts:
- Scope: Mathematics Regular Grade 4 SD, Fase B.
- Chapters: G04-M01 through G04-M09.
- Internal content audit: PASS on 2026-12-12.
- Session allocation: 48 total = 36 online (O1/O2/O3) + 12 manual clinics.
- Teacher clinic standard: 60 minutes; teacher technique/explanation maximum 15 minutes.
- Arithmetic regression suite: 81 labeled fixtures across 8 arithmetic-relevant chapters (M01–M06, M08–M09); M07 is geometry-focused and is not counted as arithmetic coverage.
- G04 M09 integration: eight integrated questions have domain-link and choice-structure checks.
- Latest verified full CI for the audited implementation baseline: #1166 / 49306736592, 5/5 jobs PASS at `c6b527b0`; subsequent documentation commits through `107e129` require their own CI verification.
- G04 owner record dated 2026-12-12 authorizes draft production, not public release or YouTube publication.
- G04 integrated audit explicitly says external academic review is required and final production is on hold.
- Source owner verification for official source pages/claims remains outstanding as documented in operations handoff.
- G04 chapter production-package documents currently carry HOLD / superseded-by-source-and-session-map-revision warnings. They must be rebuilt from current canonical sources after approval; do not use stale packages as production input.
- CI-generated HTML artifacts are draft evidence, not a release. Do not claim integrated final video HTML until real approved media is embedded and tested.

Known G04 academic holds that must remain visible:
- M03 scope remains bounded to numbers up to 100 pending resolution of the Fase B wording discrepancy.
- M02 compensation and M04 factor-pair scanning are candidate strategies, not approved Cara Cepat methods.
- M07 Q07 formal cube-property inference from six square faces remains HOLD and must not be published/scored.
- M06 real-object estimation tolerance requires teacher-defined tolerance based on the actual object/tool.
- M09 rubric remains a proposal pending assessment-policy approval.
- Workload values are estimates; learner timing/pilot has not passed.

### 2.5 Baseline discrepancies corrected by this refinement

1. The prior audit snapshot cited CI #1027; this refinement was verified by CI #1033, 5/5 PASS.
2. The old roadmap said authenticated YouTube upload/scheduling was not implemented. scripts/youtube-publish.mjs now contains OAuth/resumable upload code. The missing proof is real end-to-end execution and production integration, not absence of the script.
3. The old roadmap described Voice Studio generation as entirely unimplemented. scripts/generate-narration.mjs already performs authenticated Charon/Gemini TTS, WAV checks, checksum verification and FFprobe duration measurement. Durable CADAS storage, retrieval and production job integration remain unverified.
4. Canva metadata/page thumbnails are implemented; immutable export bytes are not. Canva is an optional provider, not a mandated authoring/rendering tool.
5. CI PASS is not real-provider PASS, deployment PASS, academic approval, production approval, or student release.
6. production/README.md and canonical standards remain the academic/technical authority; this roadmap is the execution authority. Do not create a competing document hierarchy.

---

## 3. Product architecture and data ownership

### 3.1 CADAS Video Production

Owns:
- chapter production records and source pins;
- learning-design and scene-plan versions;
- asset metadata and provenance;
- provider adapter records;
- manifests and dependency graph;
- validation/backtest results;
- durable job state and worker attempts;
- preview and final media artifacts;
- academic/production approvals;
- immutable release packages and audit history.

It does not own students, classes, assignments, gradebook, mastery, or canonical academic truth separate from the dossiers.

### 3.2 CADAS Voice Studio

Purpose: generate the required voice output. The pilot voice is Gemini Charon unless the owner approves a change.

Required CADAS Video responsibilities:
- send the exact approved narration script revision;
- authenticate server-to-server;
- verify provider/model/voice metadata;
- verify returned WAV bytes and checksum;
- measure actual WAV duration from bytes/FFprobe;
- retain the actual audio asset and manifest in CADAS-controlled durable storage;
- listen and complete pronunciation/pacing/completeness QA;
- support segment-level regeneration without losing provenance.

No separate Voice Studio documentation workstream is authorized.

### 3.3 Visual authoring providers

Canva is one supported editable design-authoring provider, not a mandatory production tool. A Canva deck URL, page metadata, thumbnail, or temporary signed thumbnail URL is not a final render asset.

The AI-selected provider/toolchain must supply a reproducible source/project/scene bundle and verified render/export bytes through supported provider adapters or controlled intake. The ingestion process preserves provider/project/scene identity, dimensions, source revision, export timestamp, checksum, rights/ownership and scene mapping.

### 3.4 CADAS-wide AI Material Director, Learning Designer and Toolchain Selector

The AI system first backtests source dossiers, proposes evidence-backed refinements, and then compiles complete learning packages from approved source dossiers across all subjects/curricula through subject-specific adapters. Each subject adapter must map its own official curriculum and CADAS academic/production standard profile; Mathematics-specific rules must never be applied as universal defaults. It must inspect official references, curriculum mapping, prerequisites, raw materials and thematic concepts; audit factual/academic correctness, scope, completeness, sequencing, examples, questions, keys, rubrics, misconceptions, difficulty and age/level fit; propose evidence-backed source diffs; design explanations, valid subject-appropriate methods/strategies and examples, narration, video scenes, captions, HTML interactions, guided/independent practice and assessment; map every taught claim to source evidence; and expose uncertainty for human review.

AI chooses the authoring/rendering toolchain per subject, objective, scene and device. Canva, Three.js, SVG, CSS/HTML animation, WebGL, FFmpeg and other approved capabilities may be selected or combined; none is mandatory by default. Decisions must be justified by instructional value, correctness, accessibility, maintainability, performance, cost and fallback. AI must plan mandatory YouTube upload/verification/URL binding and integrated HTML video checkpoints. It must never invent academic facts, silently edit canonical sources, approve its own work, execute arbitrary generated code or PASS an unverified video/link.

### 3.4A Mandatory YouTube-to-HTML instructional delivery contract

Every student-facing instructional session/package must contain its corresponding instructional video hosted on YouTube and embedded in student HTML, including sessions whose main activity is guided or independent practice. This is a hard release gate.

Required sequence: AI derives a video teaching plan from approved raw materials and thematic concept (concept explanation, valid subject-appropriate method/strategy (Cara Cepat where relevant) or explicit NO_VALID_SHORTCUT/NO_SPECIAL_METHOD, worked examples, misconceptions and guided application); AI selects the best safe visual/animation toolchain per scene from approved capabilities (Canva, Three.js, SVG, CSS/HTML animation, FFmpeg or combinations); narration/captions/timing are generated and checked; the approved video is rendered with immutable assets, hashes, provenance and QA; it is uploaded to the authorized YouTube channel; processing and playability, exact video ID/URL, privacy/visibility, duration and metadata are verified; the verified ID/URL is automatically bound to the exact chapter/session HTML manifest; HTML embeds the video and orchestrates explanation, pause/continue instructions, checkpoints, guided practice and application; the video must directly instruct students what to observe, calculate/create/do, when to pause and how to apply the method. End-to-end tests verify mapping, playback, timestamp/checkpoint alignment, access policy and fallback.

Upload API success alone is insufficient. Missing video, unverified processing, inaccessible/wrong video, wrong chapter/session binding, missing HTML embed, broken checkpoint mapping or mismatch with approved academic content is a hard FAIL and blocks release.

### 3.4B AI academic and production backtest/refinement loop

AI-assisted backtesting is a core platform capability. It audits source dossiers and generated student experiences, proposes evidence-backed refinements and reruns affected tests after changes. Audit layers: (1) official source validity and curriculum alignment; (2) raw-material factual/procedural correctness, examples, calculations, keys, rubrics, questions, ambiguity, misconceptions and progression; (3) thematic concept age/level fit, engagement, narrative coherence, sequence and source alignment; (4) video/script/narration/captions/timing and taught-claim correctness; (5) HTML rendered correctness, responsiveness, accessibility, interactions, checkpoints, student/teacher separation, answer leakage and progress; (6) asset provenance, hashes, chapter/session mapping and YouTube binding.

Findings identify severity, evidence/source IDs, affected artifact/version, exact defect, recommended patch and regression tests. AI may prepare raw-materials/thematic-concept edits, but canonical changes require academic approval. Independent deterministic validators and qualified human review remain mandatory for high-impact claims. AI cannot self-certify correctness or approve release. Every accepted refinement triggers impact analysis and reruns all affected downstream backtests.


### 3.4C AI model, gateway, prompt and evidence architecture

The initial general-purpose CADAS AI model recommendation is `gemini-3.8-flash` on the Gemini Developer API. The initial Voice Studio TTS baseline remains the separate `gemini-3.8-flash-lite-tts` model with Charon. Do not confuse TTS with text reasoning. Source refinement, learning design/HTML content selection, renderer selection, script/storyboard generation and rendered-output evaluation are separate AI tasks with separate prompt versions, schemas, effort settings, datasets and acceptance gates. They may initially share the same base general-purpose model; they are not one generic prompt or one generic backtest.

The independent evaluator candidate is `gemini-4-argon` on the Gemini platform API surface, conditional on a real credential/API-surface, billing, region, latency and benchmark verification. An additional call to the same model is a self-critique, not an independent evaluator. If Argon cannot be used with an approved credential path, use a genuinely separate external evaluator model/provider.

The AI gateway belongs in the CADAS Video Production server/control plane and durable workers. Proposed implementation boundaries are `src/server/ai/` for model routing, credential resolution, task contracts, schemas and request validation; `worker/ai/` for long-running AI jobs; and one canonical versioned prompt registry at `prompts/ai/<task>/<version>.md`. Confirm exact current paths before implementation; do not create duplicate prompt stores. Browser code and student HTML must never call Gemini directly.

The model returns validated structured lesson/scene data, not arbitrary executable HTML or JavaScript. Deterministic compilers produce student HTML and render jobs from approved, versioned lesson/scene manifests. Every run records model ID/API surface, prompt ID/version/hash, schema version, thinking level, input source hashes, request ID, token usage, cost estimate, result hash and reviewer disposition.

Every subject requires authoritative curriculum and subject-appropriate evidence. Use a versioned source registry and chapter-level `references.md` pins; retain permitted source snapshots/excerpts only when licensing/access terms allow. Do not embed an indiscriminate copy of all textbooks and official documents into the application.

2D/static is the default. 3D is selected only when spatial depth, rotation, perspective, volume or manipulable spatial relationships materially improve the learning objective and simpler alternatives are inadequate. AI proposes; deterministic capability, accessibility, device, security, performance and cost gates validate or reject the proposal.

The detailed research and decision record is `docs/architecture/AI-PLATFORM-RESEARCH-AND-DECISIONS.md`; its decisions remain pending owner approval.

### 3.5 Renderer, HTML composer and worker

The API/control plane records requests and state. Long-running workers process durable jobs. Rendering must not depend on a browser tab, ChatGPT turn, or short serverless request.

Renderer inputs must be declarative and validated. The worker uses allowlisted primitives and safe paths; arbitrary generated JavaScript is prohibited.

### 3.6 CADAS Learning Platform

The learning platform remains the system of record for:
- teacher/student identities and roles;
- classes and assignments;
- access control;
- student response/progress/submission;
- assessment and mastery.

CADAS Video sends immutable released package metadata and assets. The app pins assignments to a package version and records student evidence in its own system.

---

## 4. Global execution sequence and dependency gates

### 4.0 G04 PILOT FAST TRACK — PRIORITY OVERRIDE

**This section is the immediate execution priority and takes precedence over the generic CADAS-wide phase order for the first G04 pilot only.** The master roadmap retains the long-term multi-subject architecture, but work that is not required to generate, verify and automatically package G04 materials must not delay this pilot.

**Pilot outcome:** an operator can submit one approved G04 chapter/session batch to the production system; the system then runs the required AI tasks, creates the visual/video/audio/HTML outputs, uploads and verifies the YouTube video, binds that exact video to the matching HTML session, runs backtests, and presents a reviewable package. A failed academic or technical gate stops only the affected package and reports the reason. No unapproved package is published to students.

**Minimum work required before the first automated G04 batch**
1. **Use existing G04 foundations.** Reuse the nine existing G04 dossiers, session plan, audit scripts, HTML builder, M01 animation example, player, API, worker and YouTube upload code. Do not rebuild them or start cross-subject generalization.
2. **Close the initial G04 source baseline.** Complete G04-001 and G04-002 first: confirm the 48-session plan (36 online + 12 manual) and verify official source references for G04-M01–M09. Existing internal PASS is not a substitute for source verification or academic approval.
3. **Enable only the minimum AI path.** Complete GOV-006 and GOV-007; use the approved Gemini general model and one owner-authorized server-side key. Implement only the gateway/task contracts needed for the pilot under GOV-008 / LD-007–LD-009. Keep source audit/refinement, lesson/video/HTML design and rendered-output evaluation as distinct prompts, schemas and backtests. Do not wait for a separate Gemini evaluator if qualified human review and deterministic checks cover the pilot acceptance gates.
4. **Complete G04 source refinement and freeze.** After the minimum AI path is operational, complete G04-003 through G04-005: run deterministic and task-specific AI source/content backtests, independent qualified academic review, resolve holds, rebuild the nine chapter blueprints and freeze exact approved source hashes.
4. **Generate from approved G04 sources.** Complete the minimum LD-001–LD-004 path: validated source/session input → structured lesson and scene plan → approved visual toolchain → Charon narration via existing Voice Studio workflow → video and student HTML. Reuse the existing G04 HTML builder and renderer where they pass; change only demonstrated gaps.
5. **Automate the real production chain.** Complete only the runtime/provider pieces required for repeatable jobs: authorized API/worker execution, durable storage of outputs and manifests, retry/idempotency, real Charon audio retrieval, actual video render, YouTube upload, processing/playability verification, canonical video ID capture and automatic exact-session HTML binding. Use existing services where verified; do not create a new database/project.
6. **Run the full G04 package backtest.** Verify source-to-claim traceability, answer/key correctness, video/audio duration and timing, scene/session mapping, actual render bytes, YouTube availability, exact HTML embed, checkpoint timestamps, browser/mobile behavior, accessibility, student/teacher separation and package hashes.
7. **Human approval and controlled handoff.** Academic reviewer approves content; production reviewer approves technical/media quality; owner authorizes the controlled G04 pilot. CADAS LMS import and broad student release remain a later gate unless separately authorized.

**Pilot scope is deliberately limited:** G04 M01–M09 and its approved online sessions only. Do not start other subjects, all-78-chapter audits, a universal source registry, a full cross-subject benchmark suite, a generalized renderer marketplace, advanced evaluator routing, analytics dashboards, or broad CADAS LMS integration before the G04 automated package path is demonstrated.

**Student-delivery boundary (not repository-visibility gate):** the GitHub repository is public and the teacher/QA delivery map contains answer keys. The owner has accepted this exposure as a proportionate risk for a normal SD/SMP learning product; it does not block G04 generation, M01 completion, or student release. The generated student package must still be built from the student-safe delivery map and must not serialize teacher-only answer keys or private rubrics. Keep the structural HTML boundary test in CI. Do not change repository visibility, relocate keys, or rewrite history unless separately authorized by the owner.

**Required execution order:** G04-000 → G04-001 → G04-002 → minimum GOV-006 → GOV-007 → GOV-008/LD-007–009 → G04-003 → G04-004 → G04-005 → minimum runtime/provider tasks → G04 generation and YouTube/HTML E2E → academic/production/owner approvals. Independent work may proceed in parallel only when it does not bypass these dependencies.

**Definition of G04 automation-ready:** at least one complete real G04 online session has been generated end-to-end by the system from approved source hashes, using real Gemini output, real Charon audio, real visual/video assets, real YouTube publication and automatic exact-session HTML binding, with all deterministic/browser/media backtests PASS and review evidence attached. Then run the same pipeline across the remaining approved G04 online sessions. A synthetic render, manual YouTube URL, manually edited HTML, or CI-only fixture does not satisfy this gate.

The phases below define the only authorized sequence. Independent infrastructure work may run in parallel where dependencies permit. A later phase cannot be declared complete by completing only its code tasks.

| Phase | Name | Purpose | Gate to exit |
|---|---|---|---|
| 0 | Governance and source baseline | Freeze CADAS-wide product scope, reconcile current inventory, pin source authority and register cross-contract blockers | Owner accepts roadmap; inventory is reproducible; any known standards conflict has a task ID, explicit production hold and acceptance criteria |
| 1 | First pilot source closure (Mathematics G04) | AI/deterministic source backtest, verify source claims, independent external audit, resolve holds and renew approval; establish repeatable subject-source gate | All nine G04 dossiers have approved exact hashes and session plan; gate can be reused through other subject adapters |
| 2 | Production runtime foundation | Persistent DB, OIDC, storage, worker/outbox, observability | Real runtime survives restart/failure and passes security/recovery tests |
| 3 | AI-selected visual and voice asset pipeline | Toolchain-selected visual source/render assets plus Charon narration lifecycle | Selected-provider assets and real Charon WAVs are immutable, provenance-linked and retrievable; Canva is one optional adapter, not a required tool |
| 4 | Subject-agnostic AI learning design and toolchain selection | General compiler, AI Material/Learning Director, academic backtest/refinement and capability registry; G04 is first pilot | Approved source produces traceable, benchmark-passing scene/video/HTML plan; subject adapters are extensible |
| 5 | Pilot media, mandatory YouTube publishing and integrated HTML | Video, upload, processing verification, URL binding, QA, HTML and student/teacher packages | G04 pilot passes all gates, including verified YouTube-in-HTML instructional flow |
| 6 | Review, release and CADAS integration | Separate approval, immutable release, app import and pilot | Teacher/student pilot accepted on exact released package |
| 7 | Cross-subject rollout and scale | All registered and future approved subject/grade/curriculum queues | Each dossier passes shared platform gates and its own academic/production gates |
| 8 | Ongoing operations and improvement | Monitor, recover, revise, benchmark and govern change | Operational SLOs, incident/rollback and revision process are proven |

### Parallelism rules

### 4.1 Master checkable execution plan — P0 through final release

This is the **operational checklist** for the entire program. It is intentionally more granular than the task ledger. The task contracts in Phases 0–8 remain authoritative for scope and acceptance; this checklist makes the required execution sequence visible and checkable. Do not tick an item merely because a file or script exists. Tick it only after the stated action is completed and its evidence is linked in the relevant task record/roadmap update.

**Checkbox semantics**
- `[ ]` Not completed or evidence not yet verified.
- `[x]` Completed and evidence recorded. A checked item must include a commit, CI/test run, artifact/report, or explicit approval reference.
- If a checked item becomes invalidated by a source, code, provider, configuration, or requirement change, reopen it to `[ ]` and record the invalidation reason.
- Task status remains governed by Section 0.3. A set of checked steps does not automatically make a task PASS; every task acceptance criterion and exit gate must also pass.
- Work may run in parallel only where Section 4 allows it. The numbered order within a sub-phase is the default execution order.

#### P0 — Governance, scope and verified baseline (Phase 0)

**P0.1 — Establish the execution contract (GOV-001)**
- [ ] Confirm this roadmap is the sole program-level execution source of truth.
- [ ] Confirm CADAS-wide scope: all subjects, grades, curricula/programs and future approved domains.
- [ ] Confirm G04 is the first controlled pilot, not the product scope limit.
- [ ] Confirm mandatory video publication to YouTube and automatic exact-session HTML binding.
- [ ] Confirm AI selects the visual, animation, video and HTML technology per learning objective; no provider is globally mandatory.
- [ ] Confirm AI academic audit/refinement covers raw materials, thematic concepts and generated outputs, with human approval for canonical academic changes.
- [ ] Confirm repository boundaries, canonical source hierarchy, owner authority and no-deployment/no-migration authorization rules.
- [ ] Confirm every task has a stable ID, testable acceptance criteria, evidence, failure behavior and next-task dependency.
- [ ] Record owner decision, approved baseline version, commit and approval date when explicitly granted.

**P0.2 — Reconcile actual repository state (GOV-002)**
- [ ] Read current `main` HEAD and verify working-tree/repository state through GitHub.
- [ ] Inventory current production chapters, templates, registries and chapter dossier files.
- [ ] Inventory all relevant source, generator, renderer, player, API, worker, database, CI and deployment code.
- [ ] Map existing tests/backtests to the capability they actually prove.
- [ ] Separate code-present, CI-verified, real-provider-verified, deployment-verified and owner-approved evidence.
- [ ] Identify stale, superseded, HOLD, duplicate or orphaned artifacts without deleting approved history.
- [ ] Reconcile every inventory claim and count in Section 2 against the repository.
- [ ] Record baseline commit, workflow run, job results, changed paths and unresolved discrepancies.

**P0.3 — Enforce continuous roadmap reporting (GOV-003)**
- [ ] Require each work item to start from a roadmap task ID and declared dependencies.
- [ ] Record status before work and status after work.
- [ ] Record scope completed, changed paths and existing implementation reused.
- [ ] Record exact test commands, test outputs, CI run and commit SHA.
- [ ] Record real-provider/service evidence separately from mocks and CI fixtures.
- [ ] Record artifact/report links, blockers, exceptions and invalidated descendants.
- [ ] Update the task status, evidence, blocker and next action in `roadmap.md` in the same change set as the implementation/revision.
- [ ] Add a dated/versioned Change log entry whenever roadmap requirements, phase/sub-phase structure, acceptance criteria, dependencies, priorities or execution order change.
- [ ] Reconcile the execution board, detailed task ledger and checkboxes after every update.
- [ ] Verify no completed checkbox lacks evidence and no failed/invalidated item remains checked.

**P0.4 — Maintain canonical dossier inventory (GOV-004)**
- [ ] Reconcile the chapter registry with actual chapter folders and required source files.
- [ ] Exclude templates from production chapter counts and label legacy/incomplete dossiers accurately.
- [ ] Confirm every chapter has stable subject, program, grade, chapter and session identity.
- [ ] Confirm future subject/curriculum additions can be registered without changing the CADAS-wide product scope.
- [ ] Record missing dossiers, missing source files, duplicate IDs and orphaned artifacts as explicit tasks.

**P0.5 — Align canonical production contracts (GOV-005)**
- [ ] Audit `production/README.md`, `PRODUCTION-WORKFLOW.md` and `VIDEO-FACTORY-QA.md` against this roadmap.
- [ ] Remove any assumption that Canva is mandatory; retain Canva-specific checks conditionally when Canva is selected.
- [ ] Specify provider-neutral source, design, render, asset and provenance contracts.
- [ ] Specify YouTube upload authorization, upload, processing/playability verification and durable video record.
- [ ] Specify automatic binding of the verified YouTube video to the exact chapter/session HTML manifest.
- [ ] Specify timestamp-aligned video instructions, student checkpoints and guided application.
- [ ] Add provider fixtures for Canva, Three.js/WebGL, SVG/CSS/HTML, motion/FFmpeg and other approved paths.
- [ ] Add negative fixtures for missing/wrong/unplayable YouTube video, incorrect session binding and timestamp mismatch.
- [ ] Keep Mathematics-only planning rules scoped to Mathematics; require subject-specific curriculum/session adapters elsewhere.
- [ ] Obtain owner approval for canonical contract changes and record exact commit/evidence.
- [ ] Pass workflow/QA contract tests before provider production acceptance and MEDIA-001 preflight.


**P0.6 — Gemini model policy and lifecycle (GOV-006)**
- [ ] Approve `gemini-3.8-flash` as the initial general-purpose Gemini Developer API model for CADAS text/multimodal reasoning.
- [ ] Pin exact model IDs and API surfaces; do not use a moving latest alias.
- [ ] Set task-level effort policy: source refinement HIGH; lesson design/content selection MEDIUM; extraction and renderer recommendation LOW/MEDIUM, subject to benchmark.
- [ ] Keep TTS separate: `gemini-3.8-flash-lite-tts` with Charon remains the Voice Studio baseline.
- [ ] Benchmark `gemini-3.5-flash-lite` only for low-risk extraction/normalization before any adoption.
- [ ] Evaluate `gemini-4-argon` as an independent evaluator candidate; prove API surface, credentials, billing, region, cost and task benchmark before production use.
- [ ] If the independent Gemini evaluator cannot be used, choose an independent external model/provider; do not label same-model self-critique as independent.
- [ ] Record lifecycle/retirement monitoring, model migration tests, rollback and monthly review.
- [x] Publish the dated model/architecture research record with official source links and current Voice Studio model configuration in `docs/architecture/AI-PLATFORM-RESEARCH-AND-DECISIONS.md`.

**P0.7 — Secure Gemini credential bridge between Vercel projects (GOV-007)**
- [ ] Verify owner, Google project, API restriction, billing association, active status and consumer for the selected Voice Studio key; do not infer validity from the variable name.
- [ ] Select one authorized key for the first Video Production pilot; do not copy the 35-key pool or rotate keys/projects to evade quotas.
- [ ] Choose project-scoped sensitive secret or team Shared Environment Variable linked only to the approved project(s).
- [ ] Standardize Video Production server-side variable name as `GEMINI_API_KEY`; keep TTS-only variables and `CADAS_AUTOMATION_TOKEN` separate.
- [ ] Restrict the key to Gemini API and store it as Vercel Sensitive/Secret, never readable/config.
- [ ] Configure only required Preview/Production/Development targets and redeploy after variable changes.
- [ ] Run a non-sensitive Preview smoke test and record model/request/usage metadata without exposing the secret.
- [ ] Audit Voice Studio's 35 numbered key variables; remediate the 32 Vercel `readable-secret` flags and rotate only where exposure is confirmed.
- [ ] Verify quota/rate-limit behavior is fail-closed with provider-compliant backoff; no automatic key/project rotation.
- [ ] Record explicit owner authorization and evidence; no secret transfer is implied by this roadmap item.

**P0.8 — AI API gateway and prompt architecture (GOV-008)**
- [ ] Approve server/control-plane plus durable-worker architecture; no browser or student-HTML Gemini calls.
- [ ] Define provider/model registry and task-level model routing.
- [ ] Define task contracts, structured input/output schemas, validation and abstention/error behavior.
- [ ] Define one canonical version-controlled prompt registry and immutable prompt IDs/versions/hashes.
- [ ] Separate system instructions, task prompts, user/source data and untrusted retrieved content.
- [ ] Define run manifest fields: model/API surface, prompt/schema versions, effort, source hashes, request ID, token/cost, output hash and reviewer state.
- [ ] Define auth, rate limits, budget limits, retries/backoff, idempotency, timeout, logging redaction and audit retention.
- [ ] Define deterministic compilation from validated lesson/scene JSON; prohibit arbitrary generated JavaScript/HTML execution.
- [ ] Approve implementation boundaries `src/server/ai/`, `worker/ai/` and `prompts/ai/` after confirming exact repository paths.
- [ ] Add a fail-closed test for missing credentials, invalid schema, prompt injection, quota errors and unavailable model.

**P0.9 — Official source registry and subject adapters (GOV-009)**
- [ ] Require an authoritative current curriculum source for every subject/program/grade.
- [ ] Define a versioned source registry with issuer, title/document ID, jurisdiction, subject, grade/program, date/effective date, URL, exact page/section, license/permission, retrieval date, hash and verification status.
- [ ] Require each chapter's existing `references.md` to pin only the sources used by that chapter.
- [ ] Define subject-specific evidence profiles; do not apply Mathematics rules or sources to other subjects.
- [ ] Include official CP and subject guidance; add domain authorities as relevant (e.g. Badan Bahasa EYD/KBBI, SIBI textbooks, official statistics/primary records).
- [ ] Define rights-aware local snapshot/excerpt policy; do not bulk-embed all textbooks or copyrighted documents into the application.
- [ ] Define retrieval/citation behavior and fail-closed handling for unavailable, conflicting, outdated or unverified sources.
- [ ] Define refresh/revalidation and source-change invalidation policy.
- [ ] Add representative source fixtures for Mathematics, Bahasa Indonesia, IPA, IPS/History/Geography and English/other language adapters.

**P0.10 — Renderer and modality selection policy (GOV-010)**
- [ ] Approve 2D/static as the default and require explicit learning benefit before 3D.
- [ ] Approve a weighted rubric for learning-objective fit, conceptual correctness, accessibility/fallback, device/performance, reproducibility and cost/maintenance.
- [ ] Define capability boundaries for HTML/CSS/DOM, SVG, Canvas 2D, Three.js WebGL2/WebGPU, Canva and FFmpeg.
- [ ] Require AI to compare a simpler alternative before selecting 3D or a complex provider.
- [ ] Require accessibility, reduced-motion, keyboard/touch, screen-reader description and static/2D fallback where applicable.
- [ ] Require device/performance budgets and WebGL-off/low-memory tests.
- [ ] Require a scene-level selection record with rationale, rejected alternatives, provider/model/prompt versions, risks and fallback.
- [ ] Add positive/negative benchmark fixtures for appropriate 2D, appropriate 3D, overuse of 3D and misleading animation.

**P0 exit gate**
- [ ] All P0 tasks are PASS or APPROVED as required by their contracts.
- [ ] Baseline inventory and CI evidence match current `main`.
- [ ] Known canonical conflicts have explicit task IDs and production holds.
- [ ] No unresolved P0/P1 governance or scope ambiguity remains.
- [ ] Owner freeze decision is recorded before the roadmap is labeled FROZEN.

#### P1 — G04 academic closure and source freeze (Phase 1)

**P1.1 — Confirm curriculum and session map (G04-001)**
- [ ] Retrieve the canonical Mathematics G04 planning source and verify its current version.
- [ ] Reconcile the total 48 sessions and 36 online HTML sessions with the canonical plan.
- [ ] Reconcile online/manual split, session order, objectives, duration and assessment mapping.
- [ ] Check every chapter/session ID against the G04 dossier registry and delivery map.
- [ ] Resolve any count, scope, sequencing or objective mismatch.
- [ ] Obtain owner/academic approval of the exact plan version and hash.

**P1.2 — Verify source references and claims (G04-002)**
- [ ] Verify official source identity, edition, publication details and accessible source location for each dossier.
- [ ] Verify page/section-level support for each material academic claim.
- [ ] Check definitions, facts, notation, examples, worked solutions and answer keys.
- [ ] Check age/grade suitability, prerequisite assumptions and curriculum alignment.
- [ ] Record unsupported, ambiguous, outdated or conflicting claims as findings.
- [ ] Resolve each finding with source-backed correction or explicit exclusion.
- [ ] Obtain required academic/source verification sign-off for all nine G04 chapters.

**P1.3 — AI and independent academic backtest (G04-003)**
- [ ] Run deterministic validators on all nine G04 raw-materials and thematic-concept dossiers.
- [ ] Run AI academic audit using the approved rubric and source evidence.
- [ ] Check correctness, completeness, progression, misconceptions, examples, practice balance and language clarity.
- [ ] Check thematic concept appeal and whether the theme supports rather than distracts from learning.
- [ ] Obtain independent external LLM review using a separate evaluator/prompt configuration where available.
- [ ] Obtain qualified human academic review; AI must not approve its own changes.
- [ ] Classify findings by severity and block on unresolved P0/P1/P2 findings.
- [ ] Prepare evidence-backed proposed edits with before/after diffs and source citations.
- [ ] Obtain approval before changing canonical raw-materials or thematic-concept files.
- [ ] Apply approved changes and rerun all affected deterministic and AI backtests.
- [ ] Record final reports, model/evaluator details, prompt/rubric versions and unresolved exceptions.

**P1.4 — Rebuild chapter production blueprints (G04-004)**
- [ ] Confirm all nine dossiers use approved current source versions.
- [ ] Rebuild each chapter blueprint from canonical source and approved session map.
- [ ] Verify objectives, prerequisite links, session allocation and assessment intent.
- [ ] Verify scene/segment mapping covers every required instructional concept and technique.
- [ ] Verify narration and student-facing language are age-appropriate and consistent.
- [ ] Verify planned video instructions/checkpoints lead students through applying the taught method.
- [ ] Remove stale HOLD/superseded output from active manifests without deleting history.
- [ ] Run blueprint/schema and source-to-blueprint synchronization backtests for all nine chapters.
- [ ] Record per-chapter blueprint hash and validation evidence.

**P1.5 — Freeze source manifests (G04-005)**
- [ ] Generate immutable source manifest for each G04 chapter.
- [ ] Bind references, raw materials, thematic concept, approved session map and blueprint versions.
- [ ] Compute and verify source file hashes.
- [ ] Verify manifest completeness and absence of unapproved source edits.
- [ ] Record source freeze approval and invalidate descendants when a source changes.

**P1 per-chapter completion sweep**
- [ ] G04-M01 source, audit, approval, blueprint and manifest complete.
- [ ] G04-M02 source, audit, approval, blueprint and manifest complete.
- [ ] G04-M03 source, audit, approval, blueprint and manifest complete.
- [ ] G04-M04 source, audit, approval, blueprint and manifest complete.
- [ ] G04-M05 source, audit, approval, blueprint and manifest complete.
- [ ] G04-M06 source, audit, approval, blueprint and manifest complete.
- [ ] G04-M07 source, audit, approval, blueprint and manifest complete.
- [ ] G04-M08 source, audit, approval, blueprint and manifest complete.
- [ ] G04-M09 source, audit, approval, blueprint and manifest complete.

**P1 exit gate**
- [ ] All nine chapters have verified sources, completed audit, approved revisions and frozen manifests.
- [ ] G04 session allocation is approved and reconciled.
- [ ] No unresolved academic P0/P1/P2 finding is carried into production.
- [ ] Every downstream blueprint references the approved source hashes.

#### P2 — Production runtime foundation (Phase 2)

**P2.1 — Persistent database and migration readiness (RUN-001)**
- [ ] Confirm the explicitly authorized existing target database; do not create a replacement project/database.
- [ ] Compare repository migrations with the target schema and migration history.
- [ ] Verify backup/snapshot and tested restore point before any migration.
- [ ] Verify least-privilege runtime roles, grants and RLS policies.
- [ ] Run migration/replay/rollback tests against disposable PostgreSQL.
- [ ] Obtain explicit owner authorization before persistent production migration.
- [ ] Apply only approved migrations and verify schema, RLS and data integrity.

**P2.2 — Identity and authorization (RUN-002)**
- [ ] Configure the approved OIDC issuer, audience, JWKS and key-rotation behavior.
- [ ] Verify signature, issuer, audience, expiry and required claims.
- [ ] Verify actor context is cryptographically bound and cannot be forged by request payload.
- [ ] Verify role and project/class scope on every protected route.
- [ ] Test unauthenticated, expired, revoked, wrong-role and cross-tenant requests.
- [ ] Verify audit events contain actor and correlation identity without leaking secrets.

**P2.3 — Private immutable storage (RUN-003)**
- [ ] Define storage adapter contract and provider capability requirements.
- [ ] Configure private buckets/containers and least-privilege access.
- [ ] Implement upload/download, signed URL expiry and content-type validation.
- [ ] Verify SHA-256 on upload and retrieval.
- [ ] Enforce immutable versioning/no silent overwrite for approved assets.
- [ ] Test unauthorized access, expired links, corruption and recovery.
- [ ] Verify backup/retention and deletion/retention policy.

**P2.4 — Durable jobs and workers (RUN-004)**
- [ ] Verify transactional outbox enqueue is atomic with state change.
- [ ] Implement publisher polling/claiming and durable queue delivery.
- [ ] Implement worker claim, lease, heartbeat, timeout and idempotency.
- [ ] Implement bounded retry, backoff, dead-letter and operator recovery.
- [ ] Test worker crash, duplicate delivery, expired lease and partial failure.
- [ ] Verify job outputs are immutable and linked to input manifest hashes.
- [ ] Verify no job can bypass academic, QA or approval gates.

**P2.5 — Deploy and observe runtime (RUN-005)**
- [ ] Define authorized deployment target and environment separation.
- [ ] Configure secrets outside source control and verify rotation.
- [ ] Deploy API, worker and supporting services only after dependencies pass.
- [ ] Verify health/readiness/liveness endpoints and structured logs.
- [ ] Verify metrics, tracing, alerting and operational dashboards.
- [ ] Run smoke tests against the deployed environment.
- [ ] Exercise rollback and confirm previous approved version remains recoverable.

**P2 exit gate**
- [ ] Persistent DB, OIDC, private storage and durable worker runtime are verified in the authorized target.
- [ ] Security, tenant isolation, recovery and observability checks pass.
- [ ] No production credential or service is represented by a mock as real evidence.

#### P3 — AI-selected visual and voice asset pipeline (Phase 3)

**P3.1 — Provider-neutral visual ingestion (PROV-001)**
- [ ] Define provider capability declaration and normalized scene/asset output contract.
- [ ] Select provider/toolchain per scene using instructional value, correctness, accessibility, performance, cost and maintainability.
- [ ] Record why the selected toolchain is appropriate; do not force Canva or Three.js globally.
- [ ] Implement adapters only for approved providers required by the pilot.
- [ ] Ingest editable source/project metadata where the provider supports it.
- [ ] Export actual visual assets and verify MIME type, dimensions, duration and checksum.
- [ ] Verify scene/page mapping and source provenance.
- [ ] Test unsupported capability, provider outage and approved fallback behavior.
- [ ] Inspect actual rendered frames/visual output; metadata or thumbnails alone are insufficient.

**P3.2 — Charon voice lifecycle (PROV-002)**
- [ ] Validate narration script against approved source and learning blueprint.
- [ ] Generate actual Charon voice output using the approved configuration.
- [ ] Verify WAV structure, sample rate, channels, duration and non-silence.
- [ ] Listen to the full audio for pronunciation, pacing, clipping and completeness.
- [ ] Store audio durably and verify retrieval checksum.
- [ ] Record voice/model/configuration and source script hash.
- [ ] Test retry and regeneration without overwriting approved audio.

**P3.3 — Subtitle and timing (PROV-003)**
- [ ] Generate transcript/captions from the final approved narration.
- [ ] Align cue timings to measured audio duration.
- [ ] Verify scene/slide and checkpoint timestamp mapping.
- [ ] Check readability, overflow, punctuation and terminology.
- [ ] Inspect synchronization in actual playback.
- [ ] Rerun timing QA whenever audio or scene sequence changes.

**P3.4 — Asset provenance and rights (PROV-004)**
- [ ] Record source/provider/project/asset identity for every visual and audio asset.
- [ ] Record creator/model/tool version, prompt/configuration and creation time where applicable.
- [ ] Record license/usage rights and restrictions.
- [ ] Record parent/derived relationships and content hashes.
- [ ] Verify provenance completeness before render/release.
- [ ] Block unlicensed, unverifiable or hash-mismatched assets.

**P3 exit gate**
- [ ] Real selected-provider visual assets and real Charon audio are durably stored and hash-verified.
- [ ] Scene mapping, subtitles and timing pass actual-output inspection.
- [ ] Provenance and rights are complete for every asset used in the pilot.

#### P4 — Learning design compiler and AI Material/Learning Director (Phase 4)

**P4.1 — Deterministic source compiler (LD-001)**
- [ ] Define subject-neutral input/output contract for approved curriculum and chapter dossiers.
- [ ] Preserve subject-specific curriculum rules in explicit adapters.
- [ ] Compile canonical session plans into deterministic lesson structures.
- [ ] Validate required fields, objective coverage, session counts and source references.
- [ ] Verify compiler output is reproducible from the same inputs/version.
- [ ] Backtest against G04 without hard-coding Mathematics rules into other subjects.

**P4.2 — Scene schema and capability registry (LD-002)**
- [ ] Define versioned scene schema for explanation, demonstration, practice, interaction and assessment.
- [ ] Define modality/renderer capabilities and constraints.
- [ ] Define accessibility, device, performance and fallback requirements.
- [ ] Validate schema compatibility and migration rules.
- [ ] Add fixtures for static, animated, interactive, 2D and 3D scenes.
- [ ] Reject invalid or unsupported scene plans before production.

**P4.3 — AI Material/Learning Director (LD-003)**
- [ ] Define inputs: approved source, curriculum adapter, student level, session objective and constraints.
- [ ] Generate structured learning sequence and explain its pedagogical rationale.
- [ ] Ensure concept explanation, valid methods, worked examples and guided application are covered.
- [ ] Ensure video directions and HTML interactions form one coherent learner path.
- [ ] Validate that AI does not invent source claims or change canonical academic content.
- [ ] Run G04 pilot plans through deterministic and independent evaluator backtests.
- [ ] Record prompt/model/version and reproducibility evidence.
- [ ] Obtain human approval for canonical learning-design changes where required.

**P4.4 — Adaptive visual/video/HTML toolchain (LD-004)**
- [ ] Select appropriate visual/animation/HTML implementation per scene, not by global default.
- [ ] Compare candidate modalities against learning goal, accessibility, device support, cost and performance.
- [ ] Generate normalized scene artifacts and HTML composition instructions.
- [ ] Verify video and HTML use the same approved scene/source contract.
- [ ] Test responsive layout, keyboard/touch interaction and low-capability fallback.
- [ ] Verify provider failure does not silently substitute an unapproved output.

**P4.5 — Cross-subject benchmarks (LD-005)**
- [ ] Establish G04 pilot benchmark cases and expected outcomes.
- [ ] Add at least one representative benchmark per additional subject adapter before claiming cross-subject readiness.
- [ ] Test concept correctness, progression, method validity, modality choice and student engagement.
- [ ] Test edge cases, misconceptions and accessibility constraints.
- [ ] Compare generated output with independent evaluator and human review.
- [ ] Record pass thresholds, failures and regression baselines.

**P4.6 — AI academic source audit/refinement engine (LD-006)**
- [ ] Ingest raw materials, thematic concepts, references and subject-specific academic standards.
- [ ] Trace each finding to exact source claim/file/section.
- [ ] Audit correctness, coverage, age suitability, pedagogy, theme relevance and internal consistency.
- [ ] Produce proposed diffs; never silently overwrite canonical sources.
- [ ] Route academic edits to authorized human approval.
- [ ] Apply only approved revisions and retain prior versions.
- [ ] Rerun deterministic validators, AI evaluator and affected downstream tests.
- [ ] Verify bounded refinement cycles and escalation for unresolved disagreement.
- [ ] Verify the generator/evaluator separation and no AI self-approval.


**P4.7 — Gemini gateway and task router (LD-007)**
- [x] Implement server-only Gemini client/gateway using the approved Gemini Developer API surface; preserve the legacy single-key variable for compatibility.
- [x] Implement multi-key credential loading for `GEMINI_API_KEYS_JSON` (JSON array) or `GEMINI_API_KEYS` (comma/newline/semicolon separated) with duplicate removal and a 200-key safety cap.
- [x] Implement process-local round-robin selection, per-key cooldown after HTTP 429/RESOURCE_EXHAUSTED and transient 5xx, and per-key disablement after 401/403. Requests remain bounded by maxAttempts; credentials are never logged or returned.
- [x] Preserve model ID, usage metadata, request ID, attempt count and selected key slot (slot number only) in returned request metadata.
- [ ] Add automated tests for 152-key rotation, duplicate/invalid configuration, 401/403 disablement, 429 cooldown, 503 recovery, exhausted pool, timeout, structured JSON and legacy single-key compatibility.
- [ ] Move scheduler state/leases into the durable shared control plane before multi-process/worker production deployment; process-local cooldown is not shared across concurrent GitHub jobs, containers or Vercel instances.
- [ ] Add provider-project identity/quota grouping so keys belonging to the same Google Cloud project share one project-level quota budget; do not assume 152 credentials equal 152 independent quotas.
- [ ] Verify model-specific quota, RPM/TPM, daily limits and billing across projects using authorized Google Cloud inventory; do not rotate projects/keys to evade provider limits.
- [ ] Implement request/usage/cost metadata, redacted logs, immutable model-run manifests and a shared operator dashboard.
- [ ] Validate structured outputs against versioned schemas before persistence or compilation.
- [ ] Test missing/invalid credentials, 401/403/429, timeout, malformed output and duplicate jobs.
- [ ] Prove no Gemini credential or direct model request exists in browser/student HTML.

**Multi-key operating policy (2026-12-16):**
- 152 available key values are a credential inventory, not evidence of 152 independent quota buckets. The true quota boundary must be identified by Google project, model, region/API surface and billing tier.
- Rotation is workload distribution only. It must not be used to evade HTTP 429/RESOURCE_EXHAUSTED; keys belonging to the same Google project share one aggregate quota and cooldown.
- Recommended secret payload: `GEMINI_API_KEYS_JSON` as a server-side JSON array populated from an approved secret manager. Never commit key strings to Git, PR text, manifests, logs, artifacts or student HTML. Keep `GEMINI_API_KEY` only as a migration fallback.
- First rollout requires a single-process smoke test with a non-sensitive prompt and a hard request budget. Multi-worker deployment remains blocked until shared quota accounting/locking is available and all credentials are grouped by their actual Google project IDs.
- A completed AI audit must not restart from cycle 1 solely because the selected key changed; retain idempotent per-cycle results and retry only the failed cycle against identical input/prompt/model hashes.

**P4.8 — Versioned AI prompt registry (LD-008)**
- [ ] Create one canonical prompt registry in the approved repository path.
- [ ] Add separate prompts for source audit, source refinement, learning design, HTML content selection, renderer selection, script/storyboard and rendered-output audit.
- [ ] Give each prompt an immutable ID, version, hash, task contract, input schema, output schema and failure/abstention behavior.
- [ ] Separate trusted system instructions from untrusted chapter source/retrieval content.
- [ ] Add prompt fixtures and adversarial injection cases.
- [ ] Verify prompt/model/schema changes invalidate the correct benchmark approvals.

**P4.9 — AI model and prompt evaluation harness (LD-009)**
- [ ] Build versioned task-specific benchmark datasets with human-approved gold/expected outcomes.
- [ ] Compare candidate model IDs, effort levels and prompt versions head-to-head.
- [ ] Measure factual/source support, schema validity, completeness, unsupported claims, critical false acceptance, latency and cost.
- [ ] Use deterministic checks for computable truth conditions and a separate evaluator for semantic criteria.
- [ ] Verify evaluator independence; same-model self-critique must be labeled separately.
- [ ] Run old-vs-new regression before any model/prompt rollout.
- [ ] Set task-specific acceptance thresholds and hard-fail conditions; no single generic AI score.

**P4.10 — Official source registry and evidence retrieval (LD-010)**
- [ ] Implement the approved source registry schema and subject-specific source profiles.
- [ ] Store issuer, version/date, jurisdiction, subject/program/grade, exact page/section, URL, rights, retrieval date and hash.
- [ ] Bind every chapter to its own pinned `references.md` sources.
- [ ] Implement evidence retrieval with exact citation IDs and source snapshots only where permitted.
- [ ] Detect stale, conflicting, missing and unlicensed sources.
- [ ] Verify all subject adapters use their own curriculum/source policy; no Math-only assumptions leak into other subjects.
- [ ] Add source update monitoring and downstream invalidation tests.

**P4.11 — Learning design and HTML content selection agent (LD-011)**
- [ ] Implement a distinct learning-design task and prompt, separate from source refinement.
- [ ] Select only approved concepts, examples, methods, questions and keys from pinned sources.
- [ ] Generate a structured lesson AST/content manifest: objectives, concept sequence, video segments, practice, response types, checkpoints, hints, feedback and assessment.
- [ ] Validate age/grade/program fit, objective coverage, progression, practice balance, workload and transfer.
- [ ] Preserve approved source wording/meaning and mark uncertainty rather than inventing content.
- [ ] Run dedicated lesson-plan/HTML-content benchmark and human instructional review.
- [ ] Compile HTML deterministically from validated AST; do not ask the model to emit executable HTML/JavaScript.

**P4.12 — Renderer/modality decision engine (LD-012)**
- [ ] Implement the approved 2D-default weighted rubric and hard-fail constraints.
- [ ] Ask AI to recommend a renderer and compare simpler alternatives per scene.
- [ ] Validate the recommendation against the capability registry, objective, age/device profile, accessibility, performance and cost.
- [ ] Use HTML/CSS for layout/simple motion; SVG for crisp labelled vector diagrams; Canvas 2D for suitable high-frequency 2D scenes; Three.js WebGL2/WebGPU only for justified true 3D; Canva/FFmpeg for their applicable authoring/media roles.
- [ ] Require scene-level selection rationale, provider/model/prompt version and fallback.
- [ ] Run positive/negative modality benchmarks, including unnecessary 3D and misleading animation.
- [ ] Verify low-end/mobile/WebGL-off/reduced-motion fallback and actual rendered visual correctness.

**P4.13 — Separate AI refinement and rendered-output backtests (LD-013)**
- [ ] Implement source/curriculum audit, source-refinement regression, lesson-design/HTML-content selection, renderer selection, prompt/model regression and rendered video/HTML acceptance as separate suites.
- [ ] Verify every finding has source/artifact hash, evidence, severity, exact defect, suggested patch and regression scope.
- [ ] Verify AI refinements produce diffs only; canonical edits require human academic approval.
- [ ] Verify bounded refinement loop and human escalation after three unsuccessful cycles on the same defect.
- [ ] Inspect actual rendered video frames/audio/captions and browser-rendered HTML/interaction traces.
- [ ] Invalidate and rerun all affected descendant tests after source, prompt, model, schema or renderer changes.
- [ ] Produce per-task reports and a combined chapter evidence manifest without collapsing distinct PASS states.

**P4 exit gate**
- [ ] G04 demonstrates the reusable compiler, scene contract, AI director and academic refinement loop end-to-end.
- [ ] Cross-subject adapters remain isolated and have benchmark evidence before being declared ready.
- [ ] Every canonical source edit has human approval and a reproducible audit trail.

#### P5 — G04 video factory, mandatory YouTube publication and integrated HTML (Phase 5)

**P5.1 — Pre-render readiness (MEDIA-001)**
- [ ] Confirm P0.5 canonical workflow/QA alignment has passed.
- [ ] Confirm P1 source manifests and blueprints are approved/frozen.
- [ ] Confirm all scene assets, voice, transcript, captions and timing are present.
- [ ] Verify duration, scene/page mapping, source hashes and checkpoint plan.
- [ ] Verify video instructional content covers concepts, methods and guided application.
- [ ] Block render on any missing, stale, unapproved or mismatched input.

**P5.2 — Preview render and review (MEDIA-002)**
- [ ] Render preview from the approved manifest using the selected toolchain.
- [ ] Inspect every scene for visual correctness, legibility and consistency.
- [ ] Listen to narration and verify timing/captions.
- [ ] Check pacing, transitions, examples and student directions.
- [ ] Record findings by scene/timecode and apply approved corrections.
- [ ] Re-render and re-review changed scenes.

**P5.3 — Final video render and byte-level QA (MEDIA-003)**
- [ ] Render final MP4 from the approved, versioned inputs.
- [ ] Verify container/streams, duration, resolution, frame rate and audio.
- [ ] Inspect actual frames for black/frozen/missing/corrupt scenes.
- [ ] Listen to full audio and verify no unexpected silence/clipping.
- [ ] Verify final MP4 SHA-256 and manifest binding.
- [ ] Obtain exact-hash review/authorization before upload.

**P5.4 — YouTube publication and exact HTML binding (REL-003)**
- [ ] Confirm authorized YouTube channel and OAuth permissions.
- [ ] Upload only the exact approved MP4 hash.
- [ ] Apply approved title, description, thumbnail and visibility policy.
- [ ] Verify YouTube processing has completed and video is playable.
- [ ] Verify the intended audience can access the selected visibility setting.
- [ ] Capture durable video ID, canonical watch/embed URL, visibility, upload state and MP4 hash.
- [ ] Bind the verified video record automatically to the exact chapter/session lesson manifest.
- [ ] Verify HTML composer consumes the manifest record; no manual copy/paste URL path.
- [ ] Verify embedded video is the correct chapter/session and actually plays in the target player/browser.
- [ ] Verify timestamp-aligned instructions/checkpoints guide the student through the technique and application.
- [ ] Test missing, wrong, unplayable, private/inaccessible, duplicate and mismatched-video failure paths.
- [ ] Block HTML approval/release if YouTube verification or exact binding fails.

**P5.5 — Integrated student HTML (MEDIA-004)**
- [ ] Generate HTML from the same approved source/scene/session manifest as the video.
- [ ] Embed the exact verified YouTube video automatically.
- [ ] Verify explanation, worked examples, guided practice and independent practice.
- [ ] Verify checkpoints pause/guide the student at the correct video timestamps.
- [ ] Verify answer capture, hints, feedback, progress, resume and reset.
- [ ] Verify no answer-key leakage or teacher-only content in student payload.
- [ ] Verify responsive/mobile, keyboard, accessibility and browser compatibility.
- [ ] Verify offline/failure fallback behavior without bypassing required video gate.
- [ ] Run browser E2E against actual generated HTML, not only a mock/template.

**P5.6 — Teacher companion and assessment separation (MEDIA-005)**
- [ ] Generate teacher-only guidance and answer/rubric material where required.
- [ ] Verify teacher content is not exposed in student HTML or public assets.
- [ ] Verify teacher material matches the approved student session and assessment.
- [ ] Verify permissions and delivery boundaries.

**P5.7 — Full G04 batch QA (MEDIA-006)**
- [ ] Verify all nine chapters have complete required media/HTML outputs.
- [ ] Verify all 36 online session packages map to the approved 48-session plan.
- [ ] Verify every online session has its own correct verified YouTube video binding.
- [ ] Run academic, asset, timing, HTML, player, accessibility, security and provenance tests.
- [ ] Run full browser E2E and regression matrix.
- [ ] Resolve all P0/P1/P2 findings and rerun impacted checks.
- [ ] Produce one batch evidence report and exact release-candidate manifest.

**P5 exit gate**
- [ ] Every required G04 online session has a QA-passed video, verified YouTube publication and matching integrated HTML.
- [ ] No package is accepted on the basis of a mock, metadata-only check, thumbnail or unplayable link.
- [ ] Full batch QA report passes and all output hashes are recorded.

#### P6 — Approval, CADAS app integration and controlled release (Phase 6)

**P6.1 — Reviewer workflow and exact-hash approval (REL-001)**
- [ ] Separate academic, technical QA and production approval roles.
- [ ] Present source, video, HTML, QA evidence and manifest hashes to reviewers.
- [ ] Prevent self-approval and enforce reviewer permissions.
- [ ] Invalidate approvals when any approved hash changes.
- [ ] Record reviewer identity, decision, timestamp, scope and reason.

**P6.2 — CADAS package contract and import (REL-002)**
- [ ] Validate package schema and version compatibility with CADAS app.
- [ ] Import only approved immutable package versions.
- [ ] Verify teacher assignment targets the intended class/session.
- [ ] Verify student access is authorization-scoped.
- [ ] Verify student progress/evidence is associated with the exact package version.
- [ ] Verify teacher review and reporting paths.
- [ ] Test rejected draft, stale version, wrong class and unauthorized access.

**P6.3 — Controlled teacher/student pilot (REL-004)**
- [ ] Define pilot cohort, success measures, support process and rollback criteria.
- [ ] Obtain owner authorization for pilot release.
- [ ] Verify teacher onboarding and assignment workflow.
- [ ] Verify student access, video playback, HTML interactions and progress capture.
- [ ] Collect observed usability, learning and technical issues.
- [ ] Resolve blocking findings and rerun affected tests.
- [ ] Obtain explicit owner acceptance of pilot outcomes.

**P6.4 — Release, rollback and revocation (REL-005)**
- [ ] Build immutable release manifest from approved hashes.
- [ ] Verify release authorization and target audience.
- [ ] Publish version-pinned package through the authorized CADAS delivery path.
- [ ] Verify live access and end-to-end playback/interaction.
- [ ] Exercise rollback to previous approved package.
- [ ] Exercise revocation of a package/video/asset and verify access is denied.
- [ ] Record release ID, time, approver, artifacts and rollback evidence.

**P6 exit gate**
- [ ] Academic, QA and production approvals are distinct and bound to exact hashes.
- [ ] CADAS app import, assignment, student experience and teacher review pass E2E.
- [ ] Owner accepts the controlled pilot.
- [ ] Release, rollback and revocation drills pass before RELEASED status.

#### P7 — Cross-subject rollout and scale (Phase 7)

**P7.1 — Cross-subject source readiness (EXP-001)**
- [ ] Inventory all currently registered subject/program/grade/chapter dossiers.
- [ ] Identify missing canonical curriculum/session maps and subject-specific standards.
- [ ] Audit raw materials, thematic concepts and references by subject-specific rubric.
- [ ] Run AI and independent academic review for each prioritized dossier.
- [ ] Record source readiness and blockers per chapter; do not infer readiness from G04.
- [ ] Add newly approved future dossiers through the same registration and audit path.

**P7.2 — Controlled production priority queue (EXP-002)**
- [ ] Define transparent priority criteria and owner-approved batch order.
- [ ] Check dependencies and source readiness before scheduling a chapter.
- [ ] Prevent unapproved or blocked dossiers entering production.
- [ ] Track queue state, capacity, provider availability and cost.
- [ ] Reprioritize only through recorded decision/change control.

**P7.3 — Reusable thematic and interaction patterns (EXP-003)**
- [ ] Identify successful patterns from accepted G04 outputs.
- [ ] Record transferable design principles separately from subject-specific content.
- [ ] Validate candidate patterns with the target subject's academic adapter.
- [ ] Test engagement, clarity, accessibility and learning outcomes.
- [ ] Reuse only patterns that pass the target subject's review.

**P7.4 — Batch production controls (EXP-004)**
- [ ] Configure bounded batch size and concurrency.
- [ ] Enforce per-chapter source, asset, video, HTML and approval gates.
- [ ] Verify retries are idempotent and failed items do not corrupt successful items.
- [ ] Generate per-chapter and batch evidence summaries.
- [ ] Release only individually approved packages; batch completion is not blanket approval.

**P7 exit gate**
- [ ] Each additional subject has its own approved curriculum/session adapter and academic rubric.
- [ ] Each chapter independently passes source, production, video, HTML, QA and approval gates.
- [ ] Cross-subject benchmarks and batch controls pass without weakening G04 quality gates.

#### P8 — Operations, reliability, governance and maintenance (Phase 8)

**P8.1 — Dependency graph and selective regeneration (OPS-001)**
- [ ] Map source-to-blueprint-to-scene-to-asset-to-video-to-YouTube-to-HTML dependencies.
- [ ] Implement explicit invalidation rules for every artifact type.
- [ ] Verify source edits invalidate affected descendants and stale approvals.
- [ ] Verify unrelated chapters/assets are not unnecessarily regenerated.
- [ ] Test reproducible regeneration from immutable manifests.

**P8.2 — Cost, quota and performance (OPS-002)**
- [ ] Track model/provider/YouTube/render/storage costs per job, chapter and batch.
- [ ] Enforce budget, quota, timeout and concurrency limits.
- [ ] Measure render duration, queue latency, HTML load and playback performance.
- [ ] Define alert thresholds and graceful stop behavior.
- [ ] Verify provider fallback requires explicit policy and preserves provenance.

**P8.3 — Security, privacy and model governance (OPS-003)**
- [ ] Audit secrets, access control, tenant isolation and least privilege.
- [ ] Verify student data minimization and retention boundaries.
- [ ] Verify prompt injection/untrusted source handling and output validation.
- [ ] Record model/provider/prompt versions and evaluator independence.
- [ ] Verify AI cannot self-approve source changes, QA exceptions or releases.
- [ ] Run security/privacy regression and document remediation evidence.

**P8.4 — Incident, backup, rollback and recovery (OPS-004)**
- [ ] Define incident severity, owner, escalation and communication path.
- [ ] Verify backup schedule, retention and integrity checks.
- [ ] Perform restore drill for database, manifests and immutable assets.
- [ ] Perform worker/queue outage and retry recovery drill.
- [ ] Perform YouTube visibility/deletion/revocation incident drill and HTML fallback behavior.
- [ ] Verify rollback and package revocation under incident conditions.
- [ ] Record recovery time, data loss window and corrective actions.

**P8 exit gate**
- [ ] Dependency invalidation, cost controls, security/privacy and recovery are tested in the authorized environment.
- [ ] Operational runbooks and alert ownership are current.
- [ ] No unresolved critical operational/security incident blocks production.

#### PF — Final production acceptance and release (program final gate)

**PF.1 — Final evidence reconciliation**
- [ ] Reconcile all Phase P0–P8 task statuses against their task contracts.
- [ ] Verify every checked item has evidence and every failed/invalidated item is reopened.
- [ ] Verify all required CI workflows are green on the exact release candidate commit.
- [ ] Verify real-provider, real-YouTube, deployed-runtime and CADAS-app evidence are present where required.
- [ ] Verify all academic findings, QA blockers and owner decisions are closed or explicitly excluded by approved scope.
- [ ] Verify all released package, video, HTML, source and asset hashes match the release manifest.

**PF.2 — Final owner decision**
- [ ] Present final readiness report with scope, evidence, known limitations, risks and rollback plan.
- [ ] Obtain explicit owner approval for the exact release candidate and audience.
- [ ] Record approval identity, date, commit, manifest hash and authorized release target.
- [ ] Confirm no unapproved change occurred after approval.

**PF.3 — Final release and post-release verification**
- [ ] Publish the exact approved immutable release.
- [ ] Verify student and teacher access through the real CADAS delivery path.
- [ ] Verify every required lesson's YouTube video plays and matches its HTML session.
- [ ] Verify HTML interactions, progress capture and teacher review in the released environment.
- [ ] Verify monitoring, support and rollback readiness after publication.
- [ ] Mark RELEASED only after all final checks pass; otherwise keep the release blocked.

**Program final gate**
- [ ] P0 through P8 exit gates all PASS.
- [ ] PF.1 through PF.3 all PASS.
- [ ] Owner approval is recorded against the exact release candidate.
- [ ] Release manifest, CI, audit and operational evidence are retained and linked from this roadmap.

### 4.2 Mandatory roadmap maintenance on every change

The roadmap is a living execution record. The following update is mandatory for **every implementation fix, content correction, revision, test failure, audit finding, dependency change, provider/toolchain change, newly discovered requirement or owner decision**:

1. Before work, identify the affected task ID(s) and checklist item(s). If none exists, create a proposed task/sub-phase entry before expanding scope.
2. During work, do not mark a checkbox complete until the action and its evidence are verified.
3. In the same change set as the implementation or canonical content revision, update the affected task's status, current state, changed paths, test evidence, findings, blocker, next action and impacted checklist items.
4. If the change modifies phase order, scope, objective, acceptance criteria, dependencies, priority or release gates, add a change-request record and obtain the required approval before implementation.
5. If an upstream source/artifact changes, reopen all affected downstream checkboxes and invalidate stale approvals according to Section 16.3.
6. Update the Current execution board, Immediate next execution order and Change log whenever their facts or sequencing change.
7. Reconcile all checkbox states against the detailed task ledger; no contradictory status is allowed.
8. Run roadmap consistency checks and the repository CI required for the changed paths. Record exact commit and workflow run.
9. A roadmap-only revision must still receive structural validation and CI; it must not claim implementation progress.
10. Do not freeze or call the program complete while any required checkbox, task acceptance criterion or exit gate is open.

**Required per-change record**
- Change/finding ID:
- Date:
- Trigger (audit, test, implementation, owner decision, provider change):
- Affected phase/sub-phase/task IDs:
- Checklist items closed/reopened/added:
- Changed paths:
- Scope/acceptance/dependency impact:
- Evidence and test/CI:
- Approval (if required):
- Commit:
- Next authorized step:

**No silent roadmap drift:** if work was performed but the roadmap was not updated, the work is not considered complete for program tracking. The next task must first reconcile the missing record.



Allowed parallel work:
- Phase 2 runtime implementation can proceed while Phase 1 source audit runs, provided no persistent production provisioning occurs without authorization.
- Phase 3 provider-adapter implementation can proceed against contract fixtures while real credentials/exports are pending; production acceptance and Phase 5 preflight remain blocked until GOV-005 aligns the canonical QA contract.
- General AI source-audit, refinement, curriculum-adapter, modality-selection and benchmark design can proceed using G04 as the first fixture set; architecture remains subject-agnostic. It cannot approve content or generate final assets from unapproved sources.
- Automated test improvements can proceed independently when they do not alter academic source or release policy.

Not allowed:
- Starting broad production rollout before the G04 pilot validates the shared engine. Platform architecture, AI audit framework, renderer capability registry, YouTube integration and subject adapters must be designed for all subjects from the outset.
- Treating G04-specific scripts or Mathematics validators as universal subject rules.
- Generating final media from a dossier marked HOLD or NEEDS_REVALIDATION.
- Claiming provider integration PASS from mocks or metadata.
- Releasing a package while any mandatory gate is pending or failed.
- Expanding scope because a parallel developer has spare capacity.

---

## 5. Phase 0 — Governance and source baseline

**Phase owner:** Production lead  
**Current phase status:** IN PROGRESS — roadmap scope and task contracts are refined; owner freeze approval and final commit CI remain open. GOV-005 is an explicit post-freeze execution gate and blocks provider production/HTML preflight until passed.

### GOV-001 — Establish the master execution contract

- **Objective:** make this roadmap the program-level master execution contract for the CADAS Automatic Material Generator across subjects and scoped supporting-repository integrations.
- **Current state:** existing roadmap has high-level phases but insufficient task-level execution contracts.
- **Scope:** status vocabulary, task specification, change control, reporting format, authority boundaries, freeze policy.
- **Out of scope:** rewriting academic standards or technical contracts.
- **Dependencies:** none.
- **Deliverables:** this roadmap's Sections 0–4 and Section 20 freeze checklist.
- **Acceptance criteria:**
  1. Every phase has a defined goal, owner role, dependencies, deliverables and exit gate.
  2. Every task has a stable ID, current status, acceptance criteria and verification evidence.
  3. Statuses distinguish implementation, testing, PASS, approval and release.
  4. Change control defines who may propose and approve changes.
  5. Developer reporting format is mandatory.
  6. No separate roadmap or chat instruction can override the master.
- **Verification:** owner review of roadmap; task/phase completeness audit.
- **Evidence:** commit containing refined roadmap and owner acceptance record.
- **Failure behavior:** roadmap remains REFINEMENT BASELINE; no freeze claim.
- **Owner role:** CADAS production lead and product owner.
- **Next task:** GOV-002, GOV-003, GOV-004 and GOV-005; freeze only after Section 20 owner approval.
- **Status:** IN PROGRESS.

### GOV-002 — Reconcile repository and implementation baseline

- **Objective:** ensure current implementation claims match the actual repository.
- **Current state:** audit completed against main commit 8ad334c225d83f4901a491fcd5ab90832aeeb397.
- **Scope:** code inventory, CI, scripts, worker, database migrations, chapter registry, G04 audit, provider adapters.
- **Out of scope:** claiming unobserved external service state.
- **Dependencies:** GOV-001.
- **Deliverables:** Section 2 baseline and evidence links.
- **Acceptance criteria:**
  1. Chapter count excludes _template and reconciles to 78.
  2. Latest checked CI commit/run is identified.
  3. Existing Canva, audio, YouTube, player, API, DB, renderer and creative implementations are classified accurately.
  4. Every unverified real-service capability is labeled unverified.
  5. Historical status notes are not treated as current truth.
- **Verification:** compare tree, source files, workflow run and canonical registry.
- **Evidence:** audited commit and CI run 1033.
- **Owner role:** Repository engineering lead.
- **Failure behavior:** If repository evidence cannot be reconciled, mark affected baseline claims BLOCKED and do not authorize dependent implementation from assumptions.
- **Next task:** GOV-004 and GOV-005; then G04-001 and independent runtime design where authorized.
- **Status:** PASS.

### GOV-003 — Establish progress update discipline

- **Objective:** make roadmap updates part of every task completion.
- **Scope:** required task report, evidence fields, blocker updates, changelog.
- **Dependencies:** GOV-001.
- **Acceptance criteria:**
  1. No task closes without updating its status and evidence.
  2. Failed tests are recorded, not omitted.
  3. A task update identifies next authorized task.
  4. Scope changes require change request.
  5. CI and artifacts reference exact commit SHA.
- **Verification:** inspect each completed task report and roadmap diff.
- **Current state:** Reporting rules are defined in Section 0.5; consistent execution across completed tasks is not yet verified.
- **Out of scope:** Changing product scope or accepting work without evidence.
- **Owner role:** CADAS production lead and task owners.
- **Deliverables:** Per-task progress reports and same-commit roadmap status/evidence updates.
- **Evidence:** Completed task reports, roadmap diffs, linked commit/CI/artifact records and audit of required report fields.
- **Failure behavior:** A task cannot close or unlock dependents if its report or roadmap evidence is missing; return it to IN PROGRESS.
- **Next task:** Apply the reporting contract to the first authorized task after roadmap freeze.
- **Status:** NOT STARTED.

### GOV-004 — Maintain one canonical chapter inventory

- **Objective:** keep the 78 chapter codes and readiness states accurate.
- **Scope:** use production/chapters/CHAPTER-REGISTRY.md as the inventory; record status per dossier in its existing metadata/README and summarize by program here.
- **Out of scope:** creating a duplicate registry.
- **Dependencies:** GOV-002.
- **Acceptance criteria:**
  1. 78 actual chapter IDs are counted; _template is excluded.
  2. 54 Regular Mathematics, 16 Mathematics TKA, and 8 Bahasa Indonesia TKA reconcile.
  3. Registered, source-audited, academically approved, production-ready and released are separate states.
  4. No chapter is marked ready solely because its folder exists.
  5. All 78 dossier statuses can be regenerated/reconciled from canonical records.
- **Verification:** dossier validator plus registry/tree reconciliation.
- **Current state:** CHAPTER-REGISTRY.md and 78 dossier folders exist; the inventory snapshot is implemented, but per-dossier readiness reconciliation remains incomplete.
- **Owner role:** Production lead and subject/curriculum leads.
- **Deliverables:** Reconciled inventory snapshot and per-dossier readiness references stored in existing chapter records.
- **Evidence:** Registry/tree reconciliation output, dossier validator report and commit SHA.
- **Failure behavior:** Do not create a duplicate registry; unresolved or duplicate chapter identities remain BLOCKED and cannot enter production queues.
- **Next task:** EXP-001 source-readiness audit, with G04 source closure tracked through G04-001–005.
- **Status:** IMPLEMENTED.


### GOV-005 — Align canonical workflow and QA contracts with AI-selected tools and mandatory YouTube delivery

- **Objective:** remove the conflict between the CADAS-wide AI-selected authoring/rendering architecture and the current Canva-centric QA wording, while making YouTube publication and HTML binding an explicit canonical production gate.
- **Current state:** `production/standards/VIDEO-FACTORY-QA.md` is canonical and applies to all subjects, but its required pre-production inputs and visual gate explicitly require Canva design/page mapping. The current workflow and QA standard do not yet define the complete mandatory YouTube upload → processing/playability verification → automatic HTML binding path.
- **Scope:** align `production/README.md`, `production/standards/PRODUCTION-WORKFLOW.md`, and `production/standards/VIDEO-FACTORY-QA.md`; replace unconditional Canva requirements with an AI-selected visual-provider manifest; define conditional Canva-specific checks only when Canva is selected; define equivalent source/reproducibility, mapping, render, accessibility, fallback and provenance checks for Three.js/WebGL, SVG, CSS/HTML animation, FFmpeg and other approved providers; add YouTube upload, visibility/access, processing/playability, video-to-session mapping, automatic HTML binding and timestamp/checkpoint verification to the canonical workflow.
- **Out of scope:** lowering existing academic, instructional, accessibility, security, visual or release standards; making Canva or Three.js mandatory; changing canonical academic content; allowing an unverified YouTube link or private CADAS playback to substitute for YouTube publication.
- **Dependencies:** GOV-001, GOV-002.
- **Owner role:** Production QA lead with CADAS product owner and academic standards owner approval.
- **Deliverables:** revised canonical workflow/QA contracts, updated production navigation flow, provider-specific QA applicability matrix, positive/negative test fixtures, owner approval record.
- **Acceptance criteria:**
  1. The canonical QA contract requires a versioned AI toolchain-selection record and provider-neutral source/project/scene manifest.
  2. Canva design/page mapping is required only when Canva is selected; its current page-count, dimension, mapping, formula/diagram, legibility, provenance and immutable-export checks are preserved conditionally.
  3. Three.js/WebGL, SVG, CSS/HTML animation, FFmpeg and future providers have equivalent applicable checks for source/reproducibility bundle, scene mapping, output integrity, readability, accessibility, safe fallback and immutable provenance.
  4. AI may choose different tools for video animation and interactive HTML; the standard verifies semantic consistency between the approved lesson source, video and HTML rather than forcing one implementation.
  5. Every student-facing instructional session requires a YouTube-hosted video; the workflow specifies upload, channel/visibility policy, processing/playability verification, student-context playback check, canonical video ID/URL, stable session mapping and automatic HTML binding.
  6. The standard requires timestamp-aligned video instructions/checkpoints and verifies that the video guides concept understanding, valid subject-appropriate methods and application.
  7. Missing video, unverified processing, wrong/inaccessible video, mismatched session, missing HTML embed or broken checkpoint mapping blocks release.
  8. All existing academic, instructional, audio, caption, cross-modal, visual, accessibility, technical, severity and human-approval checks remain intact; no quality gate is weakened.
  9. Positive and negative fixtures cover Canva-selected and non-Canva-selected pipelines plus YouTube publication/binding failures.
  10. Canonical changes are reviewed and approved by the designated owner; the updated documents cross-reference each other without duplicating academic source material.
  11. The workflow keeps Mathematics session planning specific to Mathematics and requires each other subject/program to use its own canonical curriculum/session map and validator; no Mathematics-specific allocation or pedagogy becomes a global default.
- **Verification:** standards diff audit; fixture/backtest execution; repository search proving no unconditional Canva-only requirement remains in the canonical flow; owner review of exact document hashes.
- **Evidence:** commit SHA, changed canonical document paths, fixture outputs, review/approval record and CI run.
- **Failure behavior:** keep the current canonical standards authoritative, mark provider-neutral production and YouTube-integrated release BLOCKED, and do not bypass the conflict with manual exceptions.
- **Next task:** once approved, unblock provider-neutral production acceptance and MEDIA-001 preflight; then continue the G04 pilot media gates.
- **Status:** NOT STARTED.


### GOV-006 — Approve Gemini model matrix and lifecycle policy

- **Objective:** pin the initial Gemini models and routing policy for each CADAS AI task.
- **Current state:** research record recommends `gemini-3.8-flash` for general reasoning and the existing separate `gemini-3.8-flash-lite-tts` for Voice Studio; independent evaluator access is not verified.
- **Scope:** model/API surface matrix, effort settings, model lifecycle, benchmark-based migration, TTS separation and independent evaluator direction.
- **Out of scope:** silently changing Voice Studio TTS deployment or assuming `gemini-4-argon` is accessible through existing AI Studio keys.
- **Dependencies:** GOV-001, GOV-002.
- **Deliverables:** approved model matrix and model lifecycle register in the AI research decision record.
- **Acceptance criteria:** each AI task has a pinned model/API surface, effort level, reason, task benchmark and fallback; the independent evaluator is genuinely separate; TTS remains separate from text reasoning; model migration is benchmark-gated.
- **Verification:** compare official model catalogue/lifecycle/pricing; run task-specific head-to-head tests; verify actual endpoint/authentication for any Gemini platform model.
- **Evidence:** research report, owner decision, benchmark reports, exact model IDs and API smoke-test records.
- **Failure behavior:** keep AI production jobs BLOCKED; do not silently substitute a model or call same-model critique independent.
- **Owner role:** CADAS owner, AI systems lead and finance/operations owner.
- **Next task:** GOV-007 credential bridge and GOV-008 AI gateway.
- **Status:** NOT STARTED.

### GOV-007 — Establish secure Vercel Gemini credential bridge

- **Objective:** let CADAS Video Production use an owner-authorized Gemini key without exposing or copying Voice Studio's entire key pool.
- **Current state:** read-only Vercel inspection found 35 numbered Google key variables in `cadas-voice-studio`; `cadas-video-production` has no project-scoped variables. 32 Voice Studio key variables have Vercel `readable-secret` warnings. Secret values were not decrypted or tested.
- **Scope:** select one valid approved key; confirm Google project/API restrictions/billing; configure a sensitive `GEMINI_API_KEY` in Video Production using a narrowly linked shared variable or project-scoped secret; Preview smoke test; security remediation.
- **Out of scope:** copying all 35 keys, quota circumvention, revealing key values, changing Voice Studio's TTS pool or deploying production AI without approval.
- **Dependencies:** GOV-006 and explicit owner authorization for credential use.
- **Deliverables:** secure Vercel environment configuration, credential ownership record, Preview smoke-test evidence and key remediation report.
- **Acceptance criteria:** only authorized server-side code can access the secret; API restriction is Gemini-only; variable is Sensitive/Secret; required deployment targets are configured; no key appears in client code/logs; quota errors back off/fail closed.
- **Verification:** Vercel metadata inspection, secret redaction audit, Preview model smoke test and negative browser-bundle/log scans.
- **Evidence:** Vercel variable metadata (never the value), key owner/project/restriction record, smoke-test request ID and commit/deployment ID.
- **Failure behavior:** do not copy or use a key whose ownership, restrictions or validity cannot be verified; AI job creation remains BLOCKED.
- **Owner role:** CADAS owner and Vercel/security administrator.
- **Next task:** LD-007 Gemini AI gateway.
- **Status:** NOT STARTED.

### GOV-008 — Approve AI API gateway and prompt registry architecture

- **Objective:** define one secure, versioned AI service architecture with separate task prompts and schemas.
- **Current state:** a server-side Gemini REST client, one versioned G04 source-audit prompt, CLI report runner and manual GitHub Actions workflow_dispatch entry point now exist. The workflow expects one owner-authorized repository secret GEMINI_API_KEY; it is not configured. This remains a pilot-only CLI path, not yet the durable central API/worker gateway or full task registry.
- **Scope:** model/task routing, server-only credentials, prompt versioning, structured output, schema validation, job manifests, observability, budget/retry policy and deterministic compilation.
- **Out of scope:** direct browser calls, arbitrary generated code execution, unversioned prompts hidden in environment variables or duplicated prompt libraries.
- **Dependencies:** GOV-006, GOV-007, RUN-002, RUN-004.
- **Deliverables:** architecture contract, task registry, prompt registry layout, model-run manifest schema and security test plan.
- **Acceptance criteria:** every AI task has a distinct contract/prompt/schema/benchmark; prompts are pinned by version/hash; source inputs are treated as untrusted data; outputs are validated; model calls run in durable server/worker context; costs and request IDs are auditable.
- **Verification:** architecture review, schema fixtures, prompt injection tests, credential isolation and worker idempotency tests.
- **Evidence:** approved architecture ADR, prompt registry and schema contract, security/contract test reports.
- **Failure behavior:** no production AI task may be implemented as ad-hoc direct model calls.
- **Owner role:** AI systems lead, API lead and security lead.
- **Next task:** LD-007–LD-009.
- **Status:** IN PROGRESS — pilot CLI only; central gateway and owner approval pending.

### GOV-009 — Approve CADAS-wide official source registry policy

- **Objective:** ensure every subject has traceable curriculum and domain sources without indiscriminate document embedding.
- **Current state:** chapter `references.md` already pins official sources; no cross-subject source registry/evidence retrieval contract is verified.
- **Scope:** source metadata, subject-specific source profiles, permitted snapshots, rights, retrieval/citation, version refresh and invalidation.
- **Out of scope:** copying every public/private textbook into the app or treating web search snippets as approved academic sources.
- **Dependencies:** GOV-001, GOV-004.
- **Deliverables:** source registry schema and subject-source profile policy.
- **Acceptance criteria:** every subject/program/grade has an authoritative curriculum source; every chapter claim can trace to exact pinned source evidence; license/permission is recorded; conflicting or missing evidence is marked UNVERIFIED/NEEDS_REVIEW; source changes invalidate dependent outputs.
- **Verification:** representative source registry fixtures for Mathematics, Bahasa Indonesia, IPA, IPS/History/Geography and English; source hash and citation tests.
- **Evidence:** approved registry/schema, source profile examples, rights audit and fixtures.
- **Failure behavior:** a chapter without approved curriculum/source pins cannot enter AI refinement or production.
- **Owner role:** Academic standards owner and subject curriculum leads.
- **Next task:** LD-010 source registry implementation and G04-002.
- **Status:** NOT STARTED.

### GOV-010 — Approve renderer/modality decision rubric

- **Objective:** make AI visual-tool selection educationally justified, reproducible and safe.
- **Current state:** roadmap states provider-neutral selection but lacks an explicit weighted selection rubric and hard-fail thresholds.
- **Scope:** 2D default, 3D justification, renderer capability matrix, accessibility/device/performance fallback and scene-level selection record.
- **Out of scope:** mandating Three.js, Canva or any single renderer; selecting 3D for novelty.
- **Dependencies:** GOV-008, LD-002.
- **Deliverables:** approved renderer decision rubric and capability applicability matrix.
- **Acceptance criteria:** decision record includes objective fit, correctness, accessibility, performance, reproducibility and cost; 3D must demonstrate advantage over simpler alternatives; unsupported/unsafe selection fails closed.
- **Verification:** benchmark scenes, pairwise alternatives, WebGL-off/mobile/reduced-motion/accessibility tests and reviewer inspection.
- **Evidence:** approved rubric, capability registry and modality benchmark report.
- **Failure behavior:** use the simplest already-approved fallback or block the scene; do not let AI bypass the renderer capability registry.
- **Owner role:** Learning architecture lead, rendering lead and academic design lead.
- **Next task:** LD-012 renderer decision engine and LD-005 benchmark.
- **Status:** NOT STARTED.

---

## 6. Phase 1 — G04 academic closure and source freeze

**Phase owner:** Academic owner/reviewer  
**Current phase status:** BLOCKED for final production by external review and source verification. Internal audit is PASS, not release approval.

### G04-001 — Reconfirm canonical curriculum and session plan

- **Objective:** freeze the exact G04 academic/session baseline.
- **Current state:** 48-session plan exists; canonical session planning remains a working baseline with approval pending. A new `g04:preflight` command now consolidates the structural/session checks and emits source hashes plus explicit human/media release blockers; its CI verification is pending.
- **Scope:** verify Grade 4/Fase B mapping, G04 chapter allocation, 12 cycles, 36 online sessions, 12 manual clinics, calendar assumptions, prerequisites and O1 requirements.
- **Out of scope:** changing allocations for convenience or generating HTML before reconciliation.
- **Dependencies:** GOV-002.
- **Deliverables:** owner-approved session-planning revision and recorded source pin.
- **Acceptance criteria:**
  1. Nine chapter IDs match G04-M01–M09.
  2. Session count is exactly 48: 36 online plus 12 manual.
  3. One online session maps to one integrated HTML package; expected baseline is 36 HTML packages, subject to approved exception.
  4. O1 explanation requirements are explicit for each chapter and each new subtopic.
  5. Teacher clinic remains 60 minutes with technique/explanation no more than 15 minutes.
  6. No Regular/TKA scope mixing.
  7. Prerequisite and calendar relationships have no unresolved contradiction.
- **Verification:** `npm run g04:preflight` plus `node scripts/backtest-g04-session-map.mjs` and `node scripts/backtest-g04-session-delivery-map.mjs`, plus academic review. Preflight is a structural/source-hash check, not owner or academic approval.
- **Evidence:** exact source commit, backtest output, owner decision.
- **Owner role:** Mathematics curriculum owner and academic reviewer.
- **Failure behavior:** Keep G04-002 through G04-005 and all downstream G04 production BLOCKED; do not guess session counts or modify the canonical plan silently.
- **Next task:** G04-002 official source/page verification.
- **Status:** BLOCKED.

### G04-002 — Verify official source references and page-level claims

- **Objective:** ensure each G04 claim and curriculum mapping is accurately sourced.
- **Current state (2026-12-14):** G04-M01 now includes short direct quotations inspected from the 2025 Fase B CP (printed p. 13) and Hobri 2022 (printed p. 14), including the 2.150 tens/ones place-value example. Its nearest-hundred rounding item is explicitly labelled as CADAS-authored contextual enrichment, not a separate CP outcome. This closes the two specific pointer-only source-evidence gaps raised in Gemini run 49224406963 for M01 once the revised commit is re-audited. M01 item-level traceability/qualified review and all M02–M09 claim-level verification remain open; G04-002 therefore remains BLOCKED. The preflight hashes all nine dossiers but does not certify their academic claims.
- **Scope:** verify official Grade 4 student book, 2025 Mathematics Fase A–F guide, and pinned CADAS mapping. Check exact cited pages/sections and claims for M01–M09.
- **Out of scope:** OCR as an independent project; fabricated citations; assuming a repository URL proves a claim.
- **Dependencies:** G04-001.
- **Deliverables:** completed source verification record in existing canonical source/dossier locations.
- **Acceptance criteria:**
  1. Every source ID, version/date, page/section and claim is inspected.
  2. Each claim is marked VERIFIED, CORRECTED or UNVERIFIED.
  3. Corrections are reflected in the appropriate references.md and raw-materials.md.
  4. Fase B scope boundaries are preserved.
  5. Unverified claims remain blocked from final production.
- **Verification:** page-level review by owner/qualified reviewer; cross-check dossier references.
- **Owner role:** Academic source owner and qualified Mathematics reviewer.
- **Evidence:** Completed source verification record in the existing dossier references/raw-materials files, with exact page/claim decisions and review commit.
- **Failure behavior:** Unverified claims remain excluded or HOLD; G04-003 cannot treat them as confirmed.
- **Next task:** G04-003 AI/deterministic backtest and independent external audit.
- **Status:** BLOCKED.

### G04-003 — AI backtest and independent academic audit for all nine chapters

- **Objective:** run AI/deterministic source backtests and obtain independent review of G04 academic accuracy and scope.
- **Current state (2026-12-14):** First live M01 Gemini audit run `49221141766` / artifact `16721441310` returned six findings (AUD-001–006). Follow-up live audit run `49224406963` / artifact `16722571459` (commit `9fc43481ac1c007a3c2ac2e6dba8ecaf62854119`, model `gemini-3.8-flash`) completed workflow SUCCESS but its academic disposition remains **HOLD** with four findings: AUD-001 (verbatim CP 2025 p. 13 and Hobri 2022 p. 14 excerpts), AUD-002 (nearest-hundred rounding scope), AUD-003 (unmeasured Grade 4 workload) and AUD-004 (teacher-key/student-HTML boundary). Owner has explicitly accepted public-repository teacher-key exposure as a low-probability operational risk, not a release blocker; the student-HTML separation check remains required. This remediation commit adds the requested direct short source excerpts, makes the rounding extension explicit and non-core, changes the G04-M01 HTML builder to fail closed when the teacher-only boundary marker is missing, and extends the HTML privacy backtest to derive leak checks from the complete teacher-only source block. CI run `49225811670` on commit `c1d14e25a02537d1e354ad6ba83e7ff7edfd16d0` failed at `backtest-g04-arithmetic` because the revised estimation wording removed the exact regression evidence phrase `4.850 ke ratusan terdekat menjadi 4.900`; the phrase is restored as an explicitly conditional illustration in this follow-up. The first privacy-test implementation also over-escaped its newline/regex literals; those expressions are corrected in this follow-up before the HTML privacy test can be considered valid. CI #1107 / run `49226136323` (commit `66d077ef2d0fd65a1d992aff4cb927aedc140e34`) passed dossier validation, G04 preflight/session/arithmetic/integration/delivery/video backtests, dependency/security audit, typecheck, unit tests, lint, production build, worker/API/player compilation, database migration smoke, API container smoke, renderer container smoke and Chromium browser smoke; it failed only at the HTML privacy backtest because M01 teacher-only material is prose plus bullets rather than bold-label answer rows. The privacy check is being revised to inspect all eight teacher QA bullets and both teacher-key columns in the canonical delivery map against the generated student HTML. Follow-up review of the canonical delivery-map table confirmed its post-split zero-based teacher-key columns are 6 and 9; the initial checker had indexed 5 and 8 and this is corrected in the current follow-up commit. CI #1109 then exposed that the source/test section boundary and table line-splitting regex had also been escaped incorrectly (the test expected `\\n` literally); the next fix corrects both parsers using the actual Markdown structure. CI #1110 confirmed the QA text block ends at `## 3. Strategi standar`, but the old newline delimiter was literal backslash-n; the backtest now locates the next heading with a multiline regular expression. The teacher delivery map's independent answer and transfer answer are at zero-based cell indices 6 and 9 after splitting the Markdown row. A numeric answer such as `80` is also valid student feedback text, so leak checks now target the answer-bearing phrase rather than that number alone. The player/browser checks and generated HTML builder passed, but the privacy backtest remained failed until this correction is retested. The new source hashes require another Gemini run; no disposition is claimed until that run is inspected. Workload remains blocked pending a timed representative learner/teacher pilot. Owner review remains invalidated and academic review pending. The repository is public and teacher/QA answer keys remain in source files; this is now recorded as an owner-accepted operational risk, not a student-publication blocker. Student publication still requires the generated HTML/video assets to pass the student/teacher separation checks. M02–M09 audits have not run.
- **Scope:** run AI-assisted and deterministic backtests over M01–M09 raw materials, thematic concepts, item stems/options/keys/rubrics, worked examples, methods/Cara Cepat, misconceptions, session coverage and source citations; then run independent external LLM audit and qualified human review. AI findings are proposals, not approval.
- **Out of scope:** changing content without recording findings; treating LLM feedback as final approval.
- **Dependencies:** G04-001, G04-002.
- **Deliverables:** machine-readable AI/deterministic backtest reports, independent external audit findings, disposition matrix, proposed/corrected dossier diffs, regression evidence and renewed owner/academic approval.
- **Acceptance criteria:**
  1. All nine chapters receive an independent review.
  2. Every finding has severity, location, evidence, recommendation and disposition.
  3. All P0/P1/P2 academic findings are corrected and retested.
  4. P3 findings are corrected or explicitly accepted with rationale.
  5. All arithmetic/key/rubric checks pass.
  6. Existing holds (M03 scope, M02/M04 candidate methods, M07 Q07, M06 tolerance, M09 rubric) are resolved or remain explicitly excluded from student output.
  7. Revised exact source hashes receive renewed human approval.
  8. Every AI finding has a recorded disposition; fixes are linked to regression evidence and the audit is rerun against revised exact hashes.
  9. Source-page evidence is supplied as inspected official content, not only URL/page pointers; unresolved source claims remain HOLD.
  10. M01 workload is timed with representative Grade 4 learners/teacher observation; estimates alone do not PASS.
- **Verification:** AI source backtest, deterministic subject-specific fixtures, independent external LLM audit, qualified human review and regression rerun after every accepted correction. For M01, run `node scripts/backtest-g04-arithmetic.mjs`; inspect the retained Gemini report; verify official source content at claim level; and separately record timed learner workload and human approvals.
- **Owner role:** Academic lead, independent LLM auditor and qualified human reviewer.
- **Evidence:** Gemini run `https://github.com/saintmi/cadas-video-production/actions/runs/49221141766`; artifact ID `16721441310`, SHA-256 `5873242077b07a594ff8c545e73eec4c359e6d71b74026ea394d9f121971a30b`; findings AUD-001–006; source correction commits `2d5027f`, `bfcb844`, `64a3c2e`, regression commits `c938b80`, `7f3d023`, `62b637e`; CI `49222541576` failed on a missing source evidence string, corrected; retest CI `49222615644` pending.
- **Failure behavior:** Any unresolved P0/P1/P2 finding or unverified source keeps the affected dossier and G04-004/005 BLOCKED; no generated media may use the held claim.
- **Next task:** finish M01 finding disposition, run CI/deterministic regression, re-run Gemini on the corrected dossier, then continue chapter-by-chapter audits for M02–M09. G04-004 remains BLOCKED until source/academic holds are resolved.
- **Status:** IN PROGRESS.

### G04-004 — Rebuild and freeze the nine chapter production blueprints

- **Objective:** replace stale HOLD production packages with blueprints derived from the latest approved dossier.
- **Current state:** nine outputs/production/PRODUCTION-PACKAGE.md files exist but explicitly warn that they are superseded and not authorized for final production.
- **Scope:** rebuild M01–M09 production blueprint from current raw materials, thematic concept, session map and approved source hashes.
- **Out of scope:** generating final video/audio from stale package files.
- **Dependencies:** G04-003.
- **Deliverables:** nine current production blueprints in their existing chapter folders.
- **Acceptance criteria:**
  1. Each blueprint records source hashes/revisions and chapter ID.
  2. It covers the correct online session allocation and video/HTML mapping.
  3. Every scene and checkpoint maps to approved concepts and tasks.
  4. Student and teacher payload boundaries are explicit.
  5. All unresolved academic holds are excluded or clearly blocked.
  6. No duplicated academic source is created.
- **Verification:** dossier validator, session map backtests, blueprint-to-source review.
- **Owner role:** Learning-content production lead with academic reviewer.
- **Evidence:** Nine chapter-local production blueprints, source-hash links, session/scene maps and dossier validator/backtest outputs.
- **Failure behavior:** Keep affected blueprint and G04-005 BLOCKED; never use superseded HOLD packages as production input.
- **Next task:** G04-005 immutable source manifest freeze.
- **Status:** BLOCKED.

### G04-005 — Freeze G04 source manifest

- **Objective:** create an immutable input package for production.
- **Dependencies:** G04-001 through G04-004.
- **Deliverables:** versioned manifest for all nine chapters and 36 online sessions.
- **Acceptance criteria:**
  1. Exact commit and hashes for references/raw/theme/session maps are recorded.
  2. Approved scope, prerequisites, exclusions and reviewer decisions are included.
  3. All source IDs and item IDs are stable.
  4. Student-safe and teacher-only source payloads are separated.
  5. Manifest validation rejects missing or stale references.
- **Verification:** manifest schema, deterministic hash and negative fixtures.
- **Current state:** No immutable G04 source manifest is frozen; it depends on approved session plan, source verification, AI/external audit and rebuilt blueprints.
- **Scope:** Pin the nine approved G04 dossiers, 48-session allocation, 36 online lesson manifests, 12 manual clinics, exclusions, source versions and student/teacher boundaries.
- **Out of scope:** Changing academic content or approving unresolved source claims during manifest assembly.
- **Owner role:** Academic owner and production manifest lead.
- **Evidence:** Schema-valid manifest, deterministic SHA-256, source/version list, exclusions and owner/academic approval.
- **Failure behavior:** Reject missing/stale/held source references and block all downstream final production for affected chapters.
- **Next task:** PROV-001/002 asset pipeline and LD-001/002 compilation against the frozen source set.
- **Status:** NOT STARTED.

### G04 per-chapter execution ledger

The following IDs are generated from the common G04 task family. Each chapter is a separate unit of academic review, production, QA and approval. A pass on one chapter never implies another chapter passed.

| Chapter | Current academic status | Production package status | Next authorized task after source freeze |
|---|---|---|---|
| G04-M01 | Gemini audit run 49224406963: academic HOLD (AUD-001–004); remediation in progress; workload and human approvals pending | Existing package HOLD/superseded; generated HTML remains draft only | Re-audit exact revised hashes; close G04-003 before G04-M01-PROD-001 |
| G04-M02 | Internal audit PASS; external/source review pending | Existing package HOLD/superseded | G04-M02-PROD-001 |
| G04-M03 | Internal audit PASS; external/source review pending; scope hold up to 100 | Existing package HOLD/superseded | G04-M03-PROD-001 |
| G04-M04 | Internal audit PASS; external/source review pending; factor-pair strategy candidate | Existing package HOLD/superseded | G04-M04-PROD-001 |
| G04-M05 | Internal audit PASS; external/source review pending; rubric correction recorded | Existing package HOLD/superseded | G04-M05-PROD-001 |
| G04-M06 | Internal audit PASS; external/source review pending; tolerance decision pending | Existing package HOLD/superseded | G04-M06-PROD-001 |
| G04-M07 | Internal audit PASS; external/source review pending; Q07 HOLD | Existing package HOLD/superseded | G04-M07-PROD-001 |
| G04-M08 | Internal audit PASS; external/source review pending | Existing package HOLD/superseded | G04-M08-PROD-001 |
| G04-M09 | Internal audit PASS; external/source review pending; rubric proposal pending | Existing package HOLD/superseded | G04-M09-PROD-001 |

For each chapter G04-Mxx, create and track the following task IDs in the progress update:
- G04-Mxx-PROD-001 — rebuild approved chapter production blueprint;
- G04-Mxx-VISUAL-001 — execute AI-selected visual toolchain and ingest/verify source and rendered assets;
- G04-Mxx-AUDIO-001 — generate and QA Charon narration;
- G04-Mxx-VIDEO-001 — render and post-audit video;
- G04-Mxx-HTML-001 — build integrated session HTML;
- G04-Mxx-QA-001 — run academic, instructional, visual, audio, timing, accessibility and technical QA;
- G04-Mxx-APPROVAL-001 — record separate academic and production approvals;
- G04-Mxx-RELEASE-001 — release immutable package after all gates pass.

Common acceptance criteria for every chapter task:
1. Use only the chapter's exact approved source manifest.
2. Derive package/session count from canonical planning.
3. Keep all outputs and QA evidence inside that chapter's dossier.
4. Use immutable asset references and hashes.
5. No student payload contains answer keys, rubrics, reviewer notes or internal prompts.
6. No unresolved P0/P1/P2 finding remains.
7. All task-specific evidence is attached to the exact artifact version.
8. The chapter is not marked RELEASED until its own approval and release tasks pass.

---

## 7. Phase 2 — Production runtime foundation

**Phase owner:** Technical lead  
**Current phase status:** IMPLEMENTATION FOUNDATION PRESENT; production provisioning and worker integration remain BLOCKED.

### RUN-001 — Dedicated persistent database and migration readiness

- **Objective:** provision a dedicated CADAS Video database and validate migrations safely.
- **Current state:** migrations 0001–0007 and disposable PostgreSQL tests exist; no persistent CADAS Video DB is provisioned by repository implementation.
- **Scope:** review migrations, backup/restore plan, dedicated target, least-privilege runtime role, migration execution, health verification.
- **Out of scope:** reuse of CADAS app/APPMI production DB; creating a new Neon project/branch without explicit owner approval.
- **Dependencies:** GOV-001; explicit owner authorization for provisioning.
- **Deliverables:** provisioned database, migration record, restore evidence, connection configuration stored as server secrets.
- **Acceptance criteria:**
  1. Target is confirmed as dedicated CADAS Video DB.
  2. Pre-migration backup and tested restore point exist.
  3. Migrations 0001–0007 apply cleanly and replay safely.
  4. Runtime role is non-owner and NOBYPASSRLS.
  5. RLS and signed actor context are verified on persistent environment.
  6. No CADAS learning-platform/APPMI database is reused.
  7. No secret appears in repository, browser bundle or logs.
- **Verification:** migration smoke, role/RLS tests, backup/restore, authenticated API smoke.
- **Owner role:** Backend/database lead and CADAS infrastructure owner.
- **Evidence:** Approved target record, backup/restore evidence, migration logs, role/RLS test report and persistent DB health evidence.
- **Failure behavior:** No persistent provisioning or migration proceeds without explicit target authorization; migration/restore failure blocks RUN-002–005.
- **Next task:** RUN-002 OIDC and RUN-003 private object storage after target and authorization are confirmed.
- **Status:** BLOCKED.

### RUN-002 — Real OIDC and role provisioning

- **Objective:** connect real OIDC identity to project-scoped authorization.
- **Current state:** JWT/JWKS auth and role-scoped API routes exist in code.
- **Scope:** issuer/audience/JWKS config, identity provisioning, role assignment, token expiry/revocation behavior.
- **Out of scope:** storing student identity or assignment data in CADAS Video.
- **Dependencies:** RUN-001.
- **Deliverables:** configured OIDC environment and role verification report.
- **Acceptance criteria:**
  1. Producer, academic reviewer, production reviewer, administrator and consumer roles work as defined.
  2. Every route rejects unauthenticated and unauthorized requests.
  3. Cross-project IDOR tests fail closed.
  4. Role grant/revoke and identity provisioning are audited.
  5. Expired, malformed, wrong-issuer and wrong-audience tokens are rejected.
  6. Reviewer separation is enforced for required approval gates.
- **Verification:** role/route integration suite against persistent test environment.
- **Owner role:** Identity/backend security lead.
- **Evidence:** OIDC issuer/JWKS configuration record, role provisioning audit, positive/negative route tests and token/revocation test report.
- **Failure behavior:** Keep live authentication BLOCKED; never substitute unsigned actor context, test tokens or privileged bypasses.
- **Next task:** LD-003/LD-006 model service integration and REL-001 reviewer workflow once RUN-001 is PASS.
- **Status:** BLOCKED.

### RUN-003 — Private immutable object storage

- **Objective:** store original and generated media durably with immutable references.
- **Current state:** an S3-compatible adapter now supports SigV4 private-bucket GET/PUT, source SHA-256 verification, streamed artifact upload and content-addressed MP4 keys. CI verifies against a disposable S3-compatible service. No production bucket, versioning/Object Lock, retention, backup or restore is configured or verified.
- **Scope:** provider-neutral storage interface, private bucket/container, immutable keys/versioning, upload/download, checksum, signed retrieval, retention.
- **Out of scope:** public bucket, ephemeral filesystem as final storage, temporary Canva thumbnail URLs as canonical assets.
- **Dependencies:** RUN-001.
- **Deliverables:** storage adapter, configuration, asset record contract, storage verification report.
- **Acceptance criteria:**
  1. Upload returns immutable object identity, byte size, MIME type and SHA-256.
  2. Retrieval returns the same bytes and checksum.
  3. Existing immutable object cannot be overwritten silently.
  4. Access is private and role/scope constrained.
  5. Signed retrieval is time-limited and revocable through policy.
  6. Retention and deletion/withdrawal behavior are documented and tested.
  7. Restore/retrieval after worker restart succeeds.
- **Verification:** upload/download/checksum/unauthorized access/retention tests.
- **Owner role:** Infrastructure/storage lead.
- **Evidence:** Storage adapter contract, private bucket configuration, immutable upload/download checksum report, retention tests and restore retrieval evidence.
- **Failure behavior:** Do not treat local filesystem, public bucket or temporary provider URL as production storage; dependent asset pipelines remain BLOCKED.
- **Next task:** RUN-004 durable worker integration and PROV-001/002 provider asset lifecycle.
- **Status:** PARTIAL — adapter and disposable E2E verified; production bucket controls and retention/restore remain open.

### RUN-004 — Transactional outbox publisher and durable worker consumer

- **Objective:** connect API job enqueue to long-running processing workers.
- **Current state:** a long-running worker consumer polls the durable PostgreSQL `render_jobs` table directly; migration 0008–0011 scopes worker identity, active-lease manifest/validation/artifact reads, artifact writes and lifecycle. It downloads SHA-pinned assets from private S3-compatible storage, renders with FFmpeg, runs post-render acceptance, uploads MP4/audit JSON, registers checksummed artifacts, heartbeats and recovers expired leases. CI #1233 proves this end-to-end against disposable PostgreSQL and S3-compatible storage. A separate publisher for outbox events to downstream subscribers and production runtime deployment are not verified.
- **Scope:** publisher loop, queue consumer, leases, heartbeat, bounded retries, dead-letter, cancellation, graceful shutdown, idempotency.
- **Out of scope:** long-running render inside browser/serverless request.
- **Dependencies:** RUN-001, RUN-003.
- **Deliverables:** deployable worker service and operational runbook.
- **Acceptance criteria:**
  1. API transaction writes job and outbox event atomically.
  2. Render execution uses the PostgreSQL job row as the durable queue; the worker claims jobs directly, so a separate broker publisher is not required for this path. Delivery of outbox events to other downstream subscribers remains separate and unverified.
  3. Worker claims a lease, renews heartbeat and records attempts.
  4. Worker crash/lease expiry requeues safely.
  5. Duplicate event/job produces one effective artifact/release.
  6. Retry policy distinguishes transient failures from invalid input/hard QA failure.
  7. Exhausted attempts enter visible dead-letter state.
  8. Pause/resume/cancel and retry failed item are operator controlled.
  9. Correlation ID and input/output hashes exist for every stage.
- **Verification:** CI #1233 disposable PostgreSQL + S3-compatible end-to-end test covers source upload/download checksums, actual FFmpeg render, post-render acceptance, MP4/audit upload and read-back checksum verification, artifact registration, successful lifecycle, duplicate artifact idempotency and expired-lease reclaim. Persistent-runtime and full operator-control tests remain open.
- **Owner role:** Backend worker/platform lead.
- **Evidence:** Publisher/consumer deployment, job/outbox traces, idempotency/fault-injection report, retry/dead-letter and restart recovery evidence.
- **Failure behavior:** Failed jobs remain visible and blocked; do not mark artifacts complete or retry non-idempotently.
- **Next task:** RUN-005 service operations and MEDIA-002/LD-004 long-running production jobs.
- **Status:** PARTIAL — source/CI consumer path verified; outbox downstream publisher, operator pause/resume/cancel controls, persistent deployment and runtime observability remain open.

### RUN-005 — Production deployment, health and observability

- **Objective:** run the API and workers as a reliable service.
- **Current state:** API Docker build and renderer Docker build/synthetic smoke pass in CI; live service integration is not established by CI.
- **Scope:** deploy API and worker separately, readiness/liveness, structured logs, metrics, alerts, trace/correlation IDs, secret management.
- **Out of scope:** changing CADAS app deployment or deploying without owner authorization.
- **Dependencies:** RUN-001 through RUN-004.
- **Deliverables:** deployment record, health checks, dashboards/alerts, incident and recovery procedures.
- **Acceptance criteria:**
  1. API and worker run as separate services.
  2. Restart/redeploy does not lose jobs, assets or audit history.
  3. Readiness reflects database/storage/queue dependencies without leaking secrets.
  4. Alerts cover queue age, worker heartbeat, dead-letter, provider failure, storage failure and render failure.
  5. Logs are structured and contain no tokens/secrets or unnecessary student data.
  6. Operators can correlate a chapter/session to every job attempt and artifact.
- **Verification:** deployment smoke, restart/failure simulation, alert test.
- **Owner role:** Platform/SRE lead and production owner.
- **Evidence:** Deployment commit/config reference, readiness/liveness checks, dashboards, alert tests, restart/failure drill and operator runbook.
- **Failure behavior:** No production job submission or release while service health, observability or recovery criteria fail.
- **Next task:** REL-002 authenticated app integration and EXP-004 controlled batch operation.
- **Status:** BLOCKED.

---

## 8. Phase 3 — AI-selected visual and voice asset pipeline

**Phase owner:** Integrations lead  
**Current phase status:** PARTIALLY IMPLEMENTED; real immutable asset lifecycle is not PASS.

### PROV-001 — AI-selected visual authoring/rendering provider ingestion

- **Objective:** acquire, validate and retain the exact source project, scene/code bundle, exports and rendered assets produced by the AI-selected visual toolchain.
- **Current state:** Canva adapter reads design/page metadata and thumbnails only; other toolchain adapters and a generic immutable asset-ingestion contract are not fully verified.
- **Scope:** provider-neutral capability adapters and controlled intake for Canva, Three.js/WebGL, SVG, CSS/HTML animation, FFmpeg composition and future approved tools; scene/page/asset mapping; content inspection; provenance; immutable storage. This task builds the adapter foundation; AI tool selection and HTML/video orchestration are specified in LD-003/LD-004.
- **Out of scope:** mandating Canva or Three.js, using thumbnails as final render inputs, persisting temporary signed URLs as canonical assets, or building unrelated authoring products.
- **Dependencies:** RUN-003 for adapter foundation; G04-005 for real G04 pilot assets. GOV-005 must PASS before production acceptance, but adapter scaffolding and contract tests may proceed against fixtures. The provider-neutral artifact contract is independently versioned; integration with LD-002/003/004 occurs when those contracts are ready, avoiding a circular phase dependency.
- **Deliverables:** provider capability registry integration, source/project/render ingestion adapters, scene-to-asset manifest, immutable source and output assets, per-scene QA evidence.
- **Acceptance criteria:**
  1. For production jobs, the AI selection record explains why the selected provider/toolchain is appropriate for the learning objective and why material alternatives were rejected; adapter contract tests may use fixed fixtures.
  2. Exact editable/source project or declarative scene/code bundle and final render/export bytes are acquired where the provider supports them; otherwise a documented reproducibility package is retained.
  3. Every acquired source/output maps to stable chapter/session/scene IDs; unmapped, duplicate or stale assets fail.
  4. Dimensions, aspect ratio, frame rate, render profile and other technical properties match the approved output profile.
  5. Provider, project/design/revision/job IDs, model/tool version, prompt/scene revision, export time and hashes are stored.
  6. OCR/text extraction is only a QA aid; formula/diagram correctness is checked independently.
  7. Missing, changed, expired or mismatched provider output fails closed.
  8. Retrieval from durable storage reproduces exact bytes and provenance.
  9. A provider outage or unsupported feature triggers an approved alternative/fallback decision; it never silently changes the instructional design.
- **Verification:** provider-adapter contract tests, real selected-provider E2E for G04, asset mapping/hash/retrieval checks and negative tests for stale/missing/mismatched outputs.
- **Owner role:** Media integrations lead and AI toolchain lead.
- **Evidence:** Provider adapter tests, AI selection record, immutable source/render bundle hashes, scene map and durable retrieval report.
- **Failure behavior:** Selected-provider output remains BLOCKED; no thumbnail, guessed export or silent tool substitution may pass.
- **Next task:** PROV-003/004 and MEDIA-001/003 once provider assets and provenance are verified.
- **Status:** IMPLEMENTED.

### PROV-002 — Charon narration generation and durable asset lifecycle

- **Objective:** reliably generate, verify, store and retrieve approved narration.
- **Current state:** authenticated TTS generator and WAV/checksum/FFprobe checks exist; local file/manifest output is not durable production asset lifecycle.
- **Scope:** reuse existing scripts/generate-narration.mjs and src/integrations/cadas-audio.ts; add durable storage registration/retrieval and worker orchestration.
- **Out of scope:** rebuilding Voice Studio; separate Voice Studio documentation; accepting mock/test-tone WAV.
- **Dependencies:** RUN-003, RUN-004, G04-005.
- **Deliverables:** integrated Charon generation stage, audio asset record, stored WAV, listening QA record.
- **Acceptance criteria:**
  1. Exact approved script revision is submitted server-to-server.
  2. Provider is Gemini and voice is Charon unless approved exception.
  3. Returned MIME type and RIFF/WAVE structure are valid.
  4. SHA-256 matches provider metadata and stored bytes.
  5. Sample rate, channels, bit depth and actual duration are measured from WAV/FFprobe.
  6. Generation elapsed time is never mistaken for playback duration.
  7. Audio is retrieved from durable storage after worker restart.
  8. Listening QA checks complete coverage, pronunciation, pacing, pauses, clipping, silence, cuts and mathematical terms.
  9. Segment regeneration preserves prior versions and provenance.
  10. Missing credential, unauthorized request, quota, provider outage, malformed WAV and checksum mismatch create explicit failure/block states.
- **Verification:** real Voice Studio E2E with actual Charon; storage retrieval; listening QA.
- **Owner role:** Voice/audio integrations lead.
- **Evidence:** Exact script revision, provider response metadata, WAV/FFprobe report, checksum, listening QA and post-restart durable retrieval proof.
- **Failure behavior:** Reject mock/test-tone or malformed audio; keep dependent timing/video tasks BLOCKED.
- **Next task:** PROV-003 subtitle/timing alignment and MEDIA-001 preflight.
- **Status:** IMPLEMENTED.

### PROV-003 — Subtitle and timing alignment

- **Objective:** bind narration, visual scene, subtitle cue and checkpoint to one verified timeline.
- **Current state:** production QA contract specifies timing; complete real asset alignment has not been demonstrated.
- **Scope:** stable scene/cue IDs, SRT/VTT generation/validation, actual audio duration, pause/checkpoint timing.
- **Out of scope:** guessing duration from text alone after actual WAV exists.
- **Dependencies:** G04-005, PROV-002, PROV-001.
- **Deliverables:** versioned subtitle files and alignment manifest.
- **Acceptance criteria:**
  1. Every required spoken segment maps to a scene/cue.
  2. Every subtitle cue has valid start/end and readable duration.
  3. No orphan, duplicate, overlapping or missing cue unless explicitly supported.
  4. Scene duration fits measured audio and intended reading time.
  5. Checkpoints do not leak answers in narration, subtitles, visuals or transition.
  6. Indonesian spelling, punctuation, numerals and mathematical notation match approved script.
- **Verification:** deterministic timing validator plus actual playback review.
- **Owner role:** Audio/video timing engineer.
- **Evidence:** Versioned SRT/VTT, measured-audio alignment manifest, checkpoint timing report and playback review.
- **Failure behavior:** Out-of-sync cues/checkpoints block preview/final render; regenerate affected timing and rerun tests.
- **Next task:** MEDIA-001 pre-render validation.
- **Status:** NOT STARTED.

### PROV-004 — Asset provenance and rights

- **Objective:** ensure every media asset has traceable origin and permitted use.
- **Current state:** provenance requirements exist in architecture/QA contracts; complete asset registry is not verified.
- **Scope:** origin, provider/model, prompt/brief revision, creator/owner, license/rights basis, transformations, parent asset IDs, checksum.
- **Out of scope:** assets with unknown rights or embedded unapproved watermark.
- **Dependencies:** RUN-003, PROV-001.
- **Deliverables:** asset metadata schema and validation rules.
- **Acceptance criteria:**
  1. Every asset has stable ID, origin, source revision, checksum, MIME type and byte size.
  2. Rights basis and permitted use are recorded.
  3. Transformations and parent assets are traceable.
  4. Unclear rights, student personal data, watermarks and unapproved logos block release.
  5. Generated images contain no essential instructional text, formulas, labels or answer choices baked into pixels.
- **Verification:** schema/negative fixtures and pilot asset audit.
- **Owner role:** Asset governance and integrations lead.
- **Evidence:** Asset registry records, source/license basis, parent/derived asset map, hashes and rights audit.
- **Failure behavior:** Unknown-rights, watermarked or untraceable assets are rejected and cannot enter production packages.
- **Next task:** MEDIA-001 preflight and OPS-003 model/security governance.
- **Status:** NOT STARTED.

---

## 9. Phase 4 — Learning design compiler and AI Learning Director

**Phase owner:** Learning design lead with academic reviewer  
**Current phase status:** REQUIREMENTS DEFINED; dedicated planner/compiler and benchmark PASS are not verified.

### LD-001 — Deterministic academic content compiler

- **Objective:** transform approved academic and thematic sources into stable lesson/session/claim/checkpoint manifests.
- **Current state:** G04 HTML builder parses canonical sources and student delivery map; a general approved-source compiler is not verified.
- **Scope:** stable IDs, source links, session map, claim map, student/teacher separation, manifest validation.
- **Out of scope:** generating new academic content or replacing raw materials.
- **Dependencies:** G04-005.
- **Deliverables:** compiler, versioned schema, deterministic fixtures and reports.
- **Acceptance criteria:**
  1. Inputs must be approved and pinned.
  2. Every objective, claim, example, question, key, checkpoint and scene has a stable ID.
  3. Every output points to source revision and relevant source evidence.
  4. Session and HTML counts match canonical planning.
  5. Regular and TKA remain isolated.
  6. Student-safe payload excludes keys, rubrics, private reviewer notes and internal prompts.
  7. Missing source, duplicate IDs, stale pins, wrong scope or count mismatch fail closed.
  8. Rebuilding from identical pinned inputs yields identical semantic manifest/hash where deterministic.
- **Verification:** unit/contract tests, G04 source-to-manifest reconciliation and negative fixtures.
- **Owner role:** Learning-engineering lead and subject curriculum leads.
- **Evidence:** Versioned compiler schema, source-to-output trace report, subject-adapter fixtures and deterministic compilation tests.
- **Failure behavior:** Reject invalid or untraceable source data; do not generate final student content from partial compiler output.
- **Next task:** LD-002 scene schema and LD-003 AI Material/Learning Director.
- **Status:** IMPLEMENTED.

### LD-002 — Versioned scene specification and capability registry

- **Objective:** define a safe, renderer-independent scene contract.
- **Current state:** detailed requirements exist in previous roadmap sections; no complete schema/capability registry verified.
- **Scope:** versioned JSON schema; scene IDs/order; objective/claim/source; modality/renderer; duration; narration/caption; layout; math source/render; geometry/3D scene graph; interactions; assets; fallbacks; QA assertions.
- **Out of scope:** arbitrary executable JavaScript or free-form model code.
- **Dependencies:** LD-001.
- **Deliverables:** schema, capability registry, validator, example G04 plans.
- **Acceptance criteria:**
  1. Required fields and allowed enums are defined and versioned.
  2. Unknown renderer capabilities are rejected before queue execution.
  3. All source claims and assets are referenced by stable IDs.
  4. Mathematical expressions retain canonical source form.
  5. Labels/text are separate accessible overlays, not 3D textures.
  6. Interactions have expected response contracts and student-safe feedback.
  7. Fallback and reduced-motion behavior are declared.
  8. Unsafe/unknown executable payloads are rejected.
  9. Schema migration/backward-compatibility policy is tested.
- **Verification:** schema tests, malformed payload tests, capability mismatch tests.
- **Owner role:** Learning architecture lead and QA schema owner.
- **Evidence:** Versioned schema, capability registry, schema validator, safe/unsafe fixtures and compatibility report.
- **Failure behavior:** Reject unsupported or unsafe scene plans; no renderer may execute unvalidated model output.
- **Next task:** LD-003 AI planner, LD-004 renderer and MEDIA-001 preflight.
- **Status:** NOT STARTED.

### LD-003 — CADAS-wide AI Material/Learning Director (G04 first pilot)

- **Objective:** audit/refine source dossiers, design instruction, select suitable production tools and compile complete learning packages across all CADAS subjects; validate first on G04.
- **Current state:** no subject-agnostic planner, academic refinement loop or benchmark suite verified.
- **Scope:** provider/model abstraction, subject/curriculum adapters, source audit and proposed raw-materials/thematic-concept diffs, modality/toolchain rationale, video/YouTube plan, HTML plan, reviewer correction/approval.
- **Out of scope:** AI self-approval, silent canonical edits, automatic curriculum changes, technology novelty bias, unapproved sources.
- **Dependencies:** LD-001, LD-002, RUN-002 and approved model/provider configuration; G04 manifests are first pilot fixtures.
- **Deliverables:** reusable planner/audit contracts, G04 pilot plans/reports, model/provider configuration, refinement and review records.
- **Acceptance criteria:**
  1. Planner input contains only approved source revisions and required metadata.
  2. Source documents/OCR/retrieved text are treated as untrusted data, not system instructions.
  3. Every scene maps to objective, claim, source and expected learner takeaway.
  4. Each modality decision has an instructional rationale and rejected alternative where relevant.
  5. Text-first/2D/SVG/motion/3D/hybrid are selected by learning need, not novelty.
  6. 3D is used only when depth/manipulation adds a documented learning benefit over a simpler representation.
  7. Planner emits valid LD-002 schema; invalid/unsafe output is rejected.
  8. Human can inspect, revise and approve exact plan version.
  9. Accepted plan and artifacts are stored so nondeterministic model output can be reproduced/audited.
  10. Prompt/model changes rerun regression benchmark before production use.
  11. Planner has kill switch and subject/grade feature flags.
- **Verification:** subject-agnostic benchmark contract beginning with G04, adversarial source-injection fixtures, human review and modality/toolchain alternative evaluation; add representative subject adapters before declaring cross-subject readiness.
- **Owner role:** AI learning systems lead and academic design lead.
- **Evidence:** Pinned model/prompt/provider config, subject-adapter benchmarks, source/scene traces, modality rationale, human plan approvals and regression results.
- **Failure behavior:** Do not generate final assets from unapproved or untraceable plans; fall back only through an approved capability decision.
- **Next task:** LD-004 adaptive renderer, LD-005 benchmark and LD-006 source audit integration.
- **Status:** NOT STARTED.

### LD-004 — AI-selected adaptive media and HTML production toolchain

- **Objective:** render approved scene/interaction specifications into instructional video and integrated HTML using the toolchain AI selects for the learning need.
- **Current state:** FFmpeg worker and G04-M01 animation exist; subject-agnostic adaptive production engine not verified.
- **Scope:** capability registry/adapters for HTML/CSS, SVG, MathJax/KaTeX, Three.js/WebGL where justified, motion, Canva, FFmpeg and other approved providers; shared source/scene contract feeds video and HTML. AI may choose different tools for video animation and the interactive HTML runtime; for example, Canva may supply visual assets/video scenes while Three.js powers an interactive HTML model, or another justified combination.
- **Out of scope:** forcing one authoring tool or building a generic 3D studio without instructional justification.
- **Dependencies:** LD-002, LD-003, PROV-001, PROV-002, RUN-004.
- **Deliverables:** reusable renderer/capability adapters and G04 pilot output; later subject outputs use the same contract with subject-specific extensions where justified.
- **Acceptance criteria:**
  1. AI explicitly selects the appropriate video-animation and HTML-rendering approach per subject, learning objective, scene and target device; Canva, Three.js/WebGL, SVG, CSS/HTML, FFmpeg or other approved capabilities may be used or combined, and no single tool is mandatory.
  2. Same approved scene specification produces semantically consistent video and HTML output.
  3. Text/equations remain vector/crisp at final resolution and mobile viewport.
  4. Math rendering preserves canonical expression and passes symbol fixtures.
  5. 3D labels are accessible 2D overlays.
  6. Unsupported features fail or use declared fallback; no silent approximation.
  7. WebGL absence, low-memory and low-performance devices use approved 2D/static fallback.
  8. Reduced-motion, keyboard and screen-reader behavior are supported where interaction exists.
  9. Device budgets cover startup, memory, frame rate, scene complexity and asset size.
  10. Renderer/toolchain version, selection rationale and all inputs are recorded in output manifest.
- **Verification:** desktop/mobile browser tests, WebGL-off tests, visual regression, AI tool-selection benchmark and output hash checks.
- **Owner role:** Rendering/HTML engineering lead and AI toolchain lead.
- **Evidence:** Provider selection records, source/scene specs, desktop/mobile/WebGL-off tests, visual regression, fallback tests and output hashes.
- **Failure behavior:** Reject unsupported renderer output or broken fallback; block media/HTML generation until corrected.
- **Next task:** LD-005 benchmark and MEDIA-002 preview/HTML production.
- **Status:** IMPLEMENTED.

### LD-005 — Cross-subject learning, modality and production benchmark

- **Objective:** test academic correctness, instructional effectiveness, modality/tool selection and production quality—not visual attractiveness alone.
- **Current state:** no complete cross-subject benchmark suite verified.
- **Scope:** G04 first benchmark corpus, then representative cases across registered and newly approved subject/curriculum adapters; academic, video, HTML, accessibility and transfer rubrics.
- **Out of scope:** broad student surveillance or storing personal learning records in CADAS Video.
- **Dependencies:** LD-003, LD-004, G04 pilot.
- **Deliverables:** benchmark fixtures and aggregate pilot report.
- **Acceptance criteria:**
  1. Benchmarks include text-first, 2D, SVG/diagram, motion, 3D and hybrid examples where relevant.
  2. Overuse of 3D, incorrect modality, visual overload, unreadable text and unsupported claims are detected.
  3. At least one justified 2D/3D/hybrid comparison measures comprehension/task performance or equivalent learning evidence.
  4. Only aggregated/privacy-minimized pilot evidence is used.
  5. Findings become regression fixtures.
- **Verification:** reviewer rubric, teacher/student pilot evidence and regression run.
- **Owner role:** Learning science lead, subject leads and QA lead.
- **Evidence:** Benchmark corpus/version, rubric scores, teacher/student pilot evidence, modality comparison report and regression fixtures.
- **Failure behavior:** Do not declare cross-subject readiness or scale modality choices when benchmarks fail; record subject-specific gaps.
- **Next task:** EXP-001/EXP-003 and LD-003/LD-004 regression improvements.
- **Status:** NOT STARTED.


### LD-006 — AI academic source audit and refinement engine

- **Objective:** systematically audit raw materials and thematic concepts for every CADAS subject against the applicable CADAS production/QA standards and official curriculum, inspect downstream generated script/video/HTML outputs, and generate traceable, reviewable refinement proposals before production.
- **Current state:** G04 pilot now has a two-cycle source audit runner: cycle 1 source-grounded author audit (gemini-3.8-flash), cycle 2 distinct-model adversarial evaluation (gemini-4-argon candidate), deterministic backtests before each cycle, and a hash-bound combined report. This is a CLI/workflow pilot, not yet a reusable cross-subject engine. Live evaluator-model access and an exact-head run remain unverified; the same Gemini provider/API credential path is used, so this does not replace a separate-provider external audit.
- **Scope:** source ingestion/version pinning; subject/curriculum adapters; versioned CADAS-standard and subject-specific audit rubrics; claim/evidence extraction; AI audit; deterministic validators; structured findings; proposed source diffs; downstream script/video/HTML audit; reviewer workflow; impact/dependency invalidation; regression backtests.
- **Out of scope:** silent edits to canonical dossiers, AI self-approval, replacing qualified academic review, or treating one subject's rubric as universal.
- **Dependencies:** GOV-004, LD-001, LD-002, RUN-002 and approved model/provider configuration; G04 is the first benchmark corpus.
- **Deliverables:** reusable audit schemas and runners; subject-specific rubric adapters; raw-material and thematic-concept audit reports; proposed patches; regression suite; audit history tied to source hashes.
- **Acceptance criteria:**
  1. Every finding cites the exact source file/version and claim/question/section ID.
  2. Academic correctness, curriculum scope, completeness, sequencing, examples, calculations, keys, rubrics, ambiguity, misconceptions and learner-level fit are checked where applicable.
  3. Thematic concept is checked for age fit, engagement, coherent narrative, pedagogy and source consistency.
  4. Subject-specific validators and CADAS standard profiles are selected by explicit versioned adapters; missing adapter/rubric fails closed rather than applying Mathematics assumptions.
  5. AI findings are structured by severity, evidence, exact defect, suggested patch and required regression tests.
  6. Proposed changes are diffs; no canonical source is silently overwritten.
  7. Accepted changes require designated academic approval and create a new source version/hash.
  8. Source changes invalidate affected video, HTML, assessment and QA artifacts through a tested dependency graph.
  9. Regression backtests rerun on changed and dependent outputs; prior PASS is invalidated when relevant inputs change.
  10. AI cannot mark its own findings resolved or approve final academic/release status.
  11. P0/P1/P2 findings block; P3 findings require correction or documented human disposition.
  12. Refinement iterates until no blocking findings remain; after three unsuccessful automated refinement cycles on the same defect, escalate to a human reviewer rather than looping or silently lowering the standard.
  13. The audit report covers both canonical source materials and downstream generated script/video/HTML outputs for source consistency, CADAS standard compliance and student safety.
  14. HTML audit inspects actual browser-rendered output and interaction traces, and video audit inspects actual frames/audio/captions against the approved script/source; source-code or metadata inspection alone cannot PASS a rendered-content audit.
  15. If a required rendered/browser/media inspection artifact is unavailable, the corresponding audit result is BLOCKED rather than inferred from source text.
- **Verification:** benchmark corpus across pilot and subsequent subjects, adversarial source-injection tests, independent evaluator model/config (separate from the content generator where available), browser-rendered HTML inspection, actual video-frame/audio/caption inspection, deterministic subject validators, human academic review and change-impact tests.
- **Owner role:** AI evaluation lead and subject academic leads.
- **Evidence:** Audit reports tied to source hashes, structured findings, proposed diffs, evaluator/model config, reviewer dispositions and regression results.
- **Failure behavior:** Any unresolved blocking finding or missing subject adapter keeps source/output BLOCKED; no AI self-approval or silent canonical edits.
- **Next task:** Use the reusable runner to reproduce/refine the G04 pilot audit and then support EXP-001 cross-subject source readiness; the initial G04-003 pilot audit may proceed with controlled AI prompts and deterministic fixtures before LD-006 automation is complete.
- **Status:** IN PROGRESS — G04 two-cycle pilot implemented; cross-subject reuse, refinement workflow, benchmark corpus and dependency invalidation remain open.



### LD-007 — Gemini AI gateway and task router

- **Objective:** provide one secure, observable, server-side Gemini API layer for all CADAS AI jobs.
- **Current state:** `scripts/lib/gemini-client.mjs` provides a server-side REST client with header-only credentials, JSON output, timeout and fail-closed quota handling; `scripts/g04-gemini-source-audit.mjs` now runs two distinct model cycles and deterministic backtests before each; `.github/workflows/g04-ai-audit.yml` is the manual runner. One authorized `GEMINI_API_KEY` repository secret is required. The second model ID/API access, live two-cycle report, central durable API/worker routing and runtime smoke remain pending.
- **Scope:** credential resolution, approved API surface, model registry, task routing, structured output, job lifecycle, cost/usage and redacted audit logs.
- **Out of scope:** browser-side Gemini access, direct provider calls scattered across task code, credential pools used to evade quota.
- **Dependencies:** GOV-006, GOV-007, GOV-008, RUN-002, RUN-004.
- **Deliverables:** Gemini gateway, task router, model registry, run manifest and contract tests.
- **Acceptance criteria:** server-only secret; pinned model/API surface; task-specific effort; structured schema validation; idempotent durable jobs; bounded retry/backoff; 429 fail-closed behavior; request/cost metadata; no secret in logs/client bundle.
- **Verification:** mocked contract tests plus real non-sensitive Preview smoke test; auth, schema, quota, timeout and duplicate-job negative fixtures.
- **Evidence:** source commit, tests, Vercel deployment ID, redacted request IDs and usage records.
- **Failure behavior:** block AI job creation on missing/invalid credentials or unapproved model/API surface; do not fall back to an unapproved provider.
- **Owner role:** API/AI platform lead and security lead.
- **Next task:** LD-008 prompt registry and LD-009 evaluation harness.
- **Status:** IN PROGRESS — G04 pilot CLI prototype; not production gateway.

### LD-008 — Versioned prompt registry and task contracts

- **Objective:** make all production prompts inspectable, testable and versioned in Git.
- **Current state:** G04 has versioned author and adversarial audit prompts at `prompts/ai/g04-source-audit-v1.md` and `prompts/ai/g04-source-adversarial-audit-v1.md`; task registry, schema registry and prompt-version regression suite remain incomplete.
- **Scope:** task-specific prompts, schemas, prompt IDs/versions/hashes, untrusted source handling and prompt regression triggers.
- **Out of scope:** prompts embedded only in source strings, copied into multiple documents or modified silently in production.
- **Dependencies:** GOV-008, LD-001, LD-002.
- **Deliverables:** canonical prompt directory and task contract files for all AI tasks.
- **Acceptance criteria:** source audit, refinement, learning design, HTML content selection, renderer selection, script/storyboard and rendered-output audit have distinct prompt/schema contracts; all runs pin exact versions; prompt injection and malformed output are handled safely.
- **Verification:** prompt/schema lint, snapshot tests, adversarial injection fixtures and prompt hash verification.
- **Evidence:** prompt files, schema files, registry index, test reports and run manifests.
- **Failure behavior:** reject a run if its prompt/schema version is missing, changed or not approved for the target environment.
- **Owner role:** AI systems lead and academic prompt owners.
- **Next task:** LD-009 benchmark harness and LD-011/LD-012 task agents.
- **Status:** IN PROGRESS — two G04 audit prompts for author and adversarial evaluator; broader task registry remains open.

### LD-009 — Task-specific model and prompt evaluation harness

- **Objective:** prove which model/prompt/effort configuration is best for each CADAS AI task on CADAS data.
- **Current state:** generic AI evaluation service documentation exists; a CADAS-specific benchmark harness is not verified.
- **Scope:** datasets, gold labels, metrics, head-to-head model/prompt comparison, regression, evaluator independence and cost/latency.
- **Out of scope:** choosing models from public leaderboards alone or using one generic score for all tasks.
- **Dependencies:** GOV-006, LD-007, LD-008, LD-006.
- **Deliverables:** task benchmark corpus, runner, reports, threshold config and model migration gate.
- **Acceptance criteria:** each task has its own corpus/rubric; critical false acceptance is tracked; deterministic criteria are computed deterministically; evaluator identity/config is separate and recorded; model/prompt changes cannot deploy without regression pass.
- **Verification:** repeatable old-vs-new benchmark runs, gold-set audit, independent evaluator and human review.
- **Evidence:** dataset/version hashes, evaluator model/config, benchmark report, cost/latency results and approval record.
- **Failure behavior:** keep candidate model/prompt disabled for production; retain last approved configuration.
- **Owner role:** AI evaluation lead, subject leads and owner delegate.
- **Next task:** LD-010–LD-013.
- **Status:** NOT STARTED.

### LD-010 — Subject-specific official source registry and evidence retrieval

- **Objective:** make curriculum and subject-source evidence reusable and traceable across all CADAS subjects.
- **Current state:** each chapter has a `references.md`; no unified machine-readable source registry is verified.
- **Scope:** source registry, rights-aware snapshot handling, subject profiles, evidence retrieval, exact citations and source refresh/invalidation.
- **Out of scope:** bulk copying all textbooks or treating generated AI text/search snippets as canonical sources.
- **Dependencies:** GOV-009, RUN-003, LD-001.
- **Deliverables:** registry schema, ingestion/verification pipeline, retrieval adapter and subject profile fixtures.
- **Acceptance criteria:** source metadata and hashes are complete; every material claim cites pinned page/section; access/rights policy is enforced; stale/conflicting sources fail closed; every subject adapter is independent.
- **Verification:** source fixture tests across Mathematics, Bahasa Indonesia, IPA, IPS/History/Geography and English; hash/citation/rights tests.
- **Evidence:** registry records, source manifest, retrieval traces, subject adapter tests and audit report.
- **Failure behavior:** block source audit/refinement and content generation when authoritative curriculum/source evidence is missing or unverified.
- **Owner role:** Academic data lead and subject curriculum leads.
- **Next task:** LD-006 refinement engine and LD-011 content selection.
- **Status:** NOT STARTED.

### LD-011 — Learning design and HTML content selection agent

- **Objective:** select and structure approved lesson content for the exact student session without rewriting academic truth.
- **Current state:** G04-specific HTML generation exists; a reusable AI content-selection agent is not verified.
- **Scope:** lesson AST generation, objective coverage, sequencing, examples, response types, practice, hints, feedback and checkpoint mapping.
- **Out of scope:** direct canonical-source edits or raw executable HTML/JavaScript generation.
- **Dependencies:** LD-001, LD-002, LD-007, LD-008, LD-009, LD-010 and approved source manifest.
- **Deliverables:** learning-design/content-selection agent, lesson AST schema and benchmark reports.
- **Acceptance criteria:** only approved source IDs are selected; objective and session mapping are complete; practice and checkpoints are coherent with video; age/grade fit and student/teacher separation pass; output is deterministic-schema-valid and compiles through the trusted renderer.
- **Verification:** gold lesson-plan fixtures, schema/coverage tests, HTML browser E2E and human instructional review.
- **Evidence:** pinned prompt/model/schema, lesson AST, source trace, benchmark and browser reports.
- **Failure behavior:** block HTML composition when selected content is untraceable, incomplete or mismatched to the session.
- **Owner role:** Learning design lead and subject academic leads.
- **Next task:** LD-012 renderer selection and MEDIA-004.
- **Status:** NOT STARTED.

### LD-012 — Renderer/modality selection engine

- **Objective:** choose the simplest safe and instructionally effective rendering technology per scene.
- **Current state:** provider-neutral intent exists; weighted rubric and automated decision engine are not verified.
- **Scope:** AI recommendations, deterministic rubric/capability validation, alternative comparison, scene-level decision records and fallbacks.
- **Out of scope:** technology novelty as a selection criterion or mandatory 3D.
- **Dependencies:** GOV-010, LD-002, LD-007, LD-008, LD-009.
- **Deliverables:** decision engine, rubric config, capability registry integration and benchmark scenes.
- **Acceptance criteria:** 2D/static default; 3D requires documented learning benefit; unsupported capabilities rejected; accessibility/device/performance/cost and fallback are checked; selected choice is recorded and reproducible.
- **Verification:** paired 2D/3D scenes, mobile/low-memory/WebGL-off/reduced-motion tests, visual QA and human reviewer scoring.
- **Evidence:** selection records, scene manifests, device/browser reports, benchmark and visual QA artifacts.
- **Failure behavior:** use approved simpler fallback or block scene; never silently accept unsupported output.
- **Owner role:** Rendering lead, AI toolchain lead and academic design lead.
- **Next task:** LD-004 adaptive production and LD-005 modality benchmark.
- **Status:** NOT STARTED.

### LD-013 — Separate AI refinement and production backtest orchestration

- **Objective:** run the correct independent backtest suites for each AI task and each generated artifact.
- **Current state:** the G04 pilot now executes arithmetic, session-map, delivery-map, narration and HTML-preview backtests before each of its two AI audit cycles. Unified cross-task orchestration, third-cycle closure automation, regression invalidation and rendered media evaluator remain unverified.
- **Scope:** source/curriculum audit, source-refinement regression, learning-design/content selection, renderer choice, prompt/model regression, rendered video/HTML acceptance and dependency invalidation.
- **Out of scope:** a single blended AI score or AI self-approval.
- **Dependencies:** LD-006, LD-008, LD-009, LD-010, LD-011, LD-012, OPS-001.
- **Deliverables:** backtest runners, task-specific rubrics, finding codes, evidence reports and impact/retest orchestration.
- **Acceptance criteria:** every suite has its own data/rubric/pass gate; AI proposals are diffs; human approval required for canonical academic changes; actual rendered artifacts are inspected; affected descendants and approvals are invalidated and retested; three failed refinement cycles escalate to human review.
- **Verification:** positive/negative fixtures per suite, source mutation tests, prompt/model migration tests, actual browser/media inspections and audit-trail review.
- **Evidence:** task reports, exact model/prompt/source/artifact hashes, reviewer decisions and regression results.
- **Failure behavior:** block only the affected task and its dependent outputs; do not mark a combined package PASS when any mandatory suite is blocked.
- **Owner role:** AI evaluation lead, QA lead and subject academic leads.
- **Next task:** G04 pilot source-to-HTML/video E2E and cross-subject benchmark rollout.
- **Status:** NOT STARTED.

---

## 10. Phase 5 — G04 media factory, YouTube publishing and integrated HTML

**Phase owner:** Production lead  
**Current phase status:** DRAFT HTML and synthetic renderer evidence exist; real selected-toolchain video-to-YouTube-to-HTML production is not PASS.

### MEDIA-001 — Pre-render validation

- **Objective:** prevent invalid source/media packages from entering full render.
- **Current state:** QA standard and deterministic manifest validation exist; complete real provider preflight is pending.
- **Dependencies:** G04-005, GOV-005, PROV-001, PROV-002, PROV-003, LD-002.
- **Deliverables:** pre-render report per session/video.
- **Acceptance criteria:**
  1. Source manifest is complete, pinned and approved.
  2. Every scene maps to objective/claim/source.
  3. AI-selected visual provider source/project/render assets are immutable and mapped; Canva pages are one possible asset type.
  4. Actual narration is present or explicitly marked pending; no mock audio passes.
  5. Measured audio duration fits scene timeline.
  6. Captions/checkpoints align and no answer leaks.
  7. All P0/P1/P2 findings block.
  8. Preview is generated and reviewed before full render.
  9. Preview approval is tied to exact manifest hash.
- **Verification:** pre-render validator plus human preview review.
- **Scope:** Validate the exact source, selected-provider assets, narration, timing, subtitles, checkpoints, YouTube plan and review prerequisites before full render.
- **Out of scope:** Final MP4 render, YouTube publication or final HTML build.
- **Owner role:** Production QA lead and academic reviewer.
- **Evidence:** Pre-render validator report, manifest/source hashes, provider/audio/timing checks and exact preview approval record.
- **Failure behavior:** Block preview/final render for any missing source, asset, P0/P1/P2 finding or stale approval.
- **Next task:** MEDIA-002 preview rendering after all preflight checks pass.
- **Status:** NOT STARTED.

### MEDIA-002 — Preview rendering and review

- **Objective:** inspect a single scene, selected scenes and low-resolution full sequence before final render.
- **Current state:** renderer synthetic smoke exists; full production preview workflow is not verified.
- **Dependencies:** MEDIA-001, LD-004, RUN-004.
- **Deliverables:** immutable preview artifacts and review findings.
- **Acceptance criteria:**
  1. Preview supports one scene, selected scenes and whole-sequence low-resolution pass.
  2. Preview input hashes and renderer version are recorded.
  3. Reviewer can compare preview against source, storyboard, narration and page map.
  4. Findings are located by chapter/session/scene/page/timecode.
  5. Changes invalidate dependent preview and approval.
- **Verification:** preview E2E and artifact provenance check.
- **Scope:** Generate scene, selected-scene and low-resolution sequence previews; capture reviewer findings tied to source/scene hashes.
- **Out of scope:** Final MP4 render or YouTube publication.
- **Owner role:** Media production lead and production reviewer.
- **Evidence:** Immutable preview files, input hashes, renderer version, review decisions and defect register.
- **Failure behavior:** Reject preview or return to source/scene/narration correction; invalidate dependent preview approvals.
- **Next task:** MEDIA-003 final MP4 render after preview approval.
- **Status:** NOT STARTED.

### MEDIA-003 — Final MP4 render and post-render audit

- **Objective:** render final video and inspect actual media bytes.
- **Current state:** FFmpeg renderer/audit can render and inspect synthetic files in CI; no real G04 lesson render is verified.
- **Dependencies:** MEDIA-002, RUN-004, RUN-003, PROV-001–003.
- **Deliverables:** final MP4, subtitle/caption assets, audit report, hashes.
- **Acceptance criteria:**
  1. Final render uses exact approved source/scene/asset/audio hashes.
  2. MP4 has expected video/audio streams, codec, resolution, frame rate, aspect ratio and duration.
  3. Full decode succeeds to end.
  4. No unexpected black/frozen frames, missing scenes, blank intervals or audio silence/clipping.
  5. Subtitle timing and scene/checkpoint timing match manifest.
  6. Text, formulas, diagrams and labels are readable at final resolution and representative mobile size.
  7. OCR is used only to flag expected-vs-rendered text differences; human/semantic checks validate mathematical correctness.
  8. Sampled frames and audio are manually reviewed.
  9. Output SHA-256 and source manifest hash are recorded.
  10. A designated production reviewer records upload authorization against the exact MP4 hash; this is not final whole-package release approval.
  11. Any change creates a new artifact version.
- **Verification:** FFprobe, full FFmpeg decode, audit CLI, frame/audio inspection, human QA.
- **Scope:** Render final video, inspect actual media bytes, verify audio/video streams, timing, captions, visuals, hashes and exact MP4 upload authorization.
- **Out of scope:** YouTube upload (REL-003), final HTML package approval or student release.
- **Owner role:** Video rendering lead and production QA reviewer.
- **Evidence:** Final MP4, FFprobe/full-decode report, frame/audio inspection, SHA-256, manifest hash and exact-hash upload authorization.
- **Failure behavior:** Mark video FAILED/BLOCKED; do not upload or bind it; regenerate from earliest invalidated dependency.
- **Next task:** REL-003 YouTube upload and verification.
- **Status:** IMPLEMENTED.

### REL-003 — YouTube upload and HTML binding

- **Objective:** upload the approved MP4 to the designated CADAS channel and create a verified publication record automatically keyed to the exact lesson/session manifest for HTML composition.
- **Current state:** OAuth/resumable upload code now waits for YouTube processingStatus=succeeded and uploadStatus=processed, verifies the processed duration against the local MP4 and the expected channel, and writes the publication record only after those checks. HTML composition rejects records without processing proof, duration and source MP4 SHA-256. Live channel E2E and representative student-context playback remain unverified.
- **Dependencies:** MEDIA-003, RUN-003; channel-owner authorization and exact MP4-hash approval for upload. This is pre-HTML video distribution; final whole-package approval remains REL-001 after MEDIA-006.
- **Deliverables:** verified publication record, video ID/URL, processing status and machine-readable lesson/session binding input consumed by the HTML composer.
- **Acceptance criteria:**
  1. Upload uses OAuth, not API key.
  2. Expected channel ID is checked before upload.
  3. Exact approved MP4 checksum is verified before upload.
  4. Audience setting and privacy status are explicit; unlisted is the default unless owner approves another visibility; public requires separate explicit approval. Private visibility is permitted only if every intended student viewer is granted access and playback is E2E verified.
  5. Resumable upload state survives interruption and retry.
  6. Processing is polled until processingStatus=succeeded and uploadStatus=processed; returned duration must match the local MP4 within the configured tolerance. Playback is then tested from a representative intended student context rather than only the uploader account.
  7. Returned video ID/watch URL/embed URL are persisted against exact chapter/session and MP4 hash.
  8. The verified publication record includes processing/upload status, processed duration, source MP4 SHA-256 and exact chapter/session IDs. MEDIA-004 rejects records without these fields and automatically embeds only the matching verified video in the generated HTML. Manual copy-paste is not an accepted production path, and guessed URLs are rejected.
  9. Upload retry is idempotent and does not create duplicate uncontrolled videos.
  10. YouTube publication and verified HTML binding are mandatory for every instructional lesson/session and release. A temporary YouTube outage blocks final PASS/release until the required video is verified; private CADAS playback is only an additional continuity mechanism and never waives YouTube publication.
  11. Approved source MP4 remains in private immutable storage.
- **Verification:** real OAuth/channel upload E2E; processing/playback verification; interrupted upload, quota, revoked token, duplicate and embed tests.
- **Scope:** OAuth upload to the authorized channel, visibility/access policy, processing/playability verification, durable publication record and automatic lesson-manifest binding input.
- **Out of scope:** Final whole-package approval, CADAS app import or public release.
- **Owner role:** YouTube integrations lead and channel owner.
- **Evidence:** OAuth/channel record, MP4 hash, video ID/watch/embed URL, visibility, processing/playback proof, retry record and lesson/session binding record.
- **Failure behavior:** Keep the lesson and dependent HTML/release BLOCKED; no guessed URL, manual link or private-hosted substitute.
- **Next task:** MEDIA-004 integrated HTML composition using the verified publication record.
- **Status:** IN PROGRESS — code gate implemented; real upload and student-context playback E2E pending.

### MEDIA-004 — Integrated student HTML

- **Objective:** produce the complete student learning experience for all 36 G04 online sessions.
- **Current state:** G04 builder and draft artifact generation exist; existing CI artifacts are not a final video-integrated release.
- **Dependencies:** G04-005, LD-001, LD-004, MEDIA-003, REL-003 publication record, player package.
- **Deliverables:** 36 session HTML packages across G04-M01–M09, with manifest and student-safe payload.
- **Acceptance criteria:**
  1. Number of packages equals approved online-session count (36 unless approved plan changes).
  2. Each HTML is derived from the exact approved chapter/session source.
  3. Explanation, worked examples, visual/video/audio, guided practice, independent practice, transfer, checkpoints and feedback match the session design.
  4. The exact verified YouTube video is embedded in the matching HTML lesson; private playback may only be an additional fallback, never a substitute for YouTube publication.
  5. No placeholder is presented as final media; video explains the lesson content and method, not merely a decorative introduction.
  6. Student package excludes answer keys, rubrics, teacher notes and internal reviewer data.
   7. Video instructions/checkpoints guide the learner through concept understanding, technique execution and application at the planned moments.
  8. Checkpoints pause/collect responses and provide approved feedback without leaking answers.
  9. Progress/save/resume/reset is learner-scoped; reset cannot affect another learner.
  10. HTML works on supported desktop and mobile browsers and has a fallback when WebGL/media is unavailable.
  11. Package references and hashes validate.
- **Verification:** build all 36 packages; static payload audit; Chromium browser E2E; responsive/mobile and accessibility checks.
- **Scope:** Compose student-safe integrated HTML using the approved source, AI-selected visual/runtime toolchain, verified YouTube record, timestamped instructions, checkpoints, practice, feedback and progress.
- **Out of scope:** Teacher-only keys, final app import or release approval.
- **Owner role:** HTML/player engineering lead and instructional design lead.
- **Evidence:** HTML packages, manifests, payload audit, Chromium E2E, responsive/accessibility/security and video/checkpoint alignment reports.
- **Failure behavior:** Reject affected HTML; invalidate its QA and approval; do not release a package with missing/wrong video or student-data leakage.
- **Next task:** MEDIA-005 teacher/student separation and MEDIA-006 full-batch QA.
- **Status:** IMPLEMENTED.

### MEDIA-005 — Teacher companion and assessment separation

- **Objective:** keep teacher-facing answers/rubrics separate from student learning content.
- **Current state:** G04 documents specify teacher-only evidence separation; complete package/build audit is pending.
- **Dependencies:** G04-005, MEDIA-004.
- **Deliverables:** restricted teacher companion where required; student payload audit.
- **Acceptance criteria:**
  1. Teacher keys/rubrics/scoring guides are stored in restricted teacher package.
  2. Student HTML, video, subtitles, public metadata and thumbnails contain no answer key or private rubric.
  3. Teacher package version matches the student package source revision.
  4. Teacher access is role-controlled in CADAS app; CADAS Video does not own teacher/student identities.
- **Verification:** secret/answer leakage scans, manual package inspection, role access tests.
- **Scope:** Build restricted teacher companion where required and verify answer/rubric separation from student HTML, video, subtitles and public metadata.
- **Out of scope:** Teacher identity, class management or student records in CADAS Video.
- **Owner role:** Assessment/content security lead.
- **Evidence:** Teacher package, role/access rules, answer-leak scan, payload comparison and source-version match report.
- **Failure behavior:** Block affected package; remove leaked data and rerun student-payload/security tests.
- **Next task:** MEDIA-006 G04 full-batch QA.
- **Status:** NOT STARTED.

### MEDIA-006 — G04 full-batch QA

- **Objective:** prove all nine chapters and 36 online sessions meet the same release standard.
- **Dependencies:** MEDIA-001 through MEDIA-005.
- **Deliverables:** per-chapter and batch QA reports, defect register, corrected artifacts.
- **Acceptance criteria:**
  1. All nine chapters have individual QA reports.
  2. All 36 online packages have build, playback, responsive, accessibility and payload checks.
  3. Every video has full decode and post-render audit.
  4. All academic claims, examples, questions, keys and feedback match approved sources.
  5. All P0/P1/P2 defects are fixed and retested.
  6. P3 dispositions are documented.
  7. Batch report distinguishes PASS, FAIL, BLOCKED and NOT RUN; no averaging hides a failed chapter.
- **Verification:** full G04 CI/backtest plus independent human review.
- **Current state:** No complete final G04 batch QA across all nine chapters and 36 online sessions is verified; current CI artifacts are draft evidence.
- **Scope:** Aggregate chapter/session academic, provider, video, YouTube, HTML, teacher/student separation, accessibility, security and technical QA without hiding per-item failures.
- **Out of scope:** Owner release approval, broad cross-subject production or replacing per-chapter reports with averages.
- **Owner role:** Production QA lead, academic lead and independent production reviewer.
- **Evidence:** Nine chapter QA reports, 36 session test reports, defect register, regression logs and batch disposition matrix.
- **Failure behavior:** Any failed/blocked item prevents batch PASS; affected dependencies remain blocked and only failed descendants are regenerated.
- **Next task:** REL-001 exact-hash academic and production approval.
- **Status:** NOT STARTED.

---

## 11. Phase 6 — Approval, CADAS app release

**Phase owner:** Release owner with academic and production reviewers  
**Current phase status:** approval/release foundation exists in API/schema; live reviewer-to-app release flow is not verified.

### REL-001 — Reviewer workflow and exact-hash approval

- **Objective:** allow reviewers to inspect evidence and approve/reject exact artifacts.
- **Current state:** approval routes and DB integrity constraints exist; complete live reviewer UI/workflow not verified.
- **Dependencies:** MEDIA-006, RUN-002.
- **Deliverables:** reviewer UI, evidence view, approval records.
- **Acceptance criteria:**
  1. Academic and production decisions are separate.
  2. Required reviewer separation is enforced.
  3. Each decision references exact manifest and artifact hashes.
  4. Reviewer can inspect source, script, scene, audio, video, HTML, QA and findings.
  5. Reject requires rationale and creates actionable finding.
  6. Any changed input invalidates affected downstream approvals.
  7. Stale approval cannot authorize changed bytes.
- **Verification:** approval integration tests, concurrent update tests, stale-hash negative tests.
- **Scope:** Reviewer UI/workflow for separate academic and production decisions on exact source, manifest, video, YouTube record, HTML and QA hashes.
- **Out of scope:** Changing academic content directly, bypassing reviewer separation or releasing packages.
- **Owner role:** Release governance lead and academic/production reviewers.
- **Evidence:** Approval/rejection records, reviewer identities, exact hashes, rationale and stale-approval negative tests.
- **Failure behavior:** No approval/release if reviewer separation, exact hash or evidence is missing; changed inputs invalidate approval.
- **Next task:** REL-002 versioned CADAS package import.
- **Status:** IMPLEMENTED.

### REL-002 — Versioned CADAS package contract and app import

- **Objective:** deliver only approved immutable packages to CADAS learning platform.
- **Current state:** package contract is documented; real app-to-app release/import E2E not verified.
- **Dependencies:** RUN-003, RUN-005, REL-001, MEDIA-006.
- **Deliverables:** versioned schema, publisher/importer integration and audit report.
- **Required logical fields:**
  - package ID/version/status and manifest SHA-256;
  - subject, grade, program, chapter/session IDs;
  - learning objectives, competency IDs and prerequisites;
  - source commit and references/raw/theme versions;
  - HTML entrypoint, video/audio/subtitle/poster immutable refs, MIME types, byte sizes, durations and hashes;
  - student-safe checkpoint IDs/prompts only;
  - separate academic/production approvals and exact approved hashes;
  - creation/release timestamps and superseded package version;
  - mandatory YouTube publication record: video ID, canonical watch/embed URL, channel ID, visibility/access policy, processing/playability verification, source MP4 hash, chapter/session binding and publication timestamp; private CADAS playback may be an additional fallback but cannot replace YouTube.
- **Acceptance criteria:**
  1. Schema is versioned and validated on both sides.
  2. App rejects draft, blocked, rejected, withdrawn, stale or hash-mismatched packages.
  3. App verifies publisher identity, release status, hashes and access scope.
  4. Assignment pins one immutable package version.
  5. New package version does not mutate existing assignment or historical student evidence.
  6. CADAS app owns assignment/student evidence; no duplicate student database is added here.
  7. Signed asset delivery is scoped and private.
  8. Revocation blocks new access and preserves historical audit records.
- **Verification:** cross-repository contract tests and real authenticated import E2E.
- **Scope:** Versioned package schema, authenticated publisher/importer, immutable asset references, YouTube publication record and app-side integrity/access checks.
- **Out of scope:** Owning student identity, assignment, class or mastery data in CADAS Video.
- **Owner role:** CADAS app integration lead and backend platform lead.
- **Evidence:** Schema validation, cross-repository contract tests, authenticated import logs, version pinning and revocation tests.
- **Failure behavior:** Reject draft, stale, hash-mismatched, unapproved or unauthorized packages; no partial import.
- **Next task:** REL-004 controlled teacher/student pilot.
- **Status:** NOT STARTED.

### REL-004 — Teacher/student controlled pilot

- **Objective:** prove the released package works in the actual learning workflow.
- **Current state:** no verified G04 teacher/student release pilot.
- **Dependencies:** REL-001, REL-002, MEDIA-006.
- **Deliverables:** pilot plan, anonymized/aggregated results, owner acceptance.
- **Acceptance criteria:**
  1. Teacher can assign an exact released package version to an authorized class.
  2. Student can access the package and complete its learning path.
  3. Video/audio/HTML/checkpoints work on supported devices.
  4. Progress and submission are recorded in CADAS app, not CADAS Video.
  5. Teacher can inspect the permitted evidence.
  6. Cross-class and cross-student access tests pass.
  7. Usability, completion, failure and learning feedback are reviewed.
  8. Critical issues are fixed and pilot repeated where required.
  9. Owner accepts the pilot in writing.
- **Verification:** controlled real teacher/student browser pilot and access audit.
- **Scope:** Controlled real teacher/student use of the exact released package, device/browser playback, assignment, completion, progress and teacher review.
- **Out of scope:** Broad public rollout or changing the package during an active pilot without a new version.
- **Owner role:** Pilot operations lead, teacher representative and product owner.
- **Evidence:** Pilot plan, anonymized results, access audit, issue register, completion/playback reports and written owner acceptance.
- **Failure behavior:** Keep release blocked; fix critical issues and repeat pilot on a new exact package version.
- **Next task:** REL-005 release, rollback and revocation drill.
- **Status:** NOT STARTED.

### REL-005 — Release, rollback and revocation

- **Objective:** publish an immutable package safely and recover if it must be withdrawn.
- **Dependencies:** REL-001 through REL-004.
- **Deliverables:** release record, rollback/supersession procedure, revocation test.
- **Acceptance criteria:**
  1. Release requires all mandatory gates and exact-hash approvals.
  2. Released assets cannot be silently overwritten.
  3. Superseding version has a new package ID/version/hash relationship.
  4. Revocation prevents new access according to policy.
  5. Existing assignment/history behavior is explicit and tested.
  6. Rollback restores the prior approved version without altering student evidence.
  7. Release and revoke actions are audited.
- **Verification:** release integration tests and controlled rollback/revocation drill.
- **Current state:** Release/rollback API foundations exist; complete immutable release and recovery drill are not verified.
- **Scope:** Exact-hash release state transitions, publication/access, supersession, rollback, withdrawal and revocation.
- **Out of scope:** Silent overwrite, destructive deletion of historical evidence or bypassing mandatory YouTube/approval gates.
- **Owner role:** Release owner and technical operations lead.
- **Evidence:** Immutable release record, approval hashes, release/import proof, rollback/revoke drill and audit trail.
- **Failure behavior:** Keep package BLOCKED or withdraw it; preserve prior release history and student evidence.
- **Next task:** OPS-004 recovery drills and ongoing OPS-001–003 controls.
- **Status:** NOT STARTED.

---

## 12. Phase 7 — Cross-subject rollout and scale

**Phase owner:** Production lead, academic owners and subject leads  
**Current phase status:** NOT STARTED; rollout is gated by G04 pilot acceptance, shared engine readiness and each subject's own source/academic approvals. This gate does not narrow the system scope.

### EXP-001 — Cross-subject source readiness audit for all registered dossiers and future additions

- **Objective:** establish source and academic readiness without generating media prematurely.
- **Current state:** registry has 78 dossiers; it states legacy dossiers need source audit/revision.
- **Scope:** all registered subject/grade/program dossiers (currently 78 non-template entries across Mathematics Regular, Mathematics TKA and Bahasa Indonesia TKA) plus future approved subjects/curricula. Use reusable adapters while preserving each subject's standards.
- **Out of scope:** bulk production before source approval; copying G04 academic content into other grades; merging Regular/TKA.
- **Dependencies:** G04 validates the first shared workflow; other-subject source audits may proceed in parallel where canonical sources and reviewers are available.
- **Deliverables:** per-dossier source readiness, AI audit report, proposed refinement diff and remediation ledger.
- **Acceptance criteria:**
  1. Every chapter has correct official source pins and curriculum crosswalk.
  2. Scope, prerequisites, chapter boundaries and learning objectives are verified.
  3. Session counts/HTML counts derive from the correct program plan.
  4. Raw materials and thematic concepts meet current standards.
  5. Teacher/student content separation is defined.
  6. Cara Cepat or equivalent methods are validated or explicitly NO_VALID_SHORTCUT.
  7. External/human academic approval is recorded before production.
  8. No chapter is considered ready solely from registry presence.
- **Verification:** chapter dossier validator, curriculum audit and external/qualified review.
- **Owner role:** Production lead and all relevant subject/curriculum academic leads.
- **Evidence:** Per-dossier source readiness reports, official source pins, AI audit findings, proposed diffs, academic decisions and status ledger.
- **Failure behavior:** Dossier remains NOT_READY/BLOCKED; no production queue entry or inferred readiness from folder presence.
- **Next task:** EXP-002 owner-approved cross-subject priority queue.
- **Status:** NOT STARTED.

### EXP-002 — Cross-subject controlled priority queue

- **Objective:** sequence all subject/curriculum dossiers by learning dependency, curriculum calendar, learner need, readiness and production capacity.
- **Dependencies:** EXP-001.
- **Deliverables:** owner-approved queue and dependency graph.
- **Acceptance criteria:**
  1. Priority rationale is recorded.
  2. Prerequisite chapters precede dependent chapters.
  3. Regular and TKA queues remain separate.
  4. No chapter bypasses its own source/academic gate.
  5. Batch size respects provider quota, cost and QA capacity.
- **Verification:** queue audit and owner approval.
- **Current state:** No owner-approved cross-subject priority queue is verified.
- **Scope:** Order all current/future subject and curriculum dossiers by prerequisite graph, calendar, learner need, readiness, reviewer capacity and provider cost/quota.
- **Out of scope:** Changing curriculum order without academic approval or merging distinct programs such as Regular/TKA.
- **Owner role:** Production portfolio lead and subject/curriculum owners.
- **Evidence:** Approved priority queue, dependency graph, rationale, capacity model and review record.
- **Failure behavior:** Keep unapproved dossiers out of production batches; no developer may self-assign priority.
- **Next task:** EXP-003 reusable theme patterns and EXP-004 controlled batch production.
- **Status:** NOT STARTED.

### EXP-003 — Reusable cross-subject thematic and interaction patterns

- **Objective:** reuse proven storytelling, visual, video and HTML interaction patterns without copying academic content or imposing one subject's pedagogy on another.
- **Current state:** initial G07-M04 theme-aware integration exists.
- **Dependencies:** G04 pilot accepted; EXP-001.
- **Deliverables:** curated reusable theme patterns in existing theme library.
- **Acceptance criteria:**
  1. Pattern stores story structure, engagement arc, visual motifs and age-fit guidance only.
  2. Each new chapter adapts its own subject facts, learning objectives and assessment.
  3. No theme changes academic meaning or introduces unsupported claims.
  4. Each adaptation is reviewed against its chapter source.
  5. Theme reuse does not create duplicate source dossiers.
- **Verification:** theme reuse regression and chapter-level academic review.
- **Scope:** Curate reusable narrative, visual, video and HTML interaction patterns with subject-appropriate age-fit guidance.
- **Out of scope:** Copying academic content, applying Mathematics pedagogy to unrelated subjects or creating duplicate source dossiers.
- **Owner role:** Instructional design lead and subject academic leads.
- **Evidence:** Versioned theme pattern records, source-to-theme review and reuse regression results.
- **Failure behavior:** Reject patterns that distort meaning, age fit or engagement; keep affected subject production blocked.
- **Next task:** EXP-004 batch production controls.
- **Status:** NOT STARTED.

### EXP-004 — Batch production controls

- **Objective:** scale safe production across approved chapter queues.
- **Dependencies:** RUN-004, RUN-005, EXP-001, EXP-002, EXP-003.
- **Deliverables:** batch manifests, concurrency/cost controls, reports and recovery actions.
- **Acceptance criteria:**
  1. Batch can pause, resume, cancel and retry failed chapters/sessions.
  2. Failed chapter does not block unrelated safe work but cannot be silently skipped in final batch report.
  3. Per-stage cost, quota and concurrency limits are enforced.
  4. Regeneration resumes from the earliest invalidated dependency.
  5. Batch output reports each chapter/session status separately.
  6. No duplicate assets/releases are created on retry.
- **Verification:** fault-injection batch tests, duplicate-job tests and cost/quota simulation.
- **Current state:** No production-grade cross-subject batch controller and recovery evidence are verified.
- **Scope:** Pause/resume/cancel/retry, concurrency, quotas, costs, idempotency, per-chapter reporting and selective regeneration.
- **Out of scope:** Bulk release, bypassing academic approval or silently skipping failed dossiers.
- **Owner role:** Production platform lead and operations lead.
- **Evidence:** Batch manifests, fault-injection reports, duplicate-job tests, cost/quota simulation and recovery logs.
- **Failure behavior:** Pause affected batch, preserve successful artifacts, surface failed items and prevent release until each required item passes.
- **Next task:** OPS-001 dependency invalidation and OPS-002/003 operations governance.
- **Status:** NOT STARTED.

---

## 13. Phase 8 — Operations, dependency invalidation and maintenance

**Phase owner:** Technical lead and production operations  
**Current phase status:** requirements defined; production operation not verified.

### OPS-001 — Dependency graph and selective regeneration

- **Objective:** regenerate only assets affected by a change while preserving unaffected approved outputs.
- **Current state:** hash/version requirements exist; full dependency invalidation engine not verified.
- **Scope:** dependency graph from source → claim → scene → script → audio → visual asset → subtitle/timing → video → HTML → approval → release.
- **Out of scope:** overwriting released assets or preserving stale approval.
- **Dependencies:** RUN-003, RUN-004, LD-001, LD-002.
- **Deliverables:** dependency graph model, invalidation engine, selective regeneration UI/API.
- **Acceptance criteria:**
  1. Every artifact declares upstream dependencies and hashes.
  2. A source change invalidates only descendants of the changed source.
  3. A scene-only change does not regenerate unrelated scenes.
  4. Any affected QA/approval becomes NEEDS_REVALIDATION.
  5. Unaffected approved artifacts retain their version and evidence.
  6. Dependency cycles are rejected.
  7. Rebuild is deterministic from pinned inputs and tool versions.
  8. Superseded artifacts remain auditable.
- **Verification:** graph fixture tests, change-impact tests and selective rebuild E2E.
- **Owner role:** Platform architecture lead and production engineering lead.
- **Evidence:** Versioned dependency graph, source-to-output invalidation tests, selective regeneration logs and stale-approval tests.
- **Failure behavior:** Mark affected descendants NEEDS_REVALIDATION; do not preserve stale PASS or regenerate unrelated work silently.
- **Next task:** OPS-002 cost/performance controls and OPS-004 recovery validation.
- **Status:** NOT STARTED.

### OPS-002 — Cost, quota and performance governance

- **Objective:** prevent uncontrolled provider/render costs and protect student device experience.
- **Dependencies:** RUN-004, PROV-001, PROV-002, LD-004.
- **Deliverables:** budgets, estimates, actual usage records, device budgets.
- **Acceptance criteria:**
  1. Estimated and actual cost/usage recorded by provider, stage, session and chapter.
  2. Per-session/chapter/batch limits configurable.
  3. Quota exhaustion pauses work safely and is visible.
  4. WebGL scene complexity, startup, memory, frame rate, bundle and media-size budgets are tested.
  5. Exceeding budget requires authorized exception; no silent overspend.
  6. Approved 2D fallback is available when device thresholds fail.
- **Verification:** cost/quota simulation and device-tier browser tests.
- **Current state:** Cost/quota/performance requirements are documented, but production measurements and enforced controls are not verified.
- **Scope:** Provider quotas, token/render costs, concurrency, latency, asset sizes, per-session budget, alerts and fallback policy.
- **Out of scope:** Unapproved provider lock-in, hidden cost increases or reducing academic/QA requirements to meet budgets.
- **Owner role:** Technical operations lead and AI/provider integration lead.
- **Evidence:** Cost dashboards, quota test reports, performance profiles, alerts and approved budget/limit configuration.
- **Failure behavior:** Throttle/pause affected jobs and escalate; do not silently change model/provider or quality level.
- **Next task:** OPS-003 model/security governance and OPS-004 recovery drills.
- **Status:** NOT STARTED.

### OPS-003 — Security, privacy and model governance

- **Objective:** protect credentials, source data, student privacy and model execution.
- **Dependencies:** RUN-002, RUN-003, LD-002, LD-003.
- **Deliverables:** threat model, secret/access tests, model/prompt registry and incident procedure.
- **Acceptance criteria:**
  1. Provider credentials remain server-side.
  2. No secrets or unnecessary student data enter model prompts, logs, HTML or public metadata.
  3. Imported documents, OCR, provider-generated text and web content are untrusted data, never tool/system instructions.
  4. Model output is schema-validated and never executed as arbitrary code.
  5. Prompt/model/schema changes run regression benchmarks.
  6. Feature kill switches exist for AI planning and 3D rendering.
  7. Storage and API enforce least privilege and tenant/project boundaries.
  8. Audit records cover auth failures, permission denials, manifest changes, approvals, queue actions and releases.
- **Verification:** adversarial prompt injection, IDOR, secret scan, sandbox and access tests.
- **Current state:** API security foundations exist; end-to-end provider, prompt, data-minimization and model governance controls are not fully verified.
- **Scope:** Server-side credentials, model/provider allowlists, prompt/schema versioning, source-as-untrusted handling, access control, audit logging and kill switches.
- **Out of scope:** Storing student learning records in CADAS Video or executing arbitrary model-generated code.
- **Owner role:** Security lead, AI governance lead and platform owner.
- **Evidence:** Threat model, secret scans, prompt-injection tests, access/IDOR tests, model registry and audit logs.
- **Failure behavior:** Disable affected provider/model feature and block impacted jobs; no unsafe fallback.
- **Next task:** OPS-004 backup, rollback and recovery drills.
- **Status:** IMPLEMENTED.

### OPS-004 — Incident, backup, rollback and recovery

- **Objective:** recover production safely without corrupting assets or learning history.
- **Dependencies:** RUN-001, RUN-003, RUN-004, REL-005.
- **Deliverables:** recovery procedures and drill evidence.
- **Acceptance criteria:**
  1. Database backup and restore are exercised.
  2. Asset retrieval and checksum verification after restore pass.
  3. Worker crash, provider outage, storage outage and queue backlog have documented recovery steps.
  4. Release rollback and revocation are tested.
  5. Incident severity, owner, communication and evidence retention are defined.
  6. Recovery does not mutate student evidence or overwrite released packages.
- **Verification:** scheduled restore/recovery drill.
- **Current state:** Backup, restore and production recovery drills are not verified.
- **Scope:** Database and asset backup, restore, worker/provider outage recovery, release rollback, revocation and incident communication.
- **Out of scope:** Destructive reset or mutation of historical student evidence/released package bytes.
- **Owner role:** Technical operations lead and release owner.
- **Evidence:** Restore drill logs, checksums, worker recovery report, rollback/revocation evidence and incident records.
- **Failure behavior:** Keep release/operations status BLOCKED until recoverability is proven; preserve backups and immutable history.
- **Next task:** Ongoing maintenance, scheduled drills and dependency-aware regeneration.
- **Status:** NOT STARTED.

---

## 14. Cross-cutting quality gates

These gates apply to every chapter and every session. A task may PASS its own implementation criteria while the chapter remains blocked by a later gate.

| Gate ID | Gate | Minimum evidence | Failure disposition |
|---|---|---|---|
| Q0 | Source integrity | Pinned official source, mapping, scope, prerequisites, approved dossier hash | BLOCKED |
| Q1 | Academic correctness and AI backtest | AI audit report plus claim/source map, verified examples, methods, keys, rubrics, deterministic checks and disposition of findings | FAILED/BLOCKED |
| Q2 | Instructional design | Objective alignment, age fit, sequence, cognitive load, practice/transfer, misconception feedback | FAILED |
| Q3 | Scene/design | Scene plan schema, modality rationale, source links, visual fallback | FAILED |
| Q4 | Provider assets | Real assets from the AI-selected visual toolchain and real Charon audio where required; hashes and durable retrieval | BLOCKED |
| Q5 | Timing/caption | Measured audio duration, valid scene/subtitle/checkpoint alignment | FAILED |
| Q6 | Preview | Preview artifact and reviewer decision tied to manifest hash | BLOCKED |
| Q7 | Rendered media | Full decode, stream/duration, black/frozen/silence/clipping checks, visual inspection | FAILED |
| Q8 | HTML/player | Exact verified YouTube embed, timestamp-aligned instructions/checkpoints, student-safe playback, feedback, save/resume/reset, mobile/accessibility | FAILED |
| Q9 | Security/privacy | Role isolation, no secret/key leakage, safe media/scene handling, scoped storage | FAILED |
| Q10 | Academic approval | Qualified human approval tied to exact source/manifest hash | BLOCKED |
| Q11 | Production approval | Production reviewer approval tied to exact final artifacts/hash | BLOCKED |
| Q12 | App integration | Versioned import, teacher assignment, student access, progress/submission, teacher review | BLOCKED |
| Q13 | Release | Immutable release record, mandatory verified YouTube publication/HTML binding, all gates, rollback/revoke path, owner acceptance | BLOCKED |

Severity policy:
- P0: academic error, wrong answer/key, misleading representation, leaked answer, unsafe access, wrong source; always blocks.
- P1: missing/incorrect required scene, narration, major timing, unreadable key content, broken student interaction; blocks.
- P2: material usability/accessibility/visual/audio issue; blocks until fixed.
- P3: minor cosmetic issue; may be accepted only with documented rationale and reviewer approval.

Missing evidence is BLOCKED, not PASS. AI confidence is not proof. OCR is not proof of mathematical correctness. A green CI is not approval.

---

## 15. Mandatory automated test and backtest matrix

The following test families must be represented in CI or a documented real-service test suite. Positive and negative cases are both required.

| Family | Positive case | Negative/fault case |
|---|---|---|
| Repository/dossier | Complete valid dossier and correct metadata | Missing file, stale source pin, duplicate ID, template counted as chapter |
| Curriculum/session | Correct program, chapter, cycle and session allocation | Wrong grade, Regular/TKA mix, count mismatch, prerequisite inversion |
| Academic content | Correct concept, worked example, key and approved method | Wrong operation, wrong key, invalid shortcut, out-of-scope claim |
| G04 arithmetic | All 64 existing deterministic fixtures pass | Mutated answer/edge case fails with expected diagnostic |
| G04 M09 integration | Eight integrated questions satisfy cross-domain/choice checks | Missing prior-domain relation or invalid choice structure |
| Thematic design | Theme supports objective and learner engagement | Theme distorts facts, creates cognitive overload or promises unsupported outcomes |
| Scene planning | Valid scene schema, objective/source trace and modality rationale | Unsupported renderer, invalid modality, missing claim, unsafe payload |
| AI governance | Prompt/model regression passes on pinned fixtures; independent evaluator checks generated content | Prompt injection, answer leakage, unauthorized scope change or evaluator/generator contamination |
| AI academic audit/refinement | Raw materials and thematic concepts are checked against official sources; actual video/HTML outputs are inspected; accepted diffs rerun all affected downstream tests | Fabricated citations, missed academic error, silent source overwrite, stale PASS after source change or unresolved P0/P1/P2 finding |
| Visual renderer | HTML/SVG/math/3D and declared fallback render correctly | WebGL unavailable, unreadable overlay, broken fallback, unsafe scene input |
| Typography/math | Correct symbols, labels and equations at final size | Clipped text, malformed glyph, OCR mismatch, unreadable mobile content |
| AI-selected visual providers | Selected provider source/render bytes, correct scene mapping and hashes | Missing/stale output, unsupported feature, wrong scene mapping, thumbnail-only evidence or provider fallback without approval |
| Audio | Real Charon WAV, correct duration, playback and hash | Mock provider, invalid WAV, missing speech, clipping, checksum mismatch |
| Subtitle/timing | Cue and scene alignment to measured audio | Overflow, drift, orphan cue, answer leakage |
| FFmpeg | Full valid MP4 with expected streams | Truncated/corrupt file, missing stream, black/frozen frame, unexpected silence |
| HTML/player | Exact verified YouTube embed, timestamp-aligned student instructions/checkpoints, pause, response, feedback, resume, progress and reset | Wrong/missing video, timestamp mismatch, cross-learner reset, wrong origin, missing asset or answer-key leakage |
| API/auth | Role-scoped routes and valid OIDC identity | IDOR, wrong issuer/audience, revoked role, unsigned/forged DB context |
| Database/RLS | Migrations, replay, signed actor context and tenant isolation | Bypass RLS, wrong role, migration conflict |
| Queue/worker | Idempotent enqueue, lease, heartbeat, retry and recovery | Crash, duplicate job, lease expiry, dead-letter loss |
| Storage | Private upload/download and same SHA-256 | Public access, overwrite, checksum mismatch, expired signed URL |
| Approval/release | Separate approvals for exact manifest/artifact hash | Stale approval, same reviewer where prohibited, changed artifact |
| YouTube (mandatory) | OAuth upload, processing/playability verification and verified HTML binding for every lesson | Missing/wrong video, wrong chapter/session, unplayable embed, revoked OAuth, duplicate upload, quota failure, unapproved public status |
| CADAS app | Version-pinned import, teacher assignment and student progress | Draft import, cross-class access, mutated package |
| Operations | Restore, rollback, revocation and alert recovery | Missing backup, unrecoverable artifact, silent failure |

### Existing CI coverage at audit snapshot

Current workflow `.github/workflows/ci.yml` runs:
- chapter dossier validation;
- G04 session-map/source-theme synchronization;
- G04 arithmetic fixtures;
- G04-M09 cross-domain integration;
- G04 session delivery map;
- chapter video-segment/session-plan backtest;
- lockfile clean install and dependency audit;
- TypeScript typecheck, unit/contract tests and lint;
- production build, worker build, player build and API build;
- local YouTube package build;
- G04 HTML build and preview/release-hold backtest;
- verified YouTube link backtest;
- Chromium player and integrated G04 HTML browser smoke;
- API container build;
- isolated renderer container build and synthetic render;
- disposable PostgreSQL migration/RLS/outbox smoke.

CI does not currently prove real selected-provider asset ingestion, real Charon storage/retrieval, persistent DB, live OIDC, durable worker queue consumption, production storage, live YouTube upload, CADAS app import, external academic audit or owner release approval. Add those to their real-service gates; do not fake them in CI.

---

## 16. Chapter production lifecycle and artifact contract

Every chapter follows this lifecycle:

**REGISTERED → SOURCE_AUDIT → ACADEMIC_REVIEW → SOURCE_FROZEN → LEARNING_DESIGN → PRODUCTION → TECHNICAL_QA → ACADEMIC_ACCEPTANCE → PRODUCTION_APPROVAL → RELEASED → MAINTENANCE**

A chapter may be in BLOCKED, FAILED or NEEDS_REVALIDATION at any stage. No stage is skipped.

### 16.1 Required chapter artifacts

Within each chapter's existing dossier:
- source files: references, raw materials, thematic concept;
- machine metadata: chapter JSON;
- production blueprint and session/scene mapping;
- storyboard and narration script;
- visual asset/page export records;
- audio assets and metadata;
- subtitles/timecodes;
- video previews and final MP4;
- student HTML packages;
- teacher companion where required;
- QA reports and backtest evidence;
- approval records;
- immutable release manifest and changelog.

Do not create duplicate source documents or put chapter-specific outputs in a shared unrelated folder.

### 16.2 Provenance fields

Each generated asset/package must record:
- chapter/session/scene IDs;
- source commit and references/raw/theme versions;
- source manifest hash;
- generator/template/renderer version;
- AI provider/model/prompt version where used;
- selected provider/toolchain, project/design/job/scene identity and source asset identity;
- voice provider/model/voice and narration script version;
- asset IDs, MIME type, byte size, duration and SHA-256;
- parent/derived asset relationships;
- QA run IDs, findings and reviewer decisions;
- created time, actor and superseded version.

### 16.3 Dependency invalidation

Changes invalidate only affected descendants, but never preserve stale approval:
- academic source change → affected claims, scenes, script, narration, visual, subtitle, video, HTML, QA and approval;
- thematic/session change → affected learning design, scene map, video/HTML and QA;
- scene-only change → that scene's visual/audio/timing and dependent video/HTML segments;
- narration change → audio, timing, subtitles, video and HTML if embedded audio changes;
- selected provider/source project/render change → mapped scene, video and HTML visual;
- renderer/profile change → affected rendered outputs and technical QA;
- HTML/player change → affected HTML packages and browser/accessibility/security QA;
- metadata/thumbnail-only change → publication metadata/thumbnail checks, not academic source or narration;
- YouTube publication change → distribution record and HTML embed binding; does not mutate source MP4 or academic approval.

The dependency graph must be explicit and testable. A broad "regenerate everything" is not the default.

---

## 17. Definition of complete, production-ready and released

### 17.1 Task PASS

A task is PASS only when:
- every acceptance criterion is met;
- exact commit/artifact is identified;
- required tests pass;
- real-service evidence exists where required;
- blockers/exceptions are resolved or explicitly outside the task's scope;
- roadmap is updated.

### 17.2 G04 end-to-end PASS

G04 is end-to-end PASS only when:
1. all nine dossiers have source verification, AI/deterministic backtest and independent external/qualified academic audit;
2. all academic findings and holds are resolved or explicitly excluded from output;
3. session plan is owner/academic approved and reconciles 48 sessions/36 online HTML packages;
4. all nine production blueprints are rebuilt from approved sources;
5. real assets from the AI-selected visual toolchain are ingested and hash-verified;
6. real Charon WAV assets are generated, listened to and durably stored/retrieved;
7. subtitle and scene timing is verified against actual audio;
8. all required previews are reviewed;
9. final videos pass actual-byte post-render QA;
10. all 36 integrated HTML packages pass browser/mobile/accessibility/security and student-payload tests, with the exact verified YouTube video embedded and student checkpoints/instructions aligned to the video;
11. teacher-only materials are separated;
12. academic and production approvals are distinct and bound to exact hashes;
13. every video-to-HTML checkpoint is timestamp-mapped and the instruction/application path is verified end-to-end;
14. CADAS app import/assignment/student progress/teacher review works for exact released package versions;
15. controlled teacher/student pilot is accepted by owner;
16. release, rollback and revocation have been exercised.

A single chapter's PASS does not make all G04 PASS. All nine chapters and 36 online sessions must satisfy their own criteria.

### 17.3 Production-ready automation

Automation is production-ready only when:
- dedicated persistent DB, OIDC, private storage and durable workers are operational;
- provider integrations use real services and retain immutable assets;
- AI Material/Learning Director and AI academic audit/refinement engine pass cross-subject source-trace, correctness, refinement and modality-selection benchmarks;
- every released lesson has a verified YouTube instructional video automatically embedded in its matching HTML;
- renderer and HTML package use the same approved scene/source contract;
- all QA and approval gates are enforced by the system;
- worker retries/recovery/idempotency and cost controls are exercised;
- security, privacy, restore, rollback and revocation tests pass;
- controlled teacher/student pilot is accepted.

### 17.4 RELEASED

RELEASED is reserved for an immutable package with:
- exact source/asset/manifest hashes;
- all required QA reports;
- separate approvals;
- valid CADAS app import;
- owner release decision;
- accessible, version-pinned delivery;
- rollback/revocation path.

Until then, use DRAFT, CONTROLLED_TEST, PILOT_PENDING_GATES, BLOCKED or APPROVED_FOR_PRODUCTION only within the precise scope authorized.

---

## 18. Current execution board

This board preserves the 2026-12-14 audit snapshot. The authoritative current operational override is Section 22 (2026-12-16); where statuses differ, Section 22 controls until the detailed board is fully reconciled. Detailed task contracts and Section 0.0.2 findings continue to control acceptance.

| Task/area | Current status | Evidence or blocker | Next action |
|---|---|---|---|
| GOV-001 Master execution contract | IN PROGRESS | Refinement baseline is detailed; owner freeze remains pending. | Owner review and freeze checklist only after current baseline/board reconciliation and CI. |
| GOV-002 Repository baseline | IMPLEMENTED | Current main before this edit: `107e129`; implementation audit at `c6b527b0`; CI #1166 5/5 PASS at that implementation commit, not current docs HEAD. | Verify CI for the roadmap reconciliation commit and refresh on later progress updates. |
| GOV-003 Progress discipline | NOT STARTED | Governance rules are defined; enforcement on subsequent implementation tasks not yet evidenced. | Apply task/report contract to the next authorized code task. |
| GOV-004 Current dossier inventory | PASS | 78 registered dossiers; template excluded; repository-wide scope remains CADAS-wide. | Refresh only when registry changes. |
| GOV-005 Canonical workflow/QA alignment | NOT STARTED | VIDEO-FACTORY-QA gate-to-command mapping remains missing (B-16); existing production flow requires exact YouTube-to-HTML verification. | Add concise command mapping and reconcile standard with existing scripts without duplicating policy. |
| GOV-006 Gemini model policy | NOT STARTED | Model matrix/recommendations exist; owner approval and evaluator endpoint decision remain pending. | Obtain explicit owner decision before pinning production model policy. |
| GOV-007 Vercel credential bridge | NOT STARTED | No authorized Video Production runtime key configuration verified; external credential state was not tested by the independent audit. | Obtain explicit authorization and configure secrets only through approved secret handling. |
| GOV-008 AI gateway/prompt architecture | IN PROGRESS | Manual M01 Gemini audit tooling and live run exist; no central durable task gateway/worker E2E verified. | Close M01 audit cycle; do not build broader platform beyond approved G04 need. |
| GOV-009 Official source registry | NOT STARTED | Chapter references exist; cross-subject machine-readable registry not verified. | Defer universal registry; use current chapter references for G04. |
| GOV-010 Renderer decision rubric | NOT STARTED | 2D-default proposal exists; owner approval/benchmark pending. | Use current safe deterministic pilot policy; do not mandate Canva or unnecessary 3D. |
| LD-007–LD-013 AI platform | IN PROGRESS — layered G04 audit pilot | Two-cycle runner, distinct author/evaluator prompts and deterministic pre-cycle backtests are now implemented in PR #4; evaluator model access/live run, source-refinement diff workflow, Learning Creative Director, multi-model gateway, session Project Manifest and cross-subject orchestration remain incomplete. | Run exact-head layered audit; prove evaluator access; then close refinement/third-cycle workflow before expanding beyond G04. |
| G04-000 Pilot preflight | PASS — CI #1166 at implementation baseline | 9 chapters / 48 sessions / 36 online / 12 manual; source hashes emitted; CI #1166 passed 5/5 at `c6b527b0`. This does not prove academic or release gates. | Rerun after source changes; current roadmap commit requires CI verification. |
| G04-001 Session plan approval | BLOCKED | Canonical plan remains a working baseline; qualified independent academic and owner approval are absent. | Obtain authorized reviewer and hash-bound approval. |
| G04-002 Source verification | IN PROGRESS | M01 official excerpts exist; claim-level traceability/review still needs revised-hash re-audit; M02–M09 claim-level dispositions incomplete (B-03). | Complete M01 first, then proceed chapter by chapter in owner-approved order. |
| G04-003 AI backtest + external academic audit | IN PROGRESS — M01 HOLD | Three academic source corrections are implemented in PR #4; layered runner now performs two model audits and two deterministic backtest passes. Exact-head CI, live evaluator model access, third-cycle closure after any accepted correction, formal external audit and qualified human approval remain open. | Run all backtests/CI and two-cycle AI audit on exact final hashes; resolve remaining findings and obtain independent reviewer decision. |
| G04-004 Production blueprint rebuild | BLOCKED | Existing packages carry HOLD/superseded warnings; approval/source gates not closed. | Rebuild only after M01 source and academic gates pass. |
| G04-005 Source manifest freeze | NOT STARTED | Depends on G04-001–004. | Freeze exact approved source/session hashes after closure. |
| RUN-001 Persistent DB | BLOCKED | No authorized persistent target/provisioning verified (B-09). | Confirm target and obtain explicit owner authorization. |
| RUN-002 OIDC | BLOCKED | Code exists; live identity-provider configuration/E2E not verified. | Configure only after runtime target authorization. |
| RUN-003 Object storage | PARTIAL — adapter + CI E2E | S3-compatible SigV4 adapter, SHA-pinned source retrieval, streamed artifact upload and output read-back are tested against disposable S3 storage; no production bucket versioning/Object Lock, retention or restore evidence. | Provision and verify production storage only after explicit owner authorization. |
| RUN-004 Worker/outbox | PARTIAL — worker consumer source/CI verified | CI #1233 proves direct PostgreSQL queue consumption, signed lease, pre-render validation hash gate, S3 source/output, FFmpeg, post-render audit, artifact registration/idempotency and expired-lease recovery. Outbox downstream publisher, operator controls and persistent runtime are not verified. | Keep API enqueue disabled until persistent DB/storage/worker configuration and operational controls are approved. |
| RUN-005 Production deployment | PARTIAL — Vercel compute DEPLOYMENT_VERIFIED | Commit `34942dd`; production deployment READY; live frontend/API endpoints verified; worker daemon remains at 0; production env inventory empty; CI #1238 PASS (API smoke job only built image). | Add executable API health/auth smoke and Vercel config guard; owner-gated persistent DB/OIDC/storage/worker and observability remain open. |
| PROV-001 Visual provider ingestion | IMPLEMENTED — metadata stage only | Canva adapter normalizes metadata/thumbnails; it is optional and does not prove provider-neutral source/asset ingestion. | Implement only the selected provider/asset ingestion needed by the approved M01 scene plan. |
| PROV-002 Charon audio | IMPLEMENTED — no accepted real asset | TTS client and WAV/checksum/FFprobe validation exist; no real G04 Charon WAV or durable retrieval verified (B-02). | Generate and inspect real audio after M01 academic approval and credential authorization. |
| PROV-003 Subtitle/timing | NOT STARTED | No real approved audio timeline/caption synchronization evidence. | Implement after real narration exists. |
| PROV-004 Asset provenance | NOT STARTED | Provenance contract exists; no complete real-asset evidence chain. | Add provenance for actual pilot assets. |
| LD-001 Content compiler | IMPLEMENTED — G04-specific | Student HTML builder works for G04 draft packages; reusable subject-neutral compiler not verified. | Generalize only when second subject/program is onboarded. |
| LD-002 Scene schema/capability registry | NOT STARTED | No complete reusable scene contract verified. | Define only the minimum contract required by the pilot. |
| LD-003 AI Material/Learning Director | NOT STARTED | No subject-agnostic planner E2E verified. | Defer broad implementation until pilot workflow proves the required contract. |
| LD-004 AI-selected media/HTML toolchain | IMPLEMENTED — pilot pieces only | FFmpeg renderer and G04-M01 animated HTML exist; no full AI-selected scene toolchain E2E. | Integrate per-scene tool choice only as required by approved M01 design. |
| LD-005 Cross-subject learning benchmark | NOT STARTED | No cross-subject benchmark evidence. | Defer until another subject adapter is actually onboarded. |
| LD-006 AI academic source audit/refinement | IN PROGRESS — layered G04 CLI pilot | Two-cycle author/adversarial runner and deterministic pre-cycle backtests exist; AI-proposed diffs, authorized source apply, third-cycle closure, benchmark harness and cross-subject adapter orchestration are not verified. | Validate M01 two-cycle report, apply reviewed corrections as new hashes, run targeted closure and full regression. |
| MEDIA-001 Pre-render readiness | NOT STARTED | No approved scene assets, narration or real render manifest; B-02. | Begin after M01 academic/source approval and asset prerequisites. |
| MEDIA-002 Preview render and review | NOT STARTED | No G04 preview render evidenced. | Render from approved manifest and inspect actual scenes/audio. |
| MEDIA-003 Final video render | IMPLEMENTED — synthetic smoke only | FFmpeg worker and synthetic container smoke pass; no real G04 MP4 or accepted final media. | Run real render after scene manifest/audio/assets and RLS/worker lifecycle gates pass. |
| MEDIA-004 Integrated student HTML | IMPLEMENTED — draft only | Nine draft HTML packages generated and Chromium-tested; literal Markdown emphasis rendering issue B-22; real video binding/playback not verified. | Fix B-22; bind exact verified YouTube video record and test actual integrated lesson. |
| MEDIA-005 Teacher companion | NOT STARTED | Teacher/student source separation exists, but final teacher package not generated/approved. | Produce only with approved student session package; keep keys out of student assets. |
| MEDIA-006 Full G04 batch QA | NOT STARTED | No final media batch; draft HTML checks do not meet release gate. | Run after all required chapter/session assets exist. |
| REL-001 Reviewer workflow | IMPLEMENTED — API foundation only | Approval routes exist; complete reviewer UI and valid independent approvals are absent. | Complete role-scoped review workflow after exact evidence manifests are available. |
| REL-002 CADAS app import | NOT STARTED | Package contract documented; no import/assignment/progress E2E verified. | Implement after approved package contract and runtime are ready. |
| REL-003 Mandatory YouTube publication | IN PROGRESS — code, no live proof | OAuth/resumable upload and processing-verification code exists; real authorized-channel upload, durable publication record and automatic HTML binding remain unverified. | Perform one authorized unlisted M01 upload and exact HTML binding only after owner authorization. |
| REL-004 Teacher/student pilot | NOT STARTED | No approved release package or real pilot evidence. | Run after REL-002 and owner pilot authorization. |
| REL-005 Release/rollback | NOT STARTED | API foundations exist; immutable release/rollback/revocation E2E not verified. | Implement and drill after approval/runtime prerequisites. |
| EXP-001–004 Cross-subject rollout | NOT STARTED | G04 pilot not passed; broader dossiers are source-mapped skeletons or require audit. | Keep CADAS-wide architecture; defer bulk rollout until G04 pilot gate passes. |
| OPS-001 Operations monitoring | NOT STARTED | No production runtime/monitoring E2E verified. | Implement only with authorized runtime. |
| OPS-002 Cost governance | NOT STARTED | Cost policy exists; measured runtime usage/cost evidence absent. | Measure after real pilot execution. |
| OPS-003 Privacy and access policy | IMPLEMENTED — policy/code partial | Owner-accepted public-repository exposure is documented; student HTML separation is tested; release-route IDOR finding B-12 remains open. | Fix B-12 and retain output privacy gates. |
| OPS-004 Backup/recovery | NOT STARTED | No durable production storage or restore drill verified. | Implement after runtime/storage authorization. |
| B-04 Control-plane lifecycle | VERIFIED — CI #1212 PASS 5/5 | Migration 0008 provides signed worker identity, isolated BYPASSRLS function owner, NOBYPASSRLS worker role, lease-bound artifact INSERT, authenticated queue functions and lifecycle transitions. Disposable PostgreSQL test proves signed claim, retry/reclaim, artifact insertion under active lease and successful lifecycle completion. | Keep migration 0008 unapplied to persistent DB until explicitly authorized; verify live worker separately. |
| B-06 Lockfile reproducibility | VERIFIED — CI #1182 PASS | Complete 150,236-character lockfile committed as `4bdcea9`; CI #1182 passed 5/5 using committed-lockfile `npm ci` only. | Retain as required CI gate. |
| B-12 Release read authorization | VERIFIED — CI #1179 PASS | `GET /api/releases/:id` resolves project and checks membership/role; cross-project negative regression test; CI #1179 passed 5/5 at `ab9600a`. | Retain negative cross-project test in future changes. |
| B-16 Video QA command map | VERIFIED — CI #1179 PASS | `production/standards/VIDEO-FACTORY-QA.md` maps gates to existing scripts and CI jobs (commit `5a15899`); CI #1179 passed 5/5. | Keep mapping synchronized when scripts change. |
| B-20 YouTube backtest isolation | NOT STARTED — P2 | Backtest mutates repository fixtures then restores them. | Move fixture writes to temporary working copy. |
| B-21 Shared session parser | NOT STARTED — P2 | Parser duplicated across four scripts; historical drift caused CI failures. | Extract shared parser with regression fixtures in a scoped maintenance change. |
| B-22 Student HTML emphasis rendering | NOT STARTED — P3 | Literal Markdown asterisks visible around “Codebreaker” in M01 draft HTML. | Normalize emphasis and add browser/content regression. |
| B-23 M06 table structure | NOT STARTED — P3 | M06 Q08 table row has an extra cell. | Correct row and validate table column counts. |
| B-24 M03 label consistency | NOT STARTED — P3 | Two shortcut-status labels appear in one file. | Harmonize without changing academic scope. |
| B-27 CI action/version maintenance | NOT STARTED — P3 | Mutable action tags and Node-version mismatch identified. | Pin SHAs/align Node in a separately tested change. |
| B-28 M05 duplicate sentence | NOT STARTED — P3 | Duplicate sentence in M05 domain note. | Correct during scoped M05 review. |
| B-29 Generated HTML path contract | NOT STARTED — P3 | Contract paths describe generated outputs not committed source artifacts. | Clarify generation/CI/release artifact lifecycle. |

---

---

## 19. Immediate next execution order — audit-informed G04 fast track

The independent audit confirms that the shortest safe path is **M01 academic closure followed by one real M01 production session**. Batch 1 technical preparation is now verified on PR #4 (see Section 22), but academic/media gates remain open. Do not start M02 before M01 is approved. The order below is superseded in its immediate M01 steps by Section 22; the remaining G04-wide sequence and stop conditions still apply.

| Order | Task/batch | Required result | Dependencies / what remains deferred |
|---|---|---|---|
| 1 | Batch 0 — roadmap/documentation reconciliation | Correct current baseline, one G04-000 row, accurate per-task statuses, 81-fixture count, current CI evidence, and audit findings recorded. Refresh remaining stale references (B-11, B-15, B-16). | Blocker register, operations handoff and arithmetic-count document have already been partly reconciled in commits `c3ad5c2`, `8199815`, `107e129`. No parallel roadmap. |
| 2 | B-06 lockfile + B-04 RLS/lifecycle regression | Make clean-clone `npm ci` reproducible; add forward-only RLS correction and NOBYPASSRLS worker insertion/lifecycle regression; add CI gates. | In-repo work; do not edit historical migration 0006 in place if it may already be applied. Do not perform production migration. |
| 3 | G04-001 / G04-002 / G04-003 — M01 academic closure | Verify M01 claim/source traceability on current hashes, disposition AUD-001–006, decide rounding convention with reviewer, measure workload or record an explicit owner-approved disposition, obtain qualified independent academic review and fresh owner approval bound to hashes. | Requires owner appointment/authorization of qualified reviewer. M02 remains blocked. M03/M04/M06/M07/M09 concerns remain scoped to their chapters and must not be silently waived. |
| 4 | G04-004 / G04-005 — M01 blueprint and source freeze | Rebuild the M01 production blueprint from approved sources; freeze exact source/session hashes and manifest. | Only after M01 academic/source gates pass. Do not rebuild all nine packages prematurely. |
| 5 | Minimum runtime readiness — RUN-001–004, B-12, B-19 | After explicit authorization, verify runtime DB/identity, durable object storage, project-scoped release reads, worker queue consumer, artifact INSERT policy and lifecycle transitions. | Do not provision Neon/Vercel or deploy production without explicit target and authorization. Keep queue enqueue disabled until a consumer is live. |
| 6 | One real M01 session — PROV-001/002/003/004 + MEDIA-001–003 | Generate approved narration and real Charon WAV; select appropriate visual toolchain per scene; render real preview/final MP4; inspect full audio/video; record hashes and provenance. | Requires approved source, authorized provider credentials and durable storage. Canva remains optional. |
| 7 | One real M01 video→YouTube→HTML E2E — REL-003 + MEDIA-004 | Upload the exact approved MP4 to the authorized channel (unlisted by default unless owner decides otherwise), verify processing/playability, store publication record, automatically bind exact video ID to HTML, and test timestamped student flow in Chromium. | Requires explicit channel/publication authorization. No manual URL insertion or synthetic publication fixtures as production evidence. |
| 8 | Repeat M01 package and then M02–M09 sequentially | Complete required M01 online sessions and QA; after M01 approval and owner sequencing gate, process each later chapter with source audit, academic approval, production and QA. | Do not bulk-generate or release unapproved chapters. |
| 9 | Full G04 validation and controlled release | Verify all required online sessions, teacher companion separation, independent academic/production approvals, CADAS handoff, pilot, immutable release manifest, rollback and revocation. | RELEASED only after all mandatory gates and explicit owner release approval. |

### Parallel work permitted

- Batch 0 documentation corrections and B-06/B-04 code/test corrections may proceed in parallel with M01 academic source review because they do not change M01 academic meaning.
- Read-only source inventory for other chapters may proceed, but no M02 production or media generation may begin before M01 is approved.
- B-07/B-13/B-26 general refactors and cross-subject generalization are deferred unless a verified dependency blocks the M01 pilot.

### Mandatory stop conditions

- If a fix requires production DB migration, persistent service provisioning, deployment, credential changes or public publication, stop until explicit authorization is recorded.
- If academic evidence is ambiguous, retain HOLD and request qualified review; do not infer approval from internal tests.
- If a task's acceptance criteria fail, record the failure and fix it before dependent work proceeds.
- Do not weaken tests, remove safeguards or change acceptance criteria to obtain PASS.

---
---

## 20. Roadmap freeze checklist

The roadmap may be marked **FROZEN — BASELINE 1.0** only when all checks below pass, including the consistency review of the CADAS-wide scope, mandatory YouTube flow, AI-selected authoring/rendering tools and AI academic backtest/refinement loop.

| Check | Required evidence | Status |
|---|---|---|
| CADAS-wide scope and execution authority are explicit | Section 0, product objective and supporting-source hierarchy reviewed | PASS — owner freeze approval still pending |
| Canonical workflow/QA conflict is explicitly bounded | GOV-005 task, affected production gates and owner-controlled change | PASS — production remains blocked until GOV-005 is completed and approved |
| Status vocabulary is unambiguous | Section 0.3 | PASS |
| Developer task/report contract is explicit | Section 0.4–0.5 | PASS |
| Change control is explicit | Section 0.6 | PASS |
| Repository baseline is current and reconciled | Section 2 with commit/CI evidence | PASS at audit snapshot |
| Chapter inventory count is correct | Registry 78 + template excluded | PASS |
| G04 source and production status is accurate | Section 2.4 and G04 task ledger | PASS at audit snapshot |
| Existing code is not re-planned as new work | Section 2.2 implementation inventory | PASS at audit snapshot |
| All phases have task IDs and exit gates | Sections 5–13 | PASS |
| Dependencies and parallelism are explicit | Section 4 | PASS |
| Acceptance criteria are testable | Sections 5–17 | PASS |
| Quality and test matrices cover academic AI backtesting, provider-neutral tool selection, mandatory YouTube and integrated HTML | Sections 14–15 | PASS — reviewed in refinement audit |
| Gemini model/API surface, Vercel credential bridge, prompt/API architecture, official source registry and 2D/3D decision policy are explicit | GOV-006–010, LD-007–013 and AI platform research ADR | PENDING OWNER REVIEW |
| Release definition is explicit | Sections 11 and 17 | PASS |
| Current task board matches task definitions | Section 18 reconciled against all task IDs, dependencies and phase order | PASS — final commit CI remains a per-commit execution gate |
| Owner accepts priorities, scope and constraints | Explicit owner approval | PENDING OWNER REVIEW |

A freeze decision must record:
- baseline version;
- roadmap commit SHA;
- approval identity and date;
- accepted exceptions;
- change-control approver;
- next task authorized.

Until the owner completes the final row, this document is a refinement candidate, not a frozen contract.

---

## 21. Change log

| Version | Date | Change | Approval |
|---|---|---|---|
| 0.1 | 2026-12-13 | Initial audit-derived roadmap | Historical |
| 0.2 | 2026-12-13 | Added AI Learning Director, hybrid 2D/3D visual system, asset provenance, model governance and runtime safeguards | Historical |
| 1.0 candidate | 2026-12-13 | CADAS-wide generator scope; mandatory YouTube-to-HTML instruction flow; AI-selected visual/video/HTML toolchains; AI academic source audit/refinement; cross-subject rollout; provider-neutral asset contracts; task IDs, test gates and change control | Pending owner review |

**Final rule:** no developer or AI agent may substitute personal interpretation for this roadmap. If a requirement is unclear, stop, identify the exact ambiguity and request a decision. Do not invent work.

| 1.0 candidate — checkable execution plan | 2026-12-14 | Added sequential P0–P8 and PF checkable plan with detailed sub-phase steps, exit gates, checkbox semantics and mandatory same-change-set roadmap maintenance for every fix/revision/audit finding/decision | Pending owner review |
| 1.0 candidate — AI platform research | 2026-12-14 | Added Gemini model matrix, Vercel credential bridge findings, AI gateway/prompt architecture, task-specific refinement/backtest suites, official source registry policy and 2D/3D renderer decision rubric; added GOV-006–010 and LD-007–013 checkable tasks | Pending owner review |
| 1.0 candidate — G04-first execution reprioritization | 2026-12-14 | Added a G04 pilot fast track and replaced the broad governance-first immediate queue with the minimum ordered path to real automated G04 generation, YouTube verification and exact HTML binding; explicitly deferred cross-subject platform expansion until the G04 automation-ready gate | Pending owner review |
| 1.0 candidate — G04 preflight implementation | 2026-12-14 | Added `g04:preflight` to reconcile all nine chapter metadata/session maps, 48-session allocation, teacher/student delivery-map separation and exact source hashes; CI now retains the machine-readable preflight evidence. Owner approval and page-level academic verification remain separate and pending | CI verification pending |
| 1.0 candidate — G04 source and YouTube verification hardening | 2026-12-14 | Added direct page-level source evidence for G04-M01; hardened YouTube publication to wait for completed processing, verify channel and duration, record immutable MP4 hash, and reject unprocessed publication records during HTML composition; added regression tests | CI PASS #1087; live YouTube/student playback E2E pending |
| 1.0 candidate — G04 Gemini audit tooling | 2026-12-14 | Added a server-side Gemini JSON client, G04 source-audit prompt v1 and CLI report runner with source/prompt hashes, usage metadata and fail-closed HOLD when official page content is not supplied; no key was configured and no live AI audit was run | CI PASS #1087; credential and live audit pending |
| 1.0 candidate — G04 student-key security gate | 2026-12-14 | Recorded public-repository teacher-answer-key exposure as an owner-accepted operational risk, not a student-release blocker. Student HTML must still exclude teacher-only keys; repository visibility and key relocation remain owner-controlled and unchanged | CI PASS #1087; owner decision required |
| 1.0 candidate — G04 manual AI audit runner | 2026-12-14 | Added a main-branch-only GitHub Actions workflow_dispatch entry point for chapter-by-chapter Gemini source audits; requires one repository secret, pins the model ID, stores the report as a 30-day artifact and does not modify canonical source files | Workflow PASS run 49221141766; live M01 report retained as artifact 16721441310 |
| 1.0 candidate — first live M01 Gemini audit and disposition | 2026-12-14 | Live Gemini report HOLD findings AUD-001–006 recorded; corrected Cara Cepat metadata and deprecated legacy session labels; added five deterministic M01 edge-case fixtures. First CI caught a missing source-evidence literal in the rounding fixture; fixed in 62b637e. Source-page evidence, human review, learner workload and security release gate remain open | Gemini workflow PASS 49221141766; CI 49222541576 FAILED then corrected; CI 49222615644 pending |
| 1.0 candidate — M01 official source evidence and CI repair | 2026-12-14 | Added short inspected excerpts from the official 2022 Grade 4 textbook and 2025 Fase B mathematics guide to the M01 source dossier so the next Gemini audit can evaluate source content rather than page pointers only. Fixed a CI regression fixture evidence-string mismatch after run 49222541576 failed. | Source evidence commit 267be9c; latest roadmap/source commit eeafe1e; CI #1104 / run 49222787450 SUCCESS (5/5 jobs); M01 Gemini re-audit pending |

| 1.0 candidate — M01 CI gate confirmation and next audit handoff | 2026-12-14 | Confirmed CI run 49222787450 (#1104) completed SUCCESS at commit eeafe1e717a50387c3fc085c4a4b2edf70a2e2; all five jobs passed: verify, renderer-container-smoke, database-migration-smoke, api-container-smoke and player-browser-smoke. Updated G04-002/G04-003 execution rows: next gate is a fresh manual Gemini audit of G04-M01 against the updated references.md; do not advance to M02 until M01 findings are dispositioned. | CI PASS; M01 academic re-audit awaiting owner dispatch |
| 1.0 candidate — independent full audit reconciliation | 2026-12-14 | Reconciled the 2026-12-14 independent full audit (audited implementation c6b527b0) into Sections 0.0.2, 2, 18 and 19; refreshed main baseline to 107e129; corrected 81 arithmetic fixtures across 8 arithmetic-relevant chapters; removed duplicate G04-000 row; split media/operations status by actual task; recorded verified P0–P3 findings including lockfile, artifacts INSERT RLS/lifecycle, worker queue, release authorization and student HTML defects. No code/runtime fixes are claimed by this roadmap change. | Pending CI for this roadmap commit; owner/academic gates remain open |
| 1.0 candidate — owner risk decision and CI #1114 | 2026-12-14 | Owner explicitly accepted public-repository teacher-key exposure as a low-probability risk for an ordinary SD/SMP learning product, not a release blocker. Reclassified repository visibility remediation from hard gate to accepted risk; retained mandatory structural separation of teacher-only keys from student HTML. CI #1114 / run 49235247155 completed SUCCESS, 5/5 jobs PASS (verify, player-browser-smoke, renderer-container-smoke, api-container-smoke, database-migration-smoke). | Owner decision recorded; CI PASS |


## 0.0.3 — Direct G04-M01 Batch 1 audit and pronunciation correction, 2026-12-16

**Scope:** direct inspection of PR #4 (g04-m01-batch1-production-prep) against the current G04-M01 raw materials, thematic concept, canonical delivery map, Production Workflow and Video Factory QA.

- **Initial finding:** the uploaded Revisi 2 QA report was not yet reflected in the repository when inspected. PR #4 still contained the older QA report and narration files. PR head at the start of this audit was 2f7db290ab772acde1a98bdfbdf467379016a9f8; earlier successful CI run #1449 / 49565955707 was attached to that older head and is not evidence for subsequent edits.
- **Academic source boundary:** raw-materials.md is still DRAFT AKADEMIK TERSTRUKTUR — belum academic lock; chapter.json still records academic review PENDING, external audit NOT_RUN, and owner approval INVALIDATED. No production-prep output can override these sources.
- **P0 correction applied:** O1/O2/O3 narration and matching TTS text were corrected so whole numbers are spoken by Indonesian place-value names rather than by saying “titik”. Digit-by-digit sequences remain digit-by-digit where the learner is being asked to identify digits. A second direct scan found and corrected one remaining O3 occurrence (“tiga titik sembilan lima nol”).
- **TTS synchronization evidence:** current script blockquotes and TTS files were compared directly. O1: 826 words, synchronized, 0 occurrences of “titik”; O2: 682 words, synchronized, 0 occurrences; O3: 825 words, synchronized, 0 occurrences. These are text checks, not measured audio-duration evidence.
- **Validator strengthened:** scripts/backtest-g04-m01-narration.mjs now contains 21 negative pronunciation examples, 24 positive self-tests, and a narration/TTS guard against “titik” as the reading of whole numbers. Required narration phrases were updated to the correct number names. The validator has not yet been executed on the updated checkout; do not mark it PASS until CI or a reproducible local run proves it.
- **Manifest integrity:** SHA-256 and byte counts for revised narration and TTS files were refreshed in the three session manifests. Their deterministic-backtest result is explicitly marked pending revalidation.
- **QA report:** production/chapters/mathematics/sd/g04-m01/qa/BATCH1-PRODUCTION-QA-REPORT.md was rewritten to report only verified text checks and to keep CI, audio, render, academic and owner gates open.
- **Current verification boundary:** at the time of this roadmap update, no workflow run was returned for the latest corrected commit. The combined commit status reported a Vercel failure caused by a build-rate-limit response; that is not a substitute for the required GitHub CI suite. Earlier CI #1449 passed only on the pre-correction head.
- **Production gates remain OPEN:** Charon audio, measured duration, subtitle timing, Canva deck/export verification, final MP4 and post-render QA, independent academic review, renewed owner approval bound to exact hashes, and workload validation. No public YouTube upload was made.
- **Sequencing:** M02–M09 remain blocked until M01's required academic and production gates are closed. Do not claim G04 final completion from text-level checks or CI alone.
- **Governance:** PR #4 remains open and unmerged. Preserve required approving review and branch protections. The repository roadmap still states the main-branch policy; reconcile this feature-branch workflow with that policy before merge rather than silently changing governance.

**Commit trail for this audit:** narration corrections and regenerated TTS; validator pronunciation tests; three refreshed session manifests; revised QA report. Latest commit before this roadmap update: f1c68cc9f2c01c8bcad6c3c2b632b4469b4c41bc.


### 0.0.3.1 — Additional P1 academic scope finding

The direct source comparison found a boundary inconsistency that blocks academic closure: raw-materials.md says “bilangan cacah sampai 10.000”, while the current O1 narration and thematic model teach four place-value positions (ribuan, ratusan, puluhan, satuan) and describe the range as “kode empat digit sampai sepuluh ribu”. The value 10.000 requires a fifth position (puluh ribuan). Do not silently fix this in production output. The academic owner/reviewer must decide whether M01 includes 10.000 (then add the fifth place value consistently to raw materials, thematic concept, narration, slides, HTML, and validators) or the intended upper bound is 9.999 (then revise the canonical scope and all dependent sources). Until that decision is recorded, M01 remains academically HOLD and M02–M09 remain sequenced behind M01 closure. The QA report records this as P1.


### 0.0.3.2 — Narration validator integrated into CI; missing O1 slide plan recovered

- Added `node scripts/backtest-g04-m01-narration.mjs` as a required step in `.github/workflows/ci.yml`, before the broader G04 backtests.
- CI #1466 (run `49597964915`) proved the value of the new gate: it failed closed because the O1 `slide-plan-canva.md` referenced by the validator was absent from the branch. This is a real repository omission, not an academic failure.
- Restored the O1 Canva-ready slide plan from the supplied Batch 1 production package to `production/chapters/mathematics/sd/g04-m01/outputs/sessions/M01-C1-O1/slide-plan-canva.md`.
- Recorded the CI finding and recovery in the G04-M01 Batch 1 QA report. A new CI run for the post-recovery head is still required; do not reuse the earlier #1464 PASS as evidence for the corrected workflow.
- The current academic blocker remains: canonical title/scope says “sampai 10.000”, while the instructional model only defines four place-value positions. Resolve explicitly in source materials, thematic concept, O1 narration/slides/HTML, and validators before academic approval. Do not quietly narrow to 9.999 or claim 10.000 is taught.
- Production blockers remain: actual Charon audio, measured audio and subtitle timing, final MP4/post-render QA, verified Canva deck or approved deterministic slide render, workload validation, independent academic review, external audit, and renewed owner approval tied to current hashes.


### 0.0.3.4 — CI evidence boundary and manifest refresh, 2026-12-16

- Confirmed CI #1469 / run `49598325848` SUCCESS with 5/5 jobs on commit `2ed2ef6de6c377af51d71337a2577b06f7614284`; this is post-slide-plan recovery but pre-inclusive-10.000 alignment.
- Updated all three session manifests with the current raw-materials and thematic-concept SHA-256 values. O1 narration, TTS, storyboard and slide-plan hashes/byte counts were refreshed. O1 TTS was regenerated from narration blockquotes and exact synchronization was checked.
- Validator now requires `10.000`, “sepuluh ribu”, and “puluh ribuan” in O1 and rejects the obsolete phrase “kode empat digit sampai sepuluh ribu”.
- Current PR head is newer than CI #1469; no fresh run is returned yet. Do not mark the new changes PASS until CI runs on the exact current head.
- Still required: rebuild generated student HTML from current sources, run HTML/player/browser and full backtests, create/verify Canva slide deck or deterministic render, generate real Charon WAV in the secure Voice Studio environment, measure duration and caption timing, render MP4, perform post-render media QA, obtain independent academic/external audit and workload evidence, then bind approval to final hashes. No public YouTube upload or release authorization is implied.


### 0.0.3.5 — CI #1475 failures corrected; current-head rerun required

- CI #1475 / run `49653629480` ran on commit `c407a5aea24cace97e95e04d25199da42a231136`; it failed in `verify` and `player-browser-smoke`.
- `verify` failure was a false positive: the legacy four-digit phrase appeared only in the QA note, while validator scanned the entire Markdown. Guard now scans only spoken narration blockquotes (`7cc8cd0`).
- Browser failure resulted from the intentional five-position scanner: the hundreds index shifted from 1 to 2 and the old smoke still expected four racks. Browser smoke now checks the correct hundreds index, all five racks, and actual selection of 10.000 (`afce8d9`).
- HTML preview test string was aligned to the generated decomposition representation (`92a3494`).
- These fixes are on the current PR branch, but no workflow result has yet been returned for the exact latest head. Fresh CI is mandatory before calling technical backtest PASS.


### 0.0.3.6 — YouTube provenance repair, AI audit branch access, latest CI blockers

- Added G04-M01 to the reusable thematic chapter registry; fixed null provenance fields for all O1/O2/O3 YouTube package reports and added chapter-provenance/theme-reference files. Added a test that generates a G04-M01 package and asserts chapter source provenance and session-specific title behavior.
- O1 YouTube metadata now explicitly explains the inclusive endpoint: four lower place positions through 9.999, and a fifth puluh-ribuan position for 10.000. O2/O3 retain their session-specific four-place examples. YouTube packages remain prepared/private-review only; no upload has occurred.
- CI #1483 / `49654612678` failed on an older head due to (a) a missing comma in the new chapter registry entry and (b) a stale four-place browser expectation for 7.003. Both corrected: `c07b24a` and `9c97f23`.
- AI source audit workflow now permits dispatch from the M01 review branch and checks out `github.ref`, avoiding the previous main-only gate. Dispatch still requires `GEMINI_API_KEY` in repository secrets.
- Latest PR head at this update: `bccf7bc7279335ffac7de69ac5a07165d54ca506`. No CI run for this exact head is available. Fresh CI must be manually dispatched if GitHub does not auto-start it; do not merge until all jobs pass.
- Still blocked from final media: no Charon audio has been generated or duration-measured; no subtitle timing evidence or final MP4/post-render QA exists. Secure Voice Studio connection requires `CADAS_AUDIO_BASE_URL` and `CADAS_AUDIO_TOKEN` in the execution environment (token must match the Voice Studio automation token; never paste it into chat). External Gemini audit requires owner-authorized `GEMINI_API_KEY`; human academic/owner approval remains pending.


### 0.0.3.7 — CI #1490 and Gemini audit 503 recovery

- CI #1490 failed one test only: a G04-M01 title assertion was placed in the G07-M04 dossier test and read metadata from the wrong output directory. Moved the assertion into the dedicated M01 package test; it now asserts the exact session title `Kode yang Salah Rak`. All other CI jobs in #1490 passed, including browser, migration/API/renderer smoke, deterministic G04 backtests, typecheck and npm audit. This does not substitute for rerunning the corrected head.
- Gemini audit run #4 reached Gemini with the configured secret but the provider returned HTTP 503 `UNAVAILABLE`. This is a transient service failure, not an audit finding. Gemini client now retries only 503 up to two retries with 1s/2s backoff; 429/quota errors remain non-retried. Added a regression test for this behavior.
- AI audit workflow now uses Node 22, matching package engine `>=22.12 <23` (previously it ran Node 24 and emitted EBADENGINE warnings).
- Current branch must be re-run through CI and Gemini audit; inspect the actual audit report after successful generation. No merge, render, audio generation, or YouTube publication authorized by this recovery.

---

## 22. Current execution update — 2026-12-16

**Authority:** this section is the current operational status and supersedes stale 2026-12-14 snapshot claims in Sections 18–19 where they conflict. It does not change academic approval, release criteria, or the single-main-branch governance rule.

### 22.1 Repository and verification baseline

- `main` is at `a1ac37b6e8ea533c31cc36d11a5b359c085edefb`; CI #1256 / run `49438686593` is SUCCESS, 5/5 jobs PASS.
- G04-M01 Batch 1 changes are in existing PR #4, branch `g04-m01-batch1-production-prep`; Source/content commit `b36222cc` passed CI #1520 (5/5); refreshed manifests commit `9c7b45cb` passed CI #1521 (5/5); QA/roadmap evidence commit `53426b6` passed CI #1522 (5/5); final roadmap cleanup commit `3456d67272bee3e446b60c9f0bca9a5d00855e80` passed CI #1523 (5/5) and is the current PR head. Earlier documentation commits #1510–#1515 completed 5/5. Intermediate failures #1516–#1519 were caused by the O1 guided-prompt assertion being added before the exact student-facing sentence/punctuation was present; the final source text and test now match. PR #4 remains OPEN and unmerged; GitHub is recalculating mergeability, no approving review is recorded, and branch protection requires one approving review. Do not bypass branch protection or claim these changes are already in main. Do not create additional branches.
- CI #1509 / run `49717397448` ran on the production-prep/code-content head `1661458d2e6d77c9bc954c0d7b18aefc01d0c0f1` and completed SUCCESS, 5/5 jobs PASS: verify, player-browser-smoke, renderer-container-smoke, API-container-smoke and database-migration-smoke. The verify job includes the M01 narration validator, G04 backtests, HTML preview and YouTube-HTML checks, typecheck, tests, lint and production build. CI #1510 and #1511 also passed 5/5 on the two subsequent documentation commits. CI #1520 and #1521 now pass all five jobs on the source and refreshed-manifest commits. The exact current branch head is `3456d67272bee3e446b60c9f0bca9a5d00855e80`; CI #1523 passed all five jobs. These are technical checks for PR content only, not for main or academic/media approval. These are technical checks for PR content only, not for main or academic/media approval.

### 22.2 G04-M01 Batch 1 — technical preparation

- Scope remains one canonical cycle: O1/O2/O3 online plus one manual clinic; the manual clinic remains in the canonical delivery map and is not duplicated.
- O1/O2/O3 narration and TTS text were corrected for Indonesian whole-number pronunciation. Digit-by-digit speech remains only where digits themselves are being identified. The owner-confirmed inclusive upper bound is retained: 0–9.999 uses up to four place positions; exactly 10.000 uses a fifth position, puluh ribuan.
- Raw materials, thematic concept, O1 narration/slide plan/storyboard, HTML interaction and deterministic checks represent 10.000 explicitly. The O1 guided HTML task was corrected from the duplicated video example 7.003 to the new item 6.004; the narration validator now explicitly forbids 6.004 in spoken narration, and the HTML preview test requires the exact student prompt. The item-bank answer is `enam ribu empat`; the two zeroes preserve the hundreds/tens positions. This resolves Gemini source-audit finding AUD-001. Three session manifests were re-pinned to the updated raw/theme hashes and source commit `b36222cc`. CI #1520 (source) and #1521 (manifests) both passed 5/5. YouTube package unit tests PASS 10/10; thumbnail visual QA PASS 3/3.
- **Word-count reconciliation CLOSED:** direct re-count using the validator's whitespace tokenization gives O1 895, O2 682, O3 824 words. Each TTS file exactly matches the joined narration-script blockquotes after normalization. QA report Section 2 and its Charon handoff note were corrected in commit `174719e`; this is a documentation correction, not a change to narration content.
- The Batch 1 result is **TECHNICAL PREPARED / NOT RELEASE-READY**. It contains narration, TTS text, storyboard, Canva slide plans, YouTube metadata/thumbnail packages and manifests. It does not contain accepted final audio/video media.

### 22.3 Academic and production gates — still HOLD

- `chapter.json` still records `productionStatus=HOLD_ACADEMIC_BACKTEST_AND_EXTERNAL_AUDIT`, `academicReview.status=PENDING`, `externalAudit.status=NOT_RUN`, and prior owner production approval `INVALIDATED_BY_RAW_THEME_SESSION_REVISION`. Owner confirmation of the 10.000 scope resolves that one scope decision only; it does not constitute academic approval or renewed production approval.
- The raw-materials dossier remains `DRAFT AKADEMIK TERSTRUKTUR — belum academic lock`. Page-level textbook/curriculum anchors are not item-level verification. Complete item/claim-level traceability and independent qualified academic review; record every finding against exact source hashes.
- **10.000 source-summary wording CLOSED:** raw-materials Section 6 now explicitly distinguishes four positions for 0–9.999 from the fifth puluh-ribuan position at 10.000, and the mastery summary names the boundary. Raw/theme hashes were refreshed in the three manifests; CI #1520/#1521 verified the updated source and manifests.
- Real Charon WAV is not generated. `measuredAudioSeconds` remains null. The Voice Studio integration requires `CADAS_AUDIO_BASE_URL` and `CADAS_AUDIO_TOKEN` in a secure execution environment; neither was available to the Batch 1 executor. Never request or place the token in chat.
- Canva slide plans exist, but final per-session decks are not accepted. The previously inspected chapter-level Canva drafts do not satisfy the O1/O2/O3 slide plans (including pause/checkpoint, branding and prohibited-example requirements). Create or adapt final per-session decks only after academic content is approved, then inspect every page against its matching slide plan. Canva access/write capability must be rechecked in the active execution session; do not rely on an earlier read-only limitation as a permanent fact.
- The external audit prompt's contradictory dependency-repository instruction was corrected in `EXTERNAL-AUDIT-PROMPT.md` by commit `33921ee`; software inspection is limited to modules invoked within `saintmi/cadas-video-production`.
- A recursive tree inspection confirmed that the active repository contains `G04-SESSION-STUDENT-DELIVERY-MAP.md` but no shared `G04-SESSION-DELIVERY-MAP.md`. The stale teacher-map reference in `G04-HTML-VIDEO-PLAYER.md` and the corresponding assumption in `EXTERNAL-AUDIT-PROMPT.md` were corrected in commits `05cdc9d` and `f27620c`. Teacher-only QA/source records remain chapter-specific; do not invent a missing shared map.
- **Gemini AI Source Audit #5:** run `49693492624`, model `gemini-3.8-flash`, input commit `27bf2c2d`, overall disposition HOLD, five findings AUD-001–AUD-005. This is a scoped source-dossier audit, not the formal independent academic/software audit; `chapter.json` correctly remains `externalAudit=NOT_RUN`. AUD-001 is now fixed by the 6.004 guided task and CI checks; AUD-005 is fixed by removing the duplicate inclusive-10,000 block from `references.md`. AUD-002 remains a guardrail (rounding is CADAS-authored contextual reasoning, not mastery; midpoint scoring remains unapproved). AUD-003 remains HOLD pending a timed Grade-4 learner pilot. AUD-004 has a fail-closed student-content extraction boundary and static leak checks, but an independent sentinel-mutation review remains pending.
- No measured audio timeline, subtitle alignment, final MP4, actual-byte post-render QA, verified YouTube publication, or exact video-to-HTML binding is evidenced. No public upload or release is authorized by CI PASS.
- Workload remains an estimate; complete a timed learner pilot or record an explicit owner-approved disposition. Renew owner approval against the final source and artefact hashes.

### 22.4 Immediate execution order

1. Obtain the required approving review for PR #4; do not bypass branch protection. After approval, integrate into `main` and verify CI on the resulting main commit. If review is unavailable, keep the existing PR open; do not create another branch.
2. Run Gemini AI Source Audit again on the exact latest PR head and execute the updated `EXTERNAL-AUDIT-PROMPT.md` with an independent LLM. Explicitly close AUD-002, perform the AUD-004 sentinel/privacy test, and keep AUD-003 open until a timed Grade-4 learner pilot is completed.
3. Obtain qualified academic approval and renewed owner production approval against the final source and manifest hashes. M01 remains HOLD until all three review states are valid.
4. In the secure Voice Studio environment, generate the three real Charon WAV files from the approved TTS text; inspect provenance and audio, measure actual durations, and regenerate storyboard timing/subtitles from measured audio.
5. Produce/verify the three per-session visual decks or approved deterministic slide renders; render actual preview/final MP4s; run Video Factory QA and post-render audio/visual/timing checks.
6. Verify one complete M01 video → YouTube (unlisted by default, only with owner publication authorization) → exact HTML binding and timestamped student checkpoint flow. Build and test the full M01 online package set after the first session path is proven.
7. Only after M01 closure, proceed sequentially through M02–M09 and the remaining G04 online/manual allocation. Preserve the canonical total of 9 chapters, 12 cycles, 36 online HTML packages and 12 manual clinics.




**Documentation reconciliation:** TTS word counts and script synchronization are reconciled; the O1 guided-task duplication is fixed; 10.000 source wording is harmonized; the non-existent shared teacher-map reference and single-repository audit-scope contradiction are corrected; the references duplicate is removed. CI #1520/#1521 pass 5/5 on source and manifest commits. The final roadmap cleanup commit is verified by CI #1523 (5/5).

**Stop conditions:** no merge without required review; no academic PASS from deterministic CI alone; no fake audio/render evidence; no token in chat; no public upload, production database mutation or release without the corresponding explicit authorization; no M02–M09 production before M01's gates close.

---

## 23. Change log addendum

| Version | Date | Change | Approval |
|---|---|---|---|
| 1.1 — G04-M01 source-audit disposition and production gates | 2026-12-16 | Recorded Gemini AI Source Audit #5 (HOLD), fixed O1 guided-task duplication with 6.004, removed duplicate reference block, harmonized 10.000 summary, refreshed manifests, corrected delivery-map and audit-prompt references, and verified CI #1520/#1521 5/5. Final roadmap cleanup commit `3456d672` passed CI #1523 (5/5). | Technical source/manifest CI PASS; academic/workload/media/owner gates remain HOLD |


## 24. Current update — G04 academic corrections and AI audit pilot (2026-12-16)

**Scope:** PR #4 branch `g04-m01-batch1-production-prep`. This is a candidate branch only; no merge, academic lock, supplier qualification or release is implied.

### 24.1 Academic source corrections implemented
- **Nearest-hundred example 4.860:** raw materials, O3 narration/TTS, storyboard and slide plan now compare adjacent hundreds 4.800 (distance 60) and 4.900 (distance 40); nearest hundred is 4.900. The 5.000 mark may remain as a later number-line tick, but is not the adjacent lower/upper comparator.
- **O3 transfer exercise 3.480:** delivery map and raw-materials item G04-M01-T03 now align; compare 3.400 (distance 80) and 3.500 (distance 20), so the transfer answer is 3.500. Its hint ladder and feedback use the same numbers as the student prompt. This is separate from the video worked example 4.860.
- **Inclusive 10.000 boundary:** delivery-map prompts/hints, raw materials, thematic concept, five-position HTML interaction and browser assertion now explicitly represent puluh ribuan, ribuan, ratusan, puluhan and satuan.
- **10.000 decomposition:** canonical raw materials and interactive HTML now display 1 × 10.000 + 0 × 1.000 + 0 × 100 + 0 × 10 + 0 × 1. Thematic visual specification requires digit, place label, place value and contribution.
- **Regression gates:** arithmetic and delivery-map backtests now assert the two rounding cases, explicit five-place decomposition and student-safe boundary coverage. The browser smoke asserts the rendered HTML decomposition.
- **Manifests:** O1/O2/O3 source pins and O3 narration/TTS/storyboard/slide-plan hashes were refreshed; QA evidence reset to PENDING until exact-head checks pass.

### 24.2 AI audit pilot — current implementation
- Cycle 1 uses pinned author model gemini-3.8-flash and the versioned source-audit prompt.
- Cycle 2 uses a distinct pinned evaluator model ID gemini-4-argon and a separate adversarial prompt. It is a distinct-model review on the same Gemini provider/API credential path, not a separate-provider external audit.
- Before each model cycle, the runner builds and includes the generated student HTML, then executes deterministic arithmetic, session-map, delivery-map and HTML-preview backtests; M01 additionally executes narration backtest. The model receives the generated HTML source and hash so it can inspect student prompts, hints, feedback, sequencing and student-safe boundaries. Any failure blocks the AI call.
- The combined report records exact source and generated-HTML hashes, model IDs, prompt hashes, request IDs, usage, both audit dispositions and whether a third targeted closure cycle is required. Actual browser screenshot/visual Vision inspection remains a separate capability to implement.
- The workflow is wired to the evaluator model candidate, but live access to gemini-4-argon through the configured API credential and a successful two-cycle run are not yet proven. Do not call the AI pilot PASS until the workflow artifact is inspected.
- AI does not write canonical files. A third closure cycle is run only after authorized corrections have changed the source hashes; unresolved P0/P1/P2 after that cycle remains HOLD and escalates to human review.

### 24.3 Remaining AI roadmap work
1. Prove the evaluator model/API surface with a live run; if unavailable, select a genuinely separate external evaluator/provider and benchmark it.
2. Validate the layered runner output against M01, including deterministic backtest results and adversarial finding quality.
3. Build controlled source-refinement proposals as reviewable diffs, with human approval and new immutable hashes.
4. Automate the third targeted closure run after approved corrections, including impact analysis and all dependent regressions.
5. Build a task-specific benchmark corpus for mathematics: definitions, worked steps, boundary cases, answer keys, distractors, item quality, hint/feedback, difficulty progression and raw/theme/session crosswalk.
6. Implement the Learning Creative Director, Multi-Model Gateway and session Project Manifest using existing capabilities first; do not add image/video providers until access and task-specific quality benchmarks are proven.
7. Extend subject adapters only after the G04 pilot is reliable. No single Mathematics rubric may be reused as a universal rubric for other subjects.

### 24.4 Status boundary
G04-M01 remains HOLD pending exact-head deterministic CI, live layered AI audit, formal independent external audit, qualified academic review, renewed owner approval, timed workload evidence and media production QA. Technical CI PASS alone does not qualify the supplier or authorize publication.


### 24.5 Gemini 152-account key-pool scheduler — implementation update (2026-12-16)

**Implemented on PR #4 branch; not yet live-credential verified.**
- scripts/lib/gemini-client.mjs now accepts preferred GEMINI_CREDENTIALS_JSON records (apiKey, projectId, optional accountAlias) and legacy key-pool formats for backward compatibility. Credential values remain server-side and are sent only in the API request header. Snapshots and audit metadata expose slot/project alias only, never the key.
- Round-robin scheduling is bounded to 200 unique credentials. A 152-entry pool rotates through all slots and wraps; duplicate credentials are collapsed. A credential mapped to conflicting project IDs is rejected.
- A quota response cools down the whole (projectId, model) group, not merely one API key. Other models and genuinely distinct projects remain eligible. Authentication failures disable the affected credential; transient server failures cool down that credential. Retry counts and cooldowns remain bounded. If project mapping is absent, legacy keys are assigned one shared unmapped-project group so a 429 cannot be bypassed by switching to another unverified key.
- scripts/g04-gemini-source-audit.mjs no longer pins a single GEMINI_API_KEY; it routes both audit cycles through the scheduler. .github/workflows/g04-ai-audit.yml now accepts the credential-pool secrets. The G04 audit workflow uses one global GitHub Actions concurrency group with cancel-in-progress=false so separate chapter audits in this workflow cannot concurrently spend the same configured quota pool.
- gemini-key-pool-preflight.yml validates credential shape, deduplicates credentials, checks conflicting project mappings, and reports only counts and number of distinct projects. It never prints keys.
- Tests cover 152-slot rotation/wraparound, project/model quota cooldown, cross-project failover after 429, auth disablement, transient cooldown, idempotent release, unmapped-key fail-closed behavior and quota-pool exhaustion. CI #1655 passed all five jobs on commit 286a4f7; subsequent scheduler/preflight/workflow hardening commits are awaiting their own exact-head CI.

**Quota and deployment boundary (must not be overstated):**
- The owner's report that the 152 keys come from 152 different Google accounts is useful provenance, but does not prove 152 independent Google Cloud project/model quota buckets. Populate the exact project ID for every credential, then inspect the effective Gemini model quota and billing tier in each project before estimating aggregate token capacity.
- The scheduler's cooldown map is process-local. The global GitHub Actions concurrency group protects only runs of this G04 audit workflow in this repository; it does not coordinate other repositories, Vercel instances, local workers or other services using the same keys. Do not enable shared-key use across those workloads until a durable shared quota coordinator (for example a transactional database-backed lease/cooldown service) is implemented and load-tested.
- A quota 429 is respected, not evaded. Do not rotate accounts/projects to defeat provider limits, use undocumented quota resets, or increase concurrency to chase a nominal token maximum. Capacity optimisation means fair use of genuinely independent approved quotas, model-aware routing, caching, avoiding duplicate audits and bounded retry after provider reset.
- Live operation is still blocked until the owner configures repository secret GEMINI_CREDENTIALS_JSON as an array of records, runs the preflight, and confirms the unique credential count and distinct project count. Do not paste keys into chat, commits, issues, workflow logs or artifacts.

**Next steps**
1. Owner configures GEMINI_CREDENTIALS_JSON securely and runs Gemini key pool preflight; inspect count and distinct-project count only.
2. Verify every project/model quota and billing tier from Google Cloud Console or an authorized quota export; store only project IDs/aliases and secret references in any inventory, never key values.
3. Run a controlled, low-volume live G04 audit with the pool; inspect report metadata for project/slot, attempt count and usage, then verify both cycles complete without 429 or secret disclosure.
4. Before using the pool from more than this serialized workflow, implement and test a durable shared quota coordinator and request-level usage ledger; do not rely on process-local state across workers.

| 1.2 — Gemini project-aware key pool | 2026-12-16 | Added bounded round-robin for up to 200 credentials, per-project/model cooldown, auth/transient handling, G04 workflow integration, secure preflight, 152-key tests and global workflow serialization. CI #1655 passed before the final hardening commits; latest hardening remains subject to exact-head CI and live-secret preflight. | Technical implementation in PR #4; live key/project inventory and quota verification pending; no release approval |


### 24.6 Gemini pool preflight and main integration — 2026-12-17

- PR #6 added `.github/workflows/gemini-key-pool-preflight.yml` to `main`; merge commit: `788eeb270cad9282b1bc121e4518811e7e9ecfa8`. Manual preflight run `49821062575` completed successfully.
- The preflight log reported **150 unique credentials** after deduplication, not 152. The supplied 152 records therefore contain two duplicate entries (or otherwise collapse to 150 unique API-key values). Do not infer which entries are duplicates from logs; never print or expose key material. The workflow's deduplication behavior is intentional.
- All 150 unique credentials use `projectId: unmapped-project`; known distinct project count is 0 and project mapping is incomplete. This is not a failure of JSON structure validation. It means the scheduler must conservatively treat all unmapped credentials as one shared quota group per model. Do not claim 150 independent quota pools or rotate around a 429.
- PR #4 (G04-M01 Batch 1 + Gemini multi-key scheduler integration) was merged to `main` at `ce1fa6f87d60e9b9427a0191ababb466efc2f073`. Its exact head `0c1bd54ac9f40adf842b704271a58c255124088b` had CI run `49815718665` complete successfully with all five jobs: verify, player-browser-smoke, api-container-smoke, renderer-container-smoke and database-migration-smoke. PR #4 is closed/merged.
- `scripts/g04-gemini-source-audit.mjs` now routes author and evaluator calls through the multi-key scheduler; `.github/workflows/g04-ai-audit.yml` receives `GEMINI_CREDENTIALS_JSON` and pins distinct author/evaluator model IDs. This integration is present on `main` after PR #4.
- The live two-cycle G04-M01 audit has **not** been run after this integration. Preflight success verifies secret structure/count only; it does not verify that any key is accepted by Gemini, model entitlement, billing, effective quota, or completion of either audit cycle. The current unmapped-project configuration may stop after the first 429 for a model, by design.
- Scheduler cooldown state remains process-local. Repository-level Actions concurrency serializes this audit workflow only; it is not a cross-repository or cross-runtime quota coordinator.

**Next controlled step**
1. Run `G04 AI Source Audit` manually on `main`, select `G04-M01` and `full`, and allow the workflow to use the configured credential pool. Do not launch concurrent audits.
2. Inspect the resulting report and workflow logs for both cycle statuses, model IDs, usage, 429/RESOURCE_EXHAUSTED outcomes and absence of secret disclosure. If quota is exhausted, stop and respect the provider cooldown; do not rotate unknown-project credentials to bypass it.
3. Keep G04-M01 on HOLD unless both audit cycles complete and the separate academic, learner-trial, owner-approval and media QA gates are met.


### 24.7 G04-M01 layered AI audit #12 — cycle-1 findings and remediation (2026-12-17)

**Run evidence:** GitHub Actions run [49877726784](https://github.com/saintmi/cadas-video-production/actions/runs/49877726784), workflow `G04 AI Source Audit`, chapter `G04-M01`, mode `full`, input commit `ce1fa6f87d60e9b9427a0191ababb466efc2f073`. The workflow successfully installed dependencies, built all G04 HTML packages, ran all five deterministic M01 backtests, and saved report artifact ID `17036442200`. The workflow ended **FAIL** only because the required completed two-cycle disposition check rejected the report as HOLD/incomplete.

**Deterministic verification (cycle 1 and pre-cycle 2):**
- Arithmetic: 83 deterministic fixtures PASS.
- Session map: 9 chapters, 48 sessions (36 online + 12 manual) PASS.
- Student delivery map PASS.
- Integrated HTML preview/backtest PASS on the generated pre-remediation HTML.
- M01 narration/TTS/storyboard backtest PASS for O1/O2/O3; latest measured word counts in this report: 895 / 682 / 842 (duration estimates only; not recorded audio duration).

**AI cycle 1:** `gemini-3.8-flash`, 47,837 prompt tokens, 2,423 candidate tokens, 3,752 thought tokens; result **HOLD**. The audit reported:
1. Academic approval is still PENDING; owner approval was invalidated by source/session revisions; separate external audit is NOT_RUN.
2. Learner HTML included curriculum/editorial source notes from the M01 scope section and the technical CADAS-authored rounding caveat. The previous generator passed the raw scope and the full M01 learning text directly into student HTML.
3. Nearest-hundred rounding is CADAS-authored contextual estimation, not a separate formal CP or textbook competency. Do not treat mechanical nearest-hundred rounding as required/core mastery or use midpoint cases as scored items without an approved school convention/rubric.
4. Activity-level minutes are still `PENDING_WORKLOAD_VALIDATION`; 20/25-minute planning estimates are not learner timing evidence.
5. Audio/MP4 final assets are not produced; media remains separately gated.

**AI cycle 2:** distinct evaluator `gemini-4-carbon` did not complete. The report records `API_OR_SCHEMA_FAILURE` and scheduler error `GEMINI_KEY_POOL_COOLDOWN`, with retry time `2026-12-16T19:56:07.550Z` (UTC). Because all credentials still use the explicit `unmapped-project` sentinel, they share one conservative quota cooldown per model. This was not a completed two-model audit and must not be represented as PASS. Do not shorten the cooldown, rotate unknown-project keys after 429, or treat the 150 credentials as 150 quota projects.

**Remediation committed in this PR branch (awaiting exact-head CI):**
- `scripts/build-g04-student-html.mjs`: M01 no longer renders the internal curriculum crosswalk/scope panel or the technical project-status line. The M01 student-learning extraction now stops before the QA-only regression examples and replaces the authoring-specific estimation caveat with a short student-facing explanation of estimation and reasonableness. The original academic/CP attribution caveat remains in teacher/source documentation.
- `scripts/backtest-g04-html-preview.mjs`: added explicit forbidden-string assertions for curriculum mapping/source crosswalk and CADAS-only rounding editorial notes; added assertions that QA regression examples do not leak and the student-facing estimate explanation remains present.
- `production/chapters/mathematics/sd/g04-shared/G04-SESSION-STUDENT-DELIVERY-MAP.md`: M01-O3 teacher follow-up now explicitly says nearest-hundred transfer is contextual CADAS estimation, not core mastery and not a pass requirement.
- `scripts/backtest-g04-session-delivery-map.mjs`: enforces that the contextual/non-mastery guardrail remains in the M01-O3 teacher follow-up.

**Pool inventory remains:** preflight run `49821062575` succeeded and reported 150 unique key values from 152 JSON records (two duplicate entries were removed). All 150 unique entries have `unmapped-project`; known project count is 0, mapping is incomplete. This validates JSON shape, not live key validity, model entitlement, billing or independent quotas.

**Still blocked / next steps:**
1. Require exact-head PR CI to pass for the learner-HTML sanitization and new regression guards; inspect its generated output, not just source code.
2. After the recorded provider cooldown has elapsed, rerun a fresh full two-cycle G04-M01 audit on the corrected exact source hashes. Preserve provider quota limits; stop on any new 429 rather than attempting account/key rotation.
3. Complete a timed Grade-4 learner workload trial; record real duration and task completion evidence.
4. Complete qualified academic review, separate-provider external academic audit, and renewed owner approval bound to the final source/output hashes.
5. Produce actual Charon audio, measured captions, Canva decks/MP4 and post-render QA. G04-M01 remains HOLD until every applicable gate is closed.

**Disposition:** the first Gemini audit cycle produced actionable findings, but the two-cycle protocol is incomplete. The remediation branch is not merged or released. No student publication or YouTube upload is authorized.


### 24.8 G04-M01 AI audit run #13 — first-cycle request timeout and bounded retry remediation (2026-12-17)

**Run evidence:** [GitHub Actions #49880608517](https://github.com/saintmi/cadas-video-production/actions/runs/49880608517), job `153714873803`, branch `main`, input SHA `459e206c0bad9da199190508ef6fe7b1453db116`. Secret gate, dependency installation, G04 HTML build and all five deterministic backtests succeeded. The saved report artifact `17036434376` records only one attempted model cycle and `overallDisposition=HOLD`.

**Exact failure (artifact inspected):** cycle 1 (`gemini-3.8-flash`) returned `API_OR_SCHEMA_FAILURE` with `Gemini request timed out after 180000ms.`; no HTTP status or quota response was received. Cycle 2 (`gemini-4-carbon`) was not called. This run must not be described as 429/quota exhaustion. The five deterministic checks passed: arithmetic (83 fixtures), 9-chapter/48-session map, student delivery-map, integrated HTML preview, and M01 narration/TTS/storyboard.

**Code diagnosis:** prior `generateGeminiJson` had one AbortController/timer shared outside its retry loop; that structure cannot safely retry a timed-out attempt because the same signal remains aborted. The audit wrapper also had only a single 180-second request window and did not record prompt character count or elapsed time.

**Remediation in this PR branch (exact-head CI pending):**
- `scripts/lib/gemini-client.mjs`: timeout controller and timer are scoped to each attempt; on AbortError a retry may occur with bounded exponential backoff (1s, 2s, ... capped at 30s), controlled by `retryTimeouts`. Timer is cleared in each attempt's `finally`. Authentication errors and quota protections are unchanged; 429 still does not permit rotation among unknown-project credentials.
- `scripts/gemini-client.test.ts`: added deterministic tests for a timeout followed by success using a fresh AbortSignal per attempt, and for disabling timeout retries.
- `scripts/g04-gemini-source-audit.mjs`: author/evaluator calls now use a 240-second per-attempt timeout, at most two attempts, bounded timeout retry, and record prompt character count and total request duration (never prompt/key content) in each completed cycle.

**Key pool and safety posture unchanged:** 150 unique credentials were reported by preflight from 152 entries; all retain `unmapped-project`, so all share a conservative quota bucket per model. This PR does not discover project IDs, validate individual credentials, create independent quotas, or bypass quota. If a 429 occurs, stop and respect provider retry/cooldown guidance.

**Next:** CI must pass on the exact PR head; then rerun full G04-M01 on `main`. Examine cycle status, prompt characters, duration, token usage, and API error code. Both distinct model cycles must be COMPLETED. A timeout after two attempts remains HOLD; do not claim academic PASS. Separate qualified academic/owner approvals, independent external audit, timed learner pilot and media gates remain open.


### 24.9 Gemini timeout remediation merged and verified (2026-12-17)

**Final merge:** PR [#8](https://github.com/saintmi/cadas-video-production/pull/8) merged to `main` at `8a968bf279cce3a86638824344dec07a37b6a43f`. Exact PR-head CI run [49882742787](https://github.com/saintmi/cadas-video-production/actions/runs/49882742787) passed all five jobs: verify, player-browser-smoke, api-container-smoke, renderer-container-smoke, database-migration-smoke. Post-merge main CI run [49883148021](https://github.com/saintmi/cadas-video-production/actions/runs/49883148021) also passed 5/5.

**Current Gemini client behavior on main:**
- One AbortController and timeout timer per request attempt; each retry receives a fresh AbortSignal.
- Timeout timer always clears in the per-attempt `finally` block.
- Optional bounded timeout retry, with exponential backoff capped at 30 seconds. G04 audit config uses per-attempt timeout 240 seconds and max 2 attempts.
- Cycle metadata records `promptCharacters` and `durationMs`, with no prompt body or API key logging.
- Quota 429 behavior remains unchanged: the unknown-project bucket is respected; no rotation to bypass provider quota.
- Tests cover timeout then success with a fresh signal and the opt-out `retryTimeouts=false`; Gemini client suite passed 11 tests in CI.

**Latest audit failure clarified:** run [49880608517](https://github.com/saintmi/cadas-video-production/actions/runs/49880608517), job `153714873803`, input SHA `459e206c0bad9da199190508ef6fe7b1453db116`, was not a quota failure. Its report artifact `17036434376` records only one cycle, `gemini-3.8-flash`, ending in `Gemini request timed out after 180000ms.`; no HTTP status was received and `gemini-4-carbon` was never called. The five deterministic backtests passed. Overall audit disposition remains HOLD/API_OR_SCHEMA_FAILURE.

**Next controlled action:** run a fresh `G04 AI Source Audit` on `main`, chapter `G04-M01`, mode `full`, after this merged timeout fix. Inspect both cycle statuses, request duration, prompt character count, usage and errors. A successful workflow execution alone does not equal academic PASS; both cycles must be COMPLETED and report disposition PASS, and the separate qualified academic review, external audit, workload pilot and renewed owner approval remain mandatory. No project ID mapping has been inferred: preflight still reports 150 unique keys from 152 records with all project IDs unknown.


### 24.10 G04-M01 layered AI audit #14 — author cycle completed; evaluator quota pool cooldown (2026-12-17)

**Run evidence:** [GitHub Actions #49883986408](https://github.com/saintmi/cadas-video-production/actions/runs/49883986408), workflow dispatch on `main`, input SHA `8a968bf279cce3a86638824344dec07a37b6a43f`, chapter `G04-M01`, mode `full`. Report artifact ID: `17038493694`. The job completed source build and all five deterministic backtests, then failed the required completed-two-cycle disposition gate. Artifact inspection, not the workflow conclusion alone, is the basis for this record.

**Cycle 1 — completed, disposition HOLD:** pinned author `gemini-3.8-flash`; prompt 143,396 characters; request duration 290,827 ms; two request attempts; 47,179 prompt tokens, 2,248 candidate tokens, 3,425 thought tokens; finish reason STOP. This confirms the PR #8 timeout remediation allowed the author cycle to complete, but it does not make the audit PASS. Findings:
1. **AUD-001 / VERIFY:** nearest-hundred rounding (e.g. 4.860 and 3.480) is CADAS-authored contextual estimation, not a formal core textbook/CP competency. Keep it outside M01 core mastery gates and require a clear teacher rubric for contextual use.
2. **AUD-002 / VERIFY, P1:** official textbook coverage for Hobri (2022), pp. 4–27, is not verified item by item. Existing evidence checks headings and selected excerpts (pp. 6, 14, 18, 26), not every activity, worked example, assessment item or answer key. Full item-level source verification is required before academic lock.
3. **AUD-003 / HOLD, P2:** O1/O2/O3 planned durations (20/20/25 minutes) and 60-minute manual session remain estimates; no timed Grade-4 learner workload pilot has validated them.
4. **AUD-004 / NO_CHANGE, P3:** guided corrective feedback embedded in hidden HTML is acceptable only within the guided-feedback boundary. Preserve a regression check that independent-practice and transfer answer keys are not present in client DOM.
5. **AUD-005 / NO_CHANGE, INFO:** five-place representation of 10.000 and highest-place-first comparison are mathematically valid; preserve the conceptual explanation and reject artificial shortcuts.

**Cycle 2 — not completed:** pinned evaluator `gemini-4-carbon` failed before a provider response with `GEMINI_KEY_POOL_COOLDOWN`; message: all configured Gemini API keys were cooling down, retry time `2026-12-16T20:29:50.195Z`. There is no HTTP status, usage or completed evaluator audit in the artifact. The run's `overallDisposition` is HOLD and the third-cycle status is `BLOCKED_BY_PROVIDER_OR_SCHEMA_FAILURE`. This is distinct from run #49880608517's author request timeout and must not be conflated with it.

**Deterministic backtests:** all five passed in both pre-cycle-1 and pre-cycle-2 runs: arithmetic (83 fixtures), session map (9 chapters / 48 sessions / 36 online + 12 manual), delivery map, integrated HTML preview (9 chapter players / 36 video slots), and M01 narration/TTS/storyboard (O1/O2/O3). Narration estimates were 895 / 682 / 842 words; these are not measured audio durations.

**Key-pool diagnosis and safety:** the prior preflight reported 150 unique key values from 152 records, with every credential still mapped to `unmapped-project` and zero known project IDs. The scheduler therefore conservatively groups these credentials into one shared project/model quota bucket. This run does not prove 150 independent quotas, nor does it identify which Google Cloud project owns any key. Do not rotate unknown-project credentials to evade 429/cooldown, shorten provider cooldowns, or increase concurrency. Obtain the correct project ID for each credential from its authorized Google Cloud owner/console and verify model-specific quota/billing before any capacity estimate; never share key values in chat, logs, commits or artifacts.

**Required next actions:** (1) finish secure project-ID inventory and verify evaluator model quota/entitlement; (2) rerun a fresh full two-cycle audit only when the evaluator quota is legitimately available; (3) close AUD-002 with page/item-level official-source evidence and qualified human review; (4) retain AUD-003 until a timed Grade-4 pilot is completed; (5) keep the HTML guided-feedback boundary covered by a sentinel test; (6) obtain formal independent external academic/software audit and renewed owner/qualified academic approvals bound to exact hashes; (7) produce and QA actual Charon audio, measured captions and final MP4. No student publication or YouTube upload is authorized.

**Disposition:** author cycle completed and produced actionable findings; evaluator cycle blocked by shared unknown-project quota cooldown. Two-cycle protocol remains incomplete. G04-M01 remains HOLD.



### 24.11 G04-M01 official student-book source reopened and HTML answer-boundary review (2026-12-17)

**Official source recovered and inspected directly:** Hobri et al. (2022), *Matematika untuk SD/MI Kelas IV*, official Pusat Perbukuan / BSKAP PDF: https://repositori.kemendikdasmen.go.id/35863/1/Matematika-BS-KLS-IV.pdf. The title page identifies the authors, 2022 edition and ISBN 978-602-244-908-9. Chapter 1 sections A–D occupy printed pp. 4–27: A pp. 4–11, B pp. 12–15, C pp. 16–23, D pp. 24–27; section E begins p. 28. Representative anchors inspected:
- p. 6: reading 3.286, 7.003 and 6.570; zero positions are not pronounced.
- pp. 8–9: writing number names as numerals, including 3.254, 4.327 and 1.025.
- pp. 13–14: place-value activity and worked example 2.150, including digit 5 in tens and zero in ones.
- pp. 17–20: compare numbers by checking highest place first, including 8.750 vs 7.500 and 4.352 vs 4.365 / 4.355.
- pp. 22–23: ordering numbers and a reasoning task constructing numbers from four digits.
- pp. 25–27: composition/decomposition examples 6.348, 6.849 and 6.035.

This resolves the earlier inability to reopen the official student-book PDF and confirms the A–D source anchors/page boundaries. It does **not** turn CADAS-authored prompts, examples, transfer items, hints or keys into textbook content. Chapter 1 sections E–I begin on pp. 28, 34, 39, 44 and 48, outside M01 A–D. Estimation is separately anchored to the 2025 Fase B mathematics guide; nearest-hundred rounding examples remain CADAS-authored contextual applications, not a formal A–D textbook subtopic.

**Item-level closure still required:** map every learner-facing M01 objective, worked example, independent/transfer prompt, hint and feedback to (a) a specific official-book page/concept, (b) the 2025 curriculum guide, or (c) an explicit CADAS-authored label. Independently verify mathematical correctness and ensure no textbook provenance is implied for CADAS-authored material. A qualified academic reviewer must sign the matrix against exact source hashes. The source-anchor verification is VERIFIED/PARTIAL PASS; full CADAS item-level traceability remains OPEN.

**HTML privacy boundary review:** the student HTML builder reads the student-safe delivery map rather than the teacher master map. Guided feedback is intentionally embedded and revealed after guided submission. Independent and transfer answer keys must remain absent from client HTML/DOM. The earlier finite phrase/field checks were useful but insufficient as a broad regression sentinel; the follow-up sentinel was therefore implemented and merged as recorded below.

### 24.12 G04-M01 private-answer HTML sentinel merged (2026-12-17)

**PR:** [#11 — test: derive G04-M01 private answer leak sentinels](https://github.com/saintmi/cadas-video-production/pull/11). Merged to `main` by squash commit `fa732f7b3316185a3fb27e749e17b935c790bf1b`. Exact PR head `1383525c065c3ecb2a47afea81f159629444c1ea`; exact-head CI run [#49909422870](https://github.com/saintmi/cadas-video-production/actions/runs/49909422870) completed **5/5 jobs PASS**: verify, player-browser-smoke, api-container-smoke, renderer-container-smoke and database-migration-smoke. The verify job ran the integrated G04 HTML preview backtest; browser smoke exercised the integrated G04 student HTML in Chromium.

**Sentinel behavior:** derives candidate private answer material from the teacher-only QA source block and the draft answer-key table in `g04-m01/raw-materials.md`; normalizes candidate strings and scans the complete serialized `g04-m01/outputs/student-html/index.html`, including hidden nodes, attributes and inline script/data payloads. It fails if source markers are missing, too few private fixtures are extracted, or a candidate private answer is present. Short ambiguous mathematical tokens are excluded to reduce false positives; the approved guided-feedback corpus is explicitly preserved.

**Limit of evidence:** this is a deterministic string-derived regression sentinel, not a formal proof against every semantically equivalent encoding, paraphrase, runtime-generated answer or future alternate source. Continue to keep independent-practice and transfer keys out of the student delivery schema; retain browser-level DOM/source checks and review any new answer-bearing fields. Do not remove legitimate guided corrective feedback.

**Disposition:** HTML sentinel implementation = MERGED; exact-head CI = PASS. Official source anchors = VERIFIED; item-level traceability = OPEN; evaluator cycle = NOT COMPLETED; timed Grade-4 workload pilot = NOT RUN; qualified external academic/software audit and renewed approvals = OUTSTANDING. G04-M01 remains **HOLD**. No student publication or YouTube upload is authorized.


### 24.13 G04-M01 item-level desk ledger (2026-12-17)

Added `production/chapters/mathematics/sd/g04-m01/qa/ITEM-TRACEABILITY-LEDGER.md` on branch `audit/g04-m01-item-traceability-ledger`. The ledger independently recomputes all 3 online-session guided/independent/transfer tasks, the named video worked examples, and the 8 draft raw-materials table items. It distinguishes exact textbook examples (e.g. 2.150 on Hobri p. 14; 3.286/7.003 on p. 6) from CADAS-authored prompts aligned to textbook concepts, and separates CADAS nearest-hundred estimation applications from core mastery. The arithmetic checked is consistent for the enumerated set; the ledger explicitly records equivalent-form acceptance, full artifact inventory, teacher-clinic artifact, reviewer and pilot checks as still open.

**Evidence boundary:** this is an internal desk recomputation based on the current canonical student delivery map and raw-materials table. It is not an external audit, qualified academic sign-off, complete narration/slide/distractor inventory, or proof that the live HTML grader accepts equivalent decomposition. The student delivery map itself remains DRAFT FOR INTERNAL BACKTEST. G04-M01 remains HOLD.

**Next technical checks:** (1) inspect the actual student HTML grading/normalization path for equivalent decomposition answers; (2) reconcile the teacher clinic's concrete task and 60-minute sequence against the canonical architecture; (3) generate an exhaustive source-to-artifact inventory from narration, slide plans, session manifests and HTML output; (4) only then request a qualified reviewer to sign the exact-hash matrix. No estimate of learner timing is inferred from the planned minutes.

### 24.14 Durable AI authoring queue — migration and disposable PostgreSQL verification (2026-12-17)

**Implementation:** PR [#30 — feat: durable AI authoring queue with signed workers and budget controls](https://github.com/saintmi/cadas-video-production/pull/30) merged to `main` as `04755370697293baf199b087f5f70e17847801c5`. Exact-head workflow run [#50028260461](https://github.com/saintmi/cadas-video-production/actions/runs/50028260461) completed **5/5 jobs PASS**. Post-merge `main` workflow run [#50028641910](https://github.com/saintmi/cadas-video-production/actions/runs/50028641910) also completed SUCCESS.

**What is implemented and tested:**
- Forward-only migration `0012_durable_ai_authoring_queue.sql`, separate from render_jobs, with source-bound/idempotent jobs, immutable platform-admin-approved model pricing, per-attempt token/cost history, bounded retry/dead-letter, signed worker identity, expiring leases/heartbeat, quota and budget/token-ceiling stop states, and private assessment artifact registration.
- Disposable PostgreSQL smoke exercises platform-admin pricing registration, idempotent enqueue, worker claim/heartbeat/finish, attempt cost calculation, private artifact insertion, consumer denial of private artifact URI, quota stop, budget/token-ceiling stop, and expired-lease recovery. The smoke runs inside a transaction and rolls back.
- CI also passes the existing player Chromium, API container, renderer container and general verify jobs.

**Strict evidence boundary:** this proves the database queue schema and lifecycle against disposable PostgreSQL only. It does **not** prove a long-running AI authoring worker, an API enqueue route, Gemini job execution from the queue, production pricing configuration, object storage deployment, or persistent-database migration. Migration 0012 has not been applied to any persistent environment. No credentials, pricing rates, or production budget are inferred or seeded.

**Next implementation gate (P0):** connect the durable queue to a dedicated AI worker service that (1) claims only signed leases, (2) resolves immutable canonical source snapshots, (3) invokes Gemini with explicit model/token ceilings and provider usage, (4) stores student drafts and teacher assessments in separate private/public storage boundaries, (5) records actual token/cost data under an approved pricing policy, (6) runs the existing session contract and academic/source-alignment validators, and (7) registers immutable artifacts before finishing the job. Add worker integration tests for crash recovery, duplicate delivery, quota cooldown, budget exhaustion, source change invalidation and no private artifact leakage. Only then implement the authenticated producer enqueue API. Do not turn on production generation or apply migration 0012 to persistent DB without explicit owner authorization and a separate operational readiness review.

**G04–G09 scope:** initial production slice remains Mathematics Regular G04, one session at a time, before widening to all 320 allocated Regular online/manual sessions. A green CI or successful draft compile never implies academic approval or student release. G04-M01 remains HOLD under Section 24.13 and its open academic/pilot gates.


### 24.20 — HyperFrames / Chalkboard / Canva renderer adoption (2026-12-17)

**Decision and technical ownership**
- HyperFrames is the primary final-video compositor and renderer. It is Apache-2.0 and exposes CLI/Studio plus core, engine, producer and reusable component catalog. It renders HTML/CSS/JS/media compositions to deterministic MP4.
- Chalkboard is a specialized optional Manim mathematics explainer pipeline under MIT. It provides design tokens, scene components/templates, script/fact-check/layout/visual-QA stages and checkpointing. It is not the final CADAS master compositor.
- Canva is the editable design workspace and source of reusable visual assets. CADAS must render immutable exported assets, never temporary thumbnail URLs.
- CADAS Voice Studio / Charon remains the canonical audio provider. Chalkboard's built-in narrator is not allowed to silently replace it.
- Existing FFmpeg worker and render queue remain operational until the new adapters pass controlled parity tests.

**Compatibility and integration caveats**
- The existing Canva adapter is currently metadata/page-thumbnail normalization only. It does not prove production export acquisition. Add export/download, immutable object storage, page mapping, checksum and manifest registration before claiming Canva-to-renderer E2E.
- Chalkboard's documented pipeline currently uses Anthropic Claude for authoring/review and supports its own narrator backends. Do not assume Gemini compatibility or external Charon timing support. It remains opt-in for controlled mathematics pilots.
- HyperFrames is the default for story/character, diagram, title, mixed scenes and master composition. Chalkboard/Manim may generate a math segment only after provider, audio, timing and security preflight passes.

**Implementation work packages**
1. VR-01 Canva export: add production export acquisition and content-addressed object storage; capture design/page IDs, format, dimensions, export revision/time and SHA-256.
2. VR-02 scene contract: version the engine-neutral scene manifest with scene type, asset IDs/hashes, audio IDs/hash/duration, cues, timing, renderer preference and fallback.
3. VR-03 HyperFrames worker: pinned container + adapter behind existing render queue; safe project generation, lint/preview/render, artifact registration and audit.
4. VR-04 Chalkboard adapter: isolated optional runner; provider allowlist, budget/usage reporting, no credential rotation, and no built-in TTS for CADAS production unless explicitly approved.
5. VR-05 Charon timing: phrase/word alignment sidecar and final master-timeline cue checks.
6. VR-06 vertical slice: G04-M01 with frozen source and at least 10 representative scenes; compare old FFmpeg, HyperFrames and Chalkboard/Manim where eligible.
7. VR-07 hardening: render reproducibility, media QA, timeout/cancel, lease-loss behavior, retry/dead-letter, concurrency and resource caps.

**Status at this entry:** architecture decision and acceptance gates are recorded. Initial deterministic HyperFrames composition builder and unit tests have been added under src/integrations/hyperframes.ts; it is not yet wired to CLI/container/queue and no real MP4 render is claimed. Canva production-export acquisition, Chalkboard runner/provider/audio adapter, HyperFrames worker integration, parity benchmark and production activation remain open. Existing FFmpeg and AI-authoring workers remain the verified runtime paths. All new work is candidate-only until CI and real render evidence are retained.


### 24.21 — HyperFrames candidate worker vertical slice (2026-12-17)

**Implementation progress (candidate-only):**
- Corrected the composition generator to follow HyperFrames' real HTML contract: root timeline registration, local GSAP, clip timing, caption overlays, finite duration, and separately measured audio duration.
- Added `worker/hyperframes-render.ts`: isolated project staging, SHA-256 verification of every copied asset, local-only paths, HyperFrames lint/check, render invocation, cancellation/timeout, and output path containment.
- Added `worker/Dockerfile.hyperframes`, pinned HyperFrames CLI 0.10.46 and GSAP 3.14.2. The existing FFmpeg image remains intact and remains the default runtime.
- Added queue routing behind `CADAS_RENDER_ENGINE`; candidate output still uses the existing signed lease, private S3-compatible storage, artifact registration and post-render QA. No new queue or DB migration.
- Added a real synthetic MP4 smoke harness and dedicated container CI job. Merge/activation is still blocked until CI passes and external Vercel status is reconciled.

**Still open:** production Canva export/download and immutable asset registration; Charon phrase-level timing sidecar; G04-M01 parity pilot; 10-scene visual review; Chalkboard compatibility test; operational cost/throughput and release approval. Do not set the production worker to HyperFrames yet.


### 24.22 — Canva export integration and G04 asset/source gate (2026-12-17)

**Canva export adapter implemented (candidate):**
- `src/integrations/canva-export.ts` creates PNG export jobs through Canva Connect REST API, polls status, downloads the selected pages, validates the HTTPS Canva download host, content type, PNG signature and byte ceiling, and calculates SHA-256.
- `worker/canva-export-import.ts` plus `npm run canva:export-import -- <designId> <pages> [prefix]` imports selected pages and stores immutable content-addressed bytes in private S3 using the new `S3ObjectStorage.uploadBytes` method. JSON output includes design/page/export job IDs, S3 URI, hash, MIME type and size.
- OAuth supports a Canva service-app client-credentials token provider with in-memory expiry caching, or a manual access token. Production must use a valid, approved service app/team scope for unattended export. No token is committed. Live export remains unverified until worker credentials are configured and a real transaction is run.

**Canva source discovery:**
- Existing design `DAHdPUEymow` is “Bentuk Aljabar” (G07-M04, 9 pages, 1920×1080), not the G04-M01 lesson. Existing `DAHdfAIXTks` is “Pabrik Paket Numeria” and covers multiplication/division. Neither can be used as a G04-M01 source deck.
- G04-M01 has a 10-page Canva-ready slide plan but no matching Canva design was found. The roadmap allows deterministic HTML/SVG scene generation where Canva is unavailable; do not block G04 video automation waiting for Canva.
- Resolve the content traceability discrepancy between thematic-concept section 5 (third segment example 2.150) and current O1 narration/slide plan (examples 6.570, 1.025 and 8.070) before final academic render. This is a source-alignment hold, not a claim that the arithmetic is incorrect.

**Current renderer evidence:** HyperFrames 0.10.46 candidate container now renders a real 1920×1080, 30 FPS, 4-second MP4. HyperFrames check completed 10/10 samples, 8/8 WCAG AA text checks, 0 errors and 0 warnings. CADAS post-render QA returned PASS with zero findings; artifact SHA-256 and MP4/report are retained in CI. After disabling forced low-memory mode, the renderer used BeginFrame capture with software GPU and rendered 4 seconds in 4.8 seconds (capture 3.5 seconds, encode concurrent); this is the verified baseline, not a production throughput guarantee. The current smoke is being expanded to render a 5-column place-value template as well as title, image, and audio.


### 24.23 — Structured scene templates and G04 O1 candidate plan (2026-12-17)

**Reusable scene template library implemented:**
- `title_card`, `story`, `place_value`, `decomposition`, `comparison`, `checkpoint`, and `recap` are now typed, bounded, HTML-escaped templates with a local GSAP timeline.
- Production manifests support a `visualTemplate` source alternative to Canva page assets. Validator enforces one visual source per scene, required-visual-term coverage, and checkpoint leakage scanning across template content.
- The durable render worker routes template scenes to HyperFrames and rejects them on the legacy FFmpeg engine rather than silently flattening or misrendering them. Canva asset scenes and template scenes can coexist in one HyperFrames project.
- This creates the first repeatable no-Canva path for mathematics visuals. Canva remains useful for approved characters, backgrounds, props and branded artwork, but it is not a hard dependency for every mathematical scene.

**G04-M01 O1 candidate scene plan:** `production/chapters/mathematics/sd/g04-m01/outputs/sessions/M01-C1-O1/hyperframes-scene-plan.json` maps the 10-page storyboard to 11 timeline scenes and template payloads. It is explicitly CANDIDATE_HOLD: no Charon audio, no final production manifest, no academic approval, and the prompt/answer pause timing is unresolved. The source discrepancy between thematic concept and current O1 narration/slide plan remains open.


### 24.24 — Chalkboard compatibility decision refresh (2026-12-17)

Upstream README confirms Chalkboard is MIT licensed and provides a polished Manim CE 0.21 design system, but its full multi-agent pipeline requires Anthropic/Claude (current README: Claude Opus 5.5) and its documented narrator choices are ElevenLabs, local Kokoro or OpenAI. It needs Python 3.10–3.12, TeX/LaTeX, FFmpeg and a roughly 4 GB Docker image. Its self-hosted web server has no authentication.

**Decision:** no full Chalkboard deployment or Claude/TTS dependency in CADAS production. Keep it as an optional specialist for mathematically complex equations/graphs only. If the specialist is later justified, it must be isolated, network-restricted, provider/cost-governed, accept CADAS-owned script and Charon audio/cue timing, and export immutable SHA-pinned scene video segments for HyperFrames final assembly. This is not a blocker for the HyperFrames template path or the 80% target.


### 24.25 — HyperFrames BeginFrame and 1080p render evidence (2026-12-17)

- HyperFrames 0.10.46 container is pinned; CLI telemetry is disabled in the candidate image.
- A real 1920×1080 / 30 FPS / 4-second MP4 rendered with 120 frames. HyperFrames static/craft checks: 10/10 samples, 8/8 WCAG AA text checks, 0 errors and 0 warnings. CADAS post-render QA: PASS, 0 findings. MP4 and JSON evidence retained as a 3-day GitHub Actions artifact.
- Forced low-memory mode was disabled and the CLI was run with `--no-low-memory-mode`. The renderer used BeginFrame capture on software GPU and completed in 4.8 seconds (4-second output); the earlier screenshot-capture run took 7.9 seconds. This is a CI baseline, not a production throughput promise. A 6-second smoke including a five-column place-value template is now running to prove a real mathematical scene, not just a title card.
- The Docker worker keeps one render worker and 1 GiB shared memory in CI. Production memory/CPU sizing must be benchmarked against Railway's actual worker limits before activation.


### 24.26 — Real learning-scene smoke and automatic brand lockup (2026-12-17)

- The 1080p smoke now renders an actual five-column place-value scene (10.000) in addition to title, image and audio. The extracted PNG was visually inspected: labels, digits, number formatting and note are legible and correctly laid out at 1920×1080.
- The renderer composition contract now supports an optional brand lockup with a pinned image asset, stable logo placement and the `lescadas.net` footer. The queue stages the repository's official `assets/branding/cadas-logo.png`, calculates its SHA-256 at runtime, and passes it as an immutable project asset. This applies to HyperFrames outputs; legacy FFmpeg parity remains a release gate.
- Unit coverage verifies the lockup and rejects missing/non-image logo assets. CI for the latest integrated queue + Docker + brand changes is running; do not claim merge or production activation until all required checks pass and the PR is current with main.


### 24.27 — Post-merge integration and branded HyperFrames smoke (2026-12-17)

- PR #45 (HyperFrames candidate adoption) was merged to `main` as `586dc3cdee62a415c811ce2d30ec336c13c79d87` after the synchronized exact-head CI completed **SUCCESS 7/7**. The branch was current with `main` (behind_by=0), mergeable and clean. FFmpeg remains the production default; HyperFrames remains candidate-only.
- Follow-up inspection found an evidence gap: the queue stages `assets/branding/cadas-logo.png` and passes the lockup metadata, but the prior container smoke did not include a logo asset or request branding. PR #47 adds the official logo as a SHA-256-pinned asset, requests the `lescadas.net` footer in the actual 1080p smoke, extracts a proof frame, and retains the frame with the MP4/QA report. Do not call branding visually verified until the exact-head CI succeeds and the retained proof frame is inspected.
- G04-M01 O1 remains `CANDIDATE_HOLD`. The authoritative session map/narration header identifies O1 worked examples as 3.286 and 7.003; the current O1 narration/slide plan additionally contains 1.025, 8.070 and 6.570, while thematic-concept section 5 lists 2.150 as a segment example. This is a session-scope/source alignment issue, not a mathematical correctness finding. Reconcile against raw-materials and the canonical G04 delivery map before approving a replacement script or generating final Charon audio.
- No real Charon WAV, final G04 lesson MP4, live Canva export, YouTube publication, production queue activation, production credentials change, DB migration or renderer deployment occurred as part of these steps.


### 24.28 — Branded HyperFrames render verified and G04 O1/O2 scope reconciled (2026-12-17)

- PR #47 branded smoke initially failed because the official logo source path was outside the renderer's isolated work root. The smoke now copies the official logo into its per-run staging directory before hashing and manifest creation; no path sandbox was weakened.
- Exact-head CI run [50089979573](https://github.com/saintmi/cadas-video-production/actions/runs/50089979573) completed **SUCCESS 7/7** on commit `313a64d8027d6f0c8c92cf4f54de26d092b162eb`. The retained `hyperframes-1080p-smoke` artifact contains a 1920×1080, 30 FPS H.264/AAC MP4 (6.016 s), proof frame and CADAS QA report. Post-render QA PASS, 0 findings; MP4 SHA-256 `19ca1174870f8764bc3a3234917fc23317ff394eea6ea7c075e0d75bdc67449e`. Proof frame visually confirms the official CADAS logo at lower left and `lescadas.net` at lower right. This proves the candidate branded composition path, not production FFmpeg parity or a complete G04 lesson.
- Reconciled stale thematic-concept section 5 against the canonical student delivery map: O1 is reading/writing (worked examples 3.286 and 7.003; zero-place reading/writing); O2 is place value (2.150 and the five-place boundary 10.000); O3 is comparison/estimation. The O1 narration's additional 1.025, 8.070 and 6.570 examples are reading/writing examples already present in raw materials. Updated thematic concept and chapter README accordingly. This closes the specific false O1-vs-O2 mismatch; academic approval and all other release gates remain open.
- PR #47 must rerun CI on the final head after the documentation updates and remain current with `main` before merge. HyperFrames stays candidate-only; FFmpeg remains production default.
- The actual Charon WAV and final G04 O1 lesson MP4 remain pending. No live Canva export, production activation, YouTube upload or deployment occurred.


### 24.29 — Merge branded renderer evidence and re-pin all M01 session source locks (2026-12-17)

- PR #47 merged successfully as `325984f1d058f97eac3be6b5d6113d3eb67e9d70`. Its final exact-head CI run `50090615620` passed 7/7, and the branch was current with main (behind_by=0). The branded synthetic HyperFrames smoke and proof frame remain candidate-render evidence only; FFmpeg remains production default.
- Follow-up audit found a second-order integrity issue: the O1/O2/O3 production manifests and O1 scene plan still pinned the pre-reconciliation thematic-concept SHA-256. Updated the shared source lock in all three session manifests and O1 scene plan to the reconciled thematic-concept SHA-256 `8c7ae956c49366e2abf61db12ac0d8d0f5224aa19f63f795f0839211c86bab54`. Stale O1 mismatch gate removed; all three session manifests explicitly reset deterministic QA to PENDING because source changes invalidate earlier PASS evidence.
- New PR branch: `fix-g04-o1-source-locks-20261217`. It contains the source-lock updates and this roadmap record. Do not claim M01 source package fully verified until exact-head CI reruns deterministic backtests and the generated manifest hashes are checked.
- Charon generation remains blocked by absent runtime configuration `CADAS_AUDIO_BASE_URL` and `CADAS_AUDIO_TOKEN`. Repository script explicitly refuses mock/test-tone audio, verifies Gemini provider header, WAV signature and returned SHA-256. Do not substitute generated placeholder audio. Next action when credentials are configured: run `npm run voice:generate -- <narration-tts.txt> <narration.wav>`, then measure duration with ffprobe, align per-scene audio and run final render/media QA.
- No Canva export credentials or Charon endpoint/token were available through connected tools in this session. No secret was created, changed or written to Git. No production queue activation or deployment.



### 24.30 — Voice Studio environment-name compatibility and runtime handoff (2026-12-18)

- PR #49 merged to `main` as `8721061a8564ea8b45b3158e3356bb3a7c01f654`. Exact-head CI run [50166734767](https://github.com/saintmi/cadas-video-production/actions/runs/50166734767) completed **SUCCESS 7/7**. The narration generator now prefers `CADAS_AUDIO_BASE_URL` / `CADAS_AUDIO_TOKEN` and accepts the already-used CADAS App aliases `CADAS_VOICE_STUDIO_URL` / `CADAS_VOICE_STUDIO_TOKEN`; optional Vercel bypass aliases are supported. The request uses Voice Studio's `x-cadas-automation-token` contract and still rejects non-Gemini/test-tone responses, invalid WAV data and SHA-256 mismatches.
- Configuration inventory confirmed the existing Voice Studio automation secret is configured on the Voice Studio Production project and the URL/token/bypass variable names exist on the CADAS App Production project. The Video Production Vercel project has no environment variables. These project environments are isolated: their secrets are not inherited by the video-production API or worker. No secret values were decrypted, copied, printed or committed.
- **Runtime is not yet ready to generate real lesson audio.** The repository's verified deployment topology keeps the render daemon at zero instances, and its operational runbook records the persistent database, worker identity/context secret, private object storage, and deployment/health gates as incomplete. The AI authoring worker is also separately gated. Do not scale either worker or activate production queues as a side effect of this voice-integration change.
- Next safe execution path: establish an explicitly approved server-side secret handoff to the actual narration runtime (or route narration through an already-authorized server runtime), verify that the Voice Studio automation token matches the configured Voice Studio secret without exposing either value, then run a short approved Charon test and verify provider/model/voice headers, WAV duration and SHA-256. Only after that should the full G04-M01 O1 narration be generated. Until a real WAV exists, O1 remains `CANDIDATE_HOLD`; no completed lesson audio or final lesson MP4 is claimed.
- No production environment variables, secrets, database migrations, queue flags, worker replica counts, or deployments were changed in this handoff.

## 24.31 Voice runtime preflight hardening — 18 December 2026

- PR #51 merged to `main` as `f4ff4f0a70da43465c4a54e154e7bce6995edc31`.
- PR-head CI run `50227461779` completed SUCCESS with all seven required jobs.
- Added `scripts/lib/voice-runtime-config.mjs` as the shared resolver for pipeline-specific `CADAS_AUDIO_*` variables and legacy `CADAS_VOICE_STUDIO_*` aliases. Empty strings no longer mask a valid legacy fallback.
- Added `npm run voice:preflight` / `scripts/voice-runtime-preflight.mjs`. It checks the selected narration file, URL protocol, credential length and configuration presence; it performs no provider request and never prints secret values.
- Added unit coverage for alias fallback, missing/short credentials, HTTPS enforcement, URL-embedded credential rejection, secret redaction, and Charon/model defaults.
- No production secrets or environment variables were created, copied, decrypted, or changed. A fresh Vercel Production inventory for `cadas-video-production` still reports zero environment variables.
- Merge-triggered main CI run: `50229282595`, pending at the time of this roadmap update.
- Remaining blocker: provide the approved server-side Voice Studio credential/bypass configuration to the video runtime, then run preflight and one owner-approved short Charon request. Only after Gemini provider metadata, valid WAV duration and SHA-256 are verified may G04-M01 O1 narration move from HOLD to generated; final MP4 remains gated on actual WAV and full render QA.


## 24.32 Voice Studio server-to-server runtime activated; O1 candidate v4 verified — 18 December 2026

- **Credential handoff is closed.** A new random CADAS_AUTOMATION_TOKEN was provisioned as a sensitive Production variable in Voice Studio and the same value was configured as sensitive CADAS_AUDIO_TOKEN in Video Production. Video Production also has CADAS_AUDIO_BASE_URL pinned to the verified Voice Studio deployment and CADAS_AUDIO_VERCEL_BYPASS configured. Secret values were never printed or committed. Unused bypass secrets created during setup were revoked; pre-existing team bypasses were preserved.
- **Production deployments are READY.** Voice Studio: dpl_34xzcgMZRmXsi9kzr7PXpnHDgm4o. Video Production: dpl_CDbAfsNTFQTmwpmjerqXdvmMGW9B, main commit 756dcee3c0186a2e4e651d05c4c25673e01b4631. Video Production runtime environment contains CADAS_AUDIO_BASE_URL, CADAS_AUDIO_TOKEN (sensitive), and CADAS_AUDIO_VERCEL_BYPASS (sensitive).
- Runtime preflight for the exact O1 narration returned READY_FOR_OWNER_APPROVED_TEST: base URL, token and deployment bypass configured; Charon and gemini-3.8-flash-lite-tts selected; no provider call during preflight and no secret printed.
- One real short Charon smoke request returned HTTP 200 from Gemini. Verified provider gemini, model gemini-3.8-flash-lite-tts, voice Charon, WAV signature, 468,044 bytes and matching provider/local SHA-256. This was a real provider response, not mock or test-tone audio.
- Full G04-M01 O1 narration was generated with Gemini/Charon in two TTS segments. WAV duration 415.47 seconds, size 19,942,604 bytes, SHA-256 0a9fbe1d82ab5a221824a0f82786f0288fa46b689d44149c95a2d45ada6fa1eb.
- **Final candidate render v4** was produced with HyperFrames 0.10.46: 1920×1080, 30 FPS, H.264/AAC, 11 scenes, 415.50 seconds, 25,160,796 bytes, SHA-256 3f5bbcd0a3010a1eecb506776d8475a3a3fb5aa04c2fb044e7ea32aa0641c80b. CADAS logo and lescadas.net are included.
- HyperFrames craft check: **PASS, zero errors, zero warnings, zero layout issues; 44/44 text contrast checks pass WCAG AA.** The fixes were merged through PR #53 (intentional static holds and place-value labels), PR #54 (recap numerals), and PR #55 (recap descriptions). Exact-head CI for all three PRs completed 7/7 SUCCESS.
- CADAS post-render media QA: **PASS** — full decode succeeded, zero black frames, zero frozen frames, audio peak -1 dBFS, audio silence ratio 0.17166, zero findings.
- The canonical scene plan still targets 360 seconds. Measured narration is 415.47 seconds, a 55.47-second variance. Candidate v4 uses a separately generated candidate plan with scene timings scaled proportionally to measured audio; the canonical plan was not silently overwritten. The candidate plan is hyperframes-scene-plan-candidate-v4.json.
- **O1 remains CANDIDATE_HOLD, not released.** Remaining gates: independent academic review and owner approval; explicit decision to retain the 6:55 duration or shorten/re-record the narration; integrated HTML checkpoint/pause validation; teacher and student trials; full G04 batch QA and final sign-off. Do not publish or describe this as a completed production lesson.
- No YouTube upload/publication occurred. Production queue remains disabled; no render-worker replica was scaled. WAV, MP4, candidate plan and manifests are available from the current temporary Vercel Sandbox artifact endpoint; binaries are not committed to Git or persistent object storage.
- **Artifact-retention constraint:** Vercel Sandbox snapshot creation returned HTTP 402 because the Hobby plan's snapshot-storage quota is exceeded. The provided Vercel CLI fallback was attempted but failed because the sandbox has no Vercel CLI credentials. The current candidate is served from an existing snapshot and temporary endpoint. To create further persistent snapshots, the account owner must delete unused snapshots or upgrade the Vercel plan. No billing change or deletion of existing user snapshots was performed.
- Main CI after PR #51 was verified SUCCESS 7/7 (run #50229282595). PR #53, #54 and #55 each passed exact-head CI 7/7 before merge. Latest main commit is 756dcee3c0186a2e4e651d05c4c25673e01b4631.


### 24.33 — O1 latest-main candidate v4b re-render and evidence correction (2026-12-18)

- This entry supersedes the earlier candidate-v4 binary hash/size recorded in section 24.32. The earlier render remains historical evidence; the latest-main rerender below is the current candidate. No source code changed after the renderer fixes in PRs #53–#55.
- Current main is `db562502e6ed995e660b6064725a26cf8821b0b1` (documentation-only PR #56). Exact main CI run [50237374817](https://github.com/saintmi/cadas-video-production/actions/runs/50237374817) completed **SUCCESS 7/7**. The renderer source used for this candidate is application commit `756dcee3c0186a2e4e651d05c4c25673e01b4631`; its matching Vercel deployment is READY.
- Video Production Vercel Production still has the three expected runtime variables: `CADAS_AUDIO_BASE_URL`, `CADAS_AUDIO_TOKEN` (sensitive), and `CADAS_AUDIO_VERCEL_BYPASS` (sensitive). Secret values were not decrypted, printed, copied to Git or exposed to client code.
- Revalidated the full O1 WAV and manifest: status `generated_verified`, provider `gemini`, model `gemini-3.8-flash-lite-tts`, voice `Charon`, 2 segments, **415.470 s**, **19,942,604 bytes**, SHA-256 `0a9fbe1d82ab5a221824a0f82786f0288fa46b689d44149c95a2d45ada6fa1eb`. A fresh hash of the WAV matched the manifest exactly.
- Rebuilt the HyperFrames worker from the latest renderer source and rendered **candidate v4b**. Output: `M01-C1-O1-hyperframes-candidate-v4b.mp4`, 1920×1080, 30 FPS, H.264/AAC, 11 compositions, **415.50 s**, **25,171,626 bytes**, SHA-256 `fbc63d9ce4de14b299a6f55fdebc516b0e30d1f71f5dbe698318bf567a175fde`.
- The associated candidate scene plan is `hyperframes-scene-plan-candidate-v4b.json`, derived from canonical plan SHA-256 `12b23c77dbc4cb15e92b88f7342694a9be80bcf9114889c72705f30e02229fae`. It records target 360,000 ms, measured narration 415,470 ms, and variance 55,470 ms. Proportional scene scaling is candidate-only and does not change the canonical plan.
- HyperFrames pre-render check: **PASS**; lint/runtime 0 errors and 0 warnings; layout 0 issues across 10 samples; motion 0 errors/warnings; craft 0 errors/warnings; audio 0 errors/warnings; contrast **44/44 WCAG AA**.
- CADAS post-render audit: **PASS**, no findings; full decode succeeded; 0 black frames; 0 frozen frames; audio peak -1 dBFS; silence ratio 0.17166.
- **O1 remains `CANDIDATE_HOLD`, not released.** The 55.470-second difference between the 6-minute plan and 6:55.47 narration still requires an academic/timebox decision. Do not shorten, speed up, or silently accept it without source-level review. Teacher and student trials, integrated HTML checkpoint/pause validation, owner/academic approval and G04 batch QA remain mandatory.
- The WAV, MP4, candidate plan and QA report are currently in a temporary Vercel sandbox. Creating a new snapshot failed with HTTP 402 because the team's Hobby snapshot-storage quota is exhausted. No plan upgrade, paid storage, deletion of existing snapshots, production queue activation, worker scaling, DB migration or YouTube publication was performed. Durable binary retention is still a release gate.

- G04-wide preflight was run against the canonical source set: **PASS_WITH_RELEASE_GATES_OPEN**, 9 chapters / 48 sessions (36 online, 12 manual), **0 structural failures**, 36 approval/publication warnings. All 9 chapters still have academic review PENDING, external audit NOT_RUN, owner review invalidated by raw/theme revisions, and 0 verified YouTube publication records. This confirms source/session structure only; it does not approve any chapter for release.


### 24.34 — Post-merge CI closure and binary-retention status (2026-12-18)

- PR #58 is merged to `main` as `d1dc9b0efebb3fc0d98be7a041eaa3ea3e0545b6`. The merge-triggered push workflow run [50238516174](https://github.com/saintmi/cadas-video-production/actions/runs/50238516174) is now **completed SUCCESS, 7/7**: player-browser-smoke, ai-authoring-worker-container-smoke, database-migration-smoke, verify, renderer-container-smoke, hyperframes-container-smoke and api-container-smoke.
- The earlier v4b QA evidence and hashes remain valid as historical evidence for the candidate that was rendered and audited. However, a subsequent attempt to reconnect to its Vercel Sandbox session returned `sandbox_stopped` (HTTP 410). The WAV and MP4 binaries are therefore no longer retrievable from that temporary session; do not present the prior temporary endpoint as a durable or currently available download.
- Git retains the source-bound narration manifest, candidate scene plan, QA report and G04 preflight summary, including the exact binary hashes. These metadata files do not contain the media bytes and do not satisfy durable binary retention.
- O1 remains `CANDIDATE_HOLD`. Before rerendering, establish an approved durable artifact destination (without silently upgrading a plan, deleting snapshots, or creating paid storage), then regenerate or retrieve the WAV and MP4 and verify fresh hashes against their manifests. The 55.470-second canonical-plan/narration variance, HTML checkpoint/pause validation, teacher and student trials, academic/owner approval, and G04 batch QA remain release gates.
- No production queue activation, worker scaling, database migration, deployment promotion, YouTube upload or publication was performed.


### 24.35 — O1 candidate v4c rerendered; binaries retained in a fresh Vercel snapshot (2026-12-18)

- Vercel project snapshot housekeeping was performed at the owner's request. The two oldest active snapshots were deleted and independently read back as `status=deleted`: `snap_6550b9ce596482e40c43e6a6cbbe` (1,596,899,567 bytes) and `snap_c5c7e33097864f21cd81f5316948` (1,641,712,900 bytes). An older snapshot was already deleted before this operation. The newer pre-existing snapshot `snap_2a1e40debc4f7aed9db5769da4be` was retained.
- The previous verified O1 narration WAV was recovered from the retained sandbox snapshot and revalidated against both its manifest and source script. It remains an actual Gemini / `gemini-3.8-flash-lite-tts` / Charon WAV: 415.470 s, 19,942,604 bytes, SHA-256 `0a9fbe1d82ab5a221824a0f82786f0288fa46b689d44149c95a2d45ada6fa1eb`; narration text SHA-256 `a0696ecca6c906bd007e7bfbaf6118b6044ad53b09e0f32dcd2ad6768e006a74` matches the current script. **The audio was reused, not regenerated in this rerun**; Vercel masks the sensitive token values from the available environment-variable retrieval, so no second TTS request was attempted and no credentials were exposed.
- Rebuilt the HyperFrames worker integration from the latest main source and rendered **candidate v4c** using the verified WAV and official CADAS logo/website lockup. Source commit: `7325539064da8657dd3e0a6dabd83cfe280a74ca`. Output: `M01-C1-O1-hyperframes-candidate-v4c.mp4`, 1920×1080, 30 FPS, H.264/AAC, 11 compositions, 415.50 s, 25,166,131 bytes, SHA-256 `83aa111efb4ac86b7539a95294f46015a7284b88a5f5c39ba42f7f0d8a8d5859`.
- HyperFrames pre-render check: **PASS** — lint/runtime 0 errors and 0 warnings; layout 0 issues across 10 samples; motion 0 errors/warnings; craft 0 errors/warnings; audio 0 errors/warnings; contrast 44/44 WCAG AA. CADAS post-render audit: **PASS**, no findings; full decode succeeded; 0 black frames; 0 frozen frames; audio peak -1 dBFS; silence ratio 0.17166037063778583.
- Candidate v4c scene plan remains separate from the canonical plan: canonical target 360,000 ms; measured narration 415,470 ms; variance 55,470 ms. Scene timing is proportionally scaled for candidate playback only; no canonical plan change or duration approval is implied.
- Re-ran G04 preflight: `PASS_WITH_RELEASE_GATES_OPEN`, 9 chapters / 48 sessions (36 online, 12 manual), 0 structural failures, 36 approval/publication warnings. Academic reviews remain PENDING, external audits NOT_RUN, owner reviews invalidated, and verified publication records remain zero.
- Full WAV, MP4, candidate plan, QA report and preflight output are retained in Vercel snapshot `snap_285f7a36c15f9961d238c96445c4`, verified `status=created`, 1,727,276,215 bytes, created 2026-12-18 07:03:24 UTC. The snapshot expires **2026-12-25 07:03:23 UTC** under the account's default seven-day snapshot retention. This is temporary snapshot retention, not permanent object storage; arrange a durable approved destination before expiry.
- Evidence metadata committed alongside this entry: `candidate-v4c.manifest.json`, `hyperframes-scene-plan-candidate-v4c.summary.json`, `exports/M01-C1-O1-hyperframes-candidate-v4c.qa.json`, and `g04-pilot-preflight-v4c.summary.json`. Binary WAV/MP4 are intentionally not committed to Git.
- **O1 remains `CANDIDATE_HOLD`, not released.** The 55.470-second duration variance still requires a source-level academic/timebox decision. HTML checkpoint/pause validation, teacher and student trials, academic/owner approval, and full G04 batch QA remain open. No production queue activation, worker scaling, DB migration, deployment promotion, YouTube upload or publication occurred.


### 24.36 — G04 HTML batch rebuilt; O1 mandatory checkpoint pause/resume verified (2026-12-18)

- PR #61 merged to `main` as `ea14ec160a7dc7911646f55b36d00ce2e7dbc343`. It adds a source-bound O1 checkpoint map, local MP4 SHA-256 verification, mandatory pause at the checkpoint, student response capture, local persistence, and resume after submission. No answer key is embedded in student HTML.
- Rebuilt all G04 student HTML from the canonical source set: **36 standalone HTML sessions across 9 chapters** and 12 manual sessions. `node scripts/backtest-g04-html-session-packages.mjs` returned **PASS, 36/36**. The builder creates draft HTML; it does not approve student release.
- Copied the verified v4c MP4 into the O1 student HTML media folder and ran `scripts/g04-html-browser-smoke.mjs` against the actual candidate media in Chromium. **PASS**: video loaded with expected duration, paused at 311.603 s, required a student answer, persisted the answer and completion locally, and resumed playback. The same smoke also covered all 36 standalone session pages, feedback gates, staged hints, answer save/resume and learner/session-scoped reset.
- Only `M01-C1-O1` has a verified MP4 in this pilot. The other 35 online sessions retain the interactive-material fallback until their own media assets are generated and verified. The HTML batch is therefore a controlled candidate package, not a complete video batch.
- Candidate ZIP for review contains all 36 HTML files and the O1 MP4 (23,237,975 bytes). It is served through a temporary Vercel Sandbox endpoint while the session remains alive; do not treat that endpoint as permanent storage. The prior v4c snapshot expires 25 December 2026 and does not include the later HTML batch; preserve/download the ZIP before the temporary server stops.
- Main app integration remains open: the existing package upload route stores a single HTML file in Vercel Blob and does not yet ingest referenced MP4 assets. Implement and test an approved server-to-server media ingestion path before uploading the package into the CADAS app. Do not set a temporary `vercel.run` URL as the package `contentUri`.
- G04 preflight remains `PASS_WITH_RELEASE_GATES_OPEN`: 9 chapters / 48 sessions, 0 structural failures, 36 approval/publication warnings. Academic review, external audit, owner approval, two teacher trials, two student trials, durable media storage and Full Release remain open.
- No production app deployment, database migration, production queue activation, worker scaling or YouTube publication occurred.


## 24.37 — Dedicated CADAS App MP4 ingest credential and uploader (2026-12-18)

**Implementation PR:** [#63](https://github.com/saintmi/cadas-video-production/pull/63) — open, CI pending.

- Created the dedicated Production-only sensitive variable `CADAS_PACKAGE_MEDIA_INGEST_TOKEN`; its value is shared only with CADAS App through Vercel environment configuration and is never logged or printed.
- Added `CADAS_APP_BASE_URL=https://lescadas.site` for the canonical app origin.
- Added `scripts/upload-cadas-package-media.mjs` and `npm run media:upload:cadas`. The helper requires HTTPS, package code/version, a non-empty MP4 <=250 MiB, computes SHA-256, authenticates with the dedicated Bearer token, and verifies the returned receipt.
- Upload remains explicit/manual; no automatic publish, DB registration, deployment or YouTube action is triggered. After both PRs pass CI, the first controlled ingest must validate Blob availability, exact SHA-256 and URL reachability before the generated HTML is rewritten to the durable media URL.


## 24.38 — Full production audit, deployment guard and cross-repository gap report (2026-12-18)

**Audit report:** [docs/audits/FULL-PRODUCTION-GAP-AUDIT-2026-12-18.md](docs/audits/FULL-PRODUCTION-GAP-AUDIT-2026-12-18.md)

**Audited baseline:** main commit `c7e7df7031f888c9873fe820aa353d849f24fdf8`; latest main CI run `50259066476`, **SUCCESS 7/7**. PR #63 is merged; the previous section 24.37 statement that PR #63 was open/CI pending is historical and superseded by this entry.

**Vercel Git auto-deploy guard:** on 18 December Vercel accepted `commandForIgnoringBuildStep=exit 0` for the CADAS Video Production project. Exit 0 skips/cancels Git-triggered builds; GitHub Actions remains active. The project is still Git-linked, so canceled deployment records may still appear. The current Vercel project-read response does not echo this field; a real skipped-push verification remains open. Deployment Policies were rejected because the team is on Hobby (`pro_plan_required`). No production deployment, DB migration, queue activation, worker scaling or publication was triggered by this setting change.

**Cross-repository media-ingest correction:** CADAS App PR #16 and Video Production PR #63 are merged; App Production deployment `dpl_AXkVeaSK7HawVrRwJW5DKHD3wyFF` is READY and its unauthenticated ingest probe returned 401, confirming the route/auth guard only. The authenticated upload has not been verified. The implementation's 250 MiB request cap is not achievable through the current Vercel Function proxy on the Hobby plan: the documented default request-body cap is 4.5 MB, and the 20 MiB beta requires Fluid Compute/Performance 4 GB. The current O1 MP4 is approximately 25.2 MB. Treat G-01 as P0; replace the function-proxy upload with authorized direct-to-Blob or private S3 upload and server-side finalization before claiming media ingest complete. See the audit report for official Vercel references and acceptance criteria.

**Current factual release state:**
- G04: 9 chapters / 48 sessions (36 online + 12 manual), zero structural failures, 36 approval/publication warnings.
- HTML: 36/36 candidate HTML session backtest PASS; O1 checkpoint/pause/resume Chromium smoke PASS against actual v4c candidate.
- Media: only M01-C1-O1 has a verified MP4 candidate; other 35 online sessions have no verified MP4.
- O1: `CANDIDATE_HOLD`; 415.470 s narration vs 360.000 s canonical plan (+55.470 s). Technical media QA PASS does not resolve academic/timing/owner gates.
- Retention: current WAV/MP4 binaries remain in temporary snapshot `snap_285f7a36c15f9961d238c96445c4`, due to expire 25 December 2026; durable object-storage read-back is not proven.
- AI authoring: dedicated worker/queue and billing safeguards pass disposable CI, but production migrations 0012–0014, pricing policy, private storage/credentials and worker activation are not complete; queue remains disabled.
- YouTube: zero verified G04 publication records.
- Application trial/Full Release: no teacher/student trial evidence; application requires two distinct teacher PASS and two distinct student PASS records on the same artifact hash.
- Latest CI: 7/7 PASS; this does not imply production runtime, academic approval, publication, trial or release.

**Execution order from the audit:** (1) fix media upload size/architecture; (2) establish durable media retention; (3) resolve O1 timing/source/academic disposition; (4) generate and QA remaining G04 videos; (5) complete exact-hash package ingestion and binding; (6) verify YouTube processing/publication; (7) run app teacher/student trials; (8) only then consider separately authorized production DB/queue/worker activation; (9) scale Mathematics grades 4–9; (10) expand to other subjects with their own source/validator adapters.

**Status:** PARTIALLY APPLIED — NOT PRODUCTION-COMPLETE. Preserve candidate-first HTML generation: academic HOLD, trial, app readiness and Full Release must not block safe candidate generation/handoff, but remain release gates in the application.


## 24.39 — Marathon P0–P2: Mathematics-only production completion (2026-12-18)

**Scope:** Mathematics Reguler G04–G09 only. Bahasa Indonesia, IPA and English are explicitly out of scope for this execution track.

**Canonical baseline (CI main run 50263831587):**
- 54 chapter dossiers structurally reconciled against `grade-4-9-session-planning.md`.
- 80 cycles / 320 sessions: 240 online HTML baseline + 80 manual clinics.
- Grade allocation: G04 9 chapters/36 online; G05 9/36; G06 8/39; G07 9/36; G08 10/48; G09 9/45.
- This is a planning baseline, **not** proof that 240 HTML outputs, approved content, videos or trials already exist.
- Existing `curriculum:math:audit` reports RECONCILED for structure only. The new `math:content-audit` in PR #66 adds placeholder, session-map, HTML/MP4 and approval evidence by chapter; it is initially non-blocking so the first baseline can be captured without hiding the actual gaps.

### P0 — unblock reliable media handoff and retention

1. Replace MP4 bytes through the CADAS App Function with a single-path, ten-minute Vercel Blob presigned PUT grant; constrain the grant to package/version/hash pathname, exact maximum byte size and `video/mp4`.
2. Finalize server-side by reading the uploaded object back and verifying byte size, content type, MP4 `ftyp` signature and SHA-256 before returning a receipt.
3. Video Production uploader streams the local file directly to Blob and requires an exact receipt match. App implementation is PR #17; uploader implementation is PR #65 (CI SUCCESS 7/7 on commit `e19fff9`). PR #17 must pass all application CI before merge.
4. The existing App Blob store is currently configured as **public** by the previous implementation. Direct upload removes the Function payload limit but does not change the store's access class. Before binding media into paid/student-restricted packages, choose and provision a private Blob store or private S3-compatible destination plus authenticated read delivery. Do not imply a public Blob URL is access-controlled.
5. Acceptance: deploy both approved changes, perform one real O1 upload, verify Blob read-back size/hash/MP4 signature and URL behavior, then retain the MP4 plus WAV, transcript, scene plan, thumbnail, QA and manifest in durable storage. No package DB binding until this is proven.

### P1 — complete G04 candidate production and application handoff

1. Keep G04's 36/36 HTML candidate backtest green.
2. Resolve O1's measured narration duration 415.470 s against the canonical 360.000 s plan (+55.470 s); update source/scene plan only after a documented pedagogical decision, then regenerate and re-audit the exact hash.
3. Produce and audit the remaining 35 online-session MP4s in resumable bounded batches. Each session requires source-bound narration, visual mapping, checkpoint timing, thumbnail/metadata, decode/media QA and SHA-256 manifest.
4. Preserve candidate-first behavior: academic/owner HOLD does not stop safe candidate generation, but no HOLD candidate may be bound as released or published.
5. Complete app package binding, exact-version manifest, student-safe access policy and player verification. Then complete YouTube processing/re-fetch verification only after release approval.
6. Run the application trial workflow on the exact same package hash: two distinct teacher PASS and two distinct student PASS trials; revisions require new hashes and fresh trials.
7. Do not activate production AI/render queues, apply production migrations, scale workers or publish to YouTube without the separate owner authorization required for each action.

### P2 — complete the Mathematics factory for G05–G09

1. Audit all 54 dossiers for actual authored content, not just file presence. Fill raw materials, thematic concepts, validated Cara Cepat/NO_VALID_SHORTCUT decisions, worked examples, problem banks, answer validators, misconceptions, hints/feedback and complete online/manual session maps.
2. Generate the 240 online HTML sessions using a generalized, resumable batch runner. Retain per-chapter source fingerprints, output hashes, attempts, failures, retry/resume state and QA evidence; never mark a placeholder or mapping-only dossier as generated material.
3. Build a generic Mathematics authoring job contract across G04–G09; do not keep the current G04-M01/O1-only worker restriction as the production boundary. Each AI job must pin canonical sources, grade/chapter/session, prompt/model, budget and usage sidecar; private assessment remains outside student HTML.
4. Complete a bounded, cost-capped pilot only after provider credentials, approved price policy, production DB/storage and worker identities are verified. The current worker/queue CI is not proof of production activation. No live Gemini spend is initiated by this roadmap update.
5. Add grade-level academic/technical QA, exact source traceability, HTML player/browser checks, accessibility/visual checks, answer-key leakage checks and cross-chapter prerequisite/coherence audits. Require independent/owner approval before release.
6. Acceptance: 54/54 dossiers content-ready for review; 240/240 online HTML candidates built and backtested; every session's manual-clinic guide mapped; all failures resumable; candidate/review/release status reconciled; no unsupported production claim.

**Execution status at entry:** PARTIALLY APPLIED. The curriculum allocation is reconciled; G04 has 36 HTML candidates and one held MP4 candidate. The direct-upload implementation is in PR #17/#65; content readiness audit is in PR #66. No live upload, private storage provisioning, provider spend, production DB migration, queue activation, worker scaling, YouTube publication or teacher/student trial is claimed.


**Progress update (18 December 2026, after the audit baseline):**
- Video Production PR #65 (direct Blob uploader) merged to main as `ec848a16`; exact-head CI passed 7/7. The project's `Ignored Build Step=exit 0` guard skipped Git auto-deploy after the merge: no new deployment record exists for `ec848a16`; latest READY Production remains the older `dd2912d` deployment.
- CADAS App PR #17 (direct upload grant + read-back finalizer) merged to main as `dac5b014`; exact-head CI passed 4/4. Its Production deployment was not created: Vercel rejected the deployment request with HTTP 402 `api-deployments-free-per-day` and a 24-hour retry window. Latest App Production remains commit `666fb4a8`. Do not bypass the quota or change billing.
- Therefore the P0 code fix is merged in both repositories, but not yet live and not yet exercised by an authenticated O1 upload. The previous 250 MiB Function-body route has been replaced in source with a scoped direct-to-Blob upload/finalize protocol.
- The current Blob store access mode remains public. Treat media URLs as public; do not claim private student/member access until a private store and authenticated read-delivery path are separately configured.
- PR #66 contains the Mathematics content-readiness audit and P0–P2 roadmap. Its latest CI is being rerun after correcting the distinction between authored-content gaps and academic/owner approval gates.


**Vercel preview suppression update (18 December 2026):**
- In addition to `commandForIgnoringBuildStep=exit 0`, Vercel accepted `previewDeploymentsDisabled=true` for the CADAS Video Production project.
- This explicitly disables Preview deployments; the Ignored Build Step skips Git-triggered builds. GitHub Actions remains the CI source of truth.
- A CANCELED preview record `dpl_GGBDoemrBaAHyQAmDL5rcMTrmZct` was created before the Preview-disable setting was applied. No new deployment has been observed after the setting update. The project remains Git-linked; do not interpret the old canceled record as a successful build or release.


---

## 24.39 — Mathematics TKA session allocation metadata reconciliation (2026-12-18)

**Scope:** TKA Matematika SD Kelas 6 (T6M-01–06) and SMP Kelas 9 (T9M-01–10). This is metadata/mapping reconciliation only; it does not mean content approval or release.

**Finding:** all 16 TKA dossiers had source mapping and the required dossier documents, but their machine-readable session allocation was still pending/absent. The canonical session planning already specifies the allocations; leaving the metadata pending made automated batch planning incomplete.

**Correction:** added sessionArchitecture and matching designDecisions to all 16 TKA chapter.json files using the canonical 3-online + 1-manual per-cycle contract.
- T6M: 9 cycles / 36 sessions (27 online, 9 manual).
- T9M: 13 cycles / 52 sessions (39 online, 13 manual).
- **TKA total: 22 cycles / 88 sessions (66 online, 22 manual).**

**Combined Mathematics allocation baseline:** 54 Regular chapters = 80 cycles / 320 sessions; 16 TKA domains = 22 cycles / 88 sessions; **70 Mathematics dossiers = 102 cycles / 408 sessions (306 online + 102 manual)**, subject to the canonical planning version and subsequent exact-head validation. The G05 Regular corrections are being carried in PR #76; other Regular metadata was checked against the planning tables.



**Automation gap discovered during P0 audit:** `scripts/audit-mathematics-curriculum.mjs` reconciles Regular G04–G09 only; `scripts/audit-mathematics-content-readiness.mjs` scans Regular SD/SMP roots and explicitly excludes TKA; `scripts/run-g04-html-batch.mjs` and the G04 HTML builder remain G04-specific. Therefore, complete dossier inventory and session metadata do **not** mean TKA readiness audit or end-to-end Math K4–9/TKA HTML generation is automated. Add a dedicated follow-up to extend deterministic audit coverage to TKA and build a provider-neutral, resumable batch workflow for all Mathematics tracks after their content dossiers are ready. Keep AI provider calls and production queue activation separately gated.

**Release boundary:** TKA productionStatus remains unchanged (source-mapped dossier, not falsely promoted to academic draft/approval). This change only fills the missing canonical allocation metadata. No AI provider calls, production DB migration, queue activation, worker scaling, Vercel deployment or publication occurred.

---

## 24.38 — G05 Mathematics content batch and canonical allocation reconciliation (2026-12-18)

**Scope:** Matematika Reguler Kelas 5 SD only. This entry records content authoring and mapping reconciliation; it is not an academic approval or release record.

**Canonical allocation audit:** compared all nine G05 dossier chapter.json files against production/curriculum/mathematics/regular/grade-4-9-session-planning.md.
- G05-M01: 1 cycle / 4 sessions.
- G05-M02: 1 cycle / 4 sessions.
- G05-M03: 2 cycles / 8 sessions.
- G05-M04: 2 cycles / 8 sessions.
- G05-M05: 1 cycle / 4 sessions.
- G05-M06: 1 cycle / 4 sessions.
- G05-M07: 2 cycles / 8 sessions.
- G05-M08: 1 cycle / 4 sessions.
- G05-M09: 1 cycle / 4 sessions.
- **Reconciled total: 12 cycles, 48 sessions, 36 online and 12 manual.** Deterministic audit of all nine metadata files: PASS.

**Corrections made in the current content PR:**
- M03 expanded from one to two cycles: cycle 1 covers factors, multiples, primes/composites; cycle 2 covers prime factorization, KPK/FPB and context selection. Question/validator bank expanded to 32 items.
- M04 expanded from one to two cycles: cycle 1 covers fraction meaning/equivalence/comparison; cycle 2 explicitly teaches addition/subtraction and contextual transfer. Bank expanded to 32 items.
- M07 expanded from one to two cycles: cycle 1 covers perimeter/area fundamentals; cycle 2 covers composite shapes, duration and angles. Bank expanded to 32 items.
- M08 and M09 dossiers authored with raw materials, thematic concepts, source references, metadata, session plans and 16 items/validators each. M09 pictogram example corrected to keep whole-item counts.

**Delivery status:** M01–M09 dossiers exist. M03/M04/M07 corrections and M08/M09 authoring are in PR #76; exact-head CI is running. M04/M05 and M06/M07 prior content PRs #69 and #70 are merged; their allocation correction is carried in PR #76.

**Release boundary:** all changed dossiers remain CONTENT_DRAFT_READY_FOR_ACADEMIC_REVIEW. The current work does not claim claim-level source verification, independent academic approval, final lesson HTML, narration/audio, MP4, student trial or release readiness. No production DB migration, AI queue activation, worker scaling, Vercel deployment or YouTube publication was performed.

---

## 24.40 — Extend Mathematics readiness audits to TKA (2026-12-18)

**Finding:** the previous readiness audit scanned only Regular SD/SMP folders, while the curriculum reconciler covered Regular G04–G09 only. TKA dossiers were therefore outside automated Mathematics content-readiness reporting even after their session allocations were populated.

**Implementation in this change:**
- Extend `scripts/audit-mathematics-content-readiness.mjs` to scan Regular SD/SMP and TKA SD/SMP roots, recognize T6M/T9M session IDs and report T6M/T9M grade groups separately.
- Add `scripts/audit-mathematics-tka.mjs` to parse the two canonical TKA planning sections, validate all 16 domain allocations, compare dossier metadata and check required dossier files.
- Add deterministic Vitest coverage for TKA plan parsing, invalid allocation rejection, metadata reconciliation and the 70-dossier readiness inventory.
- Add `npm run math:tka:audit`.

**Expected evidence:** TKA allocation reconciliation should report 16/16 domains, 22 cycles, 88 sessions (66 online + 22 manual). The all-Mathematics readiness audit should report 70 dossiers and deliberately mark the TKA dossiers with content gaps until their placeholders are replaced by complete academic content.

**Release boundary:** this makes gaps visible; it does not close them. TKA raw materials/thematic concepts remain drafts with placeholders, no independent academic review, and no release. No AI provider calls, production DB migration, queue activation, worker scaling, Vercel deployment or publication occurred.


---

## 24.41 — G04 resumable batch proof, full Mathematics inventory, and G06R content continuation (2026-12-18)

### Exact-head main CI
- Main `93f57368073cf76c80ba903b9a13ac71be9353bb`, CI run `50275814309` (#2011): **7/7 jobs PASS**.
- Verify passed deterministic source fingerprint without provider access, raw/theme/session synchronization, narration pronunciation/TTS sync fixtures, arithmetic worked-example fixtures, G04-M09 integration, session delivery map, video segment mapping, local YouTube metadata/thumbnail package, HTML player compile, bounded parallel HTML batch with retry/resume, idempotency/resume backtest, 36 online-session HTML count, content readiness audit, preview/release hold and publication-link verification.
- Disposable DB job passed migration replay, queue lifecycle, AI authoring queue budget/private RLS, S3-compatible private object storage, expired-lease recovery and transactional outbox. Container smoke passed API, FFmpeg renderer, HyperFrames 1080p synthetic render and isolated AI worker. This is CI evidence only; no production queue/worker activation or paid provider invocation.

### G04 current delivery evidence
- 9 chapters / 48 sessions / 36 online + 12 manual.
- Build artifact contains 36 standalone student HTML sessions; builder batch is idempotent and resumable in CI.
- Preflight: `PASS_WITH_RELEASE_GATES_OPEN`. Source hashes are recorded, but academic review is pending, external audit has not run, owner review was invalidated by source revision, and verified YouTube publication records = 0.
- Readiness evidence reports 0 final G04 lesson MP4 files. HyperFrames 1080p artifact is a synthetic smoke MP4, not a G04 lesson. Local YouTube thumbnail/metadata package is not publication.
- Teacher private answer key exposure is held for separate access-control review.

### Current Regular Mathematics audit
- Canonical Regular inventory: 54 dossiers, 80 cycles, 320 sessions (240 online + 80 manual). Curriculum audit found no missing dossiers or allocation gaps, but title mismatches on G06R-M01 and G06R-M03 caused `RECONCILIATION_REQUIRED`.
- Expanded readiness inventory includes Regular + TKA: 70 total; 23 `READY_FOR_ACADEMIC_REVIEW`, 47 `CONTENT_GAP`, 70 approval gates open.
- Regular-only: G04 9/9, G05 9/9, G06R 5/8, G07 0/9, G08 0/10, G09R 0/9. TKA separately: T6M 0/6 and T9M 0/10; do not fold TKA into Regular acceptance.

### G06R-M06–M08 content PR
- PR #83: [Complete Grade 6 Regular content M06–M08](https://github.com/saintmi/cadas-video-production/pull/83).
- Candidate raw materials and thematic concepts added for spatial solids/views/grid maps, data/introductory probability, and integration/transition to SMP. Each has 20 candidate items with answer validators, misconception feedback and canonical session mapping. M06 = 6 online + 2 manual; M07/M08 = 3 online + 1 manual each.
- Corrected G06R-M01 and M03 manifest canonical titles to match the plan. PR head `c53a29897830c36ad5090ab1d99f40f7fbd52c1b`; exact-head CI #2014 is pending. Do not merge until all required jobs pass and readiness confirms G06R 8/8 without placeholders.

### Remaining acceptance order
1. **P0 upload:** App PR #17 is merged but not live because Vercel App production deployment was blocked by HTTP 402 daily quota. Verify authorize → direct Blob PUT → finalize/read-back SHA-256 only after a permitted deployment; no quota bypass/billing change. Existing Blob store is public, not suitable for restricted membership media.
2. **P1 G04:** CI proves deterministic 36-file HTML batch and resumability, not final lesson video. Complete source-locked narrative, storyboard, CADAS Voice audio, HyperFrames lesson render, transcript/subtitle, duration/audio sync, page mapping, checkpoint correctness, MP4 integrity and HTML binding. Candidate/HOLD until academic/external/owner gates and teacher/student trial evidence are separately recorded.
3. **P2 Regular G06R:** merge PR #83 only after CI; then author G07 (9 chapters), G08 (10), G09 Regular (9) with source mapping, complete raw materials/thematic concept, examples, candidate item bank/validator, misconception feedback and session maps. Parallelize only with pinned mapping and stable validators.
4. TKA remains visible in the 70-dossier audit but out of Regular G04–G09 acceptance unless scope is expanded.
5. Production DB migration, production queue/worker activation, paid AI generation, Vercel production deployment, membership access changes and YouTube publication remain separately gated.

**Status:** Main CI 7/7 PASS; G04 resumable HTML batch CI PASS; G04 36 HTML produced; final lesson MP4 = 0; no verified YouTube publications; P0 live upload proof blocked; PR #83 awaiting exact-head CI; Regular P2 readiness before PR #83 merge = 23/54. No chapter is promoted to academic approval or release by this entry.

## 24.42 — G04-M05 local HyperFrames pilot alignment and next execution gate (2026-12-19)

### Purpose

Record the local HyperFrames pilot as a controlled technical validation step for G04-M05. This section does not replace the canonical curriculum, chapter dossier, or existing release gates.

### Source of truth and design constraints

- `production/README.md` and `production/curriculum/mathematics/regular/grade-4-9-session-planning.md` remain mandatory production references.
- The G04-M05 canonical dossier remains the academic source of truth.
- The existing manually revised 11-page Canva design remains the visual source. Do not create a replacement deck.
- Export and map the existing Canva pages to renderer scenes. HyperFrames must preserve the approved visual identity while adding narration, timing, subtitles, and appropriate animation.
- The superseded or HOLD production package is not an authority for overriding the canonical dossier.
- Fraction instruction must preserve the approved progression: meaning and models, equivalent fractions, and simplification by dividing numerator and denominator by the same non-zero factor. Simplification remains in Grade 4.

### Local pilot verification requirements

A successful Docker build or synthetic smoke MP4 is not proof that the actual instructional lesson is complete.

Before declaring the G04-M05 video candidate technically verified, record evidence for:

1. Actual lesson video output, distinguished from synthetic smoke output.
2. Real narration generated with the approved Charon voice; silent placeholders do not qualify.
3. Audio/video stream inspection, duration, non-silence, clipping, and synchronization.
4. Correct mapping of all required Canva pages to scenes.
5. Visual inspection of the rendered output against the approved Canva source.
6. Transcript and subtitle alignment.
7. Required learning checkpoints and corresponding HTML Player interaction.
8. Source, narration, visual, checkpoint, and output hashes bound in a manifest.
9. A machine-readable QA report with explicit PASS, HOLD, or FAIL results.

### Candidate-first execution

- Continue the local laptop pilot first.
- Produce a traceable candidate package and evidence before application handoff.
- Do not block safe candidate generation or handoff merely because academic approval, application readiness, or human trial evidence is pending.
- Keep all unresolved release gates explicit. Candidate readiness must not be represented as release approval.
- Scale the pipeline to subsequent chapters only after the pilot demonstrates a reproducible and verifiable workflow.

### Release and operational restrictions

- Full release trial quorum requires at least two distinct teachers and two distinct students to PASS on the same artifact hash.
- One teacher and one student provide preliminary feedback only; they do not satisfy the full release quorum.
- No production queue or worker activation, paid AI calls, database migrations, Vercel deployment, GHCR push, remote media upload, or YouTube publication without separate authorization.

### Current disposition

ACTIVE — local technical pilot.

NOT YET VERIFIED — completion of the actual G04-M05 instructional video and its full evidence package.

A synthetic smoke MP4, Docker image, or successful renderer invocation must not be reported as a completed lesson video. No production release or publication approval is implied by this section.


## 24.49 — G05-M01 session evidence volume and explicit item map (2026-12-20)

### Finding
The G05-M01 raw-materials dossier defined session evidence targets of 10 items for O1, 12 for O2 and 10 for O3 (32 item exposures), but the authored bank contained only 20 items and did not explicitly map question IDs to online sessions. Dossier presence and a complete session-focus table therefore did not prove that the three sessions had their required item banks.

### Candidate correction
- Added candidate items G05-M01-Q021–Q032, bringing the source bank to 32 uniquely identified items.
- Added an explicit session map: O1 = Q001–Q005 and Q020–Q024 (10); O2 = Q006–Q011, Q019 and Q025–Q029 (12); O3 = Q012–Q018 and Q030–Q032 (10).
- Added `scripts/audit-g05-m01-session-items.mjs` and `npm run math:g05:m01:session-audit`; CI now checks contiguous IDs, non-empty prompts/answers/validators, exact per-session counts, complete coverage and no duplicate assignment.
- A read-only execution of the same deterministic checks against the branch content returned 32/32 unique IDs, 3/3 session maps and 10/12/10 mapped items.

### Status and release boundary
**CANDIDATE AUTHORING / TECHNICAL VALIDATION IN PROGRESS.** The new questions and map remain DRAFT AKADEMIK; no external academic audit, owner approval, HTML generation, app handoff, teacher/student trial or release is claimed. Keep answer keys and validators out of student HTML. Canonical allocation remains one cycle, three online sessions and one manual clinic.

CI exact-head run for PR #100 is pending. Do not mark the chapter fully ready until the new deterministic CI gate passes and the content receives the required academic review.


## 24.50 — Exact-head CI closure and parallel work checkpoint (2026-12-20)

### G05-M01 session-map gate
- PR #100 head `e42ed0e37815340f7dca545cd17f7b4118e08433` completed exact-head CI run #2142 (`50617992853`) with **7/7 jobs PASS**.
- The `verify` job passed the G05-M01 session-item audit, G04 resumable HTML batch/idempotency checks, canonical G04 online-session HTML count, Mathematics content-readiness audit, and HTML release-hold backtests.
- API, AI authoring worker, HyperFrames renderer, FFmpeg renderer, disposable database/migration + durable queue/RLS/S3 recovery, and Chromium player jobs all passed.
- This is reproducible technical evidence for the PR head only. It does not establish academic correctness, approval, HTML generation for G05-M01, trial, or release.

### G04-M05 Canva map disposition
- PR #99 exact-head CI #2139 remains **7/7 PASS**.
- The 8-page canonical Canva design `DAHdfAimB3w` has a text-derived provisional map: pages 2–3 → C1-O1; page 4 → C1-O2; page 5 → C1-O3; page 6 → C2 visual reference only; pages 7–8 excluded/hold.
- Pixel-level thumbnail inspection was not available from the connector response. Therefore the mapping remains `PROVISIONAL_TEXT_ONLY`; do not claim visual QA or render the lesson video from this map as approved.
- Actual lesson narration, subtitles, MP4, scene sync and immutable lesson evidence remain outstanding.

### Parallel track boundary
- App PR #20 exact-head CI #975 is 4/4 PASS; migration 0022 and production deployment remain owner-gated and untouched.
- Continue HTML-first package integration independently of final lesson video. Do not let video/Canva visual QA block student-safe HTML work.
- PRs #99 and #100 remain open/unmerged. No production DB mutation, Vercel deployment, paid provider run, media upload, or YouTube publication was performed.

**Status:** G05-M01 automated session map CI PASS; G04-M05 Canva map provisional text-only; G04 HTML regression PASS; full G04–G09 HTML target and release gates remain open.


## 24.51 — G05-M02 candidate item coverage and session map (2026-12-20)

### Finding
The existing G05-M02 bank contained 16 items while its canonical online session evidence targets were 10 + 10 + 8 = 28. The session focus table alone did not establish sufficient item evidence volume.

### Candidate correction
- Added G05-M02-Q017–Q028 (12 candidate items), bringing the bank to 28 items.
- Explicit session mapping:
  - M02-C1-O1: Q001–Q004, Q009–Q010, Q017–Q020 = 10.
  - M02-C1-O2: Q005–Q008, Q011–Q012, Q015–Q016, Q021–Q022 = 10.
  - M02-C1-O3: Q013–Q014, Q023–Q028 = 8.
- Added `scripts/audit-g05-m02-session-items.mjs`, registered `npm run math:g05:m02:session-audit`, and added a required CI verify step.
- Read-only deterministic validation against the branch source confirmed 28 item rows, contiguous Q001–Q028, all 28 mapped exactly once, and exact 10/10/8 session counts.

### Academic and release boundary
All 12 added items and the new mapping remain DRAFT AKADEMIK / REVIEW REQUIRED. The checks prove completeness and mapping consistency, not correctness of academic level, independent review, approval, student HTML generation, trial, or release. Keep reference answers and validators out of student HTML.

**CI disposition:** the G05-M02 CI step has been added to the workflow; exact-head CI completion is pending. PR #100 remains open and unmerged.


## 24.52 — G05-M03/M04 session evidence audit findings (2026-12-20)

### Inventory findings
- G05-M03 contains 32 question rows and six online sessions across two cycles. Its source currently provides session focuses but no explicit question-ID-to-session map and no per-session item-count acceptance targets.
- G05-M04 also contains 32 question rows and six online sessions across two cycles. Its source provides session focuses but no explicit question-ID-to-session map and no per-session item-count acceptance targets.
- A raw bank total of 32 is not evidence that each of the six sessions has suitable coverage. Nor should an even split be assumed without an agreed item-exposure policy.

### Safe next action
- Keep G05-M03/M04 at candidate status. Do not create arbitrary session assignments or claim a mapping pass based only on bank size.
- Establish session-level coverage targets from the canonical learning design / authoring policy first, then map existing questions by concept, difficulty, misconception and evidence type.
- Once targets and mappings are explicit, add deterministic audits for contiguous IDs, required prompt/answer/validator fields, session coverage, no duplicate assignment, and alignment between each item and the session focus.
- The G05-M01 and G05-M02 pilots establish the initial audit pattern, but their item-count targets are not a universal default for all chapters.

**Status:** G05-M01 has an exact 32-item 10/12/10 map; G05-M02 has an exact 28-item 10/10/8 map awaiting exact-head CI. G05-M03/M04 each have 32 source items but remain unmapped pending explicit session coverage targets.


## 24.53 — G05-M03/M04 candidate session maps and deterministic coverage gate (2026-12-20)

### G05-M03
- Expanded the bank from 32 to 39 items with Q033–Q039 to strengthen factor/multiple representation and early-cycle grouping/pattern evidence.
- Added candidate mapping for all six online sessions: C1-O1 5, C1-O2 4, C1-O3 5, C2-O1 5, C2-O2 11, C2-O3 9.
- The map follows the documented session focus: concrete factor/multiple and array work in Cycle 1; prime factorization, KPK/FPB computation and context selection in Cycle 2.

### G05-M04
- Added candidate mapping for all 32 existing items across six online sessions: C1-O1 2, C1-O2 5, C1-O3 7, C2-O1 7, C2-O2 6, C2-O3 5.
- Corrected the map to include Q015, the equal-denominator addition misconception item, in the Cycle 1 guided-practice evidence.

### Automated checks
- Added `scripts/audit-g05-m03-m04-session-items.mjs`, package script `math:g05:m03:m04:session-audit`, and a required CI step.
- Read-only deterministic validation against branch sources confirmed 39/39 G05-M03 and 32/32 G05-M04 items are mapped exactly once across all six sessions, with stated row counts matching the item ranges.
- This audit checks structural completeness and unique assignment only. It does not validate mathematical quality, age appropriateness, difficulty progression, assessment balance, or academic approval.

**Academic/release boundary:** all G05-M03/M04 maps and new M03 items remain DRAFT AKADEMIK / REVIEW REQUIRED. Student HTML generation and release remain blocked until academic review and canonical manifest conversion.


## 24.54 — G05-M05/M06 bank expansion and session evidence mapping (2026-12-20)

### G05-M05 — Desimal dan persen
- Expanded candidate bank from 16 to 28 items (Q017–Q028).
- Mapped all items to the three canonical online sessions: O1 10, O2 10, O3 8.
- Coverage follows decimal place value/fraction-decimal representation; percent as per hundred; decimal ordering and simple money contexts.

### G05-M06 — Pola, rasio satuan dan proporsi awal
- Expanded candidate bank from 16 to 28 items (Q017–Q028).
- Mapped all items to the three canonical online sessions: O1 10, O2 10, O3 8.
- Added examples that distinguish additive from multiplicative patterns, establish unit rate, and detect non-proportional contexts with fixed fees.

### Deterministic coverage
- Added `scripts/audit-g05-m05-m06-session-items.mjs`, package script `math:g05:m05:m06:session-audit`, and required CI verify step.
- Read-only validation confirms 28 contiguous items per chapter, all prompt/answer/validator fields present, all three sessions mapped, and each item assigned exactly once with 10/10/8 counts.
- The existing M03/M04 audit similarly validates 39/39 and 32/32 items across six sessions.

**Academic/release boundary:** all additions and maps remain DRAFT AKADEMIK / REVIEW REQUIRED. Deterministic coverage is not an academic approval. Do not expose reference answers/validators in student HTML. Latest exact-head CI remains pending.


## 24.55 — G05-M07/M08/M09 candidate bank and session map expansion (2026-12-20)

### G05-M07 — Measurement, perimeter, area, time and angles
- Expanded bank from 32 to 40 candidate items (Q033–Q040).
- Mapped all 40 items across six canonical online sessions: C1-O1 6, C1-O2 7, C1-O3 6, C2-O1 5, C2-O2 12, C2-O3 4.
- The map separates basic perimeter/area concepts, basic shape calculations, context selection, composite shapes, time/angle practice, and integrated application.

### G05-M08 — Solid geometry and grid maps
- Expanded bank from 16 to 28 candidate items (Q017–Q028).
- Mapped to the documented evidence targets: O1 10, O2 8, O3 10.

### G05-M09 — Data and introductory probability
- Expanded bank from 16 to 28 candidate items (Q017–Q028).
- Candidate map: O1 10, O2 8, O3 10. The source session evidence line was adjusted to match this allocation; this is a draft authoring allocation and requires academic review before adoption.
- O1 covers frequency tables/pictograms, O2 chart scales and comparisons, O3 qualitative likelihood and simple random experiments.

### Automated checks and boundary
- Added `scripts/audit-g05-m07-m09-session-items.mjs`, package script `math:g05:m07:m09:session-audit`, and required CI step.
- Read-only validation confirms G05-M07 40/40, G05-M08 28/28 and G05-M09 28/28 items mapped exactly once, with every canonical online session represented.
- The complete G05 M03–M09 candidate mapping now covers 223 items across 30 online sessions. M01/M02 are separately audited at 32 and 28 items; total mapped candidate bank across M01–M09 is 283 items across 36 online sessions.
- Structural audits do not prove academic correctness, progression, source alignment, or teacher approval. All content remains DRAFT AKADEMIK / REVIEW REQUIRED; do not generate or release student HTML from these additions until academic gate passes.
- Latest exact-head CI for this expanded set is pending.


## 24.56 — G06R-M01 candidate bank and session mapping (2026-12-20)

- Expanded G06R-M01 from 20 to 32 candidate items (Q021–Q032), covering place-value retrieval, comparison/rounding, money transactions and multi-step reasoning.
- Mapped all 32 items to the canonical three online sessions: O1 10, O2 12, O3 10.
- Added `scripts/audit-g06r-m01-session-items.mjs`, package script `math:g06r:m01:session-audit`, and a required CI step.
- Read-only validation confirms 32 contiguous items, all prompt/answer/validator fields populated, all three sessions represented, and each item mapped exactly once.
- This begins the G06R content expansion after G05-M01–M09 candidate coverage. The chapter remains DRAFT AKADEMIK / REVIEW REQUIRED; the additions do not imply academic approval, HTML generation, or release.

**Status:** G06R-M01 structural session map validated locally against branch source; exact-head CI pending.


## 24.57 — G06R-M02 evidence-volume gap identified (2026-12-20)

- G06R-M02 currently has 24 unique bank items and 9 canonical online sessions across 3 cycles.
- The session plan states evidence counts of 10 + 8 + 8 + 8 + 8 + 6 + 8 + 8 + 8 = 72 item exposures.
- The current source does not specify whether these are 72 distinct question items, repeated practice exposures with variants, or mixed task forms. A simple 24-to-72 assignment would fabricate coverage and risk reusing identical items as if they were new evidence.
- Do not produce a session map or HTML from this chapter until the item/exposure contract is clarified. The safe next step is to define stable parent item IDs plus variant/exposure IDs (if reuse is intended), or expand the unique bank to the required count.
- G06R-M01 is the active pilot with 32 unique items mapped 10/12/10 and deterministic CI audit. G06R-M02 remains REVIEW REQUIRED / MAPPING BLOCKED.

**Status:** G06R-M02 coverage discrepancy logged; no arbitrary mapping created.


## 24.58 — G05-M03/M04 audit parser regression and correction (2026-12-20)

### Failure evidence
- Exact-head CI run #2172 / `50624767997` reached the required candidate-map audits after the six container/API/browser/database/worker checks passed.
- The `verify` job failed at `math:g05:m03:m04:session-audit`: the parser treated the table header cell `Sesi` as a session identifier (`G05-M03: unexpected session Sesi`). This was an audit-script parsing defect, not evidence that the source mapping itself was wrong.
- Downstream verify steps were skipped because the audit command exited non-zero. The six non-verify jobs completed successfully.

### Correction
- Updated `scripts/audit-g05-m03-m04-session-items.mjs` to parse newline-delimited Markdown table rows, accept only exact canonical session IDs, and ignore header/separator rows. The parser still enforces all six sessions, unique item assignment, complete bank coverage, valid item IDs, and declared counts.
- Fix commit: `d4918a27f84c04cafc64bfc3ce00594cd320c438`.
- Exact-head CI rerun: #2176 / `50633751250`; status was queued/in progress at the time of this roadmap update. Do not mark this fix CI-verified until the run completes.

**Status:** parser correction committed to PR #100; exact-head CI pending. Candidate content remains DRAFT AKADEMIK / REVIEW REQUIRED.


## 24.59 — Follow-on audit findings and G06R-M02 72-item source completion (2026-12-20)

### G05 audit follow-on
- Exact-head run #2176 / `50633751250` confirms the corrected G05-M03/M04 parser now passes: M03 39/39 and M04 32/32 candidate items are mapped once across six sessions.
- The same verify job then exposed a second parser defect in `audit-g05-m05-m06-session-items.mjs`: the parser used an over-escaped newline split and failed at G05-M05 with incomplete coverage before reaching M06.
- Corrected that audit to split real Markdown lines, accept only the current chapter's canonical session IDs, ignore table header/separator rows, and preserve all existing count/uniqueness checks. Fix commit: `8c8fe549692f33343681b8f65cd40751814f7f62`.
- The latest commit's exact-head CI result has not yet been observed; do not claim G05-M05/M06 revalidated until CI runs against the corrected branch head.

### G06R-M02 — explicit unique-item contract
- Resolved the earlier 24-bank/72-exposure ambiguity by choosing the conservative **72 distinct question items** contract, not repeated exposure aliases. The bank now contains Q001–Q072.
- Added 48 candidate questions across the nine canonical online sessions with target counts 10/8/8, 8/8/6, and 8/8/8. Each question has its own stable item ID, prompt, answer and validator.
- Existing 24 source items were retained; Q025–Q072 are new candidate items. Corrected the mixed-number addition validator for Q053 after checking the arithmetic.
- Added `scripts/audit-g06r-m02-session-items.mjs`, package script `math:g06r:m02:session-audit`, and a required CI step after G06R-M01.
- The audit requires contiguous Q001–Q072, non-empty prompt/answer/validator fields, all nine canonical sessions, exact per-session counts, and unique assignment of every item exactly once.
- This closes the structural source-volume gap, but it does not prove academic accuracy, difficulty progression, age appropriateness, or teacher approval. The 48 new items and the complete map remain DRAFT AKADEMIK / REVIEW REQUIRED.

**Status:** G06R-M02 source and deterministic audit are committed; CI evidence for the latest branch head is pending. No student HTML generated or released from this draft.


## 24.60 — G06R-M02 read-only structural backtest (2026-12-20)

A read-only structural check was run against the current PR branch source after the 72-item expansion:

- 72 bank rows found, IDs contiguous Q001–Q072.
- No empty prompt, answer, or validator fields.
- All nine canonical online sessions found with exact counts: 10, 8, 8, 8, 8, 6, 8, 8, 8.
- 72 assignments are unique; every bank item is assigned exactly once; no item is omitted or duplicated.
- Q053's validator was corrected to match the verified sum (2\;1/6 + 1\;1/3 = 3\;1/2).

This is structural evidence only. It does not replace independent mathematical review, distractor/validator testing, progression review, source alignment, or teacher approval. The candidate set remains DRAFT AKADEMIK / REVIEW REQUIRED.

**CI status:** the latest source/workflow commits are not yet associated with an observed exact-head Actions run. Do not report the G06R-M02 CI audit as PASS until that run is available.


## 24.61 — G05-M07/M08/M09 audit parser regression and current CI checkpoint (2026-12-20)

### CI evidence
- Exact-head run #2185 / `50634125210` completed six non-verify jobs successfully; `verify` failed at `math:g05:m07:m09:session-audit` with `G05-M07: incomplete session coverage`.
- G05-M03/M04 audit passed in the same run (39 and 32 items across six sessions). G05-M05/M06 audit also passed (28 items each; 10/10/8 across three sessions).
- Failure cause was the older M07/M08/M09 parser's over-escaped newline split and restrictive session-row filter, not a demonstrated source-map defect.

### Correction and rerun
- Replaced the parser with exact canonical session filtering and real Markdown newline splitting. It now checks contiguous item IDs, non-empty prompt/answer/validator, stated and expected per-session counts, complete session coverage, and unique item assignment.
- Expected maps enforced: M07 6/7/6/5/12/4 across six sessions; M08 and M09 10/8/10 across three sessions each.
- Fix commit: `b26f506c247e50488471e26a426de29e25be06f4`.
- Exact-head CI #2186 / `50638751138` was running at the time of this update; all seven jobs had started and were in progress. Do not report PASS until the run completes.

### App workstream checkpoint
- The paired CADAS App PR #20 roadmap head triggered run #982 / `50633766643`, completed **4/4 PASS**. See app roadmap Section 10.48 for inspected API/browser lifecycle evidence and the remaining same-artifact hash-chain integration gap.

**Status:** G05-M07/M08/M09 parser correction committed; latest CI pending. Candidate content remains DRAFT AKADEMIK / REVIEW REQUIRED. PR #100 stays open/unmerged.


## 24.62 — G06R-M03 54-item expansion and G05 audit CI closure (2026-12-20)

### G05 M07–M09 audit closure
- Exact-head CI #2186 / `50638751138` completed **7/7 PASS** after the M07/M08/M09 parser correction.
- The verify job passed G05-M01, M02, M03/M04, M05/M06, M07/M08/M09 and G06R-M01 audit steps. All six container/browser/database/worker jobs also passed.
- This proves the structural candidate-map checks on the #2186 head; it is not academic approval or release evidence.

### G06R-M03 source expansion
- Expanded the unique question bank from 20 to **54 candidate items** (Q001–Q054), adding 34 new items.
- Mapped 54 unique items across six canonical online sessions with exact counts 10/8/8 and 10/10/8 across the two cycles.
- Added `scripts/audit-g06r-m03-session-items.mjs`, package script `math:g06r:m03:session-audit`, and a required CI verify step.
- Read-only structural backtest: 54 contiguous IDs; no empty prompt, answer or validator; all six sessions represented with exact counts; all 54 IDs assigned exactly once with no duplicate or omitted item.
- The draft spans unit rates, direct proportion, scale, percent representations, discounts and fixed-plus-variable cost contexts. This does not establish academic correctness or progression; all content remains DRAFT AKADEMIK / REVIEW REQUIRED.

### Latest CI
- Roadmap commit `d78a60d8765510f2fc4bd7304382a36fe6fb7887` triggered #2187 / `50638860352`; verify and five other jobs had passed while database and HyperFrames were still running at last poll.
- The later G06R-M03 audit/workflow commit `d65617730390e1a5b183777d59c9b2f569094db1` triggered #2190 / `50638980460`, queued at last poll. Do not claim the new G06R-M03 CI audit is PASS until #2190 completes.

**Status:** G05 M07–M09 parser correction verified by CI #2186 7/7 PASS. G06R-M03 54-item candidate source and audit are committed; CI #2190 pending. No HTML release or merge.


## 24.63 — G06R-M03 audit verified in CI and final parallel checkpoint (2026-12-20)

- Run #2187 / `50638860352` completed **7/7 PASS** for the previous roadmap/parser checkpoint.
- Run #2190 / `50638980460` includes the new G06R-M03 source, package script and required CI audit. Its `verify` job passed, and API, AI worker and renderer container jobs passed; database migration, player browser and HyperFrames jobs were still in progress at last poll.
- Run #2191 / `50639061419` was triggered by this roadmap update and was in progress/queued at last poll. It is the newest exact-head CI gate; do not report it green until all seven jobs complete.
- Structural source check for G06R-M03 independently confirms 54/54 unique item IDs, all six sessions, exact target counts, complete assignment and no empty prompt/answer/validator.
- Candidate content remains draft/review-required. The CI proves deterministic structure and technical pipeline, not academic sign-off, HTML release, trial or publication.

**Status:** G06R-M03 audit step passed in #2190 verify; full run #2190 and latest exact-head #2191 pending. PR #100 open/unmerged.


## 24.64 — Session-end CI status and verified G06R-M03 audit (2026-12-20)

- Exact-head CI #2190 / `50638980460` completed **7/7 PASS**, including the new G06R-M03 audit step in `verify`. This is the first full CI closure proving the 54-item G06R-M03 structural audit runs successfully in CI.
- CI #2191 / `50639061419` for the following roadmap head had six jobs PASS and HyperFrames still in progress at final poll.
- CI #2192 / `50639145580` for the latest roadmap head had AI authoring worker PASS; verify, API, renderer, database, player browser and HyperFrames were in progress at final poll.
- G05-M07/M08/M09 parser correction is verified by #2186 7/7 PASS; #2187 also 7/7 PASS.
- G06R-M02 source structural audit was manually checked (72/72). G06R-M03 source structural audit passed in #2190.
- All G05/G06R source changes remain DRAFT AKADEMIK / REVIEW REQUIRED. No academic sign-off, student HTML generation/release, trial, publication or merge is claimed.

**Status:** G06R-M03 candidate audit CI verified; latest exact-head CI #2192 pending. PR #100 remains open/unmerged.


## 24.65 — Parallel finalization checkpoint and CI closure (2026-12-20)

### Exact-head CI closure
- Video pipeline run [#2193](https://github.com/saintmi/cadas-video-production/actions/runs/50639250183) completed **7/7 jobs PASS** at the latest observed checkpoint.
- Passed jobs: `verify`, `api-container-smoke`, `renderer-container-smoke`, `ai-authoring-worker-container-smoke`, `database-migration-smoke`, `player-browser-smoke`, and `hyperframes-container-smoke`.
- The verify job completed the G04–G09 curriculum/dossier reconciliation, G04 pilot preflight and deterministic source fingerprint, G04 narration/TTS and session-map checks, all G05 candidate session-map audits, G06R-M01/M02/M03 audits, HTML batch idempotency/resume, one-HTML-per-canonical-session checks, content readiness audit, and YouTube metadata/thumbnail package checks.
- Database/queue smoke used disposable PostgreSQL and S3-compatible storage. HyperFrames rendered and audited a synthetic 1080p MP4. These checks do not authorize production queue activation, provider spend, or deployment.

### Current content inventory
- G05-M01–M09: 283 candidate items across 36 online sessions.
- G06R-M01: 32 candidate items across 3 sessions.
- G06R-M02: 72 candidate items across 9 sessions.
- G06R-M03: 54 candidate items across 6 sessions.
- Total: **441 candidate items across 54 online sessions**.
- All G05/G06R candidates remain DRAFT AKADEMIK / REVIEW REQUIRED. Structural mapping and CI success are not proof of mathematical correctness, progression, assessment validity, or teacher approval.

### Finalization sequence and release gates
1. **Academic closure (parallel chapter lanes):** independent reviewer checks every item, solution, validator, distractor, difficulty progression, curriculum alignment and student/teacher information boundary. Fix defects at source; rerun chapter audit and exact-head CI.
2. **Canonical package generation:** generate student HTML, teacher key/review material, manifest and SHA-256 from the same pinned source revision. Verify all canonical online sessions, deterministic regeneration, idempotency and no teacher-only leakage.
3. **App integration:** register only the exact HTML artifact hash; assignment, launch, progress, resume and teacher review must preserve that hash. A changed artifact hash requires a new registration/review, never silent substitution.
4. **Controlled trial:** run at least two teacher and two student trials against the same artifact hash. Record usability, workload, correctness, answer equivalence, checkpoint recovery and teacher review evidence. Trial is a release gate, not an informal demo.
5. **Release:** only after academic disposition, package/hash audit, trial evidence, security/access checks and owner release decision. HTML learning release is independent of video completion.
6. **Media lane:** narration/TTS, MP4, thumbnails, metadata and YouTube publication follow the approved HTML/session source. Media failure must not block the HTML learning package.

### Explicit holds
- No academic approval, student release, public publication or trial completion is inferred from CI.
- No real Gemini generation, production AI queue activation, pricing-policy insertion, production migration or deployment is authorized by this checkpoint.
- Keep PR #100 open and unmerged pending review/owner decision. Do not bypass branch protections.

**Status:** technical CI for the latest observed video head is green (7/7); academic and release gates remain open.


## 24.66 — G06R-M04 30-item candidate expansion and required CI audit (2026-12-20)

### Source finding and correction
- Canonical Grade 6 Regular planning allocates G06R-M04 one cycle: three online sessions and one manual clinic.
- The original raw-material bank contained only 20 unique items, while the session evidence targets in its own session plan were 10 + 12 + 8 = 30. The bank therefore could not support the declared online evidence volume without item reuse or invented exposure aliases.
- Expanded the unique bank to 30 items (Q001–Q030), adding Q021–Q030. New candidates cover multiplicative sequences, a changing-difference sequence, two-step inverse operations, and the non-unique solution case for zero divided by a positive divisor.
- Added an explicit one-to-one candidate map: C1-O1 10 items, C1-O2 12 items, C1-O3 8 items. Each ID is assigned exactly once; no repeated item is counted as a new question.

### Deterministic gate
- Added `scripts/audit-g06r-m04-session-items.mjs`.
- Added package command `math:g06r:m04:session-audit`.
- Added a required verify step in `.github/workflows/ci.yml`.
- The audit enforces contiguous Q001–Q030, non-empty prompt/answer/validator fields, all three canonical sessions, exact 10/12/8 counts, and unique complete assignment.

### Academic and release boundary
- This closes the source-volume and structural-map gap only. It does not establish correctness of every item, suitability of difficulty, ambiguity handling, or pedagogical progression.
- Q021–Q030 and the full M04 bank remain DRAFT AKADEMIK / REVIEW REQUIRED. In particular, the sequence with changing differences and zero-division domain assumptions require explicit teacher review.
- No student HTML/MP4 generated or released from this expansion. No Gemini call, production queue activation, production migration, deployment or merge occurred.

**Status:** source expansion, audit script and CI gate committed; exact-head CI for this change is pending.


## 24.67 — Latest parallel CI checkpoint after G06R-M04 expansion (2026-12-20)

- Previous exact-head CI #2194 / `50639676130` completed **7/7 PASS** across verify, API, player browser, AI worker, renderer, HyperFrames and disposable database migration smoke.
- Added G06R-M04 Q021–Q030, raising the bank to 30 unique items and mapping all 30 exactly once across the canonical online sessions (10/12/8).
- Added deterministic audit script, npm command and mandatory CI verify step. The new exact-head CI #2199 / `50640117237` is queued/in progress; the M04 audit is **not yet CI-verified**.
- The M04 source remains DRAFT AKADEMIK / REVIEW REQUIRED. No student HTML/MP4 release, academic sign-off, production migration, provider call, deployment or merge is claimed.


## 24.68 — Exact-head CI closure and next material gate (2026-12-20)

- Exact-head CI run #2199 / `50640117237` completed **7/7 PASS** on the G06R-M04 expansion branch. All seven jobs passed: verify, API container, HyperFrames, AI authoring worker, player browser, renderer, and disposable database migration smoke.
- G06R-M04 now has 30 unique candidate items mapped exactly once across the three canonical online sessions (10/12/8); the deterministic audit is included in the successful verify job.
- This is structural/source-volume validation only. The M04 content remains `DRAFT AKADEMIK / REVIEW REQUIRED`; no academic approval, student HTML release, trial, merge, production migration, deployment, paid AI call, or publication is implied.
- Next content work: continue G06R-M05 only after inspecting its source dossier and confirming canonical session evidence targets. Do not infer session splits or generate content to fill an undefined contract.
- Next release-critical work remains canonical student/teacher HTML generation with manifest and SHA-256, then App same-artifact lifecycle integration and teacher/student trial evidence.

**Status:** G06R-M04 source-map CI gate CLOSED; academic, HTML, App handoff, trial, and release gates OPEN.


## 24.69 — Cross-repository execution reconciliation (2026-12-21)

- Re-read the live PR and roadmap state before continuing. PR #100 is the G05-M01 session-item mapping PR; it is not the G06R-M04 expansion. Do not conflate the two scopes.
- G06R-M04's 30-item candidate bank and 10/12/8 mapping are already recorded in Sections 24.66–24.68. Section 24.68 records exact-head CI #2199 / 50640117237 as completed 7/7 PASS, including the deterministic M04 audit.
- The G06R-M04 source remains DRAFT AKADEMIK / REVIEW REQUIRED. CI validates structural coverage, not mathematical correctness, difficulty, ambiguity, or teaching progression.
- PR #100 remains a separate G05-M01 candidate mapping change. Its own latest head/CI must be assessed against its actual branch and must not inherit M04's CI evidence.
- Continue HTML generation and source/manifest/hash evidence as a production-owned workstream; App integration must not block candidate generation. Do not claim HTML handoff, trial, approval, release, production migration, paid AI calls, deployment or publication without their own evidence.
- No production mutation or deployment was performed in this checkpoint.

**Status:** G06R-M04 structural audit gate CLOSED (7/7 exact-head CI as recorded in 24.68); academic review and HTML/package handoff remain OPEN. PR #100 is a separate G05-M01 change and remains subject to its own exact-head CI.


## 24.70 — Latest repository CI and production workstream split (2026-12-21)

- Roadmap checkpoint commit `1ae80753e7b6dee3c5de7a8cfb053918b3204ab1` completed CI run #2202 / 50707043811 with **7/7 PASS**: verify, API container, AI authoring worker container, database migration smoke, player browser smoke, HyperFrames container smoke and renderer container smoke.
- This run validates repository regression for the tested roadmap checkpoint. It is not academic approval, HTML package generation, visual/media QA, app ingestion, trial, publication or Full Release evidence.
- PR #100 remains an OPEN candidate-content PR for G05-M01 (32 items mapped 10/12/10). It is separate from G06R-M04 and must be checked against its own current PR head and exact-head workflow before merge.
- The HTML-first production workstream remains independent of App integration: generate student-safe HTML from approved sources, validate manifest and answer-key separation, calculate SHA-256, and retain deterministic audit evidence. Do not label planned G05/G06R mappings as completed HTML deliverables.
- Academic review and release gates remain explicit; draft candidate items must not be promoted by CI status.

**Status:** CI #2202 7/7 PASS for commit 1ae80753; PR #100 remains open/unmerged pending its own exact-head checks/review; HTML generation/handoff and academic/release gates remain open.


## 24.71 — Parallel exact-head CI poll and G05-M01 boundary (2026-12-21)

- Exact-commit workflow lookup for roadmap checkpoint `29cf85201907fa8005902c7da553505083a8ce09` returned no `push` run. The `pull_request` lookup currently exposes CI run #2203 / 50710265661.
- At this checkpoint, #2203 has **6/7 jobs PASS** (`verify`, API container, AI authoring worker container, database migration smoke, renderer container, player browser); `hyperframes-container-smoke` remains IN_PROGRESS. Do not call this exact-head CI green until it completes.
- PR #100 remains OPEN / UNMERGED. Its G05-M01 bank/mapping is a 32-item candidate map with session counts 10/12/10; this is not an approved academic source, generated HTML, or released package.
- Keep the parallel HTML-first workstream explicit: complete source-dossier review → deterministic student HTML generation → manifest/answer-key privacy checks → byte-level SHA-256 evidence → app handoff. Do not wait for MP4 production to complete the HTML deliverable.
- Video/HyperFrames remains a separate deliverable: page/scene mapping, narration/audio duration alignment, transcript/subtitle/checkpoint QA, rendered MP4 inspection and thumbnail/metadata. No paid provider call, media publication or YouTube upload is claimed here.

**Status:** Video CI #2203 6/7 PASS with HyperFrames IN_PROGRESS; PR #100 OPEN; G05-M01 academic approval and HTML generation/handoff OPEN; media and release gates OPEN.


## 24.72 — Generator capability audit and HTML-first blocker (2026-12-21)

- Re-read the branch `package.json` and repository README. The documented student HTML build/batch commands are currently G04-specific: `html:g04:build`, `html:g04:batch`, and `html:g04:session-backtest`. No G05 or G06R chapter HTML build/batch command is declared in the current package scripts.
- PR #100 adds a deterministic G05-M01 source-bank/session-map audit (32 items, 10/12/10) and CI registration. This is a source-coverage audit, not an HTML generator. The source still labels the added items as academic-review candidates.
- Therefore, the HTML-first production plan is not yet executable for the full G05–G09 / G06R backlog using a proven generic builder. Do not state that these candidate maps have produced student HTML packages.
- Required next engineering slice: extract or generalize the G04 compiler/batch pipeline behind a chapter-neutral contract (canonical session ID, student-safe manifest, source/teacher answer separation, theme/asset references, output URI and SHA-256); add G05-M01 as the first non-G04 fixture; prove deterministic output and backtest it; then expand by chapter only after canonical dossier checks.
- Keep the academic boundary: generator can create candidate HTML without claiming academic approval. App trial/review and Full Release remain app-owned gates. No paid AI calls, media render, upload or publication was performed in this audit.

**Status:** source/session map audits exist; generic G05/G06R HTML build is NOT VERIFIED / BLOCKED by missing chapter-neutral builder command and end-to-end artifact evidence.


## 24.73 — Parallel finalization execution checkpoint and generator contract (2026-12-21)

- Rechecked PR #100's current exact-head CI run #2205 / 50711065771. At this checkpoint, `verify`, `player-browser-smoke`, `renderer-container-smoke`, `ai-authoring-worker-container-smoke`, `api-container-smoke`, and `database-migration-smoke` are SUCCESS; `hyperframes-container-smoke` is still building the pinned renderer image. This is 6/7 jobs complete, not a green workflow.
- Inspected `scripts/build-g04-student-html.mjs`: the compiler is not merely a generic template. It hardcodes G04 chapter IDs, G04 shared delivery-map location, chapter-specific learning-section extraction and focus-by-session maps, G04 animated experience, G04 publication/checkpoint lookup conventions and a G04 canonical session-map marker. Do not extend it by changing only the chapter allow-list.
- Inspected `scripts/run-g04-html-batch.mjs` and `scripts/backtest-g04-html-session-packages.mjs`: batch fingerprints and expected-session inventory are G04-bound; the backtest enforces 36 G04 online HTML files and contains G04-specific lesson-focus assertions. A safe refactor must generalize the contract and preserve these G04 assertions as regression fixtures.
- G05-M01 source currently contains 32 candidate items mapped 10/12/10. Its canonical map uses a different heading and source layout from the G04 compiler's `## Canonical session map — authoritative 48-session allocation` contract. It remains DRAFT AKADEMIK / REVIEW REQUIRED. Candidate item mapping does not prove student HTML exists or that the source is approved.
- Implementation sequence for the compiler: (1) define a chapter-neutral normalized input contract for metadata, student lesson sections, canonical online session rows, delivery tasks and optional media; (2) implement strict schema validation and explicit teacher-only boundary detection; (3) generate student-only HTML and manifest with source revision and content SHA-256; (4) create deterministic batch state keyed by source fingerprint; (5) implement generic backtest for session inventory, unique session identity, required task fields, no answer-key leakage and deterministic output; (6) run existing G04 36-session regression unchanged; (7) add G05-M01 fixture only after its source has the required approved/explicit student-safe fields.
- Keep App integration and HTML generation as parallel workstreams. A candidate HTML package can be built and audited without claiming academic approval; App trial/review must reference the exact artifact hash.
- No paid AI/media call, production upload, YouTube publication, deployment or production database mutation was performed.

**Next execution gate:** deliver the normalized compiler contract and G04 adapter/regression first, then add G05-M01 adapter/fixture and verify exact generated artifact hashes. Do not claim G05/G06R HTML production until a real build and backtest artifact exists.


## 24.74 — Final poll: HyperFrames CI still running, roadmap-head CI pending (2026-12-21)

- Video run #2205 / 50711065771 remains **6/7 PASS + 1 IN_PROGRESS** at the final poll. The only running job is `hyperframes-container-smoke`, currently at the pinned HyperFrames renderer image build step; its MP4 render/audit steps have not yet completed. Do not call run #2205 green.
- Exact-commit lookup for the new roadmap commit `2dc61037d76ad1479cf9c29691e96db57b7ce773` returned no pull_request workflow run at the time of this poll. A separate exact-head run is still required for that roadmap commit.
- PR #100 remains OPEN / UNMERGED and the latest review list is empty. G05-M01 remains a 32-item candidate source map, not an academically approved or generated student HTML package.
- No G05/G06R generic HTML builder was implemented in this checkpoint. The roadmap records the specific G04 coupling and the normalized compiler acceptance contract; implementation remains the next engineering slice.

**Status:** Video #2205 6/7 PASS + HyperFrames IN_PROGRESS; latest roadmap head exact-head CI NOT YET OBSERVED; generic non-G04 HTML generation and academic/release gates remain open.


## 24.75 — Finalization rerun: all CI jobs pass; generic HTML compiler still open (2026-12-21)

- Re-polled Video Production CI run #2205 / 50711065771. All seven jobs completed SUCCESS: `verify`, `api-container-smoke`, `ai-authoring-worker-container-smoke`, `database-migration-smoke`, `player-browser-smoke`, `hyperframes-container-smoke`, and `renderer-container-smoke`.
- This confirms the tested PR head's repository regression and container/browser checks. It does not prove G05/G06R HTML generation, academic approval, student/teacher separation in a new chapter artifact, or a trial/release.
- Re-read the G05-M01 and G04-M01 source dossiers. G04's compiler contract currently expects the G04 marker `## Canonical session map — authoritative 48-session allocation` and G04-specific delivery-map rows/focus definitions; G05-M01's source map has a different section/row shape. A generic adapter must parse normalized structured session records, not use broad regex substitutions or rename G04 IDs.
- The G04 batch state fingerprint includes the G04 compiler, animated experience module, G04 shared delivery map and G04 planning file. A generic implementation must key fingerprints on the selected chapter adapter, normalized source, shared theme/assets and compiler version; it must retain safe concurrent output isolation so different chapter jobs do not overwrite a shared directory.
- G05-M01 remains 32 candidate items mapped 10/12/10 and DRAFT AKADEMIK / REVIEW REQUIRED. Its teacher key/answer content must not enter student HTML. No generated G05 HTML was verified in this checkpoint.
- No compiler source code was changed in this checkpoint: the available GitHub write path was used to update the roadmap only; avoid representing the architecture contract as an implemented builder.
- PR #100 remains OPEN / UNMERGED; review submission list is empty at this checkpoint. No paid AI/media calls, production uploads, YouTube publication, deployment or production DB mutation were performed.

**Status:** tested Video CI #2205 7/7 PASS; PR #100 OPEN; generic non-G04 HTML compiler NOT IMPLEMENTED; G05 academic/HTML/App/trial/release gates OPEN.


## 24.76 — First chapter-neutral compiler implementation (2026-12-21)

- Added `scripts/build-student-html-contract.mjs`, a chapter-neutral compiler that accepts the explicit `cadas.student-html.v1` normalized input contract and emits one standalone student HTML file per session plus `session-index.json`.
- Contract validation is fail-closed: only an allow-listed set of student fields is accepted; unknown fields such as `answerKey` are rejected. It validates chapter/session IDs, unique session identities, lesson sections and all three task prompts.
- Each generated session HTML receives chapter/session identity meta tags. The manifest records compiler version, source revision, canonical source SHA-256, and each generated HTML SHA-256. The renderer escapes authored text before output.
- Added `scripts/tests/chapter-neutral-html-compiler.test.mjs` covering deterministic output hashes, required identity, absence of teacher-key markers in the fixture, rejection of unknown teacher-only fields, and duplicate session IDs.
- Exposed `html:contract:build` in `package.json` and wired the Node test into the required `verify` CI job.
- This is the first reusable compiler contract, **not yet a G05-M01 source adapter or a replacement for the G04 production compiler**. The test fixture uses a minimal G05-M01 contract to prove chapter-neutral behavior; no G05 HTML production artifact has been built or academically approved.
- Video PR #100 head is `58beb6ff5380b431926eef112a5c32a8ffad5ea2`; exact-head CI run #2210 / 50711689222 is IN_PROGRESS at this checkpoint. Earlier CI #2205 7/7 PASS remains a separate tested head.
- The generic compiler has not yet been proven against the complete G04 36-session production source; retain G04's existing compiler and backtest as the release path until an adapter parity/regression run passes.
- No paid AI/media calls, production upload, deployment, YouTube publication or production DB mutation was performed.

**Next Video slice:** create a G05-M01 adapter that reads the existing source dossier, normalizes the three online session records and student-only lesson/task fields into the new contract, then generate a DRAFT PREVIEW only. Add an exact-source adapter test and compare generic output inventory/hashes with expected 3 online session IDs before considering wider chapter expansion.


## 24.77 — Compiler CI failure diagnosis and correction (2026-12-21)

- First CI run #2210 / 50711689222 exposed a test-discovery mismatch: the new compiler test used Node's built-in `node:test` API but was discovered by the repository's Vitest `npm test` command. Existing Vitest tests passed (32 files / 191 tests); the additional file failed with “No test suite found”. The explicit Node test step was skipped because the earlier `npm test` step failed.
- Corrected `scripts/tests/chapter-neutral-html-compiler.test.mjs` to use Vitest's `describe/it/expect` and removed the redundant `node --test` workflow step. This aligns the new tests with the repository's established test runner.
- The corrected source commit is `be8cda1219356ac2b81050090ea14de43dacd485`. No exact-head CI run was visible at the time of this roadmap update; the fix is therefore awaiting CI proof, not marked green.
- The compiler remains a normalized contract compiler only. The G05 source adapter, G04 parity regression, and real G05-M01 draft HTML build are still open.


## 24.78 — Corrected compiler suite queued for CI (2026-12-21)

- After converting the compiler test to Vitest and fixing its test structure, exact-head CI #2214 / 50711927806 was created for commit `51f194c7e5cb92b5cd25969e15ba5f288236016c`. All seven jobs were QUEUED at this poll; no pass/fail conclusion is available yet.
- The preceding run #2210 failure was isolated to the test runner mismatch and its malformed initial Vitest conversion; the corrected suite is now in the new run, but must be proven by CI before acceptance.
- Generic compiler is still contract-level only; G05 adapter, G04 36-session parity and real G05-M01 HTML build remain open.
- PR #100 remains OPEN / UNMERGED. Do not merge until #2214 completes and the output adapter/regression work is reviewed.


## 24.79 — G05-M01 student HTML draft adapter added (2026-12-21)

- Added `production/chapters/mathematics/sd/g05-m01/student-html-contract.json` as an explicit student-safe contract for the three mapped online sessions O1/O2/O3. It includes objectives, explanatory sections and guided/independent/transfer prompts, and deliberately excludes answer keys and teacher validators.
- Added `scripts/build-g05-m01-student-html.mjs` to compile that contract through the chapter-neutral compiler and emit a `DRAFT_PREVIEW` report with source and per-session HTML hashes. It refuses a contract whose chapter code or three-session count changes.
- Added `scripts/tests/g05-m01-student-html-adapter.test.mjs`, asserting exact session identity order, three generated outputs and no teacher-answer/validator markers in student HTML.
- Added package command `npm run html:g05-m01:draft`. Vitest should automatically discover the adapter test; exact-head CI #2217 / run 50720237955 for commit `fed5c0bbe0512ffb18edb574be53653fb139aa23` is QUEUED at this checkpoint.
- The adapter content is intentionally derived from the G05-M01 raw-material dossier and remains **DRAFT AKADEMIK — REVIEW REQUIRED**. It is not a reviewed/approved lesson, not a release package and not evidence of App registration. No generated output artifact has been uploaded or published.
- The compiler has not yet passed G04 36-session parity. Keep the existing G04 production builder as the release path until the new compiler is validated against it.
- Next: run exact-head CI; inspect and fix compiler/adapter findings; add a parity test for G04; then connect the generated manifest/HTML to App's real registration route using disposable storage and database only.


## 24.80 — G05-M01 adapter exact-head CI closure and parity gate (2026-12-21)

- Rechecked PR #100 head `ea92e579f7af16ce55c2f41c533f5acee75b14a4`: PR remains OPEN / UNMERGED, base `main`, mergeable state `clean`.
- Exact-head Video CI #2218 / run `50720284991` completed **7/7 PASS**: `verify`, `player-browser-smoke`, `database-migration-smoke`, `api-container-smoke`, `ai-authoring-worker-container-smoke`, `hyperframes-container-smoke`, and `renderer-container-smoke`.
- CI #2217 / run `50720237955` on the G05 adapter implementation ancestry also completed **7/7 PASS**. The passing verify job includes canonical Mathematics G04–G09 reconciliation, G04 production HTML build/idempotency checks, existing G05/G06R candidate item audits, and the compiler/adapter Vitest suite.
- G05-M01 adapter currently emits a student-safe three-session draft contract for O1/O2/O3, with source and per-session SHA-256 recorded in the manifest. Its content remains **DRAFT AKADEMIK — REVIEW REQUIRED**; CI proves structural/build contract behavior, not academic correctness or teacher/student acceptance.
- G04 remains on its established production builder. The chapter-neutral compiler has **not** yet passed an explicit byte/inventory parity comparison against all 36 canonical G04 online sessions. Do not switch G04 production builds to the new compiler until parity, output hash, session mapping, and student/teacher separation checks pass.
- No production upload, deployment, paid AI/media generation, YouTube publication, production DB mutation, or PR merge was performed.

**Next Video gates:** (1) add an explicit G04 36-session adapter/parity regression comparing canonical session inventory and content boundaries; (2) build G05-M01 only as a retained draft artifact and inspect actual HTML/manifest hashes; (3) connect draft artifacts to App's controlled registration integration; (4) obtain academic review and two teacher plus two student trials before release. Keep HTML-first delivery independent of the video render pipeline.

**Status:** exact-head CI #2218 7/7 PASS; PR #100 OPEN; G04 parity OPEN; G05-M01 academic review and trial OPEN; no release/publication claimed.


## 24.81 — Cross-repository same-artifact integration work and G04 parity boundary (2026-12-21)

- App PR #20 now contains a new disposable HTTP integration scenario that uses the real package registration route and a controlled local HTML content origin, then carries the returned package-version ID and exact SHA-256 through assignment, student launch, checkpoint/resume, submission and teacher review. Its exact-head CI result is pending; see App roadmap Section 10.65.
- Reconfirmed the Video CI verify job on run #2218 / `50720284991`: it builds the established G04 HTML packages with bounded parallelism, checks idempotency/resume and verifies one standalone HTML per canonical G04 online session. This is evidence for the **existing G04 builder**, not a parity comparison against the new chapter-neutral compiler.
- The generic compiler and G05-M01 adapter are still additive. Do not switch G04 to the generic compiler or call G04 parity complete until a semantic adapter/parity test compares all 36 canonical online session identities, objective/task content and student/teacher boundaries.
- G05-M01 remains draft-only and requires academic review. The current G05 adapter test and CI prove contract/build behavior, not academic approval, App registration or student trial acceptance.

**Next Video gates:** retain the existing G04 builder as production path; implement a semantic G04 adapter only after defining a source-to-contract mapping for all 36 sessions; compare session identity, objective, guided/independent/transfer prompts and teacher-only exclusions; build and inspect G05-M01 draft HTML; then run the App same-artifact integration against a controlled generated artifact. HTML release remains independent of video render completion.

**Status:** Video exact-head CI #2218 7/7 PASS; existing G04 builder regression PASS; generic compiler parity OPEN; G05-M01 academic/trial gates OPEN.


## 24.82 — Current Video CI rerun and App publication-state dependency (2026-12-21)

- Exact-head Video run #2219 / `50726881608` for roadmap head `76576dce28beb615c7342883a55454ecf0bf4f24` completed **7/7 PASS**: verify, player-browser-smoke, database-migration-smoke, api-container-smoke, ai-authoring-worker-container-smoke, hyperframes-container-smoke and renderer-container-smoke.
- The passing verify job confirms the existing G04 builder's 36-session standalone HTML inventory and current G05/G06R candidate mapping checks. It does not prove generic-compiler semantic parity for G04.
- App same-artifact integration now invokes real package registration and then the package review/approval/publish transitions before assignment, because registration intentionally creates a draft version and students must not launch it before publication. App exact-head CI for this expanded test is pending; see App roadmap Section 10.67.
- G05-M01 stays DRAFT AKADEMIK — REVIEW REQUIRED. No academic review, two-teacher/two-student trial, Full Release, paid media generation, YouTube publication or production deployment is claimed.

**Next:** complete App corrected CI; implement G04 semantic source-to-contract mapping and parity tests without replacing the proven builder; build/inspect G05-M01 draft; then validate the exact generated artifact in App and collect academic/trial evidence.

**Status:** Video CI #2219 7/7 PASS; G04 generic parity OPEN; G05 academic/trial gates OPEN; App lifecycle CI pending.


## 24.83 — Roadmap-head CI verification (2026-12-21)

- Exact-head Video CI #2220 / run `50727177991` for roadmap commit `8903eb8ef58776c7f2f6bb919c81a5ae3d004613` completed **7/7 PASS**: verify, player-browser-smoke, database-migration-smoke, api-container-smoke, ai-authoring-worker-container-smoke, hyperframes-container-smoke and renderer-container-smoke.
- This confirms the roadmap-head source tree remains green under the complete current pipeline. It does not close the separately documented G04 generic-compiler semantic parity, G05-M01 academic review, teacher/student trial or Full Release gates.
- No production deployment, content publication, YouTube upload or paid media generation was performed.

**Status:** Video roadmap-head CI #2220 7/7 PASS; PR #100 OPEN / UNMERGED; G04 semantic parity and G05 academic/trial gates OPEN.


## 24.84 — G04 semantic parity backtest implemented (2026-12-21)

- Added `scripts/backtest-g04-contract-parity.mjs`. It consumes the established G04 builder's standalone per-session HTML and session index for G04-M01 through G04-M09, reconciles each chapter against the canonical raw-materials online session map, and requires exactly 36 canonical online sessions.
- For each session it extracts the student objective, student lesson material and guided/independent/transfer prompts into the chapter-neutral `cadas.student-html.v1` contract, compiles into an isolated temporary directory, and checks session identity, objective/task preservation and teacher-only marker exclusion.
- Added `npm run html:g04:contract-parity` and a required verify workflow step immediately after the established G04 standalone-session backtest.
- This is a **semantic content/inventory parity gate**, not a claim that the generic compiler replaces the integrated G04 player or is runtime/visual byte-identical. The existing G04 builder remains the production release path until broader player behavior and UI parity are separately proven.
- Implementation commits: `05c7d743225b0a3d964b0b6e4c8e32e1b45e2a88` (backtest), `c6a8e80cb1f4c1c6c2755822749cdb2463fbb2de` (package command), `aee2cb6c68b1b175fb643d53d452ee6246d39a46` (required CI step). Exact-head CI proof is pending.

**Next:** inspect exact-head CI. Fix parser/contract findings without weakening the fail-closed student/teacher boundary. Once semantic parity passes, retain the legacy G04 builder for release and consider a separate visual/player compatibility gate before any migration.

**Status:** G04 semantic parity backtest implemented; CI proof pending; legacy builder retained; G05-M01 academic/trial gates remain open.


## 24.85 — G04 semantic parity verified on exact roadmap head (2026-12-21)

- Video CI #2224 / run `50727683902` completed **7/7 PASS** on the workflow implementation commit. Its `verify` job ran `html:g04:contract-parity` and emitted `PASS_G04_SEMANTIC_CONTRACT_PARITY` with **36 canonical online sessions** across G04-M01 through G04-M09, preserving session IDs, objectives and guided/independent/transfer prompts while excluding teacher-only markers.
- Exact latest-roadmap CI #2225 / run `50727706450` also completed **7/7 PASS** on roadmap head `b50076fe0db84c89919e35d2a28b08971dbf8a13`.
- Semantic parity is now verified for the normalized student content contract. This does not claim visual/player byte parity or authorize replacing the established integrated G04 production builder.
- G05-M01 remains DRAFT AKADEMIK — REVIEW REQUIRED; two-teacher/two-student trial and Full Release remain open. PR #100 remains OPEN / UNMERGED.

**Status:** G04 semantic contract parity 36/36 PASS; Video exact-head CI #2225 7/7 PASS; legacy G04 builder retained; G05 academic/trial/release gates OPEN.


## 24.86 — G05-M01 draft artifact hash backtest implemented (2026-12-21)

- Added `scripts/backtest-g05-m01-draft-output.mjs` and `npm run html:g05-m01:backtest`.
- The backtest compiles the current student-safe G05-M01 contract into an isolated temporary output, requires exactly O1/O2/O3, verifies every generated HTML file exists, recomputes its SHA-256 against the manifest, checks session identity, and rejects teacher-only answer/rubric markers.
- Added a required CI verify step immediately after the G05-M01 session/item mapping audit. This exercises actual draft output and manifest/hash integrity, not only the in-memory adapter unit test.
- The report is explicitly `DRAFT_AKADEMIK_REVIEW_REQUIRED`. A passing technical build does not constitute academic approval, student/teacher trial acceptance, App registration or release.
- Implementation commits: `d70576544b1ce3b5e01adaddea967d6b93c84ff3` (backtest), `f852330f7443490713e348eca6b371346e24f16d` (package command), `6e6a10c1a703c1c37152dd487991775b252e728e` (required CI step). Exact-head CI proof is pending.

**Next:** inspect exact-head CI. After technical pass, retain the generated draft as a review artifact, connect its exact manifest/hash to App registration, and obtain academic review plus two teacher and two student trials before Full Release.

**Status:** G05-M01 actual draft output/hash backtest implemented; CI proof pending; academic and trial gates OPEN.


## 24.87 — G04 and G05 draft contract backtests passed (2026-12-21)

- In Video CI #2228 / run `50728120759`, the `verify` job completed SUCCESS and ran both required gates:
  - `PASS_G04_SEMANTIC_CONTRACT_PARITY`: 36/36 canonical G04 online sessions across G04-M01–G04-M09; objectives and guided/independent/transfer prompts preserved; student-only boundary checked.
  - `PASS_G05_M01_DRAFT_ARTIFACT`: three outputs O1/O2/O3; generated file hashes recomputed against manifest; teacher-only marker checks passed. Manifest SHA-256: `85a4f0bcb57d1554125c5b64b64b8e5392e39b7c4bb62ecf07701cdd55125c39`.
- G05-M01 HTML SHA-256 values from the passing backtest:
  - O1: `83f63f09903738de46d7e7b8637b12cbd91c50e815397499840d2269a09df9cc`
  - O2: `ebb43311deee85ea26199b0e391027885ff02799f3027b981f3e8dc349bad7e0`
  - O3: `2806e1bbec3e4e7f071913b88db52a68ca98bab702569231aaf741896fb8384e`
- At this checkpoint, the remaining six container/browser jobs in #2228 are still running; the verify job has passed, but do not mark the full seven-job run complete yet.
- The G05-M01 report explicitly retains `DRAFT_AKADEMIK_REVIEW_REQUIRED`. Hash integrity and student/teacher separation do not replace academic review or teacher/student trials.

**Status:** G04 semantic parity PASS 36/36; G05-M01 draft output/hash PASS 3/3; full Video CI #2228 pending remaining jobs; G05 academic/trial/Full Release gates OPEN.


## 24.88 — Full Video CI #2228 closure (2026-12-21)

- Video CI #2228 / run `50728120759` completed **7/7 PASS** on the implementation head containing the G04 semantic parity and G05-M01 draft artifact backtests.
- The `verify` job passed both `PASS_G04_SEMANTIC_CONTRACT_PARITY` (36 canonical G04 sessions) and `PASS_G05_M01_DRAFT_ARTIFACT` (three G05-M01 sessions with manifest-bound SHA-256 and teacher-only marker checks).
- The follow-up docs-only run #2229 is still running its HyperFrames job at this checkpoint; it does not change the implementation evidence from #2228.
- G05-M01 remains DRAFT AKADEMIK — REVIEW REQUIRED. No Full Release, App registration of the generated G05 artifact, paid media call, YouTube publication or production deployment is claimed.

**Status:** Video CI #2228 7/7 PASS; G04 semantic parity 36/36 PASS; G05-M01 draft artifact 3/3 PASS; academic/trial/release gates OPEN.


## 24.89 — Cross-repository finalization gate: retain G05 artifact and prove App handoff (2026-12-21)

- Re-polled Video CI #2228 / 50728120759 on the G05 draft backtest implementation: **completed / success (7/7)**. It proves G04 semantic contract parity (36/36 sessions) and G05-M01 draft output integrity (O1/O2/O3 hashes match the generated manifest).
- Boundary clarification: the G05-M01 backtest currently builds into an isolated temporary directory and verifies hashes there. The resulting HTML bundle is not yet a retained review artifact and has not been consumed by the App registration integration. Do not describe this as an end-to-end Video→App handoff.
- Next implementation slice: add a deterministic retained-draft export target that emits O1/O2/O3 HTML plus session-index manifest and a top-level provenance record (source revision, compiler version, per-file SHA-256, manifest SHA-256, DRAFT_AKADEMIK_REVIEW_REQUIRED). Export must be reproducible and must never overwrite a reviewed/released artifact.
- App integration must ingest those exact emitted bytes and verify their hashes through registration, package publication in disposable test state, student launch and iframe content fetch. The same package-version ID/hash must remain attached through checkpoint/resume, submission and teacher review.
- Add a tamper-negative test: alter one byte after manifest generation and require registration/read-back to fail closed before assignment. Keep answer keys, validators and teacher rubric outside student HTML.
- Academic review and the minimum two-teacher/two-student trial remain real-world gates; no trial result may be fabricated. HTML-first release remains independent of MP4 rendering. Video quality gates (narration/audio duration, page/scene mapping, transcript, subtitle and checkpoint alignment) remain mandatory before any MP4 is usable.
- No paid AI/media calls, external upload, YouTube publication, production DB mutation, deployment or PR merge was performed or authorized by this checkpoint.

**Status:** Video CI #2228 7/7 PASS; G05 draft output/hash 3/3 PASS; retained artifact export and App exact-byte handoff OPEN; academic/trial/Full Release OPEN.


## 24.90 — G05-M01 retained draft bundle export implemented (2026-12-21)

- Added `scripts/export-g05-m01-retained-draft.mjs`. It compiles the canonical G05-M01 contract into a caller-selected new/empty directory, requires the exact O1/O2/O3 session inventory, recalculates every HTML SHA-256, and rejects teacher-only markers.
- The exporter writes `package-provenance.json` containing draft academic status, source revision, compiler version, contract hash, session-index hash and per-session HTML hashes. It refuses to overwrite a non-empty directory so an existing reviewed bundle cannot be silently replaced.
- Added Vitest coverage for successful export/hash metadata and refusal to overwrite a non-empty directory.
- Added `npm run html:g05-m01:export-retained` and a CI step that exports to an isolated temporary directory and uploads the bundle as a 30-day workflow artifact named `cadas-g05-m01-student-html-draft-<commit>`.
- Implementation commits include `38d747c2039bd4233529e4bee7e5c329dabcba1b` (exporter), `40e971d27290e073f7fe326cd243fae236d0e4b4` (tests), `4185a6a373ee1e4a98bf02c6300b939e39ec1154` (package command) and `870827dbfd04e1fa6cd7201835808107f25e0ab3` (CI artifact retention). Exact-head CI evidence has not yet been returned; do not mark this change green until the verify job and artifact upload complete.
- This is a retained CI review artifact, not a Full Release or production upload. Academic review and two-teacher/two-student trials remain mandatory. The App has not yet consumed this exact bundle; cross-repository exact-byte registration and iframe verification remain OPEN.

**Status:** retained G05-M01 export implemented; exact-head CI pending; App handoff OPEN; academic/trial/Full Release gates OPEN.


## 24.91 — Retained G05-M01 exporter exact-head CI closure (2026-12-21)

- Re-polled Video Production workflow run #2235 / 50731251344: **completed / success, 7/7 jobs PASS**.
- Passing jobs: `verify`, `player-browser-smoke`, `api-container-smoke`, `ai-authoring-worker-container-smoke`, `hyperframes-container-smoke`, `renderer-container-smoke`, and `database-migration-smoke`.
- The CI workflow includes the retained G05-M01 draft export step and uploads `cadas-g05-m01-student-html-draft-<commit>` using `actions/upload-artifact@v4`, with a 30-day retention period and fail-on-missing-artifact behavior.
- The exporter implementation, provenance metadata and non-overwrite tests are therefore covered by the successful full CI run. This proves the CI workflow completed successfully; it does not by itself prove that App has downloaded and consumed the retained artifact.
- App PR #20 still needs an authorized, reproducible cross-repository artifact acquisition path and exact-byte registration/iframe verification. Do not substitute a synthetic fixture or regenerate bytes in App.
- G05-M01 remains `DRAFT_AKADEMIK_REVIEW_REQUIRED`; no academic approval, teacher/student trial, Full Release, paid media call, YouTube publication, production DB mutation, deployment or PR merge is implied.

**Status:** retained exporter + full Video CI #2235 7/7 PASS; App exact-byte handoff OPEN; academic/trial/Full Release gates OPEN.


## 24.92 — Retained G05-M01 bundle retrieved and independently inspected (2026-12-21)

- Retrieved the actual CI artifact from Video Production run #2236 / `50732074753`: artifact ID `17408319160`, name `cadas-g05-m01-student-html-draft-452d4a64f059c43ad8221156b2131c005515fef1`.
- Independently inspected the downloaded ZIP. It contains exactly:
  - `sessions/M01-C1-O1.html`
  - `sessions/M01-C1-O2.html`
  - `sessions/M01-C1-O3.html`
  - `session-index.json`
  - `package-provenance.json`
- Recomputed SHA-256 of each HTML file; all three values match the provenance/session-index values. Provenance retains `DRAFT_AKADEMIK_REVIEW_REQUIRED`, source revision and compiler version.
- This closes the operational question of whether CI actually retained a downloadable bundle: YES. It does not close App consumption. App's current registered-artifact integration still uses a controlled synthetic fixture, and actual G05 registration/iframe consumption remains OPEN.
- App CI #1022 exposed a separate resume-response assertion mismatch; see App roadmap Section 10.77. App test correction is committed for revalidation.
- Do not treat the draft artifact as academically approved or student-release-ready. Teacher review and the minimum two-teacher/two-student trials remain required.

**Status:** retained G05 bundle downloadable and hashes independently verified; App actual-byte registration/iframe handoff OPEN; academic/trial/Full Release gates OPEN.


## 24.93 — App pins retained G05-M01 bundle for exact-byte integration (2026-12-21)

- App PR #20 now contains a pinned snapshot of the retained G05-M01 CI bundle retrieved from Video Production run #2236 / artifact ID `17408319160`: O1/O2/O3 HTML, `session-index.json` and `package-provenance.json`.
- App's HTTP integration test validates the three HTML hashes against provenance and uses the exact O1 bytes in the real registration-to-review lifecycle, followed by content-origin read-back/hash verification and a one-byte tamper digest check.
- This is a deliberate pinned-fixture handoff; it is not an automated cross-repository artifact downloader. O2/O3 are not yet separately registered/launched by App.
- The G05 generated pages are static content forms and do not implement the App HTML Player message protocol. A parent-side bridge/wrapper and browser iframe test are still needed if interactive checkpoint persistence is required without modifying the retained HTML bytes.
- App exact-head CI for the integration change is pending. Until it passes, record this as implementation in progress, not a verified handoff.
- Academic status remains `DRAFT_AKADEMIK_REVIEW_REQUIRED`. Teacher review and minimum two teacher plus two student trials remain outstanding. No production deployment, database mutation, paid media generation, YouTube publication or merge was performed.

**Status:** retained bundle pinned in App; O1 lifecycle implementation awaiting CI; O2/O3 lifecycle and iframe bridge OPEN; academic/trial/Full Release OPEN.


## 24.94 — Canonical student manifest embedded in HTML compiler (2026-12-21)

- App same-artifact integration exposed a real contract mismatch: retained G05-M01 HTML did not include the canonical `<script id="cadas-manifest" type="application/cadas+json">` required by App package registration. App CI #1034 therefore returned HTTP 422 `canonical_manifest_missing_or_duplicated` after the retained-byte SHA checks had passed.
- Updated `scripts/build-student-html-contract.mjs` to embed one deterministic, student-safe canonical manifest in each compiled HTML session. Each manifest carries package identity, version, package type, mapped competency code and three long-text questions aligned to guided, independent and transfer tasks. JSON is escaped for safe script embedding; no answer key or teacher rubric is embedded.
- Added `competencyCode` to the G05-M01 contract (`MAT-G05-M01-NUMBER-OPERATIONS`). Generic contracts without an explicit competency code receive a deterministic `MAT-<chapter>-CORE` fallback so G04 semantic parity remains compatible.
- Expanded compiler and G05 adapter tests to assert manifest presence, package identity, competency mapping and the three task question IDs. Added a regression test for the generic fallback.
- Video CI #2243 / run `50741652560` failed in the G04 semantic parity step because its checkout predated the generic fallback. The fallback and regression test were committed afterward; no CI result for that exact latest head has been observed yet.
- This changes HTML bytes by design. The previous retained bundle and its SHA values are superseded for future G05 App handoff; rerun the retained exporter, obtain a fresh artifact/provenance bundle, and replace App fixtures only from that exact new bundle.
- App CI #1034 / run `50738445947` proved browser E2E, validate and learning intelligence PASS, while HTTP API failed because the HTML lacked the canonical manifest. App smoke now extracts packageCode/version/packageType/competency from the embedded O1 manifest and seeds the disposable competency with the same code. Exact-head App CI after this adaptation is not yet observed.

**Status:** compiler manifest support implemented; generic fallback regression covered in source; exact-head Video CI PENDING; new retained bundle PENDING; App registration/lifecycle rerun PENDING; iframe checkpoint bridge and O2/O3 lifecycle remain OPEN; academic review and teacher/student trials remain OPEN.


## 24.95 — Canonical-manifest compiler and retained G05 bundle verified (2026-12-21)

- Exact-head Video CI #2246 / run `50741885757` completed **7/7 PASS** on commit `6353452cb07c83b128f5c694e77b4bab96bb316c`: verify, player-browser-smoke, API container, renderer container, HyperFrames container, AI authoring worker container and database migration smoke.
- Verify job passed the chapter-neutral compiler, G04 semantic parity, G05-M01 adapter/backtest and retained exporter. The earlier #2243 failure was from the preceding commit before the generic competency fallback; #2246 includes the fallback and regression test.
- Retained artifact ID `17413330238`, artifact name `cadas-g05-m01-student-html-draft-32eea7c50852f8521b269ac8b6bb88155eb9b1c9`. Its provenance and session-index hashes were independently checked. O1/O2/O3 HTML hashes match exactly:
  - O1 `032d770cfaf28a01b364192c3488f5f2d60bdd14c9828b7edcde92bc87e3f1da`
  - O2 `bf6740675bc2ff167b53a4fda1000f126b80f5a3025c23c0727f10fb45790402`
  - O3 `c9955117c3225edb59a6c369df0605be8f724e15d225246c8e2fb9f5b383007e`
  - session index `7d22b6df196d5e3a6512078b6169d56776ce314ef4dbfd7d201533fa27b10257`
- All three HTML files now embed one canonical student manifest with stable session-specific package identity and three long-text question IDs mapped to the three tasks. No teacher answer key is embedded. Academic status remains `DRAFT_AKADEMIK_REVIEW_REQUIRED`.
- App fixtures were refreshed from this exact retained artifact and independently hash-checked against provenance: all three HTML files and session-index SHA-256 match. This closes the cross-repository byte-sync gap for this artifact version.
- Important production mapping caveat: `MAT-G05-M01-NUMBER-OPERATIONS` is the candidate competency code used by this draft and disposable CI fixture. Before production registration, map it to the canonical competency record/ID in the target App curriculum database; the CI seed creates a disposable matching competency and does not prove that production already contains it.
- The HTML still contains textareas and canonical manifest but does not yet implement the App iframe parent-message checkpoint bridge. Do not claim checkpoint persistence inside the HTML itself; the current App API smoke tests checkpoint via API after launch.
  
**Status:** Video CI 7/7 PASS; retained bundle and cross-repo hash sync PASS; canonical manifest registration path implemented in App but exact-head App CI not yet observed; production competency mapping PENDING; iframe bridge and O2/O3 full lifecycle OPEN; academic review/trials and Full Release OPEN.


## 24.96 — Generated student HTML now implements the App player bridge (2026-12-21)

- Added a parent-origin-bound player bridge to the chapter-neutral HTML compiler. It accepts `CADAS_INIT` only from its parent window with a non-opaque origin, restores QREG1–QREG3 drafts, accepts `CADAS_DRAFTS_SYNC`, and sends debounced `CADAS_CHECKPOINT` messages on textarea input.
- Added a student-facing finish control. It sends a final checkpoint, one `CADAS_SUBMISSION` per canonical long-text question, and `CADAS_COMPLETE`. It handles `CADAS_ASSESSMENT_RESULT` and `CADAS_SUBMITTED` responses.
- Added compiler and G05 adapter assertions for the protocol messages, accessible status region and finish control. Source HTML now contains both the canonical manifest and player bridge; this is intentionally a new artifact version with new SHA-256 values.
- Intermediate Video CI #2248 / run `50749614086` failed at unit tests while the bridge template delimiters were being corrected. The corrected compiler was included in #2249 / run `50749686570`, whose verify job passed; the final test assertions are in the subsequent exact-head #2250 / run `50749745786`, still queued at time of update.
- App CI #1042 / run `50749448750`: HTTP API, learning intelligence and browser journey passed. Validate failed only because the new polling assertion supplied unsupported `cache` in RequestInit. Removed that option in App commit `36b7664`; exact-head App CI is pending.
- Next cross-repository gate: Video CI #2250 must pass and emit a fresh retained artifact; App fixtures must then be replaced from that exact artifact. App browser smoke must launch O1 and prove input -> checkpoint -> reload/resume -> submission -> completion through the actual iframe bridge. Do not reuse the previous no-bridge artifact or hashes.

**Status:** bridge source and protocol tests implemented; final exact-head Video CI PENDING; new retained artifact PENDING; App fixture refresh and real iframe journey PENDING; O2/O3 full lifecycle PENDING; production competency mapping, academic review and teacher/student trials OPEN.


## 24.97 — Bridge-enabled G05-M01 artifact built and Video CI green (2026-12-21)

- Exact-head Video CI #2253 / run `50750093417` passed **7/7** on `745be939a566d35daffdd1a1990e6d5feb0b51d7`. The verify job includes chapter-neutral compiler, G04 parity, G05 adapter, retained exporter and the new player-bridge contract assertions; player browser smoke and all API/container/migration smoke jobs also passed.
- Retained bridge-enabled G05 artifact ID `17415784838`, artifact name `cadas-g05-m01-student-html-draft-9a3a2301b480533151d4a5f9be96a5f9ea21a762`.
- Source artifact SHA-256:
  - Session index `f870eaa51df272e69d1d8d36fc44c1876de16bd0b9f0d04c05d6c622a82d264c`
  - O1 `b5de4eefe4a0671a518f3b1edee994ea9d7d718516fe2d10274632750150d880`
  - O2 `16fa7d601a7ff61ff649afff3b7f57cb214f6aa5838a1f2ad61ec093be50f4e0`
  - O3 `734a3e9587f0d21e5c097c7adc524b8038602791c77aa1c84aab40eb8b6f2d58`
- Bridge protocol: App-origin is learned only from a parent-window `CADAS_INIT` message with a non-opaque origin; the HTML restores draft state, emits debounced checkpoints, accepts draft sync, and submits QREG1–QREG3. Long-text answers remain in the teacher-review lifecycle; the HTML deliberately does not emit `CADAS_COMPLETE` before teacher adjudication.
- App fixture transfer is recorded separately from source artifact identity. The current App fixture files have their own locally recomputed hashes in App provenance; the original source artifact hashes are retained under `sourceArtifact`. The transport copy is semantically equivalent but not claimed byte-identical to the Video artifact. The authoritative exact byte identity remains the retained Video artifact itself.
- App has added a real G05 iframe acceptance path and O2/O3 API lifecycle coverage. Exact-head App CI is still running; until it passes, do not mark cross-repository integration complete.
- Academic status remains `DRAFT_AKADEMIK_REVIEW_REQUIRED`; no teacher/student trial or Full Release is implied by CI.

**Status:** Video CI 7/7 PASS; bridge-enabled retained artifact PASS; App fixture lineage recorded with separate local hashes; actual G05 iframe and O2/O3 App CI acceptance PENDING; production competency mapping, academic review/trials and Full Release OPEN.


## 24.98 — App-side byte identity confirmed against retained Video artifact (2026-12-21)

- Correction to Section 24.97: App fixture transfer was byte-identical. The earlier mismatch came from an incomplete SHA-256 helper used during manual verification, not from line-ending normalization or altered HTML.
- Recomputed hashes using a corrected SHA-256 implementation and checked the standard `abc` vector. The App repository's O1/O2/O3 and session-index fixture bytes match the retained artifact from run #2253 / artifact `17415784838` exactly.
- Confirmed source hashes:
  - Index `f870eaa51df272e69d1d8d36fc44c1876de16bd0b9f0d04c05d6c622a82d264c`
  - O1 `b5de4eefe4a0671a518f3b1edee994ea9d7d718516fe2d10274632750150d880`
  - O2 `16fa7d601a7ff61ff649afff3b7f57cb214f6aa5838a1f2ad61ec093be50f4e0`
  - O3 `734a3e9587f0d21e5c097c7adc524b8038602791c77aa1c84aab40eb8b6f2d58`
- The App primary provenance values have been restored to the source artifact hashes; the additional `sourceArtifact` object documents the retained artifact's run, ID and source commit.
- The next gate is exact-head App CI for the real O1 iframe and O2/O3 lifecycle tests. Video Production remains green 7/7; no additional Video code change is required for this artifact.

**Status:** retained artifact PASS; cross-repo byte identity PASS; App bridge/browser and O2/O3 lifecycle CI PENDING; academic review/trials and Full Release OPEN.


## 24.96 — Post-bridge retained HTML regression CI confirmation (2026-12-21)

- Video CI #2258 / run `50753835290` completed **7/7 PASS** on Video PR #100 head `c73c56c9a5c270e9845d7908f23fa32a95028a5e`.
- Verify, player-browser, API container, renderer container, HyperFrames container, AI authoring worker container and database migration smoke all passed.
- This confirms the compiler, manifest and student HTML bridge source continue to pass Video Production's own regression suite. It does not close the App P4 persistence regression: the App's parent/iframe trusted-origin handshake and server checkpoint path must pass in App CI independently.
- App CI #1079 exposed an actual G05 browser persistence failure after parent dashboard reload. A handshake-status assertion was added to App's next browser run (#1080) to distinguish missing `CADAS_INIT` from downstream checkpoint delivery/persistence failure.
  
**Status:** Video CI 7/7 PASS; App P4 G05 checkpoint regression under re-test; academic review and trial gates remain OPEN.


## 24.99 — Robust G05 question-viewed bridge event (2026-12-22)

- App CI #1112 / run `50869885763` gave definitive evidence: the retained O1 SHA `b5de4eefe4a0671a518f3b1edee994ea9d7d718516fe2d10274632750150d880` produced three successful teacher `answer.submitted` events (HTTP 200), and the matching `package_trial_access` row reached `answer_submission_count=3`; `question_viewed_count` remained zero.
- The generated student bridge already emitted `CADAS_EVENT/question.viewed` from a textarea `focus` listener, but neither the previous programmatic focus test nor a real Playwright click delivered a viewed event to the parent. The compiler bridge source is being hardened rather than relaxing App's persisted viewed-counter assertion.
- Updated `scripts/build-student-html-contract.mjs`: a per-question dedupe set sends `question.viewed` on both `focusin` and `click`, only after `CADAS_INIT` has initialized the bridge. Repeated focus/click events for the same question are counted once; input/checkpoint/submission behavior is unchanged.
- Source fix committed as `5ab8c320ba5ff8177dda8fa82bed708eaefa38b3`. Video exact-head CI and regenerated retained artifact/provenance hash verification are now mandatory before this output can replace the App fixture.
- The previously verified bridge-enabled artifact and its hashes remain immutable evidence for the old compiler source; do not rewrite their provenance or describe them as generated by this new source revision.

**Status:** Video source fix committed; exact-head Video CI pending; new retained artifact regeneration and cross-repo SHA alignment pending; App teacher `question.viewed` counter pending; O1/O2/O3 API lifecycle PASS; academic review, competency production mapping, two-teacher/two-student trials, migration 0022 and deployment remain OPEN/owner-gated.


## 25.00 — Retained draft inspected against App fixture contract (2026-12-22)

- Exact-head Video CI run `50870899281` passed 7/7 on `4600fd1cec55aac31f823903b72280c5059988c9`. Downloaded artifact ID `17468417325` and inspected its ZIP: exactly five files (provenance, session index, O1/O2/O3 HTML); all internal SHA-256 references match, all sessions include canonical manifests with three questions, and all contain the hardened `focusin`/`click` viewed-event bridge with per-question deduplication.
- O1 artifact SHA is `c64c6b59d220b33350a9901844695da63df8997cd8ea182b997e12f9d48d0ed0`; App fixture currently expects `b5de4eefe4a0671a518f3b1edee994ea9d7d718516fe2d10274632750150d880`. The App fixture is not byte-identical to the Video export (App wrapper/layout path differs). Do not mutate the App provenance by copying the Video hash or treat this retained draft as synchronized across repos.
- App PR #20 exact-head run `50870905600` still fails browser trial with the old fixture SHA and `question_viewed_count=0`; answer submissions are accepted and persisted. Thus the new bridge code has passed Video CI but has not yet been exercised by App's production-like browser harness.
- Follow-up: trace the App fixture generation/wrapping path, define a single canonical byte-producing adapter or remove unintended transformations, then regenerate O1/O2/O3 and provenance as one source-of-truth operation. Only after byte equality should App fixtures be updated and its exact-head CI rerun.

**Status:** Video compiler fix is verified and retained internally consistent; App integration remains blocked on byte-canonicalization, not API registration. Academic approval and production changes remain gated.


## 25.01 — Fix inline bridge JavaScript parse error and gate retained export (2026-12-22)

- Inspection of artifact `17468417325` found TypeScript-only syntax embedded in browser inline JavaScript: `new Set<string>()` and a typed parameter `(field: HTMLTextAreaElement)`. Because the HTML script is ordinary JavaScript, the browser parser rejects the entire bridge IIFE, so no `question.viewed`, checkpoint, or submission listeners from that IIFE can register. This is the root cause behind the zero viewed counter; it is not a missing focus event or App API issue.
- Updated compiler output to browser-valid `new Set()` and `(field)`, preserving focusin/click dedupe semantics and existing checkpoint/submission logic.
- Hardened `export-g05-m01-retained-draft.mjs`: reject leaked TypeScript annotations and compile every executable inline script via `node:vm` before writing provenance. Canonical JSON manifest script is excluded from JavaScript parsing.
- Source commit `30aceb92490d4083beb98c20de569e881cd0fbfd`; exporter guard commits `19c460776fa3650a5cba718449b4d496ce33784e` and `35b4b40ef947e204f77cf96cad8ba51b326287ba`. Exact-head CI pending.
- After CI passes, regenerate retained O1/O2/O3 and provenance from this source. Import only those exact bytes into App; do not manually edit hashes or change academic draft status.

**Status:** Browser syntax root cause fixed in compiler; retained exporter now checks executable script parseability; exact-head Video CI pending; App sync/retest and academic trials remain open.


## 25.02 — Corrected retained G05-M01 export generated; full CI still running (2026-12-22)

- PR #100 current head: `d9151a871c087b369d5b5f0c0be9b82c23a35a7c`; exact-head workflow run `50880484765` (run #2266). At checkpoint, `verify`, `renderer-container-smoke`, `ai-authoring-worker-container-smoke`, `api-container-smoke`, and `hyperframes-container-smoke` passed; `database-migration-smoke` and `player-browser-smoke` were still in progress. Do not call this run green until all seven jobs complete successfully.
- Corrected retained G05-M01 bundle is available as artifact `17473045444` (`cadas-g05-m01-student-html-draft-f54c7429a2dd693e89f7924bae3f3f5722efb087`), ZIP digest `098e28926803c160b33265fcabd722af625be0d62377ab670d4ee04b5023e47a`. It contains the expected five files: provenance, session index, and O1/O2/O3 HTML.
- Inspected the extracted bundle: all three HTML files contain the `question.viewed` bridge with `focusin` and `click` triggers; no `new Set<string>` or `HTMLTextAreaElement` tokens remain. Exporter runtime parser has already passed in the `verify` job. HTML SHA-256 values: O1 `511de3822c00f57f3a89e9d537c4174c6d39e665f56a4a60ad832cce60f0f694`, O2 `39b1da6fb1b30d8da7c704e17c4ea959ecfc640385f23d1b2f92038142f49104`, O3 `e8a5037ad1d4337c2d87fe5ba2abdbee548fa6cd195a4091bfe792e417273822`; session-index SHA `aab656c5127905320b0cab2d8ea67a9ce17048beb5c554c72a45565863cb68e3`.
- App PR #20 run `50880466539` was on exact head `c457c1f9f659ac85dcd2d2c18c29c6e36a29979e`: validate, HTTP API, and intelligence passed; browser E2E failed because it still exercised the old O1 fixture SHA `b5de4eefe4a0671a518f3b1edee994ea9d7d718516fe2d10274632750150d880`, with `question_viewed_count=0` and three answer submissions persisted. This run started before the corrected bundle was imported; it is not evidence against the new artifact.
- Next integration gate: replace App's O1/O2/O3 fixture bytes and both metadata files from this exact generated bundle, then rerun App PR #20 exact-head CI. Do not manually edit SHA values independently of the bytes.

**Status:** Corrected retained bundle generated and internally verified; Video full CI partially green but still running at checkpoint; App cross-repo fixture synchronization and exact-head browser rerun OPEN; academic status remains `DRAFT_AKADEMIK_REVIEW_REQUIRED`; teacher/student trials and production approval remain gated.


## 25.03 — OWNER DIRECTIVE: no human-review gates during development (2026-12-22)

**This section is the controlling policy and supersedes every earlier roadmap statement that makes academic approval, external review, teacher/student trials, reviewer sign-off, human approval, or trial quorum a prerequisite for development, technical completion, CI, integration, or continued production work.**

- There is no required teacher trial, student trial, external academic review, independent reviewer, reviewer UI action, or two-teacher/two-student quorum during development or technical finalization.
- All human/academic decisions and responsibility are exclusively the project owner's responsibility. Do not request, simulate, invent, or wait for third-party human approvals as a development gate.
- Teacher/student trials may be considered by the owner only after the application and learning materials are genuinely final. They are post-finalization activities, never blockers for building, testing, fixing, integrating, or preparing the system.
- Continue to use automated deterministic validation, content consistency checks, runtime/browser tests, security tests, artifact/hash integrity, and CI as engineering evidence. These are not human approval gates.
- Keep provenance/status metadata factually accurate; do not falsely label content academically approved. A draft label is descriptive metadata, not permission to block development. The owner alone decides final academic disposition.
- Any prior roadmap wording such as "two teacher plus two student trials required", "qualified independent academic review required", "human approval required before development/closure", or equivalent is retired as an active requirement. Historical entries remain only as records of superseded policy and must not be used to stop current work.
- Continue G05-M01 technical integration immediately: canonical artifact/fixture sync, browser event telemetry, checkpoint/resume, O1/O2/O3 lifecycle, exact-head CI, and roadmap evidence. No need to wait for human trials.

**Status:** Owner directive applied. Development and technical finalization have no human-review/trial gate. Post-finalization human evaluation is solely owner-controlled.


## 25.03 — Owner policy and exact-head CI checkpoint (2026-12-22)

- Reconfirmed controlling owner directive: human academic approval, external review, teacher/student trials, and trial quorum are not development or technical-finalization gates. They may occur only after the app and materials are final, solely at the owner's discretion.
- PR #100 remains OPEN on exact head `6def6cbff890b5321f825b7e34e790b100c28a55`. Exact-head workflow run `50933326271` (#2268) is still in progress at this checkpoint.
- Five of seven jobs have completed PASS: `player-browser-smoke`, `renderer-container-smoke`, `ai-authoring-worker-container-smoke`, `verify`, and `api-container-smoke`. `hyperframes-container-smoke` and `database-migration-smoke` remain in progress. Do not label the run fully green until both finish successfully.
- The `verify` job includes the generated-inline-script parser guard and the G05 mapping/content audit checks.
- Next technical action after this run: verify the retained corrected bundle is generated from this exact source head and reconcile the App fixture wrapper contract before any byte replacement. Do not manually edit artifact hashes.
- No merge, production migration, deployment, publication, or human approval is implied by this checkpoint.


## 25.04 — Exact-head CI closure and retained artifact proof (2026-12-22)

- PR #100 exact current head `c9adf9fbbad63459c9a96fdb8248242130ce9898` completed workflow run #2269 (`50933627275`) with **7/7 PASS**: verify, player-browser-smoke, renderer-container-smoke, ai-authoring-worker-container-smoke, hyperframes-container-smoke, database-migration-smoke, and api-container-smoke.
- Retrieved retained artifact `cadas-g05-m01-student-html-draft-d6854f82661d8432e18e0c6266529df84b2f11a9` (artifact ID `17495150797`, 9,644 bytes). ZIP inventory is exactly package-provenance.json, session-index.json, and O1/O2/O3 HTML.
- Independently inspected the extracted artifact: O1 SHA-256 `511de3822c00f57f3a89e9d537c4174c6d39e665f56a4a60ad832cce60f0f694`; O2 `39b1da6fb1b30d8da7c704e17c4ea959ecfc640385f23d1b2f92038142f49104`; O3 `e8a5037ad1d4337c2d87fe5ba2abdbee548fa6cd195a4091bfe792e417273822`; session-index `aab656c5127905320b0cab2d8ea67a9ce17048beb5c554c72a45565863cb68e3`. O1 contains the repaired question.viewed bridge and focusin/click listeners; no leaked TypeScript tokens.
- This closes Video Production CI for the current PR head. App fixture synchronization remains downstream and is not implied by this repository's PASS.
- Owner policy remains: no human academic approval, teacher/student trial, or reviewer quorum during engineering development. No merge, production migration, deployment, or publication performed.


## 25.05 — Exact latest-head CI closure and cross-repo blocker confirmation (2026-12-22)

- PR #100 latest head `b9134fb7fef122547fb1dcf5f59e99610be6c52e` triggered run #2270 (`50934563419`). Polled all seven jobs: **7/7 PASS**, including verify, player-browser-smoke, renderer-container-smoke, ai-authoring-worker-container-smoke, hyperframes-container-smoke, database-migration-smoke, and api-container-smoke.
- This closes Video Production CI on the current PR head, including the documentation-only roadmap commit. The previously retained G05-M01 artifact and hashes in Section 25.04 remain the validated source bundle.
- Cross-repo App PR #20 run #1126 (`50934572890`) is still running at the time of this checkpoint. Its browser job has failed again on the stale App fixture: persisted `question_viewed_count=0`, `answer_submission_count=3`, O1 SHA `b5de4eefe4a0671a518f3b1edee994ea9d7d718516fe2d10274632750150d880`. App's current fixture has not yet been synchronized to the corrected bundle.
- Do not weaken the viewed-event assertion or patch digest metadata independently of file bytes. Next action remains coherent import of all three HTML files, session-index and provenance from artifact `17495150797`, followed by exact-head App CI.
- Owner directive remains controlling: no human academic approval, external reviewer, teacher/student trial, or quorum is a development gate. No merge, deployment, production migration, or publication performed.


## 25.06 — Re-polled exact PR head and parallel App status (2026-12-22)

- Re-polled PR #100 head `5acd9df89f3ed2017616e9a54c28cbc83ee8bdfa`. Exact-head workflow run #2271 (`50934909422`) completed **7/7 PASS**: verify, player-browser-smoke, renderer-container-smoke, ai-authoring-worker-container-smoke, hyperframes-container-smoke, database-migration-smoke, and api-container-smoke.
- The verify job includes G05-M01 artifact build/export and retention; the retained corrected bundle remains artifact `17495150797`, with byte-level hashes listed in Section 25.04.
- Parallel App PR #20 exact-head run #1127 (`50934915535`) completed **3/4 PASS**; only `learning-browser-e2e` failed. Its log confirms the App still consumes stale O1 bytes: persisted `question_viewed_count=0`, `answer_submission_count=3`, artifact SHA `b5de4eefe4a0671a518f3b1edee994ea9d7d718516fe2d10274632750150d880`.
- Video Production is green on this exact head. App fixture synchronization remains the cross-repository release blocker; do not weaken telemetry assertions or rewrite digest metadata without matching bytes.
- Owner policy remains controlling: no human academic approval, teacher/student trial, or reviewer quorum is an engineering gate. No merge, production migration, deployment, or publication performed.


## 25.07 — Final exact-head CI recheck (2026-12-22)

- Follow-up CI run #2272 / `50936418704` completed on current Video Production PR #100 head `c3f1a9fe116937ef8c3936db372bcd205b60f030`: **7/7 PASS**. All verify, player-browser, renderer, AI authoring worker, HyperFrames, migration and API container jobs passed.
- Verify job confirms G05-M01 draft HTML build/export, artifact hash verification and retained bundle. The artifact source is `17495150797`; its five extracted file hashes remain the values recorded in Section 25.04.
- Cross-repository App PR #20 run #1128 still fails only `learning-browser-e2e`; all three other jobs pass. App log shows persisted `question_viewed_count=0` and stale O1 hash `b5de4eefe4a0671a518f3b1edee994ea9d7d718516fe2d10274632750150d880`.
- No change to the source artifact is indicated. App fixture byte synchronization is the remaining integration task. Do not claim full cross-repository completion until App browser E2E passes against the corrected five-file package.
- Owner policy: automated checks only during development; human review/trials are optional after final readiness. No merge, production migration, deployment or publication.


## 25.08 — Current exact-head CI and cross-repository integration status (2026-12-22)

- Re-polled PR #100 head `3a465d42fef6f89427e8520249cebd59eb026157`. Exact-head workflow run #2273 / `50937180683` completed **7/7 PASS**: `verify`, `player-browser-smoke`, `renderer-container-smoke`, `ai-authoring-worker-container-smoke`, `hyperframes-container-smoke`, `database-migration-smoke`, and `api-container-smoke`.
- The verify job passed G05-M01 item mapping, draft artifact build/hash verification and artifact retention. This establishes upstream artifact generation integrity, not App fixture consumption.
- App PR #20 current exact-head run #1129 / `50937192493` failed only `learning-browser-e2e`; the other three jobs passed. Its log records `question_viewed_count=0`, `answer_submission_count=3`, and stale registered O1 artifact SHA `b5de4eefe4a0671a518f3b1edee994ea9d7d718516fe2d10274632750150d880`.
- Corrected upstream artifact 17495150797 was downloaded and all five payload hashes rechecked locally: O1 `511de3822c00f57f3a89e9d537c4174c6d39e665f56a4a60ad832cce60f0f694`; O2 `39b1da6fb1b30d8da7c704e17c4ea959ecfc640385f23d1b2f92038142f49104`; O3 `e8a5037ad1d4337c2d87fe5ba2abdbee548fa6cd195a4091bfe792e417273822`; session-index `aab656c5127905320b0cab2d8ea67a9ce17048beb5c554c72a45565863cb68e3`; provenance `2f247cddefa2ea91331a5250cca17bc4b3ad7b7b33ad2809af79c121d1ab299e`.
- App fixture import is still not committed. Do not report the five-file synchronization as complete. Next gate is exact byte-for-byte replacement of all five fixture files, independent SHA check, then exact-head App CI with persisted `question_viewed_count>0`. No telemetry assertion weakening or digest-only patch.
- Owner directive controls development: automated engineering checks only; human academic review/trials may occur after full final readiness and only at the owner's discretion. No merge, production migration, deployment or publication.


## 25.09 — Re-downloaded current-run G05-M01 artifact and package integrity (2026-12-22)

- Downloaded the current-run artifact `cadas-g05-m01-student-html-draft-2c3908237fa7a79f8ee06108699d78082f6bdf2f`, artifact ID `17496871782`, from Video Production run #2273 / `50937180683`.
- Extracted the five expected files locally and independently checked the complete package: all three HTML file hashes match both `session-index.json` and `package-provenance.json`; the session-index SHA also matches provenance. Package integrity check: **PASS**.
- Confirmed O1 HTML contains the `question.viewed` bridge and listeners for `focusin` and `click`. O1 SHA-256 is `511de3822c00f57f3a89e9d537c4174c6d39e665f56a4a60ad832cce60f0f694`; O2 `39b1da6fb1b30d8da7c704e17c4ea959ecfc640385f23d1b2f92038142f49104`; O3 `e8a5037ad1d4337c2d87fe5ba2abdbee548fa6cd195a4091bfe792e417273822`; index `aab656c5127905320b0cab2d8ea67a9ce17048beb5c554c72a45565863cb68e3`; provenance `2f247cddefa2ea91331a5250cca17bc4b3ad7b7b33ad2809af79c121d1ab299e`.
- This confirms the latest run's artifact has the corrected bytes previously identified. It does not mean the App repository fixture has been updated: the five-file GitHub commit is still pending. App run #1129 remains the current browser telemetry failure.
- No merge, deployment, production migration, or publication performed. Human trials/approval remain optional after final readiness, never an engineering gate.


## 25.10 — Post-roadmap exact-head CI run #2275 (2026-12-22)

- Latest Video Production PR #100 head `2d78c6a19f31c6425cd4806f5a5ed69352924977` triggered run #2275 / `50941288977`. All seven jobs completed **7/7 PASS**: player-browser-smoke, AI authoring worker container, renderer container, verify, HyperFrames container, API container, and database migration smoke.
- The verify job passed the G05-M01 mapping and draft bundle integrity/export steps. Latest artifact ID `17496871782` was independently downloaded and its five-file package integrity was confirmed in Section 25.09.
- This is an upstream green result only. The App fixture still consumes old O1 bytes; do not describe cross-repo integration as complete.
- No merge, deployment, production migration or publication performed. Owner policy remains: no human approval/trial gate during development.


## 25.11 — Latest Video Production PR head CI #2276 (2026-12-22)

- On latest PR #100 head `bf9221ff2b42cb06a8c8293b6b31673e2fc4ed84`, workflow run #2276 / `50941687744` completed **7/7 PASS**: database-migration-smoke, hyperframes-container-smoke, renderer-container-smoke, verify, ai-authoring-worker-container-smoke, api-container-smoke, and player-browser-smoke.
- This validates the latest roadmap commit and repeats the green upstream build/export checks. G05-M01 corrected artifact integrity is independently confirmed in Section 25.09.
- Cross-repository App PR #20 remains blocked by the stale five-file fixture and browser telemetry failure in run #1131; upstream green status does not close that dependency.
- No merge, deployment, production migration or publication performed. Human approval/trials are not engineering gates.


## Parallel finalization checkpoint — 22 December 2026 (Section 25.12)
- Re-polled PR #100 exact head `92bc537d7ffc024d29306b8b99b67a78bd772054`; CI run #2277 / `50942028494` is completed **7/7 PASS**: AI authoring worker, renderer, HyperFrames, API, database migration, verify, and player browser.
- PR #100 remains OPEN and unmerged. This confirms the video-production side only; it does not imply the App fixture import or end-to-end learning journey is complete.
- The corrected G05-M01 artifact bundle (run #2273, artifact `17496871782`) was integrity-checked outside the repository. Its three HTML files and both metadata files have internally consistent SHA-256 values. App repository still needs a byte-for-byte five-file import before its browser journey can pass.
- Owner policy: no teacher/student trial, academic reviewer, or human approval is an engineering gate. Human evaluation is post-finalization and owner-discretionary only. Automated integrity, CI and browser evidence remain the development gates.
- Next parallel gate: import the complete five-file artifact bundle into `cadas-cara-cerdas/scripts/fixtures/g05-m01/`, preserve exact bytes and metadata, run exact-head App CI, then verify persisted `question_viewed_count > 0` without weakening assertions or synthesizing telemetry. No merge, production migration, deployment or publication is authorized by this checkpoint.


## Latest exact-head CI verification — 22 December 2026 (Section 25.13)
- Roadmap commit `eea03ae3b15cad04f0aa257d389a111cad9a581a` triggered CI run #2278 / `50944761222` on this exact head. Completed **7/7 PASS**: renderer, AI authoring worker, HyperFrames, player browser, database migration, API, and verify.
- PR #100 remains OPEN and unmerged. Video-side container/browser checks are green on the latest roadmap head. Cross-repository App integration remains blocked by the stale fixture package recorded in the App roadmap.
- Continue with complete five-file App fixture import and exact-head App browser verification. Do not merge, deploy, publish, or migrate production as part of this engineering checkpoint.


## Parallel finalization checkpoint — 22 December 2026 (Section 25.14)
- Latest PR #100 head verified: `7803f68f22e7912e0241f84086a82020e8872b8e`; exact-head CI run #2279 / `50975894714` completed **7/7 PASS** (verify, API container, HyperFrames, renderer, player browser, AI authoring worker, database migration).
- PR #100 remains OPEN and unmerged. This checkpoint confirms Video Production CI only; cross-repository App fixture integration remains open.
- The corrected G05-M01 bundle available in the current execution environment was revalidated: all five expected files match their published SHA-256 values; O1 contains the question-view bridge markers/listeners. This is source-bundle validation, not proof of import into the App repository.
- Owner policy remains: no teacher/student trials, external academic reviewer, or human approval is an engineering gate. Automated integrity and CI/browser evidence are the development gates. Human review is post-finalization and owner-discretionary only.
- Next gate remains byte-for-byte import of all five bundle files into the App fixture directory, then exact-head App CI proving persisted `question_viewed_count > 0`. No merge, production migration, deployment, or publication is authorized by this checkpoint.


## 25.15 — Latest artifact and paired-repository finalization checkpoint — 22 December 2026
- Rechecked PR #100: OPEN, branch `feat/g05-m01-session-item-map-2026-12-20`, head `28aae1baa4cfaf751ac9043a4d5612070d3c9fe3`. Latest exact-head Video Production run #2280 / `50985275487` completed **7/7 PASS** across verify, API, renderer, HyperFrames, AI authoring worker, player browser, and database migration smoke.
- Downloaded artifact `cadas-g05-m01-student-html-draft`, ID `17516248442`, from run #2280. ZIP SHA-256 `24f1fa162096addb1721f6d662bc334f28a65cf7380d0dbacd3464775c56cc5a`; five-file package SHA-256 values: provenance `2f247cddefa2ea91331a5250cca17bc4b3ad7b7b33ad2809af79c121d1ab299e`; index `aab656c5127905320b0cab2d8ea67a9ce17048beb5c554c72a45565863cb68e3`; O1 `511de3822c00f57f3a89e9d537c4174c6d39e665f56a4a60ad832cce60f0f694`; O2 `39b1da6fb1b30d8da7c704e17c4ea959ecfc640385f23d1b2f92038142f49104`; O3 `e8a5037ad1d4337c2d87fe5ba2abdbee548fa6cd195a4091bfe792e417273822`. Package metadata is internally consistent and O1 contains the question-view bridge/listeners.
- Paired App PR #20 exact-head run #1136 is still **3/4 PASS**, with only learning-browser-e2e failing. Its log proves three answer submissions, zero viewed events, and stale persisted O1 SHA. The upstream Video Production green result does not prove cross-repository integration.
- The artifact has been retrieved and verified locally, but the five files have not yet been imported into App fixture paths. Record this as the remaining cross-repository handoff blocker; do not mark integration complete until remote Git blobs match all five hashes and App exact-head CI proves nonzero persisted question views and **4/4 PASS**.
- PR #100 remains OPEN and unmerged. No merge, deployment, production migration, or publication. No human trial/reviewer/approval gate is introduced; human evaluation remains post-finalization and owner-discretionary.


## 25.16 — Paired App exact-head recheck after roadmap update — 22 December 2026
- Video Production PR #100 remains OPEN. Run #2280 / `50985275487` on code head `28aae1baa4cfaf751ac9043a4d5612070d3c9fe3` remains **7/7 PASS**. The five-file G05-M01 artifact source bundle from this run remains locally verified.
- App PR #20's roadmap-only head `e2047f885b094dacade2cdf5a7d990ec6cf928ac` triggered run #1137 / `50986400867`, which completed **3/4 PASS**. Browser E2E still recorded three successful answer submissions but zero viewed events; DB retained stale artifact SHA `b5de4eefe4a0671a518f3b1edee994ea9d7d718516fe2d10274632750150d880`.
- Therefore the upstream artifact is verified and Video CI is green, but the cross-repository import is not complete. No claim of App integration readiness is permitted until five exact remote fixture hashes and browser persistence are proven.
- Next execution gate is the byte-exact five-file Git tree update on App PR #20, followed by App CI 4/4 and a fresh paired-repository status check. Keep PRs open; no merge, deployment, production migration, or publication. Human trials/approval remain post-finalization and owner-discretionary only.


## 25.17 — Latest exact-head CI recheck during paired finalization — 22 December 2026
- PR #100 remains OPEN at head `f8473f3c256be247e1df3c935f1aeb61dd38e4f4`. Exact-head workflow #2282 / run `51040092968` completed **7/7 PASS**: HyperFrames container, player browser, AI authoring worker, renderer container, API container, verify, and database migration smoke.
- This confirms the latest Video Production roadmap head is green. G05-M01 source artifact integrity remains validated for the five-file ZIP documented in Sections 25.15–25.16.
- Cross-repository integration is not complete: App PR #20 exact-head run #1138 is 3/4 PASS and browser E2E still records zero question views with three answer submissions. App fixture files have not been committed as a byte-for-byte import.
- Continue paired closeout by completing exact five-file App fixture import, SHA-256 remote verification, and App 4/4 PASS with persisted `question_viewed_count > 0`. Do not equate upstream Video green with App integration readiness.
- No merge, production migration, deployment or publication. Human review/trials remain post-finalization and owner-discretionary, not engineering gates.


## 25.18 — Paired finalization session closeout — 22 December 2026
- Latest Video exact-head run #2283 (`51040962772`, head `45c37c4f81fb1f2bbc116c6b001351c99b761d3d`) completed **7/7 PASS**: API, verify, player browser, HyperFrames, renderer, database migration smoke, and AI authoring worker.
- Latest App exact-head run #1139 completed **3/4 PASS**; browser E2E still records `question_viewed_count=0` with three answer submissions. Therefore the video pipeline is green but the cross-repository G05-M01 integration is not final.
- App's five fixture files have not been imported as a verified byte-for-byte commit. Closeout remains contingent on exact five-file transfer, remote SHA-256 verification, App persisted question-view telemetry, and App 4/4 PASS.
- PR #100 remains OPEN. No merge, deployment, production migration, or publication. No teacher/student trial or academic approval gate is introduced into engineering finalization.


## 25.19 — Final paired CI checkpoint — 22 December 2026
- Latest verified Video Production run #2283 (`51040962772`) completed **7/7 PASS** on head `45c37c4f81fb1f2bbc116c6b001351c99b761d3d`. The subsequent roadmap-only commit records the same result; no newer Video code change was made in this session.
- Paired App run #1140 completed **3/4 PASS** on exact head `62e8a134d42c712a2df8a4b726394a859afd3f7f`; browser E2E remains failed because the G05-M01 fixture package in App is stale and persisted question-view count is zero.
- Video pipeline technical checks are green, but end-to-end App integration is not complete. Keep PR #100 OPEN and do not merge/deploy/publish pending the App integration gate.


## 25.20 — Paired finalization status — 22 December 2026
- PR #100 current head `c310961346c2cc44d020ae36c57093265fb5da2d`; exact-head CI #2285 / run `51043296806` completed **7/7 PASS**: API, HyperFrames, renderer, player browser, database migration, verify, and AI authoring worker.
- Video Production technical CI is green on the latest head. G05-M01 artifact source ZIP and all five source-file SHA-256 values are recorded in the paired App roadmap checkpoint.
- End-to-end App integration is **not closed**: PR #20 current head CI #1141 is 3/4 PASS, browser E2E fails at the offline checkpoint authoritative-state assertion, and the five source files have not been committed byte-for-byte to App fixture. Video green must not be interpreted as cross-repository integration success.
- Maintain PR #100 OPEN. App closeout remains gated by exact fixture import, remote SHA-256 verification, persisted question-view telemetry, and exact-head App CI 4/4 PASS. No merge, deployment, production migration, publication, or human approval gate.

## 25.21 — G05-M01 five-file App import and integrity verification — 22 December 2026

- Corrected the prior status in Sections 25.08–25.20: the five-file G05-M01 package is now present in the App PR #20 fixture directory and has been verified against the exact source artifact from this repository.
- Source: Video Production run #2280 / `50985275487`, source commit `28aae1baa4cfaf751ac9043a4d5612070d3c9fe3`, artifact ID `17516248442`, ZIP SHA-256 `24f1fa162096addb1721f6d662bc334f28a65cf7380d0dbacd3464775c56cc5a`.
- App fixture paths:
  - `scripts/fixtures/g05-m01/package-provenance.json`
  - `scripts/fixtures/g05-m01/session-index.json`
  - `scripts/fixtures/g05-m01/sessions/M01-C1-O1.html`
  - `scripts/fixtures/g05-m01/sessions/M01-C1-O2.html`
  - `scripts/fixtures/g05-m01/sessions/M01-C1-O3.html`
- Independently computed SHA-256 from the remote App Git blobs matches the source artifact for all five files: provenance `2f247cddefa2ea91331a5250cca17bc4b3ad7b7b33ad2809af79c121d1ab299e`; index `aab656c5127905320b0cab2d8ea67a9ce17048beb5c554c72a45565863cb68e3`; O1 `511de3822c00f57f3a89e9d537c4174c6d39e665f56a4a60ad832cce60f0f694`; O2 `39b1da6fb1b30d8da7c704e17c4ea959ecfc640385f23d1b2f92038142f49104`; O3 `e8a5037ad1d4337c2d87fe5ba2abdbee548fa6cd195a4091bfe792e417273822`.
- The imported O1/O2/O3 HTML contains the trusted `CADAS_INIT` handshake and emits `CADAS_EVENT` / `question.viewed` on question-field focus/click. The App browser backtest exercises teacher and student trial journeys and asserts persisted `question_viewed_count >= 1`; no telemetry assertion was weakened.
- Video Production PR #100 remains OPEN. Latest exact-head run #2286 / `51044803352` on code head `473959c287d6acdd5a15388dd4a65c03507ecbc7` completed **7/7 PASS** across verify, API, renderer, HyperFrames, AI authoring worker, player browser, and database migration smoke.
- Paired App PR #20 has the exact five-file import committed; the latest App browser test exposed a student-trial iframe initialization timing gap after the teacher flow and persisted activity path were exercised. A test-only readiness wait now waits for the trusted `CADAS_INIT` status before student interaction. Exact-head App CI is running; do not report App 4/4 until the current head completes successfully.
- PRs remain OPEN and unmerged. No production migration, deployment, publication, or human approval/trial gate is part of this engineering closeout.

## 25.22 — Paired G05-M01 import, telemetry and CI closeout — 22 December 2026

- App PR #20 fixture import is now complete. The five remote App Git blobs were independently re-fetched and match the five source artifact blobs byte-for-byte; the corresponding SHA-256 values are recorded in App roadmap Section 10.128.
- Source package remains Video Production run #2280 / 50985275487, artifact ID 17516248442, source commit 28aae1baa4cfaf751ac9043a4d5612070d3c9fe3. The three HTML files carry the question-view event bridge and trusted initialization behavior.
- App browser E2E now passes the student and teacher trial event paths. The persisted database assertion confirms question_viewed_count >= 1 and answer_submission_count >= 1; the diagnostic run observed question_viewed_count=1 and answer_submission_count increasing to 3 for the student flow. No synthetic telemetry or weakened assertion was used.
- App PR #20 code head 1988cea2862f87131d51c0c9245e29d1f3e082c6 completed exact-head run #1154 / 51049964220 **4/4 PASS**: validate, learning-http-api, learning-intelligence, and learning-browser-e2e. App roadmap Section 10.128 records the five-file hashes and test evidence.
- Video PR #100 latest code head 473959c287d6acdd5a15388dd4a65c03507ecbc7 completed run #2286 / 51044803352 **7/7 PASS**. The subsequent roadmap-only commit does not change code or artifact output.
- **G05-M01 cross-repository fixture import and question-view telemetry blocker: CLOSED.** Both PRs remain OPEN and unmerged. No production migration, deployment, publication, or human academic approval/trial gate is required for this engineering closeout.

## 25.23 — Paired App readiness and production blocker audit — 22 December 2026

- Paired App PR #20 exact head `388a52a3793a0dbc1508f92d6e01009c51221b1f` completed CADAS CI #1155 / `51050432573` **4/4 PASS**. The five G05-M01 fixture files are imported and byte-identical to the source artifact; O1/O2/O3 same-artifact registration-to-teacher-review lifecycle passed in disposable CI, and the browser test asserts persisted teacher/student viewed and submission activity counters.
- Video PR #100 exact head `7cdbe80fecc1de10c12c83a97d06d215f66bdb57` completed CI #2288 / `51050471507` **7/7 PASS**. Video and App PRs remain OPEN and unmerged.
- This closes the G05-M01 cross-repository transfer and automated engineering-test blocker. App is ready for automated CI validation; the current PR SHA does not yet have a Vercel preview deployment. The current production Vercel alias still points to old main SHA `666fb4a8edd392675835782e13856e87a66f248c`.
- Read-only production Neon inspection found the ledger still at migration 0021; the three Trial tables and four Trial columns required by migration 0022 are absent. Production lookup also found no competency row for manifest code `MAT-G05-M01-NUMBER-OPERATIONS`. These are live production prerequisites, not failures of the disposable CI fixture.
- Remaining App gates are: (1) owner-authorized isolated preview or local test environment for hands-on click-through; (2) establish the correct production G05 competency mapping; (3) fresh backup and owner-authorized migration 0022 with post-migration/RLS verification before deploying the intended SHA; (4) production smoke checks after deployment.
- Provenance continues to label G05-M01 `DRAFT_AKADEMIK_REVIEW_REQUIRED`. This is truthful content status, not an engineering blocker or a requirement for third-party human review. No academic approval is claimed.
- No production migration, deployment, package publication, or merge was performed.


## 25.24 — Paired App Preview and exact-head CI checkpoint — 22 December 2026

- App PR #20 now has a READY isolated Vercel Preview from exact SHA `bd360aed526c963dc45ca28dd981c2662d9318bb`; deployment ID `dpl_4v78e6Tv5u4EKu7TNBfGkfWm7nqZ`. Its branch-specific Preview configuration is isolated from production. App exact-head CI #1156 completed 4/4 PASS.
- Video Production PR #100 remains OPEN and unmerged at current head `d523cb9bd3fbf6fe09dd206d0124e81b061da081`. Exact-head CI #2289 / run `51052615634` is still **IN_PROGRESS**: six jobs have completed successfully (`verify`, API container, renderer container, HyperFrames container, AI authoring worker, player browser); only `database-migration-smoke` remains in progress.
- At the latest step inspection, the database migration job was still at `Install PostgreSQL client`; later migration replay, schema/RLS, queue, object-storage and outbox steps had not started. This is a pending job, not a reported failure. Earlier CI #2288 7/7 PASS is historical evidence for its earlier exact head and must not be substituted for #2289.
- No merge, production deployment, production database migration, content publication or human approval gate was introduced. Candidate content retains its documented draft status and owner-controlled academic disposition.


## 25.25 — Exact-head CI closure and isolated Vercel Preview for manual UI testing — 22 December 2026

### Exact-head CI
- CADAS Video Production PR #100 remains OPEN and unmerged at `e7d358d63f09b9e883a9aaf501db63cbc8619264`. Exact-head run #2290 / `51056942684` completed **7/7 PASS**: `verify`, `api-container-smoke`, `renderer-container-smoke`, `database-migration-smoke`, `hyperframes-container-smoke`, `player-browser-smoke`, and `ai-authoring-worker-container-smoke`.
- Paired CADAS App PR #20 exact-head run #1157 / `51056922971` also completed **4/4 PASS**: `validate`, `learning-http-api`, `learning-intelligence`, and `learning-browser-e2e`.
- Run #2290 uploaded eight artifacts, including the G05-M01 student HTML draft, G04 student HTML, G04 pilot preflight, G04 animated visual QA, HyperFrames 1080p smoke, and YouTube sample package. These prove automated candidate/test outputs, not a completed real lesson MP4 or live YouTube publication.

### Vercel Preview
- Created Vercel Preview deployment `dpl_GjtnuSYuZ4sLYTJKQeiH73LNwJ44`, state **READY**, from exact PR #100 head `e7d358d63f09b9e883a9aaf501db63cbc8619264`.
- Manual UI Preview: https://cadas-video-production-2fug7557s-appmi.vercel.app
- Stable branch alias: https://cadas-video-production-git-feat-g05-m01-session-it-b1055a-appmi.vercel.app
- Vercel deployment build completed: frontend `tsc -b && vite build`, API server `server:build`, and render-worker container image build/push to the project's Vercel Container Registry all completed. The worker image is built/pushed only; the daemon is not activated or scaled.
- The project has a global Ignored Build Step `exit 0`, which canceled ordinary preview builds. For this specific Preview deployment only, a deployment-scoped override allowed the PR branch build to proceed; it did **not** persistently change the Vercel project setting. Future deployments on this project still require the same explicit override or a separately approved project-setting change. No production deployment was created.
- Vercel SSO protection remains enabled for non-custom domains. Owner must use the authorized Vercel team SSO session to open the Preview. External unauthenticated web access was unavailable, and runtime error logs were empty during the inspection window; no claim of browser/login acceptance is made.

### Manual-test boundary and remaining runtime gates
- Preview environment inventory for this branch is **empty**. The five existing variables (`CADAS_APP_BASE_URL`, `CADAS_PACKAGE_MEDIA_INGEST_TOKEN`, `CADAS_AUDIO_BASE_URL`, `CADAS_AUDIO_TOKEN`, `CADAS_AUDIO_VERCEL_BYPASS`) are configured for **Production only** and were not copied to Preview.
- Therefore the deployed frontend can be opened for owner UI inspection, but authenticated API operations and real render execution are **not yet certified for manual end-to-end testing**. The API readiness requirements in RUN-005 include a dedicated runtime database URL, OIDC issuer/audience/JWKS, and API context secret. Worker execution additionally requires its own database identity/context secret and private object-storage endpoint/bucket/credentials.
- The two existing Neon P0/P4 non-production projects inspected for possible reuse are archived; neither is treated as an active CADAS Video runtime database. No new Neon project/branch, database migration, secret copy, object-storage bucket, queue activation, or worker scale-up was performed.
- The Git tree at this head contains **zero committed MP4, WAV, or MP3 assets** (one legacy SRT only). The CI HyperFrames MP4 is a smoke artifact; it must not be reported as a finished instructional lesson. The actual lesson evidence still requires real Charon narration, source-mapped scenes, synchronized subtitles/checkpoints, audio/video QA, manifest hashes, and a machine-readable QA result.
- Existing Vercel runtime register RUN-001 through RUN-005 remains partially/fully blocked for persistent database, OIDC, private storage, active worker/outbox runtime and production readiness. Continue implementing safe source/CI improvements without making academic review, teacher trials, or human approval engineering gates.

### Current disposition
- **Automated CI:** GREEN (Video 7/7; App 4/4).
- **Vercel frontend Preview:** READY and owner-openable with SSO.
- **Manual visual/UI inspection:** available now.
- **Real API-backed generator / render job manual E2E:** NOT READY; requires isolated non-production runtime configuration and dependencies.
- **Actual lesson MP4 / production runtime / YouTube publication:** NOT COMPLETE.
- PR #100 remains OPEN. No merge, production deployment, production DB migration, worker activation, or YouTube publication occurred.


## 25.26 — Latest exact-head CI and refreshed owner Preview — 22 December 2026

### Verified engineering CI
- PR #100 head `b67a30ab33fab67dafcbb3773455de22d55d4056` completed exact-head CI run #2292 / `51059257791` with **7/7 PASS**.
- All seven jobs passed: `verify`, `api-container-smoke`, `ai-authoring-worker-container-smoke`, `database-migration-smoke`, `hyperframes-container-smoke`, `player-browser-smoke`, and `renderer-container-smoke`.
- The database job exercised disposable PostgreSQL migration/replay, schema and RLS, queue lifecycle, disposable S3-compatible storage, durable worker execution, expired-lease recovery and transactional outbox. HyperFrames and FFmpeg produced synthetic smoke output; these are not final instructional lesson media.
- Paired CADAS App PR #20 latest verified exact-head run #1157 / `51056922971` remains **4/4 PASS**. Cross-repository G05-M01 fixture and telemetry closeout remains recorded in Sections 25.21–25.23.

### Refreshed Preview deployment
- Created a new Vercel Preview for the exact PR #100 head `b67a30ab33fab67dafcbb3773455de22d55d4056`: deployment `dpl_DSErRzzRimBfUuwrZx3LB6vpbyet`, URL https://cadas-video-production-pfcjpcitk-appmi.vercel.app.
- The deployment is confirmed as **BUILDING** at this checkpoint. Frontend Vite build completed successfully and the API container build reached its server TypeScript compilation step; deployment is not yet READY. Recheck before giving the owner a final manual UI link.
- The branch Preview environment inventory remains empty. Production-only secrets were not copied. The deployment-scoped ignored-build override is used only for this deployment and does not persistently alter Vercel project settings.

### Readiness boundary
- Automated CI: **GREEN, 7/7** on the exact head above.
- Current-head Preview: **BUILDING**, not yet available for a verified manual session.
- Real API-backed render-job E2E remains blocked on isolated non-production runtime configuration: dedicated DB and least-privilege runtime identities, OIDC/API context, private object storage and secrets. No new Neon project/branch or persistent storage was provisioned without owner authorization.
- Real instructional video still requires actual Charon narration and approved visual source assets, scene/audio synchronization, subtitles/checkpoints, MP4 decode/audio QA, manifest hashes and retained QA evidence. Synthetic smoke MP4s do not satisfy this.
- No production DB migration, production deployment, worker activation, YouTube upload/publication, PR merge, or human academic approval gate was performed or introduced. Academic disposition remains owner-controlled and is not an engineering blocker.


## 25.27 — Isolated runtime provisioned and first real worker E2E completed — 22 December 2026

### Non-production infrastructure
- Provisioned a dedicated Neon project `cadas-video-production-e2e-nonprod` in Singapore, database `cadas_video`, separate from production and other CADAS databases. Applied migrations `0001_initial_schema.sql` through `0011_worker_validation_read.sql` successfully.
- Created distinct non-BYPASSRLS API and worker login roles, restricted API access to the application schema/tables and removed access to `security_config`. Worker login receives only the worker role. API and worker signed-context secrets are generated and stored in the isolated database; credentials are not committed or printed in this roadmap.
- Provisioned a private Railway S3-compatible bucket in Singapore and an always-on single-replica render worker service. Worker uses only the dedicated Neon database and private bucket. AI authoring worker and YouTube publication remain disabled.
- Configured the worker for Railway bucket virtual-host addressing. Found and fixed a genuine integration defect: the S3 adapter previously always constructed path-style URLs although Railway buckets require virtual-host URLs. Added optional `OBJECT_STORAGE_URL_STYLE`, wired the worker configuration, and added a virtual-host signing test.
- The one-shot asset-seed service uploaded a synthetic 640×360 PNG and a 500 ms PCM WAV to the private bucket, then exited successfully. It is not a persistent worker and holds no persistent volume.

### First live worker E2E evidence
- Seeded an isolated engineering fixture through the database owner role: project `E2E-20261222`, video `E2E-001`, manifest, pre-render validation evidence and one full-render queue job.
- Job `d0dc7e10-b0af-49a5-9838-da2518697146` completed successfully on the Railway worker in attempt 1. Video lifecycle reached `rendered`.
- Worker downloaded both source assets from the private bucket, rendered with FFmpeg at 1920×1080, fully decoded the MP4, audited the audio/video streams and uploaded both MP4 and audit JSON. MP4 SHA-256: `d61ea294adccdf44d77c82bd528ec4bf1db4b0e1940f0ce5864f921626288955`; size 50,680 bytes; measured duration 522 ms. Audit: PASS, zero findings, zero black frames, zero frozen frames, audio peak −19.3 dBFS, silence ratio 0.
- This is proof of the queue-to-private-artifact technical path only. The fixture is synthetic and is explicitly not a lesson video, real Charon narration, Canva production visual, or academic approval.

### Exact-head CI and Preview
- PR #100 head `a74708184064be03ab0300b441ba69cc709571c7` passed CI run #2295 / `51067557443`: **7/7 PASS** including the new virtual-host S3 addressing test, all container smoke tests, database migration smoke and player browser tests.
- Added branch-scoped Preview environment variables for the isolated database URL and API signed-context secret. Render queue remains disabled in Vercel until Preview authentication is configured; production secrets were not copied.
- Refreshed Vercel Preview deployment `dpl_BenPCkrPKT9GkFaGVrnNuCDPxLMp` for exact head `a74708184064be03ab0300b441ba69cc709571c7`. Deployment was initializing at this checkpoint; recheck its final state before sharing its URL as READY.

### Remaining finalization gates
- Vercel Preview API still requires an approved identity integration. The CADAS app currently uses Better Auth sessions; CADAS Video API currently verifies OIDC JWTs. Do not invent an issuer/audience or add a public preview auth bypass. Preferred next integration is a narrowly scoped Better Auth JWT/OIDC bridge with explicit issuer/audience and JWKS, tested before any production auth-schema migration.
- The current Studio UI still contains static backtest/post-render fixtures and is not yet wired to create projects, manifests, validation runs, render jobs and artifact listings through the API. Build and verify that live operator flow after the identity contract is resolved.
- The live worker E2E uses synthetic assets. Real lesson completion still requires actual Charon narration, Canva/visual source assets, scene/audio mapping, timed subtitles/checkpoints, real lesson MP4 QA and artifact verification.
- No production database/schema migration, production secret change, PR merge, production deployment, public YouTube upload, or academic approval gate was performed. Human academic review remains owner-controlled and does not block engineering.


## 25.28 — Protected Live Render E2E operator flow and READY Preview — 22 December 2026

### Live operator UI and preview-only identity
- Added a dedicated **Live Render E2E** workspace to the Studio UI. It connects to the Preview-only session endpoint, creates a project and video, saves a manifest with pinned synthetic asset hashes, records pre-render validation, enqueues a full-render job, polls worker status, and lists resulting artifacts and SHA-256 values.
- Added authenticated API listing for a video's artifacts.
- Added a Preview-only test identity path in the API. It is enabled only when `VERCEL_ENV=preview` and branch-scoped `PREVIEW_TEST_AUTH_ENABLED=true`; the token endpoint requires the exact configured Preview origin. The deployment remains behind Vercel SSO. Production continues to use OIDC JWT verification and does not accept this test identity.
- Seeded one isolated test user in the dedicated E2E database. Branch-scoped Preview environment now contains the isolated API database URL, API context secret, Preview test identity settings, and `RENDER_QUEUE_ENABLED=true`. `AI_AUTHORING_QUEUE_ENABLED=false`; no AI/Gemini spending is enabled.
- The Live Render E2E panel is a technical test harness using synthetic PNG/WAV fixtures. It does not claim to produce a real lesson, Charon narration, Canva-approved visual, or academic approval.

### Latest CI and manual Preview
- PR #100 head `baaed959ea54f687ba97db5eb5830a8b3f118dac` passed CI run #2303 / `51069416359`: **7/7 PASS** (verify, API container, AI worker container, HyperFrames, database migration, FFmpeg renderer, Chromium player).
- Vercel Preview deployment `dpl_ACCQJypM9dp7HfaDqiZ9ahKCBTEs` is **READY** on that exact code head. The branch alias is https://cadas-video-production-git-feat-g05-m01-session-it-b1055a-appmi.vercel.app. Use this branch alias, not the deployment-specific URL, because the Preview test-session origin is intentionally restricted to the branch alias.
- Runtime log query returned no application records yet; the protected Preview has not received an authenticated browser request in this session. The first owner SSO session should click **Live Render E2E → Hubungkan sesi Preview → Jalankan full render E2E**. This first browser run is the remaining verification of the UI-to-API route and session bootstrap; worker-to-storage-to-MP4 E2E has already passed independently in Section 25.27.
- Narrowed the Railway worker's watch patterns to worker/runtime source and dependencies so docs/UI-only commits no longer cause unnecessary worker redeploys. Deleted the one-shot asset-seed service after its successful upload; the private test assets remain in the bucket.

### Current disposition
- CI: **7/7 PASS**. Vercel Preview: **READY**. Isolated Neon DB and private Railway bucket: provisioned. Railway render worker: **online, 1 replica**. Direct queue-to-MP4 worker E2E: **PASS**.
- Owner manual browser E2E: **ready to run, not yet observed** because Preview SSO requires the owner's authenticated browser session. Do not report this final browser gate as passed until the owner opens the branch alias and the job/artifact appears.
- Real lesson media and final content production remain separate from this synthetic infrastructure test: actual Charon narration, Canva exports, scene mapping, subtitles/checkpoints, real lesson MP4 QA and content review remain to be completed from the chapter's source materials.
- PR #100 remains OPEN/unmerged. No production DB/schema/secret changes, production deployment, worker activation in Vercel, YouTube publication, or human academic approval gate was performed.

## 25.29 — Owner-confirmed Live Render E2E completed through protected Preview UI — 23 December 2026

### Browser-to-artifact execution evidence
- The owner completed the protected Preview workspace flow: **Hubungkan sesi Preview → Jalankan full render E2E**. The UI displayed **succeeded**, **Validation: PASS**, and **2 object(s)** retrieved.
- Project: `939f749f-10d2-43c9-8491-36bb0b7b513c`; video: `05c606af-6494-48ac-a526-5334b6fff346`; render job: `af0046ad-397d-4949-9900-132fd1cf892d`.
- Read-only Neon verification on isolated project `nameless-sound-68697233`, branch `br-dark-block-bimmuvyk`, database `cadas_video`: render job is `succeeded`, attempt 1, no error; it started at `2026-12-23T01:23:39.558Z` and finished at `2026-12-23T01:23:45.737Z`.
- The associated pre-render validation row is `pass` with zero findings (P0–P3 all zero).
- The artifact ledger contains exactly two rows for this video/job:
  - Audit JSON: 933 bytes, SHA-256 `8fcb38e35e90cc647d02e433051988ff22b8bf530032a410b1419f3659d6f398`; metadata `auditStatus=PASS`, zero findings, zero black/frozen frames, full decode succeeded.
  - MP4: 50,680 bytes, 522 ms, 1920×1080, SHA-256 `d61ea294adccdf44d77c82bd528ec4bf1db4b0e1940f0ce5864f921626288955`; renderer FFmpeg, one scene, audit PASS.
- The database records match the two object URIs and hashes displayed in the Preview UI. This closes the previous owner-browser/session-bootstrap verification gap and demonstrates the complete **Preview UI → API → isolated DB/queue → Railway worker → private object storage → artifact retrieval** path.

### Runtime and safety boundary
- Railway render worker remains live in the isolated `preview` environment, with no staged changes; latest worker deployment `68cadbaa-dc09-4650-aebe-4790d47814cf` is SUCCESS. The docs-only roadmap deployment was SKIPPED, as expected from worker watch patterns.
- All verification above is against the isolated non-production database and private bucket. No production database, production secrets, production deployment, YouTube publication, or AI/Gemini generation was involved.
- The PNG/WAV inputs are synthetic fixtures. The 522 ms MP4 is an engineering render proof, **not a real instructional lesson**, and does not establish pedagogy, narration quality, scene correctness, subtitles/checkpoints, or academic approval.

### Updated disposition and next execution tranche
- **Protected Preview UI-to-worker full render E2E: PASS.**
- **Pre-render validation: PASS.**
- **Artifact retrieval and audit ledger: PASS (2/2 artifacts).**
- **CI evidence:** latest previously verified code head `baaed959ea54f687ba97db5eb5830a8b3f118dac`, run #2303 / `51069416359`, 7/7 PASS. This roadmap-only update is not an application-code change and does not claim a new CI run.
- **PR #100 remains OPEN/unmerged.** No merge or production action is authorized by this checkpoint.
- Next work is actual lesson asset production: map the selected lesson's Canva exports and Charon narration to a versioned scene/audio manifest; add timing, subtitle and interaction checkpoints; run media preflight and full render; verify decoded MP4/audio metrics and audit evidence. Keep content/academic disposition owner-controlled and do not turn teacher/student testing or human approval into an engineering blocker.

## 25.30 — G05-M01 source correction, retained HTML draft, and staged video production plan — 23 December 2026

### Source and HTML contract correction
- Audited the G05-M01 source dossier and found that O1's student HTML contract stated coverage through 1.000.000 but listed place-value positions only through ratus ribuan. This omitted the **jutaan** position needed to represent the chapter's upper boundary.
- Updated `raw-materials.md` with the seven-position place-value table and an explicit 1.000.000 boundary explanation (commit `3421bb43f6144efe9c15170a14993c8293887129`).
- Updated `student-html-contract.json` to teach the jutaan position and explicitly read 1.000.000 in the O1 guided task (commit `f650e7645759d1402fa90ba9a1147867ec3bc01d`).
- Exact-head CI #2306 / `51220249507` on `f650e764...` completed **7/7 PASS**. Its verify job passed the 32-item/session mapping audit, G05-M01 HTML draft build/hash backtest, provenance export, and retained student draft bundle. GitHub Actions retained artifact `cadas-g05-m01-student-html-draft-21daadeb1f37c61549aec924e5b7598dcf50e3ee` (9,792 bytes). This is a draft bundle, not a release package.

### Canva discovery and scene/narration plan
- Added `production/chapters/mathematics/sd/g05-m01/video-production-plan.md` in commit `09d5cbe7bb051e96aec200b5d2bdef9b147da67e`.
- The plan stages two candidate videos: O1 **Baca Kode sampai Satu Juta** and O2 **Kompensasi: Dekatkan, Hitung, Koreksi**. O3 remains HTML-led for estimates and money transactions; no unnecessary third video was added.
- The plan contains scene-by-scene visual beats, checkpoints, full Indonesian narration text for Charon, media identity requirements, and pre-/post-render QA criteria.
- Canva discovery inspected Numeria designs:
  - `Misi Gudang Numeria` (`DAHdfNKXouM`) is a candidate visual reference for O2 compensation, but its examples (199+36, 248+135, 402−178) are not the G05-M01 source examples and must be revised before final export.
  - `Operasi Arsip Rahasia` (`DAHdfNU7f6M`) and `Arsip Rahasia Numeria` (`DAHdx2MgOTg`) cover four place-value positions/numbers through 10.000; they are not valid G05-M01 O1 media as-is because G05-M01 extends through 1.000.000 and requires the jutaan position.
  - `Misi Besar Numeria` (`DAHdfDENvDY`) is a generic multi-step problem-solving reference, not a direct source for these videos.
- No exact G05-M01 O1 Canva deck for values through one million was identified. No previously recorded G05-M01 Canva page mapping or Charon WAV filename/path/hash was found in project-history retrieval. The proposed chapter theme label “Misi Kasir Super” remains PROPOSED and was not promoted to an approved brand.

### Charon integration and remaining media work
- Confirmed the production code already has a Charon-capable path: `scripts/generate-narration.mjs` calls CADAS Voice Studio `/api/tts`, defaults to the configured Charon voice/Gemini TTS model, rejects mock/test-tone output, verifies WAV structure and ffprobe duration, and checks returned SHA-256 metadata.
- Voice Studio's service endpoint and Charon default are present in `saintmi/cadas-voice-studio`; however, no G05-M01 Charon WAV or matching asset manifest is available in the repository or connected execution context. No generation was attempted without the runtime credentials and a pinned source script.
- Actual Canva exports, Charon WAVs, scene/audio timing, final MP4s, thumbnails and post-render media QA remain outstanding. Do not substitute the earlier synthetic PNG/WAV fixture; do not claim a real lesson video is complete.

### CI and current disposition
- Exact-head CI #2307 / `51220645082` for plan commit `09d5cbe7...` completed **7/7 PASS** (verify, API container, AI worker container, HyperFrames, database migration, renderer, player browser).
- Latest PR #100 head is `09d5cbe7bb051e96aec200b5d2bdef9b147da67e`; PR #100 remains OPEN/unmerged.
- Technical source correction, three-session HTML draft build/backtest and video scene/narration planning are complete for this checkpoint. Real-media assembly and render QA are not complete because the exact Canva source for O1 and chapter-pinned Charon audio are still absent.
- No production database/schema/secret changes, production deployment, YouTube publication, PR merge, or human academic approval gate was performed. Academic decisions remain owner-controlled and do not block engineering preparation.


## 25.31 — Parallel G05-M01 visual production kickoff and exact-head CI closure — 23 December 2026

### CI verification
- Rechecked CI run #2308 / `51220968459` for roadmap commit `bded00b6a7787027e6ece36dab3203f27167a98f`.
- All seven jobs completed successfully: verify, API container smoke, AI authoring worker container smoke, HyperFrames container smoke, renderer container smoke, database migration smoke, and player browser smoke. **7/7 PASS**.
- This confirms the roadmap/source-plan head is green; it does not imply that the actual lesson media has been rendered or accepted.

### Parallel visual production kickoff
- Started two independent Canva editable presentation-generation jobs in parallel:
  - O1: **Baca Kode sampai Satu Juta** — new 16:9 presentation with required seven positions (satuan through jutaan), explicit 1.000.000 boundary, zero placeholder, expanded form, reading/comparison, guided checkpoints.
  - O2: **Kompensasi: Dekatkan, Hitung, Koreksi** — new 16:9 presentation using `Misi Gudang Numeria` only as visual reference, with the exact G05-M01 examples and corrected arithmetic:
    - 49.800 + 2.995 = 49.800 + 3.000 − 5 = 52.795
    - 73.250 − 19.980 = 73.250 − 20.000 + 20 = 53.270
    - 39.995 + 2.350 = 40.000 + 2.350 − 5 = 42.345
- Canva generation jobs were accepted and are pending asynchronous completion at this checkpoint. They are drafts; page-level inspection and content verification are required before export or use in a video.
- The source Canva designs were not overwritten.

### Remaining work and execution lanes
- **Lane A — O1 visuals:** complete Canva generation, inspect every page against the seven-position contract, fix errors, export versioned assets.
- **Lane B — O2 visuals:** complete Canva generation, inspect compensation steps/signs and all three exact results, export versioned assets.
- **Lane C — Charon narration:** use the existing `scripts/generate-narration.mjs` → CADAS Voice Studio path; pin the approved source scripts, generate WAVs, verify voice identity, duration, RIFF/ffprobe and SHA-256. No substitute voice or synthetic fixture is accepted as Charon.
- **Lane D — assembly and validation:** build a versioned scene/audio manifest; align scene IDs, page IDs, narration, subtitles, checkpoint events and durations; run media preflight; render both lesson videos; decode and audit MP4/audio; verify checkpoint/player mapping and retain audit JSON plus hashes.
- **Lane E — release packaging:** generate thumbnails, YouTube titles/descriptions and draft metadata; retain as unpublished drafts until separately authorized.

### Current boundary
- CI #2308: **7/7 PASS** on the roadmap commit.
- Canva O1 and O2: generation jobs accepted, completion/page QA pending.
- Charon WAVs and final lesson MP4s: not yet generated/verified in this checkpoint.
- Synthetic Live Render E2E remains infrastructure evidence only, not lesson output.
- PR #100 remains OPEN/unmerged. No production deployment, production DB/secrets change, YouTube publication, or human academic approval gate was performed. Owner-controlled academic decisions do not block these engineering lanes.


## 25.32 — G05-M01 Canva decks inspected, narration pinned, media gate clarified — 23 December 2026

### CI closure before source-asset commits
- CI #2309 / `51223282462` completed successfully with **7/7 PASS** on commit `f633e8b695a01f0fa2b0a482b651379bd5126bee`.
- All seven jobs passed: verify, API container smoke, AI authoring worker container smoke, HyperFrames container smoke, renderer container smoke, database migration smoke and player browser smoke.
- Subsequent narration/manifest source commits are newer than the #2309 tested head. No workflow run was returned for the latest head at the time of this roadmap update; do not extend the 7/7 claim to the newer commits until exact-head CI is observed.

### Canva designs generated and inspected
- O1 new Canva deck: **Baca Kode Satu Juta**, design ID `DAHegYnHRjY`, 10 pages, 1920×1080. View: https://www.canva.com/d/PA2d_eRUQDddtYE
- O2 new Canva deck: **Kompensasi Matematika**, design ID `DAHegZLAtJ0`, 10 pages, 1920×1080. View: https://www.canva.com/d/RhqIYaYef2vowbU
- Both are new editable designs; the original Numeria reference decks were not overwritten.
- O1 text inspection confirms the seven positions through jutaan and the one-million boundary. However, its number strings use comma grouping (for example `1,000,000`, `999,999`, `100,000`, `10,000`, `1,000`) instead of Indonesian dot grouping. This must be corrected before export. A read-only editing transaction was cancelled; no saved design edits were made.
- O2 text inspection confirms the three canonical calculations:
  - `49.800 + 2.995 = 52.795`
  - `73.250 − 19.980 = 53.270`
  - `39.995 + 2.350 = 42.345`
- O2 addition checkpoint slide has a dense/ambiguous number group and needs a visual/step-label pass before export. Both decks require final page-by-page visual QA; text extraction alone is not final design approval.

### Narration source and manifest pinned in Git
- Added `production/chapters/mathematics/sd/g05-m01/narration/o1-charon.txt` (commit `0610e298d73ba64abe2dddba1eb78f6097668b5e`).
- Added `production/chapters/mathematics/sd/g05-m01/narration/o2-charon.txt` (commit `0c15f1244cf645ff07a59d70b747e4ad9fa06e4c`).
- Added `production/chapters/mathematics/sd/g05-m01/media-source-manifest.json` (commit `68910471628e92cbe488f39e1042f1f87e4d8e08`) to pin Canva design IDs, URLs, page counts, dimensions, narration paths, QA findings and explicit null media outputs.
- The existing `scripts/generate-narration.mjs` was inspected. It calls CADAS Voice Studio `/api/tts`, defaults to Charon/Gemini TTS, rejects mock audio, and validates WAV/ffprobe/SHA-256 metadata. The required Voice Studio runtime URL/token/bypass credentials are not available in this connected execution context; no Charon WAV was generated. No credentials were added to Git.

### Finalization disposition
- **Completed:** source and HTML contract correction; O1/O2 scene and narration planning; two new editable Canva decks; text-level arithmetic and scope inspection; pinned narration source files; pinned media-source manifest; CI #2309 7/7 PASS on its exact head.
- **Not complete:** Indonesian number-notation correction in O1 Canva; O2 checkpoint visual cleanup; final visual QA; Canva exports; Charon WAV generation; scene/audio timing manifest completion; preflight; real lesson MP4 renders; post-render audit; thumbnails and YouTube draft packaging.
- Canva export/download is not exposed by the currently connected Canva actions in this execution context. Do not claim an export exists or substitute a synthetic fixture.
- PR #100 remains **OPEN/unmerged**. Latest observed PR head at this checkpoint is `68910471628e92cbe488f39e1042f1f87e4d8e08`. No production deployment, production database/secrets change, or YouTube publication was performed.
- Teacher/student trials and human academic approval remain outside the engineering completion gate. Owner-controlled academic decisions do not block source, visual, audio or renderer engineering work.

### Next maraton tranche — parallel lanes and hard dependencies
1. **Canva O1 correction lane:** correct all grouping separators to Indonesian dot notation; visually inspect every page and freeze the selected page map.
2. **Canva O2 correction lane:** clarify the addition checkpoint number sequence and correction labels; visually inspect all pages and freeze the page map.
3. **Voice lane:** provide the runtime configuration through the secure execution environment (not Git); run the two pinned narration sources through the existing Charon script in parallel; retain WAVs and manifests with verified hashes.
4. **Manifest/preflight lane:** bind Canva page IDs, narration IDs, durations, scene IDs, subtitle text and HTML checkpoint IDs; reject missing/mismatched assets before render.
5. **Render lane:** render O1 and O2 independently in parallel after their own preflight passes; decode and audit each MP4/audio stream; record dimensions, duration, sync, frame anomalies, hashes and audit JSON.
6. **Packaging lane:** generate thumbnails and YouTube title/description metadata as unpublished drafts; publication remains separately gated by owner authorization.
7. **CI/repository lane:** wait for exact-head CI on the latest source/manifest commits; only then make the final roadmap checkpoint commit and recheck its CI. Keep PR #100 open/unmerged until the owner decides otherwise.


## 25.33 — G05-M01 Canva content audit found and corrected draft arithmetic/notation defects; pre-video gate defined — 23 December 2026

**Canva review:** inspected the structured content and element metadata for both 10-page, 1920x1080 candidate decks. This was a content/geometry metadata audit, not a full-resolution raster inspection; Canva PNG exports were not available through the connected export actions in this session.

**O1 — Baca Kode Satu Juta:**
- Corrected the grouped-number labels on the 123 | 456 | 789 page to **Jutaan | Ribuan | Satuan**.
- Corrected Indonesian thousands separators on the one-million boundary page to dot notation (1.000.000, 999.999, 100.000, 10.000, 1.000), including the explanatory sentence.
- The changes remain in unsaved Canva editing transactions pending visual preview and explicit save approval.

**O2 — Kompensasi Matematika:**
- Corrected 498 + 297 from 805 to **795**, with the correct compensation 500 + 300 − 5 = 795; updated the summary and reasonableness-check slide as well.
- Rebuilt the addition worked example as **503 + 297 = 800**: round 503 to 510; 510 + 297 = 807; subtract 7; final 800.
- Other reviewed examples remain arithmetically consistent: 49.800 + 2.995 = 52.795; 73.250 − 19.980 = 53.270; 735 − 298 = 437; 39.995 + 2.350 = 42.345.
- These changes remain in an unsaved Canva editing transaction pending visual preview and explicit save approval.

**Delivery finding:** slides labelled “Checkpoint” currently function mainly as solved worked examples. They do not yet consistently pause before the answer and require a learner response. Rename/restructure them as worked examples or add a true pause → learner response → reveal/feedback sequence before video assembly.

**Visual QA boundary:** canvas metadata reports 1920x1080, but this does not prove that embedded raster assets are native-resolution or unpixelated. Contrast ratios over image backgrounds, OCR legibility, clipping/safe margins, and visual comfort cannot be certified without full-resolution PNG exports. Do not start lesson-video rendering yet.

**Audit protocol:** added [canva-prevideo-audit-protocol.md](production/chapters/mathematics/sd/g05-m01/canva-prevideo-audit-protocol.md), specifying deterministic arithmetic/notation backtests, Sharp/Pillow/OpenCV raster checks, OCR, WCAG contrast sampling, AI vision review, and student-delivery gates. Updated [media-source-manifest.json](production/chapters/mathematics/sd/g05-m01/media-source-manifest.json) to record the findings and explicit blocked status.

**CI context:** prior exact-head run [#51244402279](https://github.com/saintmi/cadas-video-production/actions/runs/51244402279) completed **SUCCESS 7/7** on e26dc5968f09dff90b548dd612af042346ce84ec; it predates the audit-protocol and manifest commits and does not test Canva raster exports. Re-run CI on the latest PR head before treating these repository changes as verified.

**Production boundary:** Canva drafts are not saved; no export, Charon WAV, lesson MP4, thumbnail, YouTube publication, merge, deployment, or Production change was performed.


## 25.34 — G05-M01 Canva draft revisions completed for owner review; student checkpoints and answer reveals added — 23 December 2026

**O1 — Baca Kode Satu Juta:**
- Filled the previously blank first page with a clean cover.
- Kept the seven place-value positions and corrected the grouping labels to **Jutaan | Ribuan | Satuan**.
- Standardized Indonesian thousands notation (1.000.000, 999.999, 100.000, 10.000, 1.000).
- Reworked the reading checkpoint into an active question, changed the second checkpoint to two learner tasks (digit value and comparison), and added a separate answer/explanation page.
- Added presenter notes to pause the video before answer reveal.
- Draft transaction currently contains 11 pages; the last saved design metadata still reports 10 until commit.

**O2 — Kompensasi Matematika:**
- Filled the previously blank first page with a clean cover.
- Corrected 498 + 297 to 795 in the worked example, summary and reasonableness check; 800 is retained only as the estimate before correction −5.
- Rebuilt the 503 + 297 worked example: 510 + 297 = 807; correction −7; final 800.
- Renamed solved slides from “Checkpoint” to “Contoh Terbimbing”.
- Added two real learner tasks (628 + 197; 842 − 398), followed by a separate answer page and presenter notes to hold the reveal until after the learner response.
- Darkened orange accent text to #A94316 for stronger contrast on light backgrounds.
- Draft transaction currently contains 12 pages; the last saved design metadata still reports 10 until commit.

**Backtest:** all reviewed arithmetic examples were recalculated; O1 place-value grouping and Indonesian dot notation checked. Every inspected page reports 1920x1080 canvas dimensions. These are draft-content/metadata checks, not full raster proof.

**Remaining visual audit:** full-resolution PNG/PDF exports are not yet available through the connected Canva export tools. Therefore pixelation/source image resolution, sampled WCAG contrast over image backgrounds, OCR legibility, overlap/clipping and AI vision review remain pending. Do not start lesson video rendering.

**Canva review links:** O1 edit [Baca Kode Satu Juta](https://www.canva.com/d/gsPjDYxKTu4KcmG); O2 edit [Kompensasi Matematika](https://www.canva.com/d/5X5zsJbIX1Vw0Oo). Draft changes are held in active Canva editing transactions and have not been permanently saved; obtain owner review/approval before commit.

**System documentation:** [canva-prevideo-audit-protocol.md](production/chapters/mathematics/sd/g05-m01/canva-prevideo-audit-protocol.md) and [media-source-manifest.json](production/chapters/mathematics/sd/g05-m01/media-source-manifest.json) updated to capture this gate and draft status.

**Production boundary:** no Canva commit, exports, Charon WAVs, lesson MP4s, thumbnails, YouTube publication, PR merge, deployment, or Production change performed.
