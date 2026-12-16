# CADAS AI Platform — Research and Architecture Decision Record

**Research date:** 2026-12-14  
**Status:** Technical recommendation for owner review; not yet an approved production configuration  
**Scope:** CADAS Automatic Material Generator, all subjects and curricula; G04 is the first pilot  
**Canonical program roadmap:** [CADAS Unified Platform — Master Roadmap](https://github.com/saintmi/cadas-cara-cerdas/blob/main/docs/ROADMAP.md)  
**Production supplier roadmap:** [roadmap.md](../../roadmap.md)  
**Supplier role:** build and qualify production outputs for acceptance by `cadas-cara-cerdas`; this research record is technical supporting detail, not an owner-approved configuration.

## 1. Executive decisions

1. **Primary general-purpose model:** use `gemini-3.8-flash` as the initial CADAS text/multimodal reasoning model for source refinement, learning-design planning, HTML lesson-content selection, and renderer/toolchain recommendations. It is listed as a stable Gemini Developer API model and supports system instructions, structured output, thinking levels, multimodal inputs and tool use. Pin the exact model ID in every run manifest; do not use an unpinned "latest" alias.
2. **Different task, different prompt and evaluation—not necessarily a different base model.** The first implementation may use the same `gemini-3.8-flash` model for several tasks, but each task must have a distinct prompt ID/version, input contract, output schema, thinking setting, rubric, benchmark dataset and release gate.
3. **Voice is a separate model/service:** keep Voice Studio responsible for TTS using `gemini-3.8-flash-lite-tts` and Charon as the current voice default. TTS model IDs are not text-reasoning model IDs. Do not route lesson planning through the TTS model.
4. **Independent evaluator:** the G04 pilot explicitly pins `gemini-4-carbon` on the Gemini Developer API path. Google's Gemini API forum support announcement states that `gemini-4-argon` is deprecated and automatically routes to Carbon from 2026-12-15. The separate Google Cloud Gemini Platform lifecycle table still lists Argon through 2027-10-13 or later, so model availability must always be stated with its API surface. Prove Carbon entitlement, authentication, endpoint, region, billing, rate limits and actual benchmark performance before production use. A second prompt call to the same model is useful self-critique, but is not independent evaluation.
5. **AI output is structured learning data, not executable HTML.** The model returns validated lesson/scene JSON. Deterministic compilers and allowlisted renderers create the HTML and video assets. Never execute arbitrary model-generated JavaScript.
6. **All subjects require authoritative source evidence.** Maintain subject/program/grade-specific source profiles and chapter-level pinned references. Do not bulk-embed every textbook or source document into the application. Store metadata, exact source locations, version/hash and only those permitted source snapshots/excerpts needed for traceability and retrieval.
7. **2D is the default; 3D must earn its place.** The AI may recommend a renderer, but a deterministic capability/risk policy and QA gate must reject unjustified 3D or unsupported outputs.

## 2. Model selection and task routing

### 2.1 Proposed initial model matrix

| CADAS task | Proposed model | Thinking/effort | Output | Reason |
|---|---|---|---|---|
| Official-source extraction and classification | `gemini-3.8-flash` | LOW/MEDIUM | Evidence-linked structured records | Multimodal understanding and structured extraction |
| Raw-materials and thematic-concept audit/refinement | `gemini-3.8-flash` | HIGH | Findings + evidence + proposed diff; never direct canonical write | Highest-risk semantic review in initial API-key-compatible model set |
| Learning sequence / Material-Learning Director | `gemini-3.8-flash` | MEDIUM/HIGH | Versioned lesson plan JSON | Multi-step pedagogical planning |
| HTML lesson-content selection | `gemini-3.8-flash` | MEDIUM | Lesson AST/content manifest JSON | Same academic source, but task-specific prompt/schema and benchmark |
| Renderer/modality recommendation | `gemini-3.8-flash` | LOW/MEDIUM | Candidate renderer, rationale, alternatives, risks | Decision is bounded by deterministic capability registry |
| Script/storyboard generation | `gemini-3.8-flash` | MEDIUM | Scene/script JSON | Grounded in approved lesson plan and source claims |
| Independent deep evaluator candidate | `gemini-4-carbon` (Gemini Developer API; conditional) | HIGH | Separate evaluator report | Explicit current model ID after Argon automatic routing change; project entitlement and credential compatibility must be verified |
| TTS narration | `gemini-3.8-flash-lite-tts` | TTS-specific | Audio bytes | Existing Voice Studio model and Charon voice |

Optional low-cost model `gemini-3.5-flash-lite` is an available Gemini model (Google lifecycle table: released 2026-07-21; retirement 2027-07-21 or later) and may be benchmarked for simple extraction, tagging or normalization. It is not a default until project access, quality, lifecycle, and cost tests pass. Do not add models merely to make the architecture look sophisticated.

### 2.2 Why not force one model for every job?

Material refinement, lesson-content selection, script generation, renderer selection and rendered-output evaluation have different error costs:
- **Source refinement:** a fabricated definition, incorrect fact, invalid procedure or wrong answer can corrupt canonical academic material. It needs source citations, high scrutiny and human approval.
- **Lesson-content selection:** the model should select and arrange only already-approved content to meet the session objective, age level and practice design. It should not rewrite academic truth.
- **Renderer selection:** the model proposes a suitable modality; it must not decide by aesthetic preference alone or bypass device/accessibility constraints.
- **Post-render evaluation:** it inspects actual video/HTML output, not just the prompt or source JSON.

The base model can initially be shared to simplify credentials and operations. Task-specific prompts, schemas, effort levels, datasets, evaluators and PASS gates must remain separate. Model routing can change only after head-to-head task benchmarks and a recorded decision.

**Official lifecycle correction (2026-12-16):** the independent audit report incorrectly described `gemini-4-argon` as deprecated and `gemini-3.5-flash-lite` as unverified. Google's current [model lifecycle table](https://docs.cloud.google.com/gemini/platform/models/model-versions) lists Argon with retirement 2027-10-13 or later and Flash-Lite with retirement 2027-07-21 or later. The [supported-model matrix](https://firebase.google.com/docs/ai-logic/models) identifies model availability by API surface. These entries remain conditional candidates only; actual CADAS project entitlement, API endpoint, credentials, billing, and benchmark must be tested. For the Gemini Developer API, Argon automatic routing to Carbon from 2026-12-15 must be reflected in new run manifests; Vertex/Google Cloud lifecycle listings are a distinct API surface. The Gemini 3.8 TTS workflow must pin the documented `v1beta` speech-generation API route and verify the Voice Studio request/response contract against [official speech-generation documentation](https://ai.google.dev/gemini-api/docs/speech-generation).

### 2.3 Model lifecycle controls

- Pin model IDs and API surface per environment; record provider, model ID, model version/endpoint, thinking level, SDK version, prompt version/hash, schema version, token usage and request ID.
- Maintain a model lifecycle register with GA/preview status, announced retirement date, replacement, migration test and rollback.
- Never switch production models automatically because a newer model appears.
- Before migration, run the full task-specific benchmark corpus against old and candidate models and compare correctness, unsupported claims, schema validity, latency, cost and regression failures.
- Re-check the official model list and pricing before each model upgrade and at least monthly.

## 3. Vercel credentials — observed state and recommended bridge

### 3.1 Read-only Vercel inspection on 2026-12-14

The Vercel team has both projects:
- `cadas-voice-studio`
- `cadas-video-production`

Observed project-scoped environment state:
- Voice Studio has 35 numbered variables `GOOGLE_API_KEY_1` through `GOOGLE_API_KEY_35`, plus TTS configuration such as `GEMINI_TTS_MODEL`, `GEMINI_TTS_VOICE` and `TTS_PROVIDER`.
- Voice Studio's repository configuration accepts numbered `GOOGLE_API_KEY_1..152` or the fallback `GEMINI_API_KEYS_JSON`; its current default TTS model is `gemini-3.8-flash-lite-tts` and default voice is `Charon`.
- Video Production currently has no project-scoped environment variables in the Vercel listing.
- 32 of the 35 numbered Voice Studio key variables were flagged by Vercel with `readable-secret` security issues. Their visibility/type should be remediated; do not assume the `encrypted/config` type is equivalent to a `sensitive/secret` variable.
- This was a metadata-only inspection. No secret value was decrypted, copied, printed, changed or tested. The validity, ownership, API restriction and quota project of each key are therefore not established.
- Project-scoped environment variables do not automatically become available to another Vercel project. Team-level Shared Environment Variables can be linked to selected projects; a project-level variable overrides a shared variable with the same key.

### 3.2 Recommended safe configuration

Preferred first pilot:
1. Select **one** owner-authorized, known-valid Gemini Developer API key from the existing Voice Studio configuration, or create one dedicated key for CADAS Video Production in the approved Google project.
2. Confirm that the key is restricted to the Gemini API (`generativelanguage.googleapis.com`), has the correct billing/usage owner, and is not being used to evade a quota or rate limit.
3. In Vercel Team Settings → Environment Variables, create a sensitive Shared Environment Variable named `GEMINI_API_KEY`, linked only to `cadas-video-production` (and to Voice Studio only if there is a justified need). Alternatively create a sensitive project-scoped `GEMINI_API_KEY` in the Video Production project. The app must read it only server-side.
4. Configure Preview and Production separately; add Development only if local `vercel dev` is intentionally used. Redeploy after changing environment variables.
5. Use the server-side `x-goog-api-key` header or official SDK credential option; never put the key in a browser bundle, URL, student HTML, Git, logs or AI prompt.
6. Run a minimal authenticated model smoke test in Preview, record model ID/request ID/usage/status without recording the key, then promote the same controlled configuration to Production only after approval.
7. On 429/quota errors, obey retry/backoff and stop behavior. Do not automatically rotate among keys or Google projects to bypass quotas. The existing Voice Studio code returns 429 and explicitly stops rather than switching projects.

Do **not** copy all 35 keys into Video Production as a pool. A single authorized key is enough for the initial pilot and keeps usage, billing and security traceable. A new API key in the same Google Cloud project does not create a new quota entitlement.

### 3.3 Security remediation

- Audit all 35 Voice Studio key variables for actual usage, owner, Google project, API restriction, environment target and last-used evidence.
- Migrate any key value currently stored as readable/config visibility to Vercel Sensitive/Secret type where supported.
- Rotate a key if exposure or unauthorized access is confirmed; do not rotate blindly before checking consumers and cutover.
- Remove unused/temporary credentials after verifying no active service depends on them.
- Keep `CADAS_AUTOMATION_TOKEN`, Studio passwords and Gemini API keys as separate secrets with separate scopes.
- No credential transfer or Vercel mutation is part of this research record.

## 4. Where the AI API system and prompts belong

### 4.1 Runtime architecture

The AI system belongs in the CADAS Video Production backend/control plane and durable worker—not in browser/student HTML and not inside Voice Studio's TTS endpoint.

Proposed implementation boundaries (confirm exact paths against the current tree before coding):
- `src/server/ai/`: Gemini client/gateway, credential resolver, model registry, task registry, request validation, structured-output parsing, safety/policy checks and audit metadata.
- `worker/ai/`: durable job handlers for source audit/refinement, lesson planning, renderer selection and post-render evaluation; retry/backoff and idempotency.
- `prompts/ai/<task>/<version>.md`: canonical version-controlled system/task prompts, task input/output contracts, examples and change notes. Do not maintain duplicate prompts in source code, environment variables and external documents.
- `src/domain/ai/` (or the existing domain schema location after inspection): Zod/JSON schemas, finding codes, model-run manifests, prompt references and evaluation result contracts.
- `production/chapters/<subject>/<program>/<chapter>/qa/`: per-chapter reports, source evidence, reviewer decisions and benchmark results; keep actual outputs in their existing chapter output folders.

The API creates an authenticated job and pins inputs/model/prompt/schema versions. Workers call Gemini server-side, validate structured output, persist request metadata and artifacts, and emit a reviewable result. The renderer consumes validated declarative plans only. Use durable jobs for long-running work; do not rely on one short serverless request or an open browser tab.

### 4.2 Prompt registry

Every AI task has its own versioned prompt contract:
- `source-audit`: audit a source claim against pinned authoritative evidence; return severity, evidence, rationale and uncertainty.
- `source-refinement`: propose minimal patch/diff; preserve approved content unless supported by evidence; no direct file writes.
- `learning-design`: produce session/lesson structure from approved source claims and curriculum adapter.
- `html-content-selection`: select content, examples, response type, hints, feedback and practice from approved lesson content; emit a lesson AST, not HTML/JavaScript.
- `renderer-selection`: recommend renderer/modality per scene, compare simpler alternatives and declare fallback/accessibility/performance risks.
- `script-storyboard`: produce narration and scene plan from approved lesson AST and scene schema.
- `video-html-audit`: inspect actual rendered output and compare it with approved source/scene/lesson manifests.

Prompt files must specify role, task objective, allowed sources, forbidden behavior, input schema, output schema, evidence requirements, uncertainty/abstention behavior, examples and failure conditions. Each run records prompt ID, semver/version, content hash, model ID, parameters and schema version. A prompt edit is a behavior change: it triggers the task's regression suite before production use.

### 4.3 Learning Creative Director and AI Work Orchestrator

CADAS should separate pedagogical/creative direction from job execution:
- **AI Work Orchestrator:** owns durable job state, queues, dependencies, idempotency, retries/resume, model routing, usage/cost metadata, timeouts and immutable run evidence. It does not make academic approval decisions.
- **Learning Creative Director:** turns an approved learning brief into a learning-design plan: objective/prerequisite map, explanation strategy, worked-example sequence, misconception plan, story/world/character role, visual identity, storyboard, narration direction, pause/checkpoint moments, guided and independent practice, transfer and assessment. It checks that every creative choice serves the learning objective and remains faithful to raw materials and thematic concept.
- **Academic authority boundary:** the Learning Creative Director may propose revisions and structured diffs, but cannot silently rewrite canonical raw materials, thematic concept, answer keys or approved learning scope. Approved sections remain pinned; a request to revise one scene must not regenerate or overwrite unrelated approved sections.
- **Production engine:** trusted deterministic adapters/renderers execute approved structured plans: CADAS Voice Studio/Charon TTS, Canva or deterministic SVG/HTML, FFmpeg, integrated HTML player and post-render QA. AI returns validated data, never executable JavaScript or arbitrary shell commands.

### 4.4 Multi-Model Gateway and session Project Manifest

- Route tasks through one model/capability registry rather than hard-coding provider calls in each agent. Each adapter declares task capability, accepted input/output, API surface, model ID, credentials, region, quota, cost, latency, safety limits and fallback eligibility.
- Keep reasoning, image generation, video generation, visual inspection and TTS as distinct capabilities. A text-reasoning model is not automatically an image/video model; a shared API key does not prove entitlement to every model.
- Gemini image/video candidates and Veo are optional capabilities, not production dependencies. Benchmark each against deterministic 2D/HTML/SVG/Canva alternatives. Veo is not the default for mathematics: use it only when motion materially improves understanding and the output passes mathematical frame-level QA.
- A session Project Manifest links exact raw-material/theme/reference hashes, approved learning brief, lesson plan, storyboard, scene IDs, image/diagram assets, narration/TTS text, audio, video, captions, HTML, QA reports and publication/binding records. It is the session provenance index, not a second academic source of truth. Every artifact stores its own hash, generator/model/prompt version and review status.
- A changed source claim invalidates only its dependent artifacts through an explicit dependency graph; unchanged approved assets may be reused only when their source dependencies and hashes remain valid.

## 5. Separate refinement and backtest suites

These are distinct tasks and must not be collapsed into one generic "AI quality score".

| Backtest suite | What it tests | Required evidence / hard failures |
|---|---|---|
| A. Source & curriculum audit | Official-source traceability, correct claims, grade/program scope, omissions, misconceptions, examples, keys, rubric, sequencing | Exact source/page/claim refs; no fabricated citations; unresolved P0/P1/P2 blocks |
| B. Source-refinement regression | Whether proposed edits actually fix findings without introducing new errors or changing approved scope | Before/after diff; deterministic validators; independent evaluator; human approval; regression on affected chapters |
| C. Learning-design / HTML-content selection | Objective coverage, age/level fit, correct progression, lesson time, video/HTML coherence, worked examples, practice mix, checkpoints, hint/feedback quality | Gold lesson-plan fixtures; schema validation; coverage and omission tests; human instructional review |
| D. Renderer/toolchain selection | Whether selected 2D/3D/HTML/SVG/Canvas/Three.js/Canva/FFmpeg path is justified and safe | Pairwise alternatives; device/accessibility/performance budget; overuse-of-3D negative fixtures; fallback tests |
| E. Prompt/model regression | Effects of prompt, model, SDK, parameter or schema changes | Version-pinned corpus; old-vs-new comparisons; threshold and critical-error reports |
| F. Rendered video/HTML acceptance | Actual frames/audio/captions, actual browser DOM/interaction, video mapping/playback, accessibility and answer leakage | Rendered MP4 inspection; browser E2E; actual YouTube playability/session-binding evidence; human review |

Use deterministic validators wherever a truth condition is computable. Use an LLM evaluator for semantic criteria, not as the only judge. Use independent evaluator model/config and qualified human reviewers for high-impact academic claims. AI cannot approve its own source changes or release.

Refinement loop:
1. audit and collect evidence;
2. classify findings and severity;
3. generate minimal proposed patch;
4. run deterministic validators and a separate evaluator;
5. route source/academic changes to human approval;
6. apply approved revision as a new version;
7. invalidate affected downstream outputs and approvals;
8. regenerate only impacted descendants;
9. rerun the relevant source, learning-design, prompt, renderer and rendered-output backtests;
10. stop after three unsuccessful automated cycles on the same defect and escalate to a human.

### 5.1 Mandatory layered academic audit protocol — G04 pilot

Every source candidate must pass two distinct audit/backtest cycles. Cycle 1 is a source-grounded author audit; cycle 2 is an adversarial evaluation by a different pinned model that independently rechecks the source, examples, questions, keys, hints, feedback, progression and learner-facing presentation. Each cycle runs the deterministic subject suites before its model review and records exact input hashes, model ID, prompt hash, request ID, usage, findings and backtest output.

If findings are corrected, the closure audit must run against the new source hashes and rerun all affected deterministic/browser/media backtests. This is the third targeted cycle; the system must never reuse an earlier report as closure evidence. P0/P1/P2 findings remaining after the third cycle keep the package HOLD and escalate to qualified human review. AI may propose diffs but cannot apply canonical academic changes or approve its own findings.

**G04 implementation status in the current PR branch (2026-12-16):**
- The pilot runner invokes gemini-3.8-flash for cycle 1 and a distinct gemini-4-carbon model ID for cycle 2; both use the same Gemini Developer API credential/provider path. This is distinct-model adversarial review, not a separate-provider external audit.
- Before each cycle, the runner executes arithmetic, session-map and delivery-map backtests; M01 also runs narration and HTML-preview backtests. Any deterministic failure blocks the AI call.
- The machine-readable report pins source hashes and records both model cycles plus whether a third closure cycle is required. A hash-gated `--closure` mode requires the matching v2 parent report, a pending third cycle and changed source hashes; it reruns deterministic backtests and a targeted evaluator, then writes a separate closure report with parent lineage.
- The manual GitHub Actions workflow supports `full` and `closure` modes; closure downloads the exact prior report artifact using its workflow run ID and artifact name. It rejects unchanged sources and mismatched chapter/report lineage.
- Both audit prompts explicitly inspect how mathematics is taught and practiced: raw-material explanation, worked examples, thematic/storyboard pedagogy, exercise design, distractors, keys, hints, feedback, assessment coverage, learner workload and cross-artifact consistency.
- Live evaluator-model access and successful exact-head execution still need to be proven; do not assume gemini-4-carbon is available with the configured credential.
- The formal independent external audit, qualified academic approval and owner approval remain separate mandatory gates. The first author cycle surfaced AUD-001–004 learner-experience blockers; these are being corrected and re-tested on new source hashes. AUD-005 still requires a timed Grade-4 learner trial.

## 6. Official sources for every subject

**Yes: every subject must have an authoritative curriculum source and subject-appropriate evidence.** The Mathematics planning document must not be treated as the source model for other subjects.

Do not put an indiscriminate copy of all official books and websites inside the application. Use:
- a versioned subject/source registry (issuer, title, document ID, jurisdiction, subject, grade/program, publication/effective date, URL, exact page/section, license/permission, retrieval date, file hash and status);
- a chapter-level `references.md` that pins the sources actually used;
- permitted local snapshots/excerpts for reproducibility and retrieval; preserve source URLs and exact citations;
- a subject-specific source policy and curriculum adapter; unknown or conflicting sources remain `UNVERIFIED` or `NEEDS_REVIEW`;
- a refresh process for changed curriculum documents and periodic sources.

Examples of authoritative source classes:
- All subjects: applicable official Capaian Pembelajaran (CP), current curriculum decisions and official subject guidance.
- Bahasa Indonesia: CP and official Badan Bahasa sources such as EYD and KBBI; literary/reading passages also require rights and attribution review.
- Mathematics: CP, official curriculum/session map, approved CADAS methods and validated mathematical references.
- IPA: CP, official science/health/environment standards where relevant, reputable scientific references and textbooks; claims must be age-appropriate and not overstate unsettled science.
- IPS/History/Geography: CP, official statistics and primary records (for example BPS and relevant government/archival sources), with date and geographic context.
- English/other languages: CP plus recognized language references/dictionaries/corpora where relevant; these supplement rather than replace Indonesian curriculum requirements.

The app needs the **source registry and evidence retrieval capability**, not a hard-coded universal library of every document. Only copy/download source files when access, license, privacy and copyright terms permit it. AI must cite the pinned source segment for every material factual claim; it must not invent source references.

## 7. Renderer and modality decision criteria

### 7.1 Default rule

Choose the simplest modality that teaches the target concept correctly. Static HTML/CSS and 2D are the default. 3D is justified only when depth, spatial transformation, rotation, viewpoint, volume, perspective or manipulable 3D relationships are central to the learning objective and a simpler representation is materially less effective.

### 7.2 Decision rubric (100-point proposal)

| Criterion | Weight | Questions |
|---|---:|---|
| Learning-objective fit | 30 | Does the modality make the target concept easier to see, predict, manipulate or explain? |
| Conceptual correctness | 20 | Does motion/geometry preserve real relationships and avoid misleading visual metaphors? |
| Accessibility and fallback | 15 | Are labels, keyboard/touch, screen-reader descriptions, reduced motion and 2D/static fallback available? |
| Device/performance fit | 15 | Will it run on typical student phones/browsers without excessive memory, startup time or GPU demand? |
| Production/reproducibility | 10 | Can source, assets, timing and output be versioned, rendered and tested repeatably? |
| Cost/maintenance | 10 | Is the added provider, code, asset and support cost justified? |

Proposed gate: a renderer recommendation must score at least 75/100 and have no hard-fail in correctness, accessibility, security or device support. A 3D choice must also explain why SVG/Canvas/CSS/2D animation is insufficient. The score is a decision aid, not an academic quality substitute.

### 7.3 Tool selection guide

| Tool | Prefer when | Do not choose when |
|---|---|---|
| HTML/CSS/DOM | Layout, typography, simple transitions, interactive controls, accessible text-first explanations | The scene requires high-volume geometry or true 3D spatial interaction |
| SVG | Precise vector diagrams, graphs, number lines, geometry, labelled illustrations and scalable 2D animation | Heavy particle scenes, complex textures/shading or large dynamic meshes |
| Canvas 2D | Many simple moving shapes, game-like 2D scenes and high-frequency drawing | DOM-level accessibility and individually selectable text labels are required without an overlay layer |
| Three.js WebGL2 | True 3D objects, rotation, camera changes, depth, spatial manipulation and interactive models | A static diagram or simple 2D animation teaches the same concept more clearly |
| Three.js WebGPURenderer | Advanced 3D rendering where supported and measured benefits justify it; documented WebGL2 fallback is available | Device/browser support or performance cannot be verified |
| Canva | Editable authored scenes/decks where page mapping, export fidelity and workflow speed are beneficial | It constrains an interaction or scene better implemented directly in HTML/SVG/3D |
| FFmpeg | Deterministic composition, encoding, muxing and final video QA | It is treated as a student-interaction runtime; it is a media pipeline tool |

Three.js `WebGLRenderer` uses WebGL 2. `WebGPURenderer` can fall back to WebGL 2 in supported configurations. Three.js `SVGRenderer` supports crisp scalable and accessible SVG output but has no advanced shading, textures or shadows. These are capability facts, not an automatic recommendation for any particular lesson.

### 7.4 Mandatory selection record

Every scene-level decision records: learning objective and concept; proposed modality; chosen renderer/provider; simpler alternatives considered; why they were rejected; device profile; accessibility/reduced-motion behavior; performance budget; fallback; expected visual assertions; source/asset provenance; renderer version; AI model/prompt version; reviewer decision.

## 8. Research sources

### Gemini models, API and evaluation
- [Gemini Developer API — model catalogue](https://ai.google.dev/gemini-api/docs/models)
- [Gemini Developer API — getting started and Interactions API](https://ai.google.dev/gemini-api/docs/get-started)
- [Gemini Developer API — structured output and function calling](https://ai.google.dev/gemini-api/docs/get-started)
- [Gemini Developer API — pricing](https://ai.google.dev/gemini-api/docs/pricing)
- [Gemini 3.8 Flash model guide](https://docs.cloud.google.com/gemini/platform/models/gemini/3-8-flash)
- [Gemini 4 Argon model guide](https://docs.cloud.google.com/gemini/platform/models/gemini/4-argon)
- [Gemini Gen AI evaluation service](https://docs.cloud.google.com/gemini/platform/models/evaluation)
- [Google API key security best practices](https://docs.cloud.google.com/docs/authentication/api-keys-best-practices)

### Vercel environment variables
- [Vercel environment variables](https://vercel.com/docs/environment-variables)
- [Vercel Shared Environment Variables](https://vercel.com/docs/environment-variables/shared-environment-variables)
- [Vercel environment variable management and redeploy behavior](https://vercel.com/docs/environment-variables/managing-environment-variables)

### Renderer capabilities
- [Three.js WebGLRenderer](https://threejs.org/docs/pages/WebGLRenderer)
- [Three.js WebGPURenderer and WebGL2 fallback](https://threejs.org/manual/pages/webgpurenderer)
- [Three.js SVGRenderer capabilities and limitations](https://threejs.org/docs/pages/SVGRenderer.html)
- [MDN: Three.js and browser 3D rendering overview](https://developer.mozilla.org/en-US/docs/Games/Techniques/3D_on_the_web/Building_up_a_basic_demo_with_Three.js)

### Indonesian official education sources
- [Kemendikdasmen: CP 2026 clarification and KepKa BKPDM No. 020/2026](https://www.kemendikdasmen.go.id/siaran-pers/15636-capaian-pembelajaran-baru-telah-terbit-yang-berubah-hanya-mata-pelajaran-agama-dan-budi-pekerti) — states the 2026 amendment is limited to Agama dan Budi Pekerti; other subjects continue to refer to KepKa BSKAP No. 046/H/KR/2025.
- [Official CP 2025 decree PDF, KepKa BSKAP No. 046/H/KR/2025](https://bpmpbabel.kemendikdasmen.go.id/PPID/wp-content/uploads/2025/07/KepKaBSKAP-046_2025-ttg-CP.pdf)
- [SIBI — official textbooks from Kemendikdasmen](https://buku.kemendikdasmen.go.id/panduan/guru)
- [EYD V — official Badan Bahasa spelling guidance](https://ejaan.kemendikdasmen.go.id/)
- [KBBI VI Daring — official Badan Bahasa dictionary](https://kbbi.kemendikdasmen.go.id/Beranda/Index)

## 9. Decisions still requiring owner approval

- Approve `gemini-3.8-flash` as the initial general-purpose CADAS AI model.
- Approve `gemini-3.8-flash-lite-tts` + Charon as the current Voice Studio TTS baseline (already reflected in Voice Studio source configuration; no TTS deployment change is proposed here).
- Approve the independent evaluator direction and authorize a bounded `gemini-4-carbon` access/benchmark check or an independent external model alternative.
- Approve one-key credential bridge for Video Production, with sensitive Vercel storage and no quota-circumvention key rotation.
- Approve the subject-specific official source registry and the principle of pinned source metadata/allowed snapshots rather than indiscriminate full-document embedding.
- Approve 2D-by-default and the renderer-selection rubric as the production policy baseline.

Until approved, these are proposed decisions and production AI jobs remain gated. No Vercel secret, API key, deployment, model call, source document or application code was changed as part of this research.
