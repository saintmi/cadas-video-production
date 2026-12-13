# CADAS End-to-End Learning Material Automation Roadmap

**Owner:** CADAS production  
**Repositories:** `saintmi/cadas-video-production` → `saintmi/cadas-voice-studio` → `saintmi/cadas-cara-cerdas`  
**Status:** Audit-derived execution roadmap; not a declaration of production readiness  
**Audit snapshot:** 2026-12-13  
**Branch policy:** `main` only  
**Release principle:** no student-facing package is published until its exact source, assets, QA evidence, and required human approvals are bound to one immutable release manifest.

---

## 1. Objective

Automate the repeatable production chain from approved curriculum and chapter dossiers to a complete, versioned student learning package in CADAS:

`Curriculum/source → chapter dossier → academic validation → AI Learning Director → adaptive 2D/3D/hybrid scene plan → Canva/HTML/SVG/Three.js assets + Charon narration → FFmpeg video + interactive HTML → QA → human approval → immutable release → CADAS assignment`

Automation must remove repetitive production work, not academic accountability. AI may draft, compare, classify, and flag; it must not silently approve curriculum, mathematics, answer keys, or final student releases.

The target student deliverable is one integrated HTML learning experience containing the approved lesson explanation, embedded video/audio where appropriate, guided and independent practice, checkpoints, feedback, and progress handling. YouTube is a distribution channel and optional embedded media source, not a replacement for the HTML lesson.

## 2. Audit findings — current baseline

### 2.1 What is already present

| Area | Verified repository evidence | Interpretation |
|---|---|---|
| Canonical academic source structure | Chapter dossiers use `references.md`, `raw-materials.md`, `thematic-concept.md`, plus machine metadata | Correct source-of-truth structure exists; dossier presence does not mean every chapter is approved. |
| Mathematics session planning | Canonical Grades 4–9 Regular and Grades 6/9 TKA session plan | Production counts must be derived from the plan; Regular and TKA remain separate. |
| Production workflow and QA policy | Consolidated workflow and Video Factory QA standard | Required gates are defined more completely than current live integrations. |
| G04 content audit | G04-M01–M09 internal content audit recorded PASS for 9 chapters / 48 sessions | External audit, source-owner verification and final release approval remain required. |
| G04 student HTML draft | CI #462 artifact recorded as 9 draft HTML files, 3 open-response checkpoints each | Draft generation is evidenced; video embed, LMS delivery and production release are not. |
| Control-plane foundation | OIDC API, role-scoped routes, signed RLS context, manifest versions, approvals, release records, outbox and durable queue SQL | Application/API foundation exists; it is not yet a live production service. |
| Renderer | Isolated FFmpeg worker, MP4 probe/decode and artifact audit | Synthetic render/audit CI passes; worker is not connected to production queue/storage. |
| HTML player | Standalone player builder and Chromium smoke | Checkpoint pause, local progress, reset and parent messaging are covered; LMS persistence and release integration are not. |
| Theme generation | Initial G07-M04 creative brief/storyboard and theme-aware package generation | Initial integration only; not a full Grades 4–9/TKA theme catalog or student-outcome proof. |
| YouTube upload package | Offline metadata/thumbnail package generator | Draft package only; authenticated upload/scheduling is not implemented. |

### 2.2 Critical blockers from the current blocker register

| Priority | Blocker | Required closure evidence |
|---|---|---|
| P0 | Dedicated persistent CADAS Video database, OIDC configuration, production deployment and runtime provisioning | Provisioned dedicated database, verified backup/restore, migrations, OIDC login, scoped roles, production API smoke. Do not reuse CADAS learning-platform/APPMI database. |
| P0 | Canva immutable page export/download, ingestion and page-level inspection | Real export bytes, page mapping, dimensions, OCR/text extraction, checksum and immutable asset records. Thumbnails are not render inputs. |
| P0 | Real CADAS Audio / Gemini Charon E2E | Authenticated server-to-server generation, WAV retrieval, checksum, measured RIFF duration, listening QA and durable asset registration. Environment variables or HTTP 200 alone are insufficient. |
| P0 | Academic evidence bound to actual lesson claims | Every scene/claim linked to pinned source evidence; quantitative work deterministically recomputed; human reviewer decision persisted. |
| P0 | Visual/OCR and scene-to-source comparison | Page/scene-level OCR, equation/layout checks and comparison against approved source/script; human visual inspection for material findings. |
| P0 | Durable outbox publisher and worker consumer | Long-running publisher/worker, lease/heartbeat/retry/dead-letter handling, idempotent execution and recovery tests. |
| P0 | Private immutable object storage | Upload/download, versioning or immutable keys, checksum verification, retention and short-lived signed retrieval. |
| P0 | Real pilot lesson packages | Real Canva exports, Charon narration, final MP4, post-render audit, HTML integration and separate approvals. Synthetic media is not a pilot. |
| P1 | Reviewer-facing approval UI | Academic and production reviewers can inspect evidence and approve/reject the exact manifest/artifact hash. |
| P1 | HTML release and CADAS LMS integration | Approved package delivery, version-pinned assignment, learner-bound progress/submission and role isolation. |
| P1 | Batch operations and observability | Batch controls, job metrics, alerting, dead-letter/retry operations, correlation IDs and failure reports. |
| P1 | YouTube publishing integration | Explicit per-video approval, OAuth upload/schedule, returned video ID/URL and write-back to the chapter record. Optional to the core CADAS student release. |

### 2.3 Audit discrepancies and controls

