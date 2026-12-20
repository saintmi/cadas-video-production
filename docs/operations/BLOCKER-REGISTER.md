# CADAS Video — Blocker Register and Release Audit

**Last reviewed:** 2026-12-20 13:00 +08:00  
**Repository:** `saintmi/cadas-video-production`  
**Latest main at prior review:** `15f43991f864c64f5af0a6acc6c031bdf25586ea`; W1 checkpoint baseline: `0a1061eea58b8111f04d61c5d98190345f53998b`  
**Latest post-merge CI at prior review:** [#50070667688 — SUCCESS, 6/6](https://github.com/saintmi/cadas-video-production/actions/runs/50070667688). W1 baseline: [#50510255760 — SUCCESS, 7/7](https://github.com/saintmi/cadas-video-production/actions/runs/50510255760); see W1 checkpoint below.  
**Branch policy:** `main` is the only long-lived branch; routine changes use short-lived branches and PRs.

## Current AI authoring runtime status — 2026-12-17

**Implemented and merged:**
- PR #30: dedicated PostgreSQL AI-authoring queue, separate from render jobs.
- PR #31: roadmap and operations documentation.
- PR #32: Gemini authoring worker, authenticated enqueue/status API, token and cost accounting, private artifact flow, and Docker worker image.
- PR #35: preserve usage metadata on malformed/empty provider responses.
- PR #37: migration 0014 and terminal `blocked_usage` quarantine when provider spend is ambiguous; no automatic retry after provider-request start.
- PR #38: documentation update recording PR #37 evidence.

**Disposable-CI evidence:** migrations 0012–0014 apply and replay on temporary PostgreSQL. Tests cover queue idempotency, signed worker identity/lease, lease recovery, token/budget controls, private assessment RLS, S3-compatible private artifact storage, API/outbox and worker-container execution. PR #37 exact-head and post-merge CI each passed 6/6; latest main CI #50070667688 passed 6/6.

**Not deployed / not authorized:** no production DB migration (0012–0014), production pricing-policy insertion, real Gemini generation, production enqueue, private bucket setup, worker deployment or spend. `AI_AUTHORING_QUEUE_ENABLED=false`; worker replicas remain zero. Do not infer production readiness from CI.

**First slice only:** G04-M01 O1. Source fingerprinting is available without provider calls. All generated outputs remain private drafts until the main CADAS app's trial/reviewer workflow and qualified academic approval accept them.

## AI runtime owner blockers

| ID | Priority | Blocker | Evidence / action required |
|---|---|---|---|
| AI-01 | P0 | Dedicated persistent database | No approved target connection or owner authorization to apply migrations 0012–0014. Reuse the existing approved Neon project; do not create a replacement DB. |
| AI-02 | P0 | Gemini credential and project mapping | Supply/authorize server-side Gemini credentials mapped to known Google Cloud project IDs. Do not reuse unverified key pools or rotate keys to evade quota. |
| AI-03 | P0 | Approved model pricing policy | Owner must approve model, Standard paid tier, effective dates, token rates, per-job USD cap and aggregate budget. Register immutable policy only after approval; never infer/guess rates from examples. |
| AI-04 | P0 | Private object storage | Approve existing private S3-compatible bucket/endpoint, access scope, retention and encryption. No public artifact URLs. |
| AI-05 | P0 | Runtime identity/secrets | Configure distinct non-owner/NOBYPASSRLS AI-worker DB login, worker HMAC secret, API producer/admin identity and secrets manager values. Never expose secrets to browser/VITE variables. |
| AI-06 | P0 | Runtime authorization | Owner must explicitly authorize the isolated G04-M01 O1 paid pilot and the maximum total spend. Keep feature flag false and worker replicas zero until then. |
| AI-07 | P0 | Usage reconciliation operations | Operator procedure required for terminal `blocked_usage`; reconcile provider request/usage before creating any replacement job. Never auto-retry ambiguous spend. |
| AI-08 | P0 | Academic acceptance | G04-M01 O1 remains a draft. Must pass current source/academic validation and qualified review; CI and generation success are not teaching approval. |

## Existing G04 delivery blockers remain

The AI worker only creates a draft candidate. It does not close the wider G04 programme. The prior G04 blockers remain open unless separately evidenced: official source traceability for M02–M09, academic review, Charon narration, accepted instructional MP4, real YouTube processing/publication records, and student-device trial. The current CI proves technical regressions only, not these external or academic outcomes.

---

# CADAS Video — Blocker Register and Release Audit

**Last reviewed:** 2026-12-14  
**Repository:** `saintmi/cadas-video-production`  
**Branch policy:** `main` only; no feature branches  
**Operator handoff:** [Canonical CADAS production links, owner source verification, and release gates](OPERATIONS-HANDOFF.md)  
**Latest fully verified CI:** [#1166 PASS — 5/5 jobs](https://github.com/saintmi/cadas-video-production/actions/runs/49306736592), commit `c6b527b0b1f5303dd25e04c7cbc117e0d5ca10e3` (main HEAD, 2026-12-14); runs #1164 (`d16ab2e…`) and #1165 (`1dd7a97…`) also passed. Historical verified baselines retained for reference only: #1087 (`9e194541…`, 86 tests), #462 (`cac0f4d…`, built the nine G04 HTML drafts), #231 (`2649853…`). Documentation commits after any baseline must still be verified by their own CI run.  
**Branch policy:** main only; one branch.

## Current G04 pilot status — 2026-12-14

**Latest fully completed CI:** [#1166 PASS — 5/5 jobs](https://github.com/saintmi/cadas-video-production/actions/runs/49306736592), commit `c6b527b0b1f5303dd25e04c7cbc117e0d5ca10e3`. The verify job runs G04 preflight, session/raw-theme synchronization, arithmetic fixtures, M09 integration, delivery-map and video-plan backtests, Gemini client/CLI and prompt contract tests, the YouTube processing gate, dossier validation, typecheck/unit/lint/build, the G04 HTML build with privacy backtest and the YouTube-HTML backtest; the other jobs cover API container, disposable database migration, renderer container and Chromium player smoke.

**Verified by CI #1075:**
- G04 structural preflight passed for 9 chapter dossiers and exactly 48 sessions: 36 online and 12 manual. The preflight emits source hashes and explicitly reports human approvals, zero real YouTube records and public teacher-key exposure as release gates.
- All nine chapter metadata/session maps, raw-materials/thematic-concept session alignment, delivery maps, student-safe map boundary and source input hashes were checked.
- YouTube processing helper, publication publisher, HTML publication-record gate and regression tests are included in the verified commit.
- All five CI jobs passed: verify, API container, disposable database migration, Chromium player and renderer container.

**Not yet proven by CI or live services:**
- Live Gemini audits have run for G04-M01 only: 49221141766 (AUD-001–006) and follow-up 49224406963 (AUD-001–004, disposition HOLD). A third re-audit of the current revised hashes is pending owner dispatch; M02–M09 have not been audited; no authorized key is configured for a durable runtime path.
- No real Charon narration or final instructional MP4 has been generated and accepted.
- No real YouTube publication record exists for G04 (0/36 verified online sessions at the last preflight).
- No representative student-account/device playback test has been completed.
- Academic and owner approvals remain pending/invalidated; CI PASS is not academic approval.

## Current blocker register — G04 first

| ID | Priority | Area | Current evidence and remaining work |
|---|---|---|---|
| G04-01 | P0 | Curriculum/session approval | Structural baseline is 9 chapters, 12 cycles, 48 sessions (36 online + 12 manual). Owner/qualified academic approval of the exact session plan is still pending. |
| G04-02 | P0 | Official source and claim traceability | G04-M01 has a partial direct page-level crosswalk to the official Grade IV book and 2025 Fase B guide. M02–M09 still need claim-level source dispositions and qualified review. |
| G04-03 | P0 | AI audit and academic review | Gemini JSON client, G04 source-audit prompt v1, CLI runner and main-branch GitHub Actions workflow_dispatch are implemented and covered by mock contract tests. Two live M01 audits completed: 49221141766 (AUD-001–006) and 49224406963 (AUD-001–004, HOLD). Third re-audit of the revised hashes is pending owner dispatch; M02–M09 unaudited; independent external LLM and qualified human review remain outstanding. |
| G04-04 | P0 | Gemini credential/model | One owner-authorized `GEMINI_API_KEY` GitHub Actions secret is required for the pilot audit workflow; a separate Vercel Sensitive secret will be needed for the later durable runtime. Voice Studio currently has 35 numbered keys: 3 are Sensitive and 32 still carry readable-secret warnings; Video Production has no project-scoped environment variables. No key values have been decrypted, copied or changed. Do not copy the Voice Studio key pool or rotate keys to evade quotas. |
| G04-05 | P0 | Teacher answer-key exposure | Owner decision 2026-12-14: public-repository teacher-key exposure is an ACCEPTED OPERATIONAL RISK for an ordinary SD/SMP learning product, not a student-release blocker; no visibility change, key relocation or history rewrite is required. The structural boundary remains mandatory and CI-enforced: generated student HTML/video/public lesson assets must not expose teacher-only answer keys or private rubrics (HTML privacy backtest stays in the verify job). |
| G04-06 | P0 | Charon narration | Existing Voice Studio integration script requires authenticated CADAS Audio access and verifies real Gemini WAV output. Live generation/retrieval for G04 has not yet been demonstrated. |
| G04-07 | P0 | Final video/render pipeline | M01 has an animated HTML experience and the repository has FFmpeg worker foundations; a real approved G04 instructional MP4 with source/scene/audio QA is not yet evidenced. |
| G04-08 | P0 | YouTube publication and HTML binding | Publisher now waits for processingStatus=succeeded and uploadStatus=processed, checks channel and duration, and records source MP4 SHA-256. HTML rejects incomplete records. Live OAuth upload, student-context playback and exact session E2E remain unverified. |
| G04-09 | P0 | Durable automated runtime/storage | Existing API/worker foundations are not yet proven as a durable G04 job pipeline with retries, idempotency and immutable asset storage. Use the smallest existing runtime path; do not provision a new database/project without approval. |
| G04-10 | P1 | Visual/media QA | Actual MP4 decode, audio and scene/session checks are required. OCR is not a G04 prerequisite. Canva export is optional; use the simplest renderer that satisfies the learning objective and QA. |
| G04-11 | P1 | Student/teacher package handoff | Draft HTML generation and browser player tests exist. Final HTML must consume verified publication records, exclude teacher keys and pass real-device/student-context testing. |

## Scope boundaries for the first G04 run

- Do not treat OCR, Canva export, a universal renderer framework, all-subject source registry, broad LMS integration or dashboard work as G04 blockers unless a concrete G04 dependency is demonstrated.
- Use the official Grade IV mathematics textbook and 2025 Fase B curriculum guide as pinned references. The textbook is a learning-resource crosswalk; CP is the scope authority.
- M03's multiplication/division boundary remains 100 until the CP/essential-material wording discrepancy is resolved by academic authority.
- M07 Q07 remains HOLD and excluded from student-facing outputs.
- Do not mark a chapter approved because an HTML page, MP4 or CI artifact exists.
- Do not publish a student package whose generated HTML/video/public assets fail the student/teacher separation checks. Public-repository teacher-key exposure itself is an owner-accepted operational risk (G04-05, 2026-12-14) and does not block publication by itself.

## Environment and release boundaries

- CI database is disposable only; no production database migration has been run.
- No new Neon project/branch has been created and no production deployment has been made.
- No Vercel secret values have been decrypted, copied, changed or exposed.
- YouTube processing verification is machine evidence, not proof of student playback or permission to make videos public.
- A synthetic render or fixture is test evidence only, not a real lesson deliverable.

## Exit criteria

Close each blocker only with implementation, regression tests, CI for the exact commit, and any required real-service/academic evidence. Continue building the G04 path while external approvals and credentials are pending, but keep publication and student release blocked until all P0 gates pass.

---

## Historical G07 thematic learning experience handoff — not current G04 pilot scope

The canonical curriculum title for G07-M04 is **Bentuk Aljabar dan Persamaan Linear**. **Laboratorium Kode Aljabar** is a proposed creative story wrapper only; the source curriculum does not approve this as the official theme. CADAS Video now has:
- a typed thematic chapter catalog entry for the pilot;
- a validated creative brief with story premise, student role, world, hook question, visual motifs, and learning objectives;
- a six-stage engagement arc (HOOK, DISCOVER, EXPLAIN, GUIDED_MISSION, CHALLENGE, REFLECT);
- explicit O1/O2/O3/Teacher Clinic intent;
- creative-brief.json and lesson-storyboard.json outputs in the publishing package;
- a thematic YouTube title/description and an adventure visual preset;
- optional lessonExperience in the production manifest and storyBeat on each scene.

This is an initial G07-M04 integration, not yet the complete class 4–9 theme catalog. It does not claim live Canva illustration generation or final lesson-video E2E. Mathematical examples, answer keys, and diagrams remain subject to source-linked academic validation and human approval.


## Historical G07 thematic learning experience handoff — verified prior CI scope

CI #231 on commit 264985354ed67fa0ac69fbbe6362b5c3e52716c9 passed all five jobs. The verify job passed 69 tests across 13 test files, including the new creative-brief, storyboard, production-manifest theme fields, and YouTube package tests. The workflow uploaded artifact **cadas-youtube-sample-264985354ed67fa0ac69fbbe6362b5c3e52716c9** (157,132 bytes; expires 2026-12-25).

Verified implementation scope:
- G07-M04 chapter identity: Laboratorium Kode Aljabar / Bentuk Aljabar dan Persamaan Linear.
- Story premise, learner role, world, hook question, visual motifs and explicit objectives.
- Six-stage engagement arc and O1/O2/O3/Teacher Clinic session arc.
- Creative brief and lesson storyboard JSON outputs.
- Story-led YouTube metadata and adventure-quest thumbnail generation.
- Optional lessonExperience and per-scene storyBeat in production manifest schema.
- Existing control-plane, database smoke, renderer and player checks remained green.

Not verified by this CI:
- Full class 4–9 plus TKA theme catalog import.
- Live Canva page creation/export and real illustration review.
- Live Charon TTS production and final MP4 pilot acceptance.
- Student/teacher usability evidence that the new stories improve interest and understanding.


## Historical chapter dossier and reusable theme storage notes

New implementation work adds a permanent chapter folder convention under `production/chapters/<subject>/<level>/<grade>-<chapter-code>/`, with a G07-M04 dossier, pinned curriculum source references, decision log, output map, QA folder and changelog. The generator can route registered chapter packages into that folder and writes input snapshot, source provenance and reusable theme reference alongside the generated assets. A separate shared theme library allows narrative patterns to be reused across Mathematics, Science, languages and Social Studies without copying subject content. This work is not marked verified until CI passes.


## Academic and thematic dossier revision — 2026-12-12

New governing standards and expanded chapter templates have been committed:
- [CADAS Academic Content Standard](../../production/standards/ACADEMIC-CONTENT-STANDARD.md)
- [G04 Integrated Audit](../../production/chapters/mathematics/sd/G04-INTEGRATED-AUDIT.md)

**Status: framework committed; comprehensive chapter-content revision remains OPEN.** No old chapter dossier is promoted to approved by this update. Existing video/Canva/HTML/metadata derived from previous source versions must be marked NEEDS_REVALIDATION after chapter revisions. RESOLVED 2026-12-14: the earlier "78 registry codes vs 79 chapter directories" discrepancy was a counting-rule issue — the tree contains 79 `chapter.json` files of which one is `production/chapters/_template/chapter.json`; the authoritative count is 78 registered dossiers and `validate-chapter-dossiers.mjs` passes on that basis.

The CADAS application guide establishes human-led learning, a single integrated HTML learning experience, embedded YouTube video, AI as assessment/analysis support rather than student teacher, distinct mastery dimensions, and package/teacher-configured timers. These are authoring constraints, not an excuse to invent missing academic source content.


## Corrective implementation update — 2026-12-14

Main contains a corrective batch after the independent audit:
- B-12: `GET /api/releases/:id` now checks project membership/role before returning release details; cross-project negative regression test added. Commits: `b70427a`, `cac7e15`. Status: implemented, awaiting CI verification.
- B-11: G04 integrated audit's stale delivery-map reference corrected to the canonical student-safe map (`10c9d5c`).
- B-15: EDU3D plan's obsolete in-flight CI reference replaced with the audited #1166 baseline (`5553303`).
- B-16: VIDEO-FACTORY-QA now maps required gates to existing executable scripts and CI jobs (`5a15899`).

Still open:
- **B-04 CLOSED — CI #1212 PASS 5/5:** migration 0008 provides signed worker identity, isolated function ownership, NOBYPASSRLS worker role and lease-bound artifact/lifecycle controls. Keep persistent migration behind explicit authorization.
- **B-06 CLOSED — CI #1182/#1183/#1184 PASS:** committed lockfile is validated with `npm ci`; CI no longer regenerates dependencies.
- **B-19 CLOSED at source/CI level — CI #1233 PASS 5/5:** long-running PostgreSQL worker, S3-compatible source/output adapter, pre-render validation hash gate, FFmpeg render, post-render audit, artifact checksum read-back and expired-lease recovery pass end-to-end. This does not authorize production provisioning or queue activation.
- M01 academic approval, revised-hash source verification and workload evidence remain HOLD.
- Persistent DB migration, production storage, worker secrets and deployment remain unapproved and unperformed.


### Verified corrective results — 2026-12-14

- **B-12 release-read authorization:** implemented with a cross-project negative regression test; CI #1179 passed 5/5 at `ab9600a`.
- **B-11 canonical map reference / B-15 stale CI note / B-16 QA command map:** corrected; CI #1179 passed 5/5.
- **B-06 lockfile:** regenerated from `package.json` and committed as `4bdcea943a867df7fe79923d7b21b4a9ee1b0b7d` (150,236 characters). The temporary CI regeneration/auto-commit step was removed; CI now tests the committed lockfile with `npm ci` only. B-06 remains pending current-HEAD CI #1182/#1183 verification.
- **Current unresolved P0:** B-04 remains open. Do not restore the old forgeable worker identity policy. A secure signed worker claim, least-privilege NOBYPASSRLS role, forward-only migration, integration test and lifecycle/queue consumer are still required.
- **M01:** academic approval, revised-hash item-level source traceability and measured learner workload remain HOLD. No production media or YouTube publication is claimed.


## Corrective worker-security update — 2026-12-14

- CI #1182, #1183 and #1184 each passed 5/5. B-06 lockfile reproducibility is CLOSED: CI now installs from the committed lockfile with `npm ci` and no regeneration.
- **B-04 VERIFIED — CI #1212 PASS 5/5** at `2a625dbe146f9682301dde33e5530c471650e21b`: forward-only migration `0008_signed_worker_context.sql` provides HMAC-signed short-lived worker claims, non-login `NOBYPASSRLS` worker role, separate non-login `BYPASSRLS` function owner with narrow grants, authenticated queue functions, active-lease-bound artifact insertion, and render lifecycle updates. CI #1202 exposed a SQL delimiter defect, #1206 a function-owner grant defect, #1208 recursive RLS, and #1209 a missing safe function EXECUTE grant; each was corrected and the final disposable-PostgreSQL regression passed in #1212. Do not restore the legacy `app.worker_identity='true'` policy.
- Render enqueue is now disabled by default. The API returns `503 RENDER_QUEUE_DISABLED` unless `RENDER_QUEUE_ENABLED=true`; do not enable this flag in a persistent environment yet.
- **B-19 CLOSED at source/CI level — CI #1233 / 49391145968 PASS 5/5.** The consumer polls PostgreSQL render jobs, retrieves checksum-pinned S3 assets, renders/audits MP4, stores MP4 + audit JSON, verifies artifact read-back hashes, and reclaims expired leases. API enqueue remains disabled until persistent DB/storage/worker configuration and operational controls are separately approved.

- **CI #1212 / 49344230477:** PASS 5/5 (verify, database-migration-smoke, API container, renderer container, player-browser smoke). This verifies migration 0008 and worker security/lifecycle tests against disposable PostgreSQL, not a persistent database or live worker service.
- Migrations 0008–0011 are applied only in disposable CI. No persistent database migration, production bucket, worker credentials, deployment or publication actions were performed.
- CI #1202 / run 49342704811 was running when this update was prepared; do not mark B-04 PASS until all five jobs complete successfully.



## Vercel runtime register — 2026-12-15 (independent re-verification)

**Verified main:** `34942dd06499e4afd7ff35ebba978a4591212234`. **Production deployment:** `dpl_DLYaZ9Ee4bKT7u8PfjpbWZqg7U7q` READY on the same commit. **CI:** run #1238 / `49433435852`, SUCCESS, five jobs PASS.

| ID | Priority | Area | Status and remaining work |
|---|---|---|---|
| VR-01 | P0 | Vercel runtime compute | **CLOSED at deployment-verification level.** Frontend/API Services are live; /api routing and live health endpoint verified. Readiness remains 503 because production configuration is absent. |
| VR-02 | P0 | Render worker Daemon | **DECLARED, IDLE BY DESIGN.** `instances: {"iad1": 0}`; no worker process or production job execution. Do not scale without owner authorization and prerequisites. |
| VR-03 | P0 | Runtime credentials | **OPEN — owner action.** Vercel environment inventory is empty. API readiness names DATABASE_URL, OIDC_ISSUER, OIDC_AUDIENCE, OIDC_JWKS_URL and API_CONTEXT_SECRET as missing. |
| VR-04 | P1 | Persistent database | **BLOCKED.** Migrations 0001–0011 remain disposable-CI-only; no production target or authorized migration verified. |
| VR-05 | P1 | Private object storage and worker credentials | **BLOCKED.** No production bucket/credentials verified; worker remains at zero instances and render enqueue remains disabled. |
| VR-06 | P2 | Observability | **OPEN.** Current plan runtime log retention is reported as one hour; durable metrics/alerts remain unverified. |
| VR-07 | P1 | CI runtime/config guard | **OPEN.** CI #1238 API job only builds the image; it does not run the prepared HTTP health/auth smoke. Config validation script exists but is not invoked by the workflow. Add both checks and require them to pass. |
| VR-08 | P2 | Repository documentation | **CLOSED.** `docs/operations/VERCEL-RUNTIME-CONFIGURATION.md` is committed on main at `a3d4848` and was re-fetched successfully. |

**Important evidence correction:** CI #1238 PASS does not prove API container HTTP smoke or `validate-vercel-config` execution. Its `api-container-smoke` job completed only the Docker image build step. The deployed Vercel endpoints were independently checked separately. No production DB migration, bucket provisioning, credential creation, worker activation, queue enablement, SSO/protection change, academic approval or publication was performed.

## GitHub main-branch protection — 2026-12-15

| ID | Priority | Area | Status and required action |
|---|---|---|---|
| GH-01 | P0 | `main` branch protection | **OPEN — GitHub administration permission unavailable to the connected integration.** Repository metadata confirms the owner account has admin permission, but the connected GitHub integration receives HTTP 403 on the branch-protection read endpoint and exposes no write action for branch protection/rulesets. The rulesets endpoint is readable and currently returns `[]`. Do not claim protection is enabled. | Enable GitHub App/connection repository Administration: read/write permission (or configure manually in GitHub Settings → Rules → Rulesets). Require PR before merge, require all five CI checks (`verify`, `api-container-smoke`, `renderer-container-smoke`, `database-migration-smoke`, `player-browser-smoke`), require branch up-to-date, block force pushes and deletion. Then verify active ruleset against `main`. |

**Policy note:** Once PR-only protection is enabled, routine changes must use a short-lived working branch and PR; keep `main` as the sole long-lived branch. Existing direct-to-main content updates will no longer be an acceptable workflow.

## W1 G04-M05 pilot checkpoint — 2026-12-20

**Latest main baseline:** `0a1061eea58b8111f04d61c5d98190345f53998b`; [CI #2124 / run #50510255760 — SUCCESS 7/7](https://github.com/saintmi/cadas-video-production/actions/runs/50510255760). The HyperFrames job rendered a synthetic smoke MP4 only. This is not an actual G04-M05 lesson deliverable.

**Verified status:**
- G04 HTML batch: CI includes resumable/idempotent checks for the 36 canonical online sessions. The canonical output contract is 9 chapter-level HTML player containers exposing 36 addressable sessions, not 36 physical standalone HTML files.
- HyperFrames/FFmpeg: container build and synthetic render smoke passed.
- Chromium: checkpoint player and integrated G04 HTML browser smoke passed.
- G04-M05 academic dossier: remains HOLD; external audit not run and academic review pending.
- Actual G04-M05 Canva page export/scene map, fresh source-locked narration, real Charon WAV, actual instructional MP4, complete media QA and hash-bound candidate manifest: **not verified**.

**W1 execution blockers:**
1. The existing `outputs/production/PRODUCTION-PACKAGE.md` is marked superseded/HOLD. Rebuild the storyboard/narration from current canonical dossier and session map before rendering.
2. The repository's Charon generation script requires authenticated CADAS Voice Studio runtime access and validates that the response is real Gemini WAV. No generation was run in this session.
3. The Canva export/import adapter requires Canva credentials and object-storage credentials and uploads page assets to object storage. No remote export/upload was invoked.
4. The latest retained HyperFrames artifact is synthetic; no actual lesson MP4 or actual lesson QA evidence was present in the CI artifact list.

**Next actions:** pin current G04-M05 source and design hashes; rebuild six-session storyboard/narration and checkpoint map; obtain/confirm authorized local Canva and Voice Studio access; export/map the existing 11 pages; generate Charon narration only with separate approval; render locally; run media, subtitle, visual and checkpoint QA; produce a hash-bound manifest and QA report.

**Disposition:** W1 ACTIVE / NOT VERIFIED. This is not a release blocker for safe preparation of other non-video candidate materials, but instructional video scaling remains gated on a reproducible G04-M05 pilot. No paid call, production activation, DB migration, deploy, remote upload or publication was performed.


### W1 continuation — canonical Canva source reconciliation (2026-12-20)

**Correction to earlier W1 wording:** the exact M05 Canva design referenced by the G04 master plan is `Studio Rasa Numeria`, ID `DAHdfAimB3w`, 8 pages, 1920×1080. The separately discovered `Misi Pecahan M05` / `DAHeKYR-0JE` (11 pages) is a different design and is not the canonical source. Do not substitute it.

**Additional verified blockers:**
1. Canva returned design metadata, aggregate text and signed thumbnail URLs, but the connected tool did not return renderable image bytes. Page-level visual QA remains blocked; page-to-scene assignments are provisional.
2. Canonical deck text includes unlike-denominator/common-denominator addition/subtraction, outside the current M05 student-facing scope. Exclude it from video/HTML narration until owner-approved handling is recorded.
3. The deck's “100 boxes” section does not establish the full C2 decimal/percent progression. Supplementary visual assets consistent with the existing visual language are required, or an owner-approved design extension.
4. Generic HTML challenge/reflection wording must not replace the six session-specific guided HTML tasks from the canonical delivery map.

**Candidate preparation completed:** `production/chapters/mathematics/sd/g04-m05/outputs/production/W1-STORYBOARD-NARRATION-CANDIDATE-DRAFT.md` now contains six session-specific narration drafts, canonical HTML handoffs, scope guardrails and a provisional scene register. It remains DRAFT/HOLD, not approved narration or render input.

**Next action:** resolve the out-of-scope Canva content with owner direction; restore a usable Canva export/image-payload path; visually inspect the exact eight pages; complete supplementary C2 visuals; then finalize the source-locked script and scene map. Paid Charon calls, Canva edits, remote upload and actual rendering remain separately gated.

**W1 disposition:** ACTIVE / NOT VERIFIED. No actual lesson MP4 or full evidence manifest has been produced.


### W1 continuation — canonical M05 delivery-map reconciliation (2026-12-20)

**Updated candidate:** the six-session storyboard/narration draft has been reconciled to the canonical G04-M05 raw materials, thematic concept, shared session architecture and canonical student delivery map. The former C2-O1 example set (1/2 and 1/4) was replaced with the delivery-map example 3/10 = 0,3 and 70/100 decimal transfer. C2-O2 and C2-O3 were aligned to their canonical 25/100, 40-cell, 75-cell, 60-cell and half-grid tasks. C1 guided/independent/transfer handoffs were corrected to the exact delivery-map prompts.

**Session count clarification:** M05 has eight sessions: six online video segments and two manual Teacher Clinics. The storyboard covers only the six online segments; clinics do not require video.

**Exact-head CI:** PR #99 run [#2131 / 50580759910 — SUCCESS, 7/7 jobs](https://github.com/saintmi/cadas-video-production/actions/runs/50580759910). The run includes dossier/source/session backtests, G04 HTML build and idempotency, Chromium player, disposable PostgreSQL/queue/RLS, API, renderer, HyperFrames synthetic render and AI worker container checks. Synthetic render is not an actual M05 lesson.

**Open blockers unchanged:**
1. Canva page export/image payload unavailable; page-level visual QA BLOCKED and page-to-scene map PROVISIONAL.
2. Out-of-scope unlike-denominator/common-denominator operation content remains in extracted source text; exclude it from student materials pending owner-approved treatment.
3. Supplementary C2 tenths/place-value and 10×10-grid visuals still need to be created and visually checked.
4. No Charon WAV, actual instructional MP4, transcript/subtitle alignment, complete post-render QA or immutable candidate manifest is verified.
5. No paid provider call, Canva edit, remote media upload, production activation, DB migration, deployment or YouTube publication occurred.

**Disposition:** STORYBOARD_SOURCE_ALIGNED_DRAFT / VISUAL_QA_BLOCKED / ACTUAL_MEDIA_NOT_VERIFIED. Continue safe non-paid preparation. Do not claim release readiness or close W1 based on CI alone.
