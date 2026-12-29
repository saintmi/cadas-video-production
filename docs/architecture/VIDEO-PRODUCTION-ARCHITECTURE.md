# CADAS Video — Arsitektur Teknis

## 1. Prinsip arsitektur

Gunakan modular monolith untuk control plane dan worker terpisah untuk pekerjaan media yang berat. Ini menjaga kompleksitas awal tetap terkendali sekaligus memisahkan rendering dari request web.

### Logical components

1. **Web application** — project dashboard, asset studio, validator findings, preview player, render queue, audit/approval.
2. **API/control plane** — autentikasi, RBAC, project/asset/version lifecycle, job submission, status APIs.
3. **Validation engine** — rule-based deterministic checks, pluggable semantic validators, evidence records.
4. **Integration adapters** — Canva adapter dan CADAS Audio adapter. Semua provider-specific behavior berada di adapter.
5. **Queue** — durable jobs dengan idempotency, lease, heartbeat, retry/backoff, dead-letter state.
6. **Media worker** — export fetch, media normalization, FFmpeg renderer, preview renderer, post-render probes.
7. **Storage** — immutable source snapshots, audio, design exports, previews, MP4, subtitles, posters, audit evidence.
8. **Database** — relational source of truth for metadata, versions, approvals, job state, and audit.
9. **Observability** — structured logs, metrics, correlation IDs, event history.

## 2. Deployment boundary

- Web/API dapat berada di platform web/serverless selama request tetap singkat.
- FFmpeg render dan full-file audit berjalan pada container/worker yang sesuai, bukan di serverless request berdurasi pendek.
- Worker mengakses queue/database/storage melalui credentials least-privilege.
- ChatGPT invokes supported APIs/connectors; it must not be the only process runner.
- CADAS Video is independent of CADAS main app availability, except during downstream release synchronization.

## 3. Source-of-truth model

CADAS Video owns project, scene, asset references, validation evidence, render jobs, and approvals. Canva owns editable design documents. CADAS Audio owns its audio generation service. The immutable exports/audio bytes used in a particular production version are copied or referenced by immutable object version and checksum in CADAS Video.

Every render manifest is frozen and identifies:
- project/video/version IDs;
- source package hash;
- script and scene manifest hashes;
- exact Canva export object hashes and page mappings;
- exact audio object hashes and voice/model metadata;
- subtitles and checkpoint manifest hashes;
- renderer image/version, FFmpeg version, fonts, and output profile;
- validation run IDs and policy version.

## 4. Suggested lifecycle state machine

`DRAFT`, `READY_FOR_VALIDATION`, `VALIDATING`, `VALIDATION_FAILED`, `PREVIEW_QUEUED`, `PREVIEW_RENDERING`, `PREVIEW_READY`, `PREVIEW_REJECTED`, `READY_FOR_FULL_RENDER`, `RENDER_QUEUED`, `RENDERING`, `RENDERED`, `POST_AUDITING`, `POST_AUDIT_FAILED`, `AWAITING_APPROVAL`, `APPROVED`, `RELEASED`, `CANCELLED`.

Transitions occur through domain services, not direct UI mutation. Each transition records actor, timestamp, reason, prior state, new state, and source hash.

## 5. Asset integrity and invalidation

Use content-addressed or immutable object storage. New versions are appended. The source manifest hash is the canonical fingerprint. Any change to a content-bearing input or production configuration creates a new manifest version and invalidates:
- validation runs relying on prior content;
- preview approval tied to prior content;
- full-render approval;
- post-render approval for an artifact whose source no longer matches.

Approval records must bind to exact content hash, not just project/video ID.

## 6. Integration contracts

### Canva
Adapter functions should cover:
- connection/status verification;
- lookup/read design metadata and pages;
- export/download pages or design in production-ready format;
- capture exact export version, dimensions, page count, and checksum.

Do not treat transient thumbnails as render source. If provider export is unavailable, support an explicit uploaded export package; record it as manually supplied, with origin and checksum.

### CADAS Audio
Adapter functions should cover:
- provider health and authenticated connection;
- create speech from exact script revision;
- query generation status;
- retrieve WAV/audio artifact;
- verify format, sample rate, channels, duration, checksum;
- retain provider/model/voice configuration.

For the existing pilot, default voice is Gemini Charon. Never claim E2E until a real authenticated generation and artifact retrieval is verified.

## 7. Validator framework