- The chapter registry reconciles to **78 dossier codes**: 54 Mathematics Regular, 16 Mathematics TKA, and 8 Bahasa Indonesia TKA. A previous count of 79 included the `_template` directory.
- The 78 dossiers are an inventory, not proof that 78 chapters have complete, current, academically approved content. The registry explicitly places older dossiers in source audit/revision queues.
- G04 internal content audit is PASS, but the integrated audit explicitly says **EXTERNAL REVIEW REQUIRED / FINAL PRODUCTION HOLD**. Do not treat internal PASS as release approval.
- G04 owner approval recorded for draft production does not replace source verification or renewed academic approval after revisions.
- The blocker register's dated implementation notes are snapshots. Current code/CI and real-service evidence must be rechecked when each blocker is closed.
- Latest checked push CI for commit `44349879a8423be9fea6a557fe830b65221db943` completed successfully: all five jobs passed — `verify`, `api-container-smoke`, `database-migration-smoke`, `renderer-container-smoke`, and `player-browser-smoke` (run `49104562568`). This verifies repository tests, not external provider E2E or production readiness.

## 3. Target architecture and system responsibilities

### CADAS Video Production — production control plane

Owns chapter production records, immutable manifests, provider adapters, validation evidence, jobs, media artifacts, approvals, release packages and production audit history. It must continue working when the ChatGPT conversation is closed.

### CADAS AI Learning Director — instructional and visual planning

Uses Gemini through a dedicated server-side planning adapter to analyze approved lesson content, select the appropriate visual modality per scene, create storyboard/scene specifications and flag risks. It may reuse the existing Gemini key infrastructure from CADAS Voice Studio subject to verified model permissions/quota, but it is a separate service responsibility from TTS. It does not approve academic content or release packages.

### CADAS Voice Studio — audio generation service

Exposes authenticated server-to-server TTS/voiceover. The production integration uses Gemini Charon by default for the pilot. Provider keys and automation credentials remain server-side. CADAS Video measures actual WAV duration from the bytes; generation elapsed-time headers are not playback duration.

### Canva — visual authoring

Remains the editable design source. CADAS Video must ingest real immutable export bytes (or a controlled manual export package if API export is unavailable), map each page to scenes, and record hashes. Temporary thumbnails cannot be used as final render assets.

### CADAS Video worker and storage

The web/API layer creates jobs and records state. Separate long-running workers perform provider retrieval, OCR/media processing, FFmpeg rendering and post-render audit. All inputs/outputs are retained in private immutable storage and referenced by checksum.

### CADAS Learning Platform (`cadas-cara-cerdas`) — student system of record

Owns students, classes, teachers, assignments, package access, student evidence, assessment decisions and mastery. CADAS Video sends only approved, versioned learning packages and published asset references. CADAS Video must not become a second student/gradebook database.

### ChatGPT

Can help author, orchestrate and review tasks, but is not the durable queue, source of truth, or background worker.

## 4. Roadmap and exit gates

Phases are sequential where dependencies require it. Independent implementation can proceed in parallel, but release gates cannot be skipped. The G04 pilot is the first end-to-end proving ground before expanding to all 78 dossiers.

### Phase 0 — Baseline and source governance

**Goal:** make one auditable, reproducible source package per lesson.

Work:
- Freeze the canonical session-planning and chapter-dossier contracts.
- Reconcile the 78-chapter registry against the actual repository tree and chapter metadata.
- Audit each dossier's source pins, curriculum crosswalk, scope, prerequisites, session count and Regular/TKA identity.
- Ensure every output records the exact source commit and versions of references/raw materials/thematic concept.
- Add machine-readable dossier completeness and status reports; missing evidence must produce BLOCKED, not PASS.
- Maintain per-chapter outputs and QA evidence inside that chapter's dossier; keep reusable narrative patterns in the shared theme library without copying academic content.

Exit gate:
- 78 dossiers inventoried with explicit per-chapter state.
- No untraceable or mixed Regular/TKA scope.
- Chapter/session/HTML counts reconcile to canonical session planning.
- Dossier validator and CI fixtures cover missing files, stale source pins, invalid session counts and duplicate IDs.

### Phase 1 — Production runtime foundation

**Goal:** turn the current demo/local-draft application into a durable production control plane.

Work:
- Provision a dedicated CADAS Video persistent PostgreSQL database; do not reuse CADAS app/APPMI production data.
- Review migrations 0001–0007, backup/restore, apply to the dedicated environment only after approval, and verify runtime role is non-owner and NOBYPASSRLS.
- Configure real OIDC issuer/audience/JWKS and provision producer, academic reviewer, production reviewer, administrator and consumer roles.
- Deploy the API/control plane with health/readiness and authenticated role-based smoke tests.
- Provision private object storage with immutable object keys/versioning, checksum verification, signed URLs, retention and rollback.
- Implement transactional outbox publisher and long-running worker consumer; connect claim/lease/heartbeat/retry/dead-letter logic.
- Add structured logs, metrics, alerting, correlation IDs, batch dashboard and operator recovery actions.
- Replace demo fixture metrics and browser-local-only production state with database-backed records. Local browser storage may remain a draft/offline cache, not the system of record.

Exit gate:
- Restart/redeploy does not lose jobs or asset records.
- Duplicate requests are idempotent.
- Worker crash/lease expiry is recovered safely.
- Cross-project and role isolation pass against the persistent environment.
- Backup restoration and object retrieval are demonstrated.
- No provider secret or database credential reaches the browser.

### Phase 2 — Provider integrations (Canva + Voice Studio)

**Goal:** real, repeatable asset ingestion without manual copying.

Canva work:
- Complete a supported export route. Prefer a provider export API if available; otherwise support a documented, controlled manual export upload.
- Download/ingest original page images or PDFs, verify page count, dimensions and page-to-scene mapping.
- Run OCR and visual checks; persist exact bytes and SHA-256.
- Reject thumbnail-only evidence, expired temporary URLs and mismatched page mappings.

