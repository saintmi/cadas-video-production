# Independent Claude Audit — CADAS End-to-End Roadmap

## Assignment

Act as an independent principal software architect, learning-platform product architect, production-media engineer, AI systems engineer, security reviewer, QA/reliability lead, and release manager.

Repository: https://github.com/saintmi/cadas-video-production
Primary document to audit: `roadmap.md`
Audit branch: `claude/roadmap-independent-audit`
Main branch is protected from direct edits for this exercise.

Your task is to determine whether `roadmap.md` is sufficiently complete, internally consistent, technically feasible, testable, and operationally actionable to serve as the **single end-to-end implementation blueprint** for building, validating, deploying, operating, and maintaining the CADAS automated learning-content production system through controlled production release.

Do not give a superficial summary or praise the document. Challenge its assumptions. Find missing requirements, contradictions, dependency errors, ambiguous ownership, untestable acceptance criteria, security gaps, operational gaps, and scope that has no implementation path.

The target is not a claim of literal perfection or a guarantee that no future change will ever be needed. The target is a baseline blueprint with explicit scope, interfaces, dependencies, owners, deliverables, acceptance tests, release gates, and change-control rules so that engineers can execute it without repeatedly guessing what the product owner intended.

## Product-owner intent that must be preserved

The system must support the full journey:

approved curriculum and chapter source → academic validation → lesson/story design → AI-directed visual strategy per concept/scene → source/asset creation → narration → video and interactive HTML production → QA and approvals → immutable release package → CADAS App delivery → teacher/student activity and progress evidence → revision and future reuse.

The following decisions are requirements, not optional ideas to silently omit:

1. **AI Learning Director:** AI analyzes each lesson, objective, concept, grade, learner needs and production constraints. It decides the most pedagogically effective modality per scene: text-first, 2D, SVG, diagram, chart, whiteboard, motion graphics, illustration, photo, map, Three.js 3D, simulation, interactive HTML, or a justified hybrid. It must not force 3D or video onto every lesson. It must explain the learning benefit of each choice and prefer the simplest effective modality.
2. **Gemini:** Gemini is the preferred initial planning model. The existing Gemini API-key infrastructure used by CADAS Audio / CADAS Voice Studio may be reused if actual model access, project permissions, billing, quota, security and terms allow it. Do not assume Charon TTS and general Gemini reasoning use the same model or API. Planning must be a separate server-side service/adapter, not an overloaded TTS endpoint. Keep model/provider configurable.
3. **CADAS Audio remains central:** CADAS Voice Studio / CADAS Audio generates the approved narration using the configured Charon voice (or explicitly approved voice). Audio generation, authenticated real API test, playback/listening QA, WAV metadata, timing, storage and provenance must be part of the real pipeline. Do not replace this with an unrelated TTS provider by default.
4. **Hybrid Visual Engine:** HTML/CSS, SVG, MathJax/KaTeX, Three.js, motion graphics, Canva-authored assets where useful, and FFmpeg must work together. Canva is not mandatory for every scene and the system must not depend on Canva Video Generator. FFmpeg is the deterministic video composition/rendering path unless a documented technical reason changes this.
5. **Text and mathematics clarity are non-negotiable:** instructional text, formulas, dimensions, labels, subtitles and passages must remain crisp and readable at final video resolution and mobile size. Important text must not be baked into low-resolution raster images or 3D textures. Keep text as HTML/SVG/vector overlays, use deterministic math rendering, validate symbols and expressions, ensure contrast, timing, non-overlap and mobile readability.
6. **3D is purposeful:** Three.js is used when spatial depth, rotation, cross-sections, perspective or manipulation improves learning (e.g. geometry, solids, selected science concepts). 2D is preferred when it explains the concept more clearly (e.g. arithmetic, fractions, place value, many formulas). Hybrid 2D + 3D is supported. Every 3D choice needs a pedagogical rationale and a 2D fallback where practical.
7. **Video and interactive HTML:** both must derive from one approved, versioned lesson/scene source of truth. HTML may add manipulation, checkpoints and practice but must not contradict the video or approved academic content. Support local progress, reset scoped to the current learner/session where required by product design, secure parent/player messaging, accessibility, mobile and offline/low-bandwidth behavior where required.
8. **YouTube:** automate upload through YouTube Data API with secure OAuth/token lifecycle, resumable upload, privacy defaults (Unlisted unless explicitly approved otherwise), processing/playback verification, idempotency, retries, metadata/thumbnail handling, video ID/embed binding into HTML, quota monitoring, and private CADAS-hosted fallback. Do not treat upload success as proof that video is playable or released.
9. **CADAS App integration:** CADAS App is the student-facing system of record for assignments and student evidence. Define exact package/import/version contracts, teacher assignment workflow, student access, progress/submission, teacher review, authorization, revocation and compatibility.
10. **Chapter-level provenance and reuse:** each chapter has its own organized output/assets/source references and immutable history so later revisions and other subjects can reuse relevant thematic/visual patterns without confusing one chapter's content with another.
11. **Human approval and academic governance:** AI output is a draft. Academic approval and production/release approval are distinct gates bound to exact immutable hashes. No automatic student publication before required approvals.
12. **G04 first pilot:** G04 is the initial controlled proof, but a G04 pass must not be generalized to all grades/subjects without representative benchmarks and further validation.
13. **No false PASS:** CI, mocks, synthetic MP4, successful HTTP response, deployment-ready status, or generated file existence do not prove real provider E2E, academic quality, audio quality, or student readiness. Evidence must be labeled accurately.
14. **Practical production:** durable jobs/workers, persistent database, object storage, idempotency, retry/recovery, logs/metrics, cost/quota control, backup/restore, rollback/revocation and operational ownership are required. A browser tab or ChatGPT conversation is not the production worker.
15. **Security/privacy:** secrets remain server-side; least privilege; OIDC/authorization; tenant/class/student isolation; secure HTML/player; content provenance and asset rights; no answer-key leakage; minimal student data; audit trail; safe handling of untrusted source documents and prompt injection.
16. **User's operational preference:** work should be auditable, avoid unnecessary documentation sprawl, preserve one clear main roadmap as the primary source of truth, use focused supporting documents only where they are needed for executable specifications, and avoid premature production deployment.