Each validator returns:
```ts
type Finding = {
  code: string;
  severity: "P0" | "P1" | "P2" | "P3";
  message: string;
  evidence?: Record<string, unknown>;
  location?: { sceneId?: string; page?: number; timeMs?: number };
  confidence?: number;
  requiresHumanReview?: boolean;
};

type ValidationReport = {
  validator: string;
  validatorVersion: string;
  inputManifestHash: string;
  status: "PASS" | "FAIL" | "REVIEW";
  findings: Finding[];
  createdAt: string;
};
```

Validators must be deterministic where possible. AI-based semantic checks are advisory evidence unless independently grounded and sufficiently certain. P0–P2 always block. P3 requires reviewer disposition.

## 8. Queue and worker

Job payload contains only identifiers and immutable manifest hash, never mutable full content copied without versioning. Worker obtains a lease, validates manifest, executes, heartbeat-updates progress, stores outputs, and records terminal state. A retry must be safe. Reconciliation detects stale leases and orphaned artifacts. Concurrency is bounded per deployment.

## 9. Security

- server-side secrets only;
- no provider tokens in browser logs, client bundles, or source control;
- least-privilege service tokens;
- signed short-lived artifact download URLs;
- role checks on every mutation;
- audit event for validation override, approval, release, and integration changes;
- size/type limits on uploaded assets;
- validate remote URLs and restrict SSRF;
- verify MIME/magic bytes rather than trusting filenames;
- sanitize text passed to FFmpeg filter graphs and avoid shell interpolation;
- isolate media processing from API process.

## 10. Initial implementation choice

The repository is initially empty. Start with a minimal TypeScript modular application, deterministic domain validation package, manifest schema, fixture tests, and a simple web dashboard. Choose deployment/runtime specifics after checking existing organizational platform constraints; do not introduce production cloud resources or databases without explicit authorization.


## 11. Renderer adoption — HyperFrames primary, Chalkboard specialist

### 11.1 Decision

- **HyperFrames is the primary final-video composition and rendering engine.** It owns the final timeline/composition: Canva exports, animated overlays, captions, CADAS Voice Studio audio, transitions, branding, and MP4 output.
- **Chalkboard is an optional mathematics-scene authoring/rendering specialist**, not the final master compositor and not a mandatory dependency for every video. It may produce a mathematical animation segment or scene package that is subsequently assembled by HyperFrames.
- **Existing CADAS FFmpeg worker remains supported** for the current still-image + narration jobs, media normalization, encoding/probing, and post-render audit. Do not replace a working queue/worker until the new path passes parity tests.
- Manim remains available for deterministic mathematics scenes and as the rendering technology underlying Chalkboard. Avoid a second independent Manim design system unless a specific gap is proven.

HyperFrames repository: https://github.com/heygen-com/hyperframes (Apache-2.0). It provides CLI, Studio, composition/runtime packages, deterministic HTML/CSS/JS-to-MP4 rendering, reusable catalog blocks, and FFmpeg-based production. The isolated candidate worker currently pins CLI 0.10.46 and GSAP 3.14.2; do not float to latest in production.

Chalkboard repository: https://github.com/nicglazkov/Chalkboard (MIT). It provides a self-hosted Manim explainer pipeline, scene design system, templates, script/fact-check/layout/visual-QA stages, and checkpointed jobs. Its documented default authoring/review pipeline is coupled to Anthropic Claude and its own narrator choices. Therefore it is **not provider-neutral or Charon-ready by default**. Do not enable it as a production dependency until provider, cost, narrator, and timing compatibility are proven.

### 11.2 Canva is the asset-authoring layer

Canva remains the editable visual-authoring workspace. CADAS stores immutable exports, not Canva's transient thumbnails or editable source as the render input.

Canva workflow:
1. Create/maintain the CADAS visual identity kit and reusable character/environment/prop/diagram assets in Canva.
2. Export approved pages/elements in suitable formats (SVG where vector fidelity is required; transparent PNG for raster overlays; MP4 only for intentionally pre-rendered motion). Record design ID, page ID, export format, dimensions, export timestamp/version, and SHA-256.
3. Import exports into CADAS private object storage as immutable, content-addressed assets. The existing Canva metadata/thumbnail snapshot is evidence only and is not a production export.
4. Reference those immutable asset IDs from the scene manifest. Do not make runtime rendering depend on a live Canva URL, expiring thumbnail, or interactive Canva session.
5. Use Canva for thumbnails, title cards, character sheets, backgrounds, props, and scene illustration. Use HyperFrames for timing, movement, transitions, audio, captions, and final assembly. Use Chalkboard/Manim for mathematical transformations where exact equation layout and motion are required.