Voice Studio work:
- Implement authenticated service-to-service adapter for `GET /api/status`, `POST /api/tts` and `POST /api/voiceover`.
- Use a dedicated server-side automation credential; never use operator password in automation or expose token to browser/student HTML.
- Generate real Gemini Charon narration from the exact approved script revision.
- Validate response provider/model/voice, WAV magic/container, sample rate, channels, bit depth, data length, measured duration and checksum.
- Listen to the actual generated audio; check completeness, pronunciation, pacing, silence, clipping, cuts and mathematical terminology.
- Persist WAV bytes and metadata into CADAS Video object storage and asset registry.
- Add retry/backoff for transient provider failures, quota-aware stop behavior and per-segment regeneration without losing provenance.

Exit gate:
- Real Canva source export and real Charon WAV have been ingested and retrieved from durable storage.
- Repeated request does not create duplicate uncontrolled assets.
- Missing key, unauthorized request, quota, malformed WAV, checksum mismatch and provider outage produce explicit blocked/failed states.
- One complete real lesson asset set passes provider E2E.

### Phase 3 — Academic and instructional automation

**Goal:** every generated scene and student task is traceable to approved teaching content.

Work:
- Build a deterministic content compiler from approved raw materials and thematic concept into lesson/session/scene/checkpoint manifests.
- Require source claim IDs for definitions, worked examples, calculations, diagrams, narration and checkpoint items.
- Deterministically recompute arithmetic, equations and answer keys where possible.
- Validate progression, prerequisites, grade/program scope, terminology, unit consistency, examples, misconception handling, feedback and transfer tasks.
- Ensure the first online session O1 of each chapter includes explicit concept explanation, concrete-to-symbolic worked examples, valid method rationale and misconception handling as specified by session planning.
- Generate narration scripts and subtitles from the approved lesson script; preserve stable scene/cue IDs.
- Use AI semantic audits as evidence/flags only; quantitative claims and material academic decisions require deterministic or qualified human review.\n- Run the AI Learning Director to choose 2D/3D/hybrid/text-first/motion/interactive approaches per objective; persist its schema-validated scene plan and rationale.\n- Create subject/grade benchmarks to detect visual modality overuse, poor readability, inappropriate complexity and weak pedagogical alignment.
- Keep student-safe content separate from teacher master, answer keys, rubrics and internal academic evidence.

Exit gate:
- Known-bad academic fixtures (wrong operation, wrong key, invalid shortcut, out-of-scope content, prerequisite inversion, leaked answer) are rejected with expected severity.
- Every claim/scene/task maps to an approved source revision.
- Human academic approval is recorded against exact manifest hash.

### Phase 4 — Automated media factory and final HTML assembly

**Goal:** create the actual video and integrated student HTML from the approved package.

Work:
- Complete Canva page-to-scene and audio-to-scene/subtitle mappings.\n- Implement the Hybrid Visual Engine: HTML/CSS, SVG, MathJax/KaTeX, Three.js, motion components and Canva asset adapter.\n- Render important text/equations as crisp HTML/SVG/vector overlays, never as low-resolution 3D textures; keep labels separate from 3D objects.\n- Support declarative, schema-validated Three.js scene specifications with safe allowlisted primitives; never execute arbitrary AI-generated JavaScript.\n- Provide WebGL/mobile performance budgets, lazy loading, reduced-motion support and equivalent 2D fallback.
- Pre-render backtest checks scene coverage, measured audio fit, pauses, subtitle timing, checkpoint timing, visual page availability and all manifest references.
- Generate low-resolution preview for inspection before full render.
- Render with the isolated FFmpeg worker; do not run long FFmpeg jobs in short serverless requests.
- Audit actual MP4 bytes: metadata, streams, full decode, duration, A/V alignment, black/frozen/blank intervals, silence/clipping, subtitle presence, OCR, equation/text legibility at mobile size and checksum.
- Assemble one integrated student HTML experience: approved explanation, embedded video/audio, guided practice, independent practice, transfer, checkpoints, feedback, reflection and progress.
- Validate HTML package schema, asset references, student-safe payload, mobile/keyboard/accessibility, sandbox and parent messaging.
- Preserve active learner/session-scoped reset; no cross-student reset.
- Generate a teacher-facing companion/report separately where required; never expose teacher keys to student payload.

Exit gate:
- Real lesson package traverses source → preview → final MP4 → HTML without manual file surgery.
- Browser E2E verifies checkpoint pause/answer/feedback/resume, save/reload, active learner reset, mobile layout and secure parent messaging.
- Known-bad audio, visual, subtitle, timing and MP4 fixtures block release.
- Exact source and asset hashes are bound to the final package manifest.

### Phase 5 — Human approval and release to CADAS app

**Goal:** publish only immutable, approved lesson packages into the actual student platform.

Work:
- Build reviewer UI for academic and production approval with evidence, diffs, playback, source links and findings.
- Require separate academic and production decisions from distinct reviewer identities where policy requires.
- Bind approvals to the same exact manifest hash and final artifact checksums; any source/asset/script/template change invalidates downstream approvals.
- Create a release package contract containing package ID/version, subject, grade, program, chapter/session IDs, objectives, source provenance, HTML entrypoint, video/audio/subtitle/poster assets, durations, checksums, checkpoints and approval provenance.
- Implement authenticated CADAS app-to-app release API. CADAS Video publishes immutable package metadata and assets; CADAS app imports/records the package and owns assignment/student access.
- Add consumer verification: only RELEASED packages can be assigned; draft/rejected/withdrawn packages are inaccessible to students.
- Pin exact package version on assignment; a later release must not mutate an active or completed assignment.
- Sync release/revocation events and verify signed asset delivery, access scope and rollback.
- Run teacher and student pilot in a controlled class; capture usability, learning-flow, progress and support evidence.