## Required audit method

### A. Inspect the repository, not only the roadmap

1. Read the complete current `roadmap.md`.
2. Inspect relevant repository structure and existing implementation, workflow/QA documents, chapter dossiers, schemas, code, tests, CI workflows and recent commits. Do not assume files exist based on roadmap references; verify paths.
3. Identify which statements are:
   - implemented and verified by evidence;
   - implemented but not sufficiently verified;
   - planned but not implemented;
   - ambiguous or contradictory;
   - missing entirely.
4. Where another repository is referenced (CADAS Voice Studio, CADAS App/backend, curriculum/source repositories), inspect accessible public repository artifacts if access is available. If access is unavailable, record the exact evidence needed; do not invent its current state.
5. Record exact file paths, relevant line/section references, commit hashes and test names where possible.

### B. Audit the end-to-end system in depth

At minimum audit these domains:

- Product scope, personas, roles, workflows, non-goals and release lifecycle.
- Curriculum/source governance, chapter/session mapping, source versioning, raw materials, thematic concepts, academic validation and answer-key security.
- AI Learning Director: inputs, outputs, prompt/model versioning, structured schema, modality policy, decision benchmark, human override, deterministic validation, fallback and reproducibility.
- Gemini integration and credential reuse with CADAS Audio/Voice Studio: model availability, key-pool handling, server-side secret access, rotation, permissions, quotas, costs, rate limits, timeouts and provider abstraction.
- Asset generation/retrieval: image-generation model capability, Canva exports, SVG/diagram generation, Three.js scene creation, provenance, license/copyright, factual correctness and asset versioning.
- Hybrid Visual Engine: HTML/CSS, SVG, MathJax/KaTeX, Three.js, animation/motion, Canva adapter, FFmpeg, fonts, renderer contracts and shared design tokens.
- Typography/math clarity: actual output-size and mobile acceptance criteria, OCR plus human visual review, equation correctness, subtitle duration, contrast, localization and accessibility.
- Audio: Charon voice configuration, real authenticated E2E, pronunciation, pacing, silence/clipping, audio-to-scene mapping, WAV validation, storage and fallback.
- Video: rendering, encoding, aspect ratios, full decode, A/V synchronization, subtitles, thumbnail, metadata, checksum and artifact retention.
- Interactive HTML: source parity with video, interaction contracts, progress persistence, reset behavior, player security, parent messaging, browser/device coverage, offline/low-bandwidth and accessibility.
- YouTube: OAuth consent and token security, channel identity, resumable upload, idempotency, quotas, privacy, processing status, playback verification, embedding, retries and fallback hosting.
- CADAS App: package schema, import/release compatibility, teacher/student workflows, authorization, progress/evidence, version pinning, review, revoke/supersede and migration.
- Backend/control plane: database schema, tenant isolation, RLS, OIDC, queue/outbox, workers, leases, idempotency, object storage, signed manifests, approvals and audit events.
- Security/privacy/compliance: threat model, secrets, prompt injection, untrusted content, XSS/iframe/sandbox, SSRF, upload validation, malware, access control, student privacy and retention.
- QA: unit, integration, contract, property, visual regression, accessibility, browser, device, load, fault injection, provider E2E, academic review and learner pilot.
- Operations: observability, alerting, cost dashboards, quota management, backup/restore, disaster recovery, retry/replay, rollback, revocation, incident response and ownership.
- Delivery: phases, dependencies, critical path, parallel workstreams, blockers, estimates or sizing, acceptance criteria, exit gates, release checklist and post-release maintenance.
- Future extensibility: other grades, subjects, TKA/Regular programs, new models/providers/renderers, localization and asset reuse.

### C. Identify missing implementation details