Do not flatten a whole Canva slide deck into a video by default. Preserve editable source in Canva and export the component assets needed by each scene; import whole-page exports only for deliberately static/background scenes.

### 11.3 Scene routing and master timeline

The canonical production manifest remains engine-neutral. Each scene declares:
- stable scene ID and pedagogical purpose;
- scene type: math_visual, character_story, diagram, title_card, static_slide, or mixed;
- source asset IDs and their immutable SHA-256 values;
- narration/audio asset IDs, exact duration, and optional word/phrase cue timings;
- start/end time, transition, captions, safe area, and aspect ratio;
- preferred renderer and renderer version, with a deterministic fallback policy.

Routing:
- math_visual → Chalkboard/Manim specialist only when its runtime/provider/timing preflight passes; otherwise use the CADAS deterministic Manim or HyperFrames math template.
- character_story, diagram, title_card, mixed → HyperFrames.
- static_slide → HyperFrames for the standard master timeline; existing FFmpeg worker remains available for compatible legacy jobs.
- All rendered scene segments are assembled on one HyperFrames master timeline where supported. If an external scene is delivered as MP4, verify its codec, frame rate, dimensions, duration, audio policy, and checksum before importing.

### 11.4 Audio ownership and synchronization

CADAS Voice Studio / Charon remains the canonical narration source. Do not silently replace it with Chalkboard's built-in Kokoro/ElevenLabs/OpenAI narrator.

- Generate narration from the frozen script revision; retain exact audio hash and measured WAV duration.
- Prefer phrase/word timing supplied by the audio service. If unavailable, use a tested forced-alignment stage; do not infer exact cue positions from character count for final render.
- Export scene cue timing as a renderer-neutral sidecar. HyperFrames uses it for the master composition. Chalkboard's native narration-synchronized pipeline may be used only for controlled comparisons until external Charon timing can be injected and verified.
- Audio duration is authoritative. No scene may stretch, truncate, or speed-adjust narration merely to fit a planned duration without an explicit approved policy.
- Final audio mix, loudness, clipping, silence, subtitle timing, and video/audio duration are checked by CADAS post-render QA.

### 11.5 Plug-and-play target and release gates

"80% plug-and-play" means at least 80% of the recurring scene patterns can be produced from approved templates and versioned asset packs by selecting a scene type and supplying structured content—not that 80% of academic content can be generated without review.

Initial template coverage:
- math explanation / worked example / step reveal;
- character dialogue / story setup;
- diagram / comparison / process;
- title / section transition / recap;
- practice prompt / checkpoint / worked-solution reveal;
- closing summary / call to action.

Before production activation:
1. Pin HyperFrames version and container/toolchain; build a reproducible worker image.
2. Add renderer adapters behind the existing durable render queue; no new public queue or direct browser-to-render path.
3. Build one G04-M01 pilot using the exact same frozen script and Charon audio across the legacy FFmpeg path, HyperFrames, and (where compatible) Chalkboard.
4. Test at least 10 representative scenes across the template classes; compare visual consistency, typography, math correctness, cue drift, render time, failure/retry behavior, output size, and manual interventions.
5. Run full media audit and human visual inspection on representative frames. A successful MP4/CI run alone is insufficient.
6. Keep candidate status and existing academic/privacy gates unchanged. Renderer success does not approve academic content or release a learning package.

No production queue activation, production credential changes, persistent DB migration, deployment, or paid provider execution is authorized by this architecture decision alone.


### 11.6 Initial adapter implementation status

A pure TypeScript HyperFrames composition builder now exists at src/integrations/hyperframes.ts with focused Vitest coverage. It emits a declarative root composition, local image/video/audio clips, caption overlays, and an asset manifest; it validates stable IDs, SHA-256 values, timing bounds, asset kinds, and safe relative asset paths, and escapes title/caption text. This is a composition-generation primitive only. It does not yet download Canva exports, write a complete project directory, invoke the HyperFrames CLI, run in the durable render worker, upload artifacts, or prove a real MP4 render. Those remain explicit acceptance gates.


### 11.7 Candidate worker integration implementation (2026-12-17)