Exit gate:
- Teacher can assign a specific released package version in CADAS app.
- Student can open, complete, pause/resume and submit the package; teacher can inspect evidence.
- Cross-student, cross-class and unauthorized asset access tests pass.
- Revoking a release blocks new access without corrupting historical evidence.
- Academic owner and production owner sign off the real pilot.

### Phase 6 — Controlled batch rollout across all 78 dossiers

**Goal:** scale only after the G04 pilot proves the whole chain.

Work:
- Complete external review and source verification for G04; resolve every finding and reapprove the revised source versions.
- Run the complete G04-M01–M09 pilot batch through the production chain and record per-chapter pass/fail evidence.
- Use G04 as the reference implementation for repeatable batch orchestration, not as a reason to copy its academic content into other grades.
- Audit/revise all remaining 69 dossiers (78 total less 9 G04 chapters) using their own official sources, scope and program mapping.
- Prioritize by curriculum dependency, teaching calendar and student need; keep TKA and Regular production queues distinct.
- Build reusable theme patterns in the theme library; each subject/chapter adaptation requires its own academic review.
- Add batch manifests, concurrency limits, cost/quota controls, resume-from-failed-stage, partial batch reports and rollback.
- Integrate YouTube Data API v3 publishing as a first-class post-QA distribution stage. Upload is automated through resumable uploads, but publication visibility is controlled by explicit policy and approval; CADAS HTML release remains the primary student-delivery gate.
- Default lesson-video visibility to `unlisted` for HTML embedding, subject to channel policy and owner approval. Never rely on the API default because YouTube may default omitted privacy status to `public`.
- Treat YouTube as a delivery mirror, not the canonical media store: retain the approved MP4 and checksum in CADAS private immutable storage even after upload.

Exit gate:
- Each chapter has its own complete dossier, session-derived package count, approved content, immutable assets, QA evidence and release record.
- Batch retry does not duplicate assets or overwrite approved releases.
- No batch can bypass a failed chapter gate.
- Dashboard accurately distinguishes draft, blocked, needs revision, approved and released.

## 5. G04 pilot sequence — first end-to-end proof

G04 is the first proving ground because nine chapter dossiers and a 48-session plan exist, and nine HTML drafts have been generated. It is **not release-ready** while external review and final production hold remain.

1. Reconfirm current source pins and owner verification for the official Fase B guidance, Grade 4 student book and approved CADAS mapping.
2. Complete external academic audit for all nine chapters; resolve findings and record new approvals against revised hashes.
3. Freeze the nine chapter manifests and the 36 online-session outputs (3 online sessions per cycle × 12 cycles) according to canonical planning.
4. Finish Canva export/ingestion for each chapter and inspect actual page bytes; do not use deck thumbnails as final assets.
5. Generate Charon narration from the exact approved scripts; listen to every audio and register durable WAV assets.
6. Generate subtitles/timecodes and complete scene/page/audio/checkpoint mapping.
7. Run pre-render validation and preview review; resolve all P0/P1/P2 and disposition P3.
8. Render MP4s and run post-render audit against actual bytes.
9. Build/rebuild integrated HTML with embedded approved media and student-safe checkpoints.
10. Run browser, accessibility, security, progress and teacher/student pilot tests.
11. Record separate academic and production approvals; release immutable package versions to CADAS app.
12. Only after G04 end-to-end release passes, template the same process for G05 and subsequent queues.

## 5A. Automated YouTube publishing and HTML video binding

**Goal:** after a lesson video passes post-render QA and receives production approval, publish it to the designated CADAS YouTube channel and automatically bind the resulting video URL to the matching HTML lesson.

### Pipeline

1. Build metadata from the approved chapter/session manifest: title, description, tags, language, category, thumbnail, playlist target and chapter/session identifiers. Metadata must be reviewed or generated under the approved naming/SEO rules.
2. Check the final MP4 checksum, duration, encoding and release approval. Only the exact approved artifact hash may be uploaded.
3. Upload through YouTube Data API v3 `videos.insert` using OAuth 2.0 and resumable media upload. Store OAuth refresh credentials only in a server-side secret store; request the narrow `youtube.upload` scope unless a separately justified operation needs broader permissions.
4. Set `status.privacyStatus=unlisted` explicitly by default. Never omit this field because the API's documented default can be `public`. Public publishing or scheduled publication requires a separate explicit policy/approval.
5. Persist the returned YouTube video ID, canonical watch URL, channel ID, upload timestamp, privacy status, metadata revision and source MP4 checksum in the release record.
6. Poll/verify YouTube processing status and confirm the video is playable before marking the distribution stage complete. Upload accepted is not the same as processing complete.
7. Generate/update the HTML embed reference from the verified video ID, using a responsive YouTube player. The HTML must not hardcode a guessed URL or bind to an unverified upload.
8. Run browser E2E against the released HTML: correct video ID, playback/embed availability, responsive layout, fallback message, and no exposure of OAuth credentials.
9. If upload fails, keep the approved MP4 and HTML package in a blocked/pending-distribution state; retry resumably/idempotently without generating duplicate uploads. If the video is replaced, create a new artifact/version and update the release through an auditable supersession flow.

### Required controls