For every gap, state:
- severity: P0 blocker / P1 critical / P2 important / P3 enhancement;
- domain and affected workflow;
- exact reason it blocks or weakens delivery;
- evidence (file/path/line/test) or explicitly mark as unverified;
- recommended requirement/change;
- dependencies and sequencing;
- concrete acceptance test/evidence needed;
- owner/component (CADAS Video, Voice Studio, CADAS App, external provider, academic reviewer, operations).

Do not write vague recommendations such as “improve security” or “add testing”. Convert them into executable requirements and measurable pass/fail criteria.

### D. Challenge the roadmap itself

Look specifically for:
- duplicated or conflicting requirements;
- broken Markdown/table formatting, literal escaped newlines, invalid links or stale file references;
- inconsistent terms, package field names, statuses, IDs, ownership and service boundaries;
- steps placed before their prerequisites;
- circular dependencies;
- features described without a corresponding schema/API/worker/UI/test;
- exit gates that cannot be objectively measured;
- acceptance criteria that can pass with mocks while production remains broken;
- hidden manual steps and provider account prerequisites;
- missing migration/backward compatibility and rollback plans;
- features that are over-engineered or not needed for the stated first release;
- any requirement in this prompt that is absent or weakened in the roadmap.

### E. Produce a complete execution blueprint

Propose a revised roadmap structure and implementation sequence that:
- keeps `roadmap.md` as the primary source of truth;
- uses supporting specs only when necessary and links them from the roadmap;
- separates foundations, G04 vertical slice, controlled pilot, scale-out, and operations;
- shows a dependency graph / critical path;
- identifies parallelizable workstreams without violating dependencies;
- defines exact inputs, outputs, owners, APIs/schemas and evidence for each stage;
- has phase-level and system-level exit gates;
- defines what “complete” means for controlled production, general availability and ongoing operations;
- includes rollback, revoke, recovery and maintenance;
- avoids treating every future enhancement as a blocker for the first safe release.

## Required deliverables on this branch

Create these files:

1. `audits/claude-roadmap-audit-report.md`
   - Executive verdict: NOT READY / CONDITIONALLY READY / READY AS BLUEPRINT, with reasoning.
   - Scope and inspected evidence.
   - Findings ranked P0–P3.
   - Requirement coverage matrix mapping every numbered product-owner intent above to roadmap sections and status (covered / partial / missing).
   - Architecture and dependency critique.
   - Contradictions, formatting defects and stale references.
   - Exact recommendations and acceptance tests.
   - Explicit limitations: what you could not inspect or verify.

2. `audits/claude-roadmap-gap-register.md`
   - Machine-readable or structured table of every gap, severity, owner, dependency, acceptance evidence and status.
   - No duplicate findings; each gap gets a stable ID.

3. `audits/claude-roadmap-implementation-plan.md`
   - Ordered implementation phases and critical path.
   - Parallel workstreams and dependency constraints.
   - Deliverables, owners, test gates, rollout/rollback and definition of done.
   - Clearly separate first controlled release from later scale-out.

4. Update `roadmap.md` on this audit branch only, after the audit report and gap register exist.
   - Incorporate validated findings and requirements.
   - Preserve all product-owner intent above.
   - Resolve formatting defects and contradictory sections.
   - Link the audit report, gap register and implementation plan.
   - Do not remove an existing requirement merely because it is difficult; flag trade-offs and ask for an explicit owner decision in the report.
   - Avoid claiming any feature is implemented or PASS without repository/test/runtime evidence.

## Change-control and safety rules

- Work only on branch `claude/roadmap-independent-audit`. Never push directly to `main`.
- Do not deploy, run production migrations, rotate credentials, expose secrets, upload public videos, publish student content or change production data.
- Do not commit secrets, .env contents, access tokens, student personal data or private source materials.
- Do not fabricate repository access, test results, external provider verification or line references.
- If a referenced repository is inaccessible, record it as an external dependency requiring owner verification.
- Do not overwrite unrelated work. Inspect git status and existing branch history before editing.
- Make focused commits with clear messages.
- Run all relevant markdown/link/schema/tests available in the repository. Report tests not run and why.
- If the scope is too large for one session, complete the audit and reports first, then continue roadmap implementation in a second pass; do not silently omit domains.
- Open a **draft pull request** from `claude/roadmap-independent-audit` to `main` when the audit artifacts and proposed roadmap changes are ready. Do not merge it.
- In the final response, provide commit SHA, draft PR URL, changed files, findings count by severity, tests and exact unresolved owner decisions.

## Definition of a successful independent audit

The audit is successful only if:
- all product-owner intent above is explicitly mapped;
- all critical gaps are recorded with actionable acceptance evidence;
- the roadmap is internally consistent and Markdown-valid;
- dependencies and phase exit gates are executable and measurable;
- implementation can be tracked without relying on undocumented assumptions;
- unresolved external access/provider/account prerequisites are visible;
- no claim of 100% certainty or production readiness is made without proof.

Start by inspecting the repository and branch state. Then perform the audit. Do not ask the user to restate requirements already present in this prompt.