- The scene builder now emits the actual HyperFrames contract: timed media/caption clips, local GSAP bundle, paused seekable root timeline, explicit frame rate and finite composition duration. Audio clips use measured WAV duration instead of blindly inheriting the visual scene duration.
- Added an isolated HyperFrames render runner. It copies only checksum-verified local assets into a per-job project directory, runs `hyperframes check`, renders with one worker, enforces a timeout/cancellation signal, and leaves the output inside the job work root.
- Added `worker/Dockerfile.hyperframes`, pinned to HyperFrames CLI 0.10.46 / GSAP 3.14.2, and a real synthetic MP4 container smoke test. The existing FFmpeg image and default engine remain unchanged.
- The durable queue consumer can select `CADAS_RENDER_ENGINE=hyperframes` for candidate execution; default remains `ffmpeg`. Both paths still pass through the same manifest hash, lease, artifact storage, and CADAS post-render audit gates.
- This code is not production activation. The candidate image still needs CI build/render evidence, and no production worker environment has been changed.



## 12. Deterministic math renderer — Remotion evaluation and CADAS adoption boundary (2026-12-19)

### Decision
Remotion is approved as a **candidate renderer for deterministic, data-driven mathematics scenes**, subject to a bounded M05 parity pilot. It does **not** replace HyperFrames as the master compositor, the existing durable render queue, the FFmpeg legacy path, CADAS Voice Studio/Charon, or the current approval/state machine at this stage.

The system keeps one renderer-neutral scene manifest and a renderer adapter boundary:
- Remotion candidate: reusable React compositions for exact text, numbers, equations, fraction strips/grids, step reveals, and frame-indexed cue events.
- HyperFrames: current primary master timeline/compositor for character/story, Canva exports, mixed scenes, audio, captions, transitions, branding, and final assembly.
- Chalkboard/Manim: optional specialist for mathematical motion where its output demonstrates a concrete advantage and passes timing/provider parity.
- FFmpeg: existing legacy renderer, media normalization, probe, and post-render audit path.

No second queue, new database, standalone production application, or new deployment is introduced. A Remotion adapter must plug into the existing immutable manifest → validation → durable render job → private artifacts → post-render audit lifecycle.

### Why evaluate Remotion
Remotion documents React-based compositions, parameterized rendering through props and schema validation, data-driven duration/metadata, frame-accurate video, audio control, agent skills, and local/server-side rendering. This is a strong match for repeatable instructional visuals where mathematical values are explicit data rather than painted into generated imagery.

Official references:
- https://www.remotion.dev/docs/agents/skills
- https://www.remotion.dev/docs/parameterized-rendering
- https://www.remotion.dev/docs/video-and-audio
- https://www.remotion.dev/docs/compare-ssr

Install official agent guidance with `npx remotion skills add` in the isolated candidate project (or `npx skills add remotion-dev/skills` when Remotion is not yet installed). Do not treat third-party skills as authoritative over official Remotion documentation or CADAS contracts.

### Reliability and correctness boundaries
Programmatic rendering removes diffusion-frame instability from authored text and numeric geometry, but it does not prove academic correctness. CADAS must enforce:
1. Typed/Zod schemas for video script, numeric operands, labels, units, fraction numerator/denominator, visual-partition counts, cue IDs, fps and timing.
2. Academic assertions derived from the chapter raw-materials source: e.g. M05 1/2 = 2/4 = 4/8, same whole and equal partitions; never emit unlike-denominator algorithms, cross multiplication, or restricted teacher-only examples into student output.
3. Deterministic SVG/React diagrams with explicit partition and shaded-cell counts; labels are rendered as text from the same canonical data.
4. Render-neutral cue manifest generated from measured audio/forced alignment, not guessed from script character counts.
5. Pre-render validation, renderer project check, still-frame snapshots at cue boundaries, text/geometry assertions, output probe, audio-duration/caption sync checks, and independent academic review.
6. Provenance binding every preview/approval to source hash, manifest hash, renderer package/container digest, font hashes, audio hash, and output hash. Any material change invalidates prior approval.

A screenshot baseline is a regression detector, not mathematical proof. Text DOM/React props matching a string manifest is also not enough: assert the generated SVG/scene geometry and rendered pixel bounds for clipping/overlap. Avoid OCR as the primary text correctness test.

### Pilot acceptance gate — G04 M05 only
The first pilot uses existing M05 session IDs and does not add sessions:
- M05-C1-O1: whole and equal partitions, 3/4.
- M05-C1-O2: compare 5/8 and 3/8 on identical strips, with a pause and explanation.
- M05-C1-O3: visual equivalence 1/2 = 2/4 = 4/8, with at least two HTML handoff checkpoints as the existing contract requires.
Do not use the currently unverified Canva deck as the numeric source. Use the pinned raw-materials and delivery map. Keep the existing 2/4 vs 3/6 Q06 as a separate academically reviewed model only if the same-whole/equal-partition conditions are visibly encoded.