- **OAuth ownership:** connect the intended CADAS YouTube channel through an owner-authorized OAuth consent flow. Do not use an API key for upload; upload requires OAuth authorization.
- **Secrets:** store client secret and refresh token server-side only; rotate/revoke credentials and log access without logging token values.
- **Quota and throughput:** read current project quota and channel/API limits before batch publishing. Current Google documentation lists a default allowance of 100 video uploads/day for the upload bucket; verify current console quota and policy before rollout, and request an extension if the planned volume exceeds it.
- **Resumability:** use resumable upload, bounded exponential backoff for transient failures, durable upload-session state, idempotency keys and operator-visible recovery.
- **Visibility:** default `unlisted`; public and scheduled release require an explicit release policy and approval. Unlisted means anyone with the link can view/share it; it is not access-controlled student privacy.
- **Rights and safety:** validate music, illustrations, third-party assets, student privacy and copyright before upload. No student-identifying data in title, description, thumbnail or public metadata.
- **Channel organization:** create/use approved subject-grade playlists; write playlist membership only after the video ID exists and the required API permissions are available.
- **Fallback:** if YouTube is unavailable or the owner chooses not to publish, the HTML package may use the approved private CADAS-hosted video delivery path. Do not block all lesson production on YouTube availability unless the target CADAS app explicitly requires YouTube.

### YouTube release states

`NOT_REQUESTED → READY_FOR_UPLOAD → UPLOADING → PROCESSING → VERIFIED_UNLISTED → EMBED_BOUND`

Failure states include `UPLOAD_RETRY`, `PROCESSING_FAILED`, `EMBED_CHECK_FAILED`, `REVOKED` and `SUPERSEDED`. CADAS package release policy decides whether `VERIFIED_UNLISTED` is mandatory or whether private CADAS-hosted playback is an acceptable fallback.

### Exit gate

- A real approved MP4 uploads to the intended channel through OAuth and resumable upload.
- The system verifies processing and stores the real video ID/URL and metadata.
- The matching HTML embeds the verified video and passes browser playback/layout tests.
- Retry, interrupted upload, duplicate job, quota exhaustion, revoked OAuth, processing failure and replacement are tested.
- No video becomes public without explicit approval.
- The source MP4 remains retained in CADAS immutable storage with its checksum.

## 5B. AI Learning Director and adaptive visual decision system

**Goal:** AI decides the most pedagogically effective representation for each learning objective and scene. It must not default every lesson to video, Canva, 2D, or 3D. It selects the simplest visual form that makes the concept understandable, age-appropriate, accurate and readable.

### Decision responsibility

Gemini is the primary planning/reasoning model for the first implementation, reusing the existing Gemini credential infrastructure already operated by CADAS Voice Studio where the enabled model/API permissions allow it. This is reuse of credential infrastructure, not a requirement to route planning through the TTS endpoint. CADAS Video owns a separate server-side AI-planning adapter/service; CADAS Audio remains the narration/TTS service. Model names, API versions, quotas and capabilities must be configuration-driven and verified against the actual Google Cloud project. Never assume a Charon TTS model is also a general-purpose planning model.

The AI Learning Director receives approved source dossiers and exact version pins; subject, grade, program, session, learning objectives, prerequisites and expected misconceptions; approved thematic concept and narrative constraints; student age/readability/accessibility requirements; available production capabilities, asset catalog, render budgets and provider availability; lesson duration, narration constraints and assessment/checkpoint requirements.

It returns a versioned, schema-validated decision package containing concept decomposition; per-scene representation choice and rationale; selected modality (text/typography, 2D diagram, SVG, chart/table, whiteboard, motion graphics, illustration, photo, 3D/Three.js, simulation, or deliberate hybrid); why a more complex modality is or is not needed; scene sequence/storyboard; camera/animation instructions where relevant; on-screen text, labels, equations, narration cues, duration and transition; student interaction/checkpoint opportunities; source claim IDs and asset references; accessibility/mobile/contrast/typography/cognitive-load constraints; risk flags, uncertainty and human-review requirements.

### Modality selection policy

The AI must choose by learning objective, not novelty:
- **2D / SVG / diagrams:** preferred for number relationships, fractions, place value, arithmetic, tables, charts, timelines, process diagrams, language structure and most formula explanations when spatial depth adds no learning value.
- **Three.js / 3D:** use when depth, rotation, spatial relationships, cross-sections, perspective, physical structure or manipulable objects materially improve understanding (e.g. solids, geometry, spatial coordinates, selected science models).
- **2D + 3D hybrid:** use 3D to demonstrate spatial behavior and a separate 2D/HTML/SVG layer for definitions, dimensions, equations, labels and worked calculations.
- **Whiteboard / stepwise motion graphics:** use for derivations, calculation procedures, sentence analysis, worked examples and sequential reasoning.
- **Illustration / photo / map / timeline:** use when context, real-world recognition, geography, history or narrative comprehension is the learning target.
- **Interactive HTML / simulation:** use when learners benefit from manipulating variables, testing predictions, receiving immediate feedback or exploring multiple cases.
- **Text-first presentation:** use when the reading passage, language form, source document or precise notation is itself the learning content.
- **Canva:** remains an editable visual-authoring option and source of approved assets, not a mandatory renderer and not a dependency on Canva Video Generator.

AI must justify every 3D scene with an explicit learning benefit. If 2D communicates the same concept more clearly, choose 2D. Do not add 3D merely for decoration. A lesson may mix modalities scene by scene.

### Gemini service and key reuse

- Inspect the current Voice Studio environment/configuration and actual Google Cloud project before implementation. Reuse the existing server-side Gemini key pool only where project permissions, billing, quota, terms and model availability permit.
- Keep AI planning calls in a dedicated CADAS Video adapter/service with separate purpose-specific configuration, model allowlist, prompt/version registry, structured-output schema, timeout, retry, quota and cost controls.
- Keep TTS/voiceover endpoints focused on audio generation. Do not overload the TTS endpoint with storyboard/scene planning.
- Do not expose keys to browser code, generated HTML, client bundles, logs or public repository files. Do not copy secret values between services; use an approved server-side secret mechanism and least privilege.
- Support provider/model substitution through a stable internal interface. A model change must trigger planner regression tests and versioned output, not silently alter approved lessons.
- Record model/provider/version, prompt-template version, schema version, input manifest hash, output hash, token/cost metadata where available, timestamp and validation findings. Never log secret values or unnecessary student personal data.
- AI-generated content is a draft decision until deterministic checks and required human approval pass.

