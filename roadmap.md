# CADAS Automatic Material Generator — Master Execution Roadmap

**Document role:** Single source of truth for the CADAS-wide Automatic Material Generator across all subjects, grades, curricula and future material domains, including academic source refinement, AI backtesting, video, integrated HTML, release operations and change control.  
**Repository:** saintmi/cadas-video-production  
**Product owner:** CADAS owner  
**Execution owner:** CADAS production lead  
**Status:** REFINEMENT BASELINE — G04-M01 HOLD; owner review required before freeze  
**Audit snapshot:** 2026-12-14  
**Audited implementation baseline:** faf5090ce67eb98541dd51a151692fde32b22c3b (privacy validator correction and roadmap audit record)  
**Historical baseline:** Run 1033 / 49129267208 — 5/5 jobs PASS at commit 6309d64b89dbd28ba008765a98d817da7f8bec72. **Latest full CI after privacy validator correction:** Run 1113 / 49235070162 — SUCCESS, 5/5 jobs PASS at commit faf5090ce67eb98541dd51a151692fde32b22c3b. Run 1111 / 49227360288 is the prior failed run and its false-positive root cause is recorded below.  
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
| Audited commit | 8ad334c225d83f4901a491fcd5ab90832aeeb397 |
| Roadmap before refinement | 530 lines; blob b0b37c7f801f2331dac9f3f4caf62ddf9555f71f |
| Pre-refinement CI baseline | Run 1033, ID 49129267208 |
| Pre-refinement CI result | 5/5 jobs PASS |
| Pre-refinement CI commit | 6309d64b89dbd28ba008765a98d817da7f8bec72 |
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
- Arithmetic regression suite: 64 deterministic fixtures across relevant G04 domains.
- G04 M09 integration: eight integrated questions have domain-link and choice-structure checks.
- Pre-refinement CI #1033 passed all five repository jobs.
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
- [ ] Implement server-only Gemini client/gateway using the approved API surface and secret.
- [ ] Implement model registry and task-to-model/effort routing.
- [ ] Implement durable worker jobs, idempotency, timeout, bounded retry/backoff and quota stop behavior.
- [ ] Implement request/usage/cost metadata, redacted logs and model-run manifests.
- [ ] Validate structured outputs against versioned schemas before persistence or compilation.
- [ ] Test missing/invalid credentials, 401/403/429, timeout, malformed output and duplicate jobs.
- [ ] Prove no Gemini credential or direct model request exists in browser/student HTML.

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
- **Current state:** no production storage adapter/service verified.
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
- **Status:** NOT STARTED.

### RUN-004 — Transactional outbox publisher and durable worker consumer

- **Objective:** connect API job enqueue to long-running processing workers.
- **Current state:** transactional outbox enqueue and SQL claim/heartbeat/retry functions exist; live publisher/consumer is not verified.
- **Scope:** publisher loop, queue consumer, leases, heartbeat, bounded retries, dead-letter, cancellation, graceful shutdown, idempotency.
- **Out of scope:** long-running render inside browser/serverless request.
- **Dependencies:** RUN-001, RUN-003.
- **Deliverables:** deployable worker service and operational runbook.
- **Acceptance criteria:**
  1. API transaction writes job and outbox event atomically.
  2. Publisher safely delivers pending events after restart.
  3. Worker claims a lease, renews heartbeat and records attempts.
  4. Worker crash/lease expiry requeues safely.
  5. Duplicate event/job produces one effective artifact/release.
  6. Retry policy distinguishes transient failures from invalid input/hard QA failure.
  7. Exhausted attempts enter visible dead-letter state.
  8. Pause/resume/cancel and retry failed item are operator controlled.
  9. Correlation ID and input/output hashes exist for every stage.
- **Verification:** integration/fault-injection tests on persistent test runtime.
- **Owner role:** Backend worker/platform lead.
- **Evidence:** Publisher/consumer deployment, job/outbox traces, idempotency/fault-injection report, retry/dead-letter and restart recovery evidence.
- **Failure behavior:** Failed jobs remain visible and blocked; do not mark artifacts complete or retry non-idempotently.
- **Next task:** RUN-005 service operations and MEDIA-002/LD-004 long-running production jobs.
- **Status:** IMPLEMENTED.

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
- **Current state:** G04 has internal audit scripts/reports; a reusable cross-subject AI audit/refinement engine and benchmark suite are not verified.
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
- **Status:** NOT STARTED.



### LD-007 — Gemini AI gateway and task router