The pilot passes only when all are true:
- Source script/data validated against pinned M05 source and student-safe allowlist/denylist.
- Same frozen Charon narration and cue sidecar are used for Remotion and current HyperFrames/FFmpeg comparison where practical.
- Remotion composition renders a preview and full MP4 in the isolated candidate worker.
- At least 10 representative frames/cues are visually inspected, including first/last frame, every checkpoint pause, all fraction labels, and transition boundaries.
- Geometry assertions prove 8 equal partitions and 5 shaded partitions for 5/8; matching equal-length wholes and equal shaded lengths for equivalence.
- Exact displayed strings, cue times, output fps/dimensions/duration, audio codec/sample rate/loudness/clipping, subtitle sync and file integrity pass.
- Worker cancellation, timeout, idempotency, lease heartbeat/retry and output cleanup are proven using the existing queue without impacting the legacy renderer.
- HyperFrames final master composition successfully imports/assembles the Remotion scene segment and all existing post-render audit requirements still pass.
- Comparative report records render time, memory, artifact size, visual review findings, runtime image size, deployment burden and maintenance cost.

Failure of any P0/P1 or inability to reproduce the render keeps Remotion in candidate status. No production activation based on a successful local render alone.

### Licensing and infrastructure gate
Before commercial/automated rollout, determine the legal entity/headcount and licensing eligibility with Remotion. Current official FAQ says Free License is available to individuals, organizations with up to three people, non-profits, or evaluation not yet used commercially; some educational institutions and public-interest bodies need written permission. Company License Automators is listed at $0.01 per successful render with $100/month minimum for organizations that do not qualify for Free License. This is a legal/business check, not an assumed free tier. Source: https://www.remotion.dev/docs/license/faq and https://www.remotion.dev/docs/terms.

Rendering infrastructure is self-hosted. Evaluate the existing container worker first. Lambda/Cloud Run are optional scaling paths, not initial prerequisites. Do not introduce AWS resources or ongoing paid rendering until cost and operational acceptance are approved.

### Rollout rule
- Phase 0: isolated M05 proof-of-concept branch and test fixtures only.
- Phase 1: adapter parity pilot behind the existing renderer interface and same queue.
- Phase 2: promote only the math_visual scene types that pass acceptance; keep HyperFrames master composition unchanged.
- Phase 3: evaluate reuse across M01-M09 only after pilot acceptance and a documented template coverage review.

Canva remains the visual-asset authoring source where useful. Remotion is a code-first renderer for precise motion and numerics; it is not a reason to regenerate Canva illustrations or to abandon Canva's editable source library.


### 11.8 Canva export and G04 pilot source discovery (2026-12-17)

- Direct Canva Connect export is now implemented as a candidate import step: PNG page export job, status polling, immediate download, PNG signature/size checks, SHA-256, and content-addressed private S3 upload. The API export download URLs are temporary and are never stored as canonical asset URIs.
- The connected Canva app tools still expose metadata/thumbnails rather than export bytes; the repository CLI uses Canva REST API credentials. Unattended production should use a Canva service app with the required service scope and access to the target team/design. A static user access token is a short-lived/manual fallback only.
- Live Canva API export and S3 upload have not yet been executed because production credentials are not configured in this candidate environment. No real Canva asset is claimed as imported.
- Canva account inspection found `DAHdPUEymow` (“Bentuk Aljabar”, 9 pages, 1920×1080) is G07-M04 algebra, not the G04-M01 Grade 4 lesson. `DAHdfAIXTks` (“Pabrik Paket Numeria”, 8 pages) covers multiplication/division, also not G04-M01. Neither is accepted as the G04 pilot source.
- G04-M01 currently has a 10-page Canva-ready slide plan and session storyboard/narration, but no matching Canva deck was found. The source traceability issue is also recorded: thematic-concept section 5 names 2.150 for the third video segment while the current O1 narration/slide plan uses 6.570, 1.025 and 8.070. Resolve this discrepancy in the approved source dossier before any academic final render.
- The G04 session plan permits deterministic HTML/SVG rendering when Canva is not available. Therefore the G04 pilot may use CADAS-owned scene templates directly in HyperFrames; Canva remains optional for reusable character/background/prop artwork, not a mandatory bottleneck.


### 11.9 Template-backed scenes and G04 O1 candidate plan (2026-12-17)