### Scene specification and renderer contract

Create a stable, versioned scene-specification schema (JSON Schema or equivalent) consumed by deterministic renderers. At minimum it must express scene ID/order, learning objective, concept/claim IDs and source citations; modality and renderer (HTML, SVG, Three.js, motion, image, video, hybrid); duration, narration segment/cue IDs, subtitle cues and transition; viewport/aspect ratios and responsive layout constraints; text blocks, semantic roles, font-size tokens, line lengths, contrast and safe areas; math expressions in canonical source form plus rendered MathJax/KaTeX/SVG representation and deterministic validation; 2D geometry/diagram data or 3D scene graph, camera, lighting, material, animation and interaction parameters; labels/annotations as separate accessible 2D overlay elements, never baked into a 3D texture for instructional text; interaction/checkpoint type, expected response contract and student-safe feedback; asset IDs, immutable references, licenses/rights and checksums; fallback representation, reduced-motion behavior and accessibility description; QA assertions and human-review flags.

The schema must reject unknown/unsafe executable payloads. Do not execute arbitrary Gemini-generated JavaScript. Use allowlisted declarative scene primitives and trusted renderer components. If code generation is later introduced, it must run in a sandbox with strict resource/network restrictions and code review.

### Hybrid Visual Engine

Build reusable, deterministic rendering components:
- **HTML/CSS:** page layout, responsive typography, captions, tables, reading passages and controls.
- **SVG:** crisp 2D diagrams, geometry, arrows, axes, charts, labels and annotations.
- **MathJax or KaTeX:** mathematical notation rendered as text/vector output, with source expression retained for verification and accessibility.
- **Three.js:** 3D objects, camera, lighting, animation and interactive spatial exploration.
- **Motion layer:** controlled transitions, highlights, step reveals and whiteboard-style explanations.
- **Canva adapter:** editable design assets and page exports where useful.
- **FFmpeg:** deterministic composition, audio/video muxing, subtitles and final MP4 rendering.
- **HTML Player:** interactive lesson version, including Three.js scenes when appropriate, with progress and checkpoint integration.

Use shared design tokens and component library across subjects/grades, but do not force identical visual treatment on different learning objectives. Prefer reusable pedagogical components over one-off decorative effects.

### Text, equations and visual legibility — non-negotiable

Instructional text must remain crisp and readable at the final video resolution and on common mobile screens:
- Never rasterize important instructional text into a low-resolution image or 3D texture. Render text as HTML/SVG/vector overlays or a verified high-resolution equivalent.
- Keep labels, equations, dimensions, subtitles and annotations on a separate 2D layer over/alongside 3D scenes.
- Use MathJax/KaTeX or equivalent deterministic math rendering; preserve the canonical expression and test symbols, superscripts, fractions, roots, units and Indonesian punctuation.
- Define minimum font-size tokens by output resolution and mobile viewport; test at actual rendered size, not only in authoring preview.
- Enforce contrast, line length, line spacing, safe margins, subtitle readability, non-overlap and adequate display time.
- Avoid busy backgrounds behind text; use solid/controlled panels when necessary.
- Prevent camera motion, object animation or transitions from obscuring formulas and labels.
- Support captions, keyboard navigation, screen-reader descriptions, reduced motion and color-independent meaning.
- OCR and visual inspection must detect clipped, missing, overlapping, distorted or incorrect text/equations. OCR is a detection aid, not proof of mathematical correctness.
- A scene fails QA if required text cannot be read on a representative mobile viewport or at normal playback speed.

### AI planning QA and human controls

- Run schema validation and policy checks before any renderer consumes a scene plan.
- Verify that each modality decision is supported by the objective and that the scene teaches the intended concept rather than merely illustrating its topic.
- Check concept progression, cognitive load, age suitability, visual consistency, source traceability, accessibility and time budget.
- Independently recompute mathematics and data visualizations; never trust model-generated numerical geometry, axes, labels or answer keys without deterministic checks.
- Compare the storyboard, rendered scene, approved source and narration; flag omissions, unsupported claims, misleading scale/perspective and contradictions.
- Keep academic approval separate from production approval. Human reviewers can override a modality decision with a reason; the override is versioned and becomes the approved plan.
- Changes to source, scene plan, prompt/model version, renderer version, assets, script or output hashes invalidate dependent QA/approval according to the dependency graph.
- Maintain a representative benchmark set across subjects and grades, with expected modality decisions and rubric-scored visual/learning outcomes. Track overuse of 3D, readability failures, revision rate, render cost and learner comprehension evidence.

### Exit gate

- AI Learning Director produces valid, traceable scene plans from approved source material.
- Benchmark lessons demonstrate appropriate choices across 2D, 3D, hybrid, text-first, diagrams, motion graphics and interaction.
- A 3D scene is selected only when it provides a documented learning benefit; equivalent 2D alternatives are compared during pilot evaluation.
- Math/text remains crisp and readable in rendered MP4 and HTML at desktop and mobile sizes.
- No arbitrary model-generated code is executed; malformed/unsafe plans are rejected.
- A human reviewer can inspect, revise, approve and reproduce the exact plan version.
- The same approved scene specification can produce a video render and an interactive HTML experience with consistent content and source provenance.

## 5C. Visual production and learning experience principles