- **Objective:** provide one secure, observable, server-side Gemini API layer for all CADAS AI jobs.
- **Current state:** `scripts/lib/gemini-client.mjs` provides a server-side REST client with header-only credentials, JSON output, timeout and fail-closed quota handling; `scripts/g04-gemini-source-audit.mjs` and `.github/workflows/g04-ai-audit.yml` provide a manual G04 audit runner. One authorized `GEMINI_API_KEY` repository secret is required to run it; central durable API/worker routing and live runtime smoke test remain pending.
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
- **Current state:** one versioned G04 source-audit prompt is stored at `prompts/ai/g04-source-audit-v1.md`; the full task registry and prompt-version test suite are not yet implemented.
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
- **Status:** IN PROGRESS — first G04 audit prompt only.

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
- **Current state:** source audits and media QA requirements exist; unified task-specific orchestration and regression invalidation are not verified.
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

This board is the immediate operational summary. The detailed task contracts above control acceptance.

| Task/area | Current status | Evidence or blocker | Next action |
|---|---|---|---|
| GOV-001 Master execution contract | IN PROGRESS | Refinement baseline drafted; owner freeze pending | Owner review and freeze checklist |
| GOV-002 Repository baseline | PASS | Audited code baseline 8ad334c; roadmap is maintained at main HEAD; pre-refinement CI #1033 5/5 PASS; final refinement CI tracked by commit | Refresh on each progress update |
| GOV-003 Progress discipline | NOT STARTED | Rules defined here | Enforce on first task after freeze |
| GOV-004 Current dossier inventory | IMPLEMENTED | 78 current registered dossiers; template excluded; registry is not the product-scope ceiling | Reconcile current registry and support future subject/curriculum additions |
| GOV-005 Canonical workflow/QA alignment | NOT STARTED | VIDEO-FACTORY-QA still requires Canva-specific inputs and does not yet define mandatory YouTube-to-HTML E2E | Align README, PRODUCTION-WORKFLOW and VIDEO-FACTORY-QA with provider-neutral AI selection and mandatory YouTube binding |