The renderer now supports trusted structured scene templates in addition to immutable Canva image/video assets. Seven reusable templates are available: `title_card`, `story`, `place_value`, `decomposition`, `comparison`, `checkpoint`, and `recap`. Text is escaped, payload lengths/shape are bounded, and the templates render through a local GSAP timeline. No model-authored executable JavaScript or arbitrary HTML is accepted.

The production manifest now supports `visualTemplate` per scene. The deterministic validator accepts either an immutable Canva asset or a template, checks required visual terms against template text, rejects mixed source types, and checks checkpoint leakage against template content. The queue consumer routes template scenes only to HyperFrames; the legacy FFmpeg path remains fail-closed for template-only scenes. Audio assets remain SHA-pinned and their measured WAV duration is used on the HyperFrames timeline.

A candidate 11-scene G04-M01 O1 plan has been added at `production/chapters/mathematics/sd/g04-m01/outputs/sessions/M01-C1-O1/hyperframes-scene-plan.json`. It maps the existing 10-page slide plan into reusable templates, splitting the final page into checkpoint and closing scenes. It is marked CANDIDATE_HOLD, contains no real audio, and is not a production manifest. The plan explicitly records the source discrepancy and leaves checkpoint pause/answer-reveal timing open.


### 11.10 Chalkboard compatibility re-check (2026-12-17)

The current upstream Chalkboard README confirms MIT licensing, Python 3.10–3.12, Manim CE 0.21, LaTeX/TeX toolchain, FFmpeg, and a self-hosted web UI/CLI/REST API. Its full authoring graph is Claude-based (current README advertises Claude Opus 5.5) and its documented narrator choices are ElevenLabs, local Kokoro, or OpenAI. The README's quick start requires an Anthropic API key; the Docker image is about 4 GB. The self-hosted web server has no authentication and must not be exposed on a public/untrusted network.

Compatibility decision:
- Do not use the full Chalkboard pipeline as CADAS's authoring/narration orchestrator. It would bypass the CADAS Gemini gateway/provider governance and does not document native Charon injection.
- Keep Chalkboard/Manim as an optional specialist only for difficult equation/graph/geometry scenes. Any scene segment must be rendered in an isolated runner, uploaded as an immutable SHA-pinned video asset, and composed on the HyperFrames master timeline with CADAS narration.
- Do not install the full Chalkboard stack in the default renderer image. Its 4 GB image, TeX dependencies, Claude requirement, separate TTS and unauthenticated web UI are unnecessary for the 80% template path.
- A dedicated Manim/Chalkboard compatibility spike remains optional and must prove external Charon timing, provider/cost isolation, network isolation, and visual reproducibility before any production adapter is built.


### 11.11 HyperFrames sub-composition contract and 1080p evidence (2026-12-17)

- Template scenes are emitted as separate HyperFrames sub-composition files under `compositions/`; the root timeline references them through `data-composition-src`. Each sub-composition has its own `data-composition-id`, dimensions and registered GSAP timeline. This follows the pinned 0.10.46 producer contract and avoids nested DOM structures inside root timeline clips.
- Root composition declares its ID, dimensions and duration. Direct media/caption clips use the clip lifecycle; audio tracks remain separate from the visual clip layer.
- The 1080p CI smoke passed HyperFrames checks (10/10 samples; 8/8 WCAG AA; zero errors/warnings) and CADAS post-render QA (zero findings). BeginFrame capture on software GPU rendered a 4-second, 1080p output in 4.8 seconds. A place-value scene is included in the next smoke iteration.
- Candidate renderer image disables HyperFrames telemetry and disables low-memory capture mode by default; `CADAS_HYPERFRAMES_LOW_MEMORY_MODE=true` remains an explicit fallback if the target host has insufficient memory. Do not expose the renderer's browser/UI endpoints publicly.


### 11.12 Automatic CADAS brand lockup (2026-12-17)

- HyperFrames project input accepts an optional branding object. The queue stages the official repository logo as a registered, SHA-256-pinned image asset; the composition adds a persistent logo and `lescadas.net` footer across the full duration.
- The logo is copied into the isolated renderer image from `assets/branding/cadas-logo.png`; no runtime remote logo fetch or external dependency is required. The project manifest records the branding configuration.
- Automated unit tests cover asset registration, lockup rendering and fail-closed behavior for invalid logos. This is implemented for the HyperFrames candidate path; legacy FFmpeg parity and a branded full-lesson output remain pilot acceptance gates.