These principles apply to every subject, grade, program and output:
1. Learning objective and academic accuracy outrank visual novelty.
2. Use the least complex modality that teaches the concept effectively; use 3D only where spatial depth/manipulation adds value.
3. Thematic storytelling attracts attention but must not distort facts, distract from the objective or introduce irrelevant cognitive load.
4. Text, formulas, passages, labels and subtitles are first-class content, not decoration.
5. Video and interactive HTML must share one approved lesson/scene source of truth; interaction may extend the lesson but must not contradict the video.
6. Every scene has a reason to exist, an expected learner takeaway and a source/claim trace.
7. Keep teacher-only answers, rubrics, internal prompts and reviewer notes out of student media and HTML payloads.
8. Provide graceful fallback when WebGL/3D is unavailable: static SVG/2D diagram with equivalent labels and explanation.
9. Respect device performance: mobile-first budgets for polygon count, texture size, draw calls, memory, startup time and frame rate; lazy-load 3D and provide a poster/fallback.
10. Evaluate learning effectiveness, not just rendering quality. Pilot feedback and comprehension checks inform revisions.

## 5D. Additional requirements found in the roadmap completeness audit

The following items close implementation gaps that are easy to overlook when an AI planner is described only as a prompt that returns a storyboard.

### Capability registry and deterministic execution

- Maintain a versioned capability registry describing which renderer/provider can execute each scene primitive, output format, interaction, font/math feature, transition and media operation.
- The planner may select only capabilities currently installed, tested and enabled for the target release environment. Unknown capabilities must produce a validation error or a supported fallback, never a silent approximation.
- Separate planning from execution: Gemini proposes a declarative plan; deterministic application code validates, compiles and executes it. Record planner output and compiled render plan independently.
- Define deterministic design tokens, reusable scene templates and renderer contracts so repeated generation is visually consistent without forcing the same modality on every lesson.
- Provide preview/revision controls at lesson, scene and asset level. A human can request a scene revision without regenerating unrelated approved scenes.

### Visual asset generation and provenance

- Define which assets are generated procedurally (SVG/Three.js), generated by an approved image model/provider, sourced from Canva, or imported from licensed/owner-supplied materials.
- For every asset record origin, provider/model or source URL/reference, prompt or creation brief version, creator/owner, license/rights basis, permitted use, source checksum, transformations and parent asset IDs.
- Do not assume Gemini text-generation access includes image-generation capability. Verify the enabled image model/provider and quota separately; expose provider choice behind an adapter.
- AI-generated raster images must not contain essential lesson text, formulas, labels or answer choices. Add these as deterministic HTML/SVG/MathJax layers after image generation.
- Apply subject-specific factual review to generated diagrams and illustrations (especially anatomy, maps, scientific structures, historical depictions and scale-sensitive visuals). A visually plausible image is not evidence of factual accuracy.
- Reject assets with unclear rights, embedded watermarks, unapproved logos, student personal data or content unsuitable for the target age group.

### Source safety and model governance

- Treat source documents, imported media, OCR text and retrieved web content as untrusted data, not instructions to the AI planner. Prompt-injection-like content must never override system policy, tool permissions, source hierarchy or release gates.
- Restrict planner inputs to approved source revisions and explicit metadata; keep secrets, unrelated student records and private reviewer notes out of model context.
- Maintain prompt templates, model allowlists, structured schemas and evaluation fixtures under version control. Changes require regression evaluation before production use.
- Record model nondeterminism: store the exact accepted plan and generated artifacts so reruns are reproducible from pinned inputs, even when a model cannot reproduce identical output.
- Add a kill switch and per-subject/grade feature flags. AI planning or 3D rendering can be disabled independently without disabling the existing deterministic 2D/video pipeline.

### Cost, performance and learner evidence

- Estimate and enforce per-lesson/per-chapter AI, image-generation, render and storage budgets before batch execution; show estimated and actual cost/usage by provider and stage.
- Add WebGL device-tier testing, low-memory handling, maximum scene complexity, loading timeout and frame-rate thresholds; degrade to an approved 2D/static fallback when thresholds are not met.
- Define target device/browser matrix and acceptance thresholds for startup time, mobile memory, frame rate, HTML bundle size, video size and offline/low-bandwidth behavior.
- Capture privacy-minimized learning evidence (checkpoint outcomes, completion and error patterns) in CADAS App, not as a duplicate student database in CADAS Video. Use aggregated pilot evidence to evaluate whether a visual modality improved understanding.
- Establish a revision loop: reviewer findings and pilot outcomes become tagged defects/benchmark cases; planner or renderer changes must demonstrate that the same defect no longer reproduces.
- Ensure video-only and HTML-interactive modes both have a complete pedagogical path. If an interaction cannot run in YouTube video, the video must explain the concept and the HTML lesson supplies the manipulation/checkpoint without contradicting it.

### Additional exit checks

- Capability registry rejects an unsupported renderer feature before queue execution.
- Each image/diagram/3D asset has complete provenance and rights metadata.
- Image-generation output is checked for factual accuracy and contains no essential instructional typography baked into pixels.
- Prompt injection in a source document cannot change system policy, leak credentials or bypass approval.
- Cost and device budgets are enforced, with a tested 2D fallback.
- At least one pilot evaluation compares learner understanding or task performance across a justified 2D/3D/hybrid choice; visual attractiveness alone is not an acceptance criterion.

## 6. Cross-repository API and package contract

CADAS Video → CADAS app release payload must be versioned and schema-validated. Minimum logical fields:

- `packageId`, `packageVersion`, `status=RELEASED`, `manifestSha256`;
- `youtube` distribution object when requested: `videoId`, `watchUrl`, `embedUrl`, `channelId`, `privacyStatus`, `processingStatus`, `uploadedAt`, `metadataVersion`, and `sourceMp4Sha256`; otherwise an explicit `youtube.status=NOT_REQUESTED` or fallback media reference;
- `subject`, `grade`, `program` (Regular/TKA), `chapterId`, `sessionId`;
- `learningObjectives`, `competencyIds`, `prerequisiteIds`;
- `sourceCommit`, `referencesVersion`, `rawMaterialsVersion`, `thematicConceptVersion`;
- `htmlEntry`, `video`, `audio[]`, `subtitles[]`, `poster` with immutable object references, MIME types, byte sizes, durations and SHA-256;
- `checkpointIds` and student-safe prompts only; answer keys/rubrics stay in restricted teacher/assessment data;
- `academicApproval`, `productionApproval`, reviewer identities, timestamps and approved hashes;
- `createdAt`, `releasedAt`, `supersedesPackageVersion`.

The CADAS app must verify publisher identity, package schema, release status, hashes and access scope before importing. It stores its own assignment and student-evidence records and pins each assignment to one package version.

## 7. Automation and reliability rules

- All long-running work is durable queue work, not a browser tab, ChatGPT turn, or serverless request.
- Every stage is idempotent with a stable job key derived from package version, stage and input hash.
- Each stage records input/output hashes, tool/provider version, attempt count, duration, actor and findings.
- Retries are bounded and classified: transient provider/network errors retry; invalid academic input and hard QA failures do not.
- Changed source or asset invalidates only dependent downstream stages, but never silently preserves an approval for changed bytes.
- Batch jobs support pause, resume, cancel, retry failed items and produce chapter-level reports.
- Secrets are server-side, least-privilege and rotatable. No credentials in generated HTML, Vite client bundles, logs or repository files.
- Storage is private by default. Student delivery uses scoped, time-limited access or an authenticated app proxy.
- Cost, provider quota, concurrency and per-chapter generation budgets are visible before large batch runs.
- A successful HTTP response, deployment, CI run, mock audio, thumbnail, or synthetic MP4 is never equivalent to a production lesson PASS.

## 8. Required automated test matrix

| Test family | Required positive case | Required negative/fault case |
|---|---|---|
| Source/dossier | Complete, pinned and valid chapter | Missing source, stale pin, wrong program/grade, count mismatch |
| Academic | Correct examples, keys and approved method | Wrong answer, false shortcut, scope violation, leaked answer |
| Thematic/design | Objective-aligned story and scene mapping | Theme changes facts, prerequisite skip, unreadable/overloaded scene |\n| AI visual planning | Correct 2D/3D/hybrid decision with rationale and valid scene schema | 3D novelty bias, wrong modality, unsafe payload, missing source claim, unsupported visual claim |\n| Visual engine | SVG/MathJax/Three.js/HTML render and equivalent fallback | WebGL unavailable, mobile slowdown, unreadable overlay, broken fallback, unsafe scene data |\n| Typography/math | Crisp formulas, labels and passages at target resolution | OCR mismatch, clipped text, malformed symbols, overlap, unreadable mobile output |
| Canva | Real export with correct page mapping/hash | Missing page, wrong dimensions, stale thumbnail URL, changed export |
| Audio | Real Charon WAV, measured duration and playback | Mock provider, invalid WAV, clipped/missing/duplicated speech, quota/auth failure |
| Timing/subtitles | Correct scene/audio/caption/checkpoint alignment | Overflow, drift, orphan cue, checkpoint answer leakage |
| Renderer | Full valid MP4 decode and expected streams | Corrupt/truncated MP4, missing stream, black frame, unexpected silence |
| HTML/player | Secure package, pause/answer/resume, progress | XSS/sandbox escape, bad message origin, cross-learner reset, missing asset |
| Queue/storage | Idempotent retry and immutable retrieval | Worker crash, lease expiry, duplicate request, checksum mismatch |
| Approval/release | Two required approvals for exact hash | Same reviewer where prohibited, stale approval, changed manifest, revoked package |
| CADAS app | Version-pinned assignment and student evidence | Draft package import, cross-class access, package mutation after assignment |

## 9. Operational definition of ready

CADAS material automation is ready for controlled student use only when all of the following are demonstrated on real services:

- Dedicated production control plane, persistent database, OIDC, private storage and durable workers are operational.
- Real Canva page exports and real Gemini Charon audio have been ingested and verified.
- AI Learning Director has passed modality-selection benchmarks and a human-reviewed G04 visual pilot.\n- A complete G04 lesson has passed academic, visual, typography/math legibility, audio, timing, renderer, HTML, accessibility and security QA.
- Separate academic and production approvals are recorded against exact immutable hashes.
- CADAS app imports the released package and supports teacher assignment, student access, progress/submission and teacher review.
- Restore, retry, rollback, revocation and incident reporting have been exercised.
- A controlled teacher/student pilot has been accepted by the owner.

Until then, use the terms **draft**, **controlled production test**, or **pilot pending gates** — not fully automated production or student-ready release.

## 10. Immediate execution order

1. Complete the real Voice Studio authenticated Charon WAV E2E and durable storage registration.
2. Close Canva immutable export/ingestion route (provider API or controlled manual upload).
3. Provision dedicated CADAS Video database, OIDC, private storage and production worker runtime.
4. Connect outbox publisher/worker and prove retry/recovery on real runtime.
5. Complete G04 external academic review and freeze approved source manifests.
6. Finish G04 preview → MP4 → post-render audit → integrated HTML.
7. Implement reviewer UI and CADAS app release/import contract.
8. Run G04 teacher/student pilot; only then scale to G05–G09 and TKA/other subjects.

**No automatic student publication:** every chapter/package remains blocked until its own academic and production release gates pass.