| GOV-006 Gemini model policy | NOT STARTED | Research record recommends `gemini-3.8-flash` for general AI and separate `gemini-3.8-flash-lite-tts` for Voice Studio; owner approval and evaluator endpoint test pending | Approve model matrix, effort levels and evaluator direction |
| GOV-007 Vercel credential bridge | NOT STARTED | Voice Studio has 35 numbered key variables; Video Production has no project-scoped envs; 32 keys have readable-secret warnings; no values were decrypted | Select one authorized key, remediate storage and configure sensitive Video secret |
| GOV-008 AI gateway/prompt architecture | IN PROGRESS | Secure Gemini REST client and manual GitHub Actions runner; live M01 request succeeded on run 49221141766 using `gemini-3.8-flash`; no central durable worker gateway or runtime smoke test | Retain report/usage evidence; keep runtime key server-side; expand only after M01 audit cycle is validated |
| GOV-009 Official source registry | NOT STARTED | Chapter references exist; cross-subject machine-readable registry not verified | Approve source policy and build subject adapters |
| GOV-010 Renderer decision rubric | NOT STARTED | 2D-default weighted proposal documented; owner approval and benchmark pending | Approve rubric and implement LD-012 |
| LD-007–LD-013 AI platform | IN PROGRESS — pilot tooling only | Live M01 Gemini source audit completed; academic disposition HOLD; source refinement and repeat audit pending; no central task gateway or lesson-design agent E2E | Close M01 findings and validate report/refinement/re-audit loop before building next minimum G04 capability |
| G04-000 Pilot preflight | PASS — CI #1087 baseline | 9 chapters / 48 sessions / 36 online / 12 manual; source hashes emitted; human/media/security release gates remain open. Latest CI #1104 also passes verify + renderer/API/database/player smoke jobs | Rerun after every source change |
| G04-001 Session plan approval | BLOCKED | Canonical plan is working baseline; owner/academic approval still absent | Owner/academic approval |
| G04-002 Source verification | IN PROGRESS — M01 source anchors + excerpt evidence | Official Grade 4 textbook section excerpts and 2025 Fase B guide evidence are in M01 references.md (commit 267be9c); item-level claim traceability and qualified academic review remain open. M02–M09 still require claim-level disposition | Re-audit M01 against the updated dossier, then complete claim-level evidence/reviewer disposition chapter by chapter |
| G04-003 AI backtest + external academic audit | IN PROGRESS — M01 re-audit required | First M01 Gemini audit 49221141766/artifact 16721441310 returned academic HOLD (AUD-001–006). AUD-002/AUD-004 remediated; five deterministic edge-case fixtures added; official source excerpts added to references.md. CI #1104 / run 49222787450 is SUCCESS with all 5 jobs PASS at commit eeafe1e717a50387c3fc085c4a4b2edf70a2e2e2. No second Gemini report exists yet. M02–M09 unaudited; human review and learner workload evidence remain open; repository exposure is owner-accepted risk, while student-HTML separation remains a CI criterion | Owner manually dispatches G04 AI Source Audit for G04-M01 on main; inspect new artifact and disposition every finding before proceeding to M02 |
| G04-004 Production blueprint rebuild | BLOCKED | Existing nine packages carry HOLD/superseded warnings | Rebuild after source approval |
| G04-005 Source manifest freeze | NOT STARTED | Depends on G04-001–004 | Freeze exact source hashes |
| RUN-001 Persistent DB | BLOCKED | No dedicated persistent DB verified; authorization required | Confirm target and authorize provisioning |
| RUN-002 OIDC | BLOCKED | JWT/JWKS and role routes exist; real provider not configured | Configure after DB authorization |
| RUN-003 Object storage | NOT STARTED | No production immutable storage verified | Implement adapter/provision after approval |
| RUN-004 Worker/outbox | IMPLEMENTED | SQL outbox/lease functions exist; no live consumer verified | Implement publisher/consumer |
| RUN-005 Production deployment | BLOCKED | CI container builds only | Provision after runtime dependencies |
| PROV-001 Visual provider ingestion | IMPLEMENTED | Canva metadata/thumbnails only; provider-neutral source/render ingestion not verified | Build AI-selected provider adapters; do not mandate Canva |
| PROV-002 Charon audio | IMPLEMENTED | WAV/checksum/FFprobe script exists | Durable storage/retrieval and real E2E |
| PROV-003 Subtitle/timing | NOT STARTED | No full real audio timeline proof | Implement after asset ingestion |
| PROV-004 Asset provenance | NOT STARTED | Contract requirements exist | Add registry/schema validation |
| LD-001 Content compiler | IMPLEMENTED | G04-specific builder exists | Generalize to subject-agnostic source/session contracts while preserving subject-specific adapters |
| LD-002 Scene schema/capability registry | NOT STARTED | No complete schema verified | Define and validate |
| LD-003 AI Material/Learning Director | NOT STARTED | No subject-agnostic planner E2E verified | Build reusable engine; G04 is first pilot |
| LD-004 AI-selected media/HTML toolchain | IMPLEMENTED | FFmpeg and G04-M01 animation exist | Extend AI-selected toolchain against scene contract |
| LD-005 Cross-subject learning benchmark | NOT STARTED | No cross-subject benchmark evidence | Establish G04 baseline, then add subject-adapter benchmarks |
| LD-006 AI academic source audit/refinement | NOT STARTED | G04 internal audit exists; reusable cross-subject engine not verified | Build evidence-backed raw-materials/thematic-concept audit and refinement loop |
| MEDIA-001–006 G04 pilot media/HTML | IMPLEMENTED | Draft HTML and synthetic render only | Execute with AI-selected visual toolchain, REL-003 YouTube publication and verified HTML binding |
| REL-001 Reviewer workflow | IMPLEMENTED | Approval routes exist | Build evidence/reviewer UI |
| REL-002 CADAS app import | NOT STARTED | Contract documented; no E2E | Contract implementation |
| G04-000 Pilot preflight | IMPLEMENTED — CI pending | Added consolidated 9-chapter/48-session/source-hash preflight and retained CI evidence | Confirm latest CI PASS and keep report current after every source change |
| REL-003 Mandatory YouTube video publication | IN PROGRESS | Publisher now polls processing and verifies channel, duration and source hash; HTML rejects incomplete publication records | Complete real upload, processing verification, automatic HTML binding and representative student-context playback E2E |
| REL-004 Teacher/student pilot | NOT STARTED | No verified G04 release pilot | Run after app import |
| REL-005 Release/rollback | NOT STARTED | API foundation only | Implement and drill |
| EXP-001–004 Cross-subject rollout | NOT STARTED | G04 pilot gate not passed; architecture scope remains CADAS-wide | Audit dossiers in controlled priority order; do not bulk-release unapproved materials |
| OPS-001–004 Operations | IMPLEMENTED | Dependency, cost, privacy and recovery contracts need implementation | Prioritize with runtime build |

---

## 19. Immediate next execution order — G04 first

The execution priority is the G04 PILOT FAST TRACK in Section 4.0. Do not execute the former broad governance-first sequence. The following is the only immediate queue:

| Order | Task | Required result | What is deliberately deferred |
|---|---|---|---|
| 1 | G04-000 | Run the consolidated G04 preflight; retain the source-hash manifest and confirm structural invariants before editing any chapter. | Cross-subject validation. |
| 2 | G04-001 | Obtain owner/academic approval for the reconciled curriculum and 48-session allocation (36 online + 12 manual). | Other subjects' curriculum mapping. |
| 3 | G04-002 | Verify official references and source evidence for G04-M01–M09. | CADAS-wide source-registry implementation; use existing chapter references for this pilot. |
| 4 | GOV-006 and GOV-007 | Pin the Gemini model/API and securely authorize one server-side key for Video Production. | Model catalogue expansion, model migration framework and key-pool consolidation. |
| 5 | GOV-008 + LD-007–LD-009 | Implement the smallest secure Gemini gateway, versioned prompts, task schemas and run manifest needed for G04. | Full AI platform feature set and advanced evaluator routing. |
| 6 | G04-003 | Close M01 AUD-001–006 with source evidence, regression, workload observation and renewed review; re-run M01 audit; then audit M02–M09 and resolve all chapter holds. | Full cross-subject AI benchmark suite and optional second-model evaluator, unless a concrete G04 risk requires it. |
| 7 | G04-004 and G04-005 | Rebuild the nine G04 blueprints from approved source revisions and freeze source/session hashes. | Generalized blueprint compiler beyond what G04 needs. |
| 7 | Minimum RUN/PROV tasks | Enable the existing API/worker, durable asset storage, retries/idempotency, real Charon audio retrieval and selected visual/video provider for the pilot. | Full observability platform, broad infrastructure scaling and unrelated deployment modernization. |
| 8 | LD-001–LD-004 + MEDIA-001–006 | Generate G04 lesson/scene plans, visuals, narration, videos and HTML by reusing existing builders and renderers. | Cross-subject generalization and renderer marketplace. |
| 9 | REL-003 | Upload every required instructional video to YouTube, verify processing/playability and automatically bind the exact video ID to its matching HTML session. | CADAS LMS integration and broad student distribution. |
| 10 | G04 E2E QA + academic/production/owner gates | Prove one real session end-to-end, then process the remaining approved G04 online sessions; retain hashes, reports and approvals. | Other-grade/subject production and scale operations. |

### Deferred until the G04 automation-ready gate passes

These tasks remain in the master roadmap; they are **not cancelled**, but they must not block the first G04 production run unless an actual dependency is discovered and recorded:
- GOV-009 universal official-source registry and adapters for all subjects. For G04, verify and use the existing official references in each chapter dossier.
- GOV-010 full weighted renderer rubric and cross-device modality benchmark. For G04, use a small deterministic policy: 2D/static by default; 3D only where a documented learning objective cannot be served adequately by simpler approved options; enforce capability/accessibility/performance checks.
- LD-005 cross-subject benchmark suite; LD-010 generalized source registry; broad LD-011/LD-012/LD-013 capabilities beyond the minimum G04 tasks.
- EXP-001–004 cross-subject rollout, all-78-chapter audits and bulk production.
- REL-002 full CADAS app import and REL-004 broad teacher/student pilot, except the minimum package handoff needed to validate the G04 output.
- Advanced dashboards, generalized cost optimization, multi-provider failover and scale/operations work not required for safe G04 generation.

### Priority change rule

A deferred item may be pulled forward only when a G04 task demonstrates that it is a hard dependency for correctness, security, reproducibility or the mandatory YouTube-to-HTML flow. Record the exact evidence, affected G04 task, smallest required scope and owner decision in this roadmap. Do not promote an item merely because it is architecturally interesting.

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
| 1.0 candidate — owner risk decision and CI #1114 | 2026-12-14 | Owner explicitly accepted public-repository teacher-key exposure as a low-probability risk for an ordinary SD/SMP learning product, not a release blocker. Reclassified repository visibility remediation from hard gate to accepted risk; retained mandatory structural separation of teacher-only keys from student HTML. CI #1114 / run 49235247155 completed SUCCESS, 5/5 jobs PASS (verify, player-browser-smoke, renderer-container-smoke, api-container-smoke, database-migration-smoke). | Owner decision recorded; CI PASS |
