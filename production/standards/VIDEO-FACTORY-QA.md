# CADAS Video Factory — Quality Gates and Backtest Specification

**Status:** Canonical production QA contract. Implementation readiness must be assessed separately.  
**Applies to:** All subjects, grades, lesson videos, and variants.

## 1. Release principle

A successful render is not a successful lesson. Publication requires source, academic, instructional, script/timing, visual, audio, cross-modal, accessibility, technical, and human-review gates. Each gate produces a versioned report bound to the exact immutable manifest/source hash. A gate cannot be marked PASS by an unverified checkbox. Missing required inputs produce BLOCKED, never PASS.

## 2. Required pre-production inputs

Before preflight, the job must identify:
- learning objective, competence IDs, learner level, program, and scope;
- pinned source lesson/material and provenance;
- approved concepts, definitions, examples, solutions, answer keys, and assessment/checkpoint intent;
- narration script segmented by stable scene/cue IDs;
- scene manifest with learning purpose and target duration;
- Canva design/page mapping and immutable asset provenance;
- audio artifact or explicit pending-audio state;
- subtitle/checkpoint mapping;
- renderer and render-profile version.

Each render job pins source document versions/commit, script and storyboard versions, asset versions/checksums, voice/model/provider configuration, expected output duration/resolution/frame rate, and accessibility rules.

Generative tools may propose assets but may not silently overwrite approved facts, answer keys, definitions, or mathematical steps.

## 3. Academic and instructional gate

### Correctness
- Every taught claim maps to a source concept or explicitly approved explanation.
- Formulas and worked examples are internally consistent; recompute arithmetic/answer keys deterministically where possible.
- Variables, units, notation, labels, and definitions remain consistent across scenes.
- No contradictory statements between scenes.
- No answer is revealed before the learner checkpoint.
- Examples match the stated objective, learner level, prerequisites, and scope.
- Narration, captions, equations, diagrams, and labels express the same result.
- Unsupported claims, ambiguous wording, notation collisions, and unverified examples are blocked.

### Source-linked academic evidence manifest
Every scene must reference one or more academic checks. Each check records:
- exact claim being taught;
- source reference/revision;
- claim category (definition, concept, worked example, calculation, notation, checkpoint);
- decision (`pending`, `verified`, `rejected`);
- verification method (deterministic, human, AI-assisted);
- evidence and reviewer identity where required.

Rejected claims are P0. Pending claims are P1. An AI-assisted result without required human confirmation is P1. Human verification without reviewer identity/evidence is P1. A scene without a valid academic-check reference is P1. A demo fixture marked `verified` is not production approval.

### Instructional quality
- One clear objective or a clearly structured objective sequence per video.
- Prerequisites are respected; terms are introduced before use.
- Each worked example shows reasoning, not just the answer.
- Explanations move from concrete/intuitive to symbolic/abstract where appropriate.
- Avoid unexplained jumps, excessive cognitive load, dense screens, competing animations, and animations that imply invalid operations.
- Checkpoints test the intended skill and provide enough pause time.
- Video cues may pause, but HTML owns answer capture, validation, feedback, and resume. Do not reveal checkpoint answers before an attempt.

A semantic AI reviewer cannot autonomously certify high-stakes correctness from confidence alone. Deterministic recomputation or human academic approval is required for quantitative content.

### 3.1 Mandatory layered source audit and mathematics backtest

A learning package may not enter storyboard/production approval on the strength of one AI review. Every candidate source dossier must pass a minimum of two distinct audit-and-backtest cycles. If a cycle identifies a defect and a correction is made, run a third targeted closure cycle. Three is the maximum automated cycle count for the same candidate revision; unresolved P0/P1/P2 findings after cycle 3 remain HOLD and require qualified human disposition.

**Cycle 1 — source-grounded audit**
- Audit pinned curriculum/source evidence, `raw-materials.md`, `thematic-concept.md`, and their mapping to the intended sessions.
- Inspect concept explanations, definitions, worked examples, exercise stems/options, answer keys, solutions, rubrics, hints, feedback, misconceptions, difficulty and objective coverage.
- Run the complete deterministic subject-specific suite and retain proposed corrections as diffs, not silent edits.

**Cycle 2 — independent adversarial audit**
- Use an independent evaluator model/provider or demonstrably independent configuration. It must not merely repeat the author model's critique or treat cycle-1 findings as the answer key.
- Re-examine the candidate against source evidence; actively search for counterexamples, boundary cases, ambiguous wording, alternate valid solutions, misleading diagrams, invalid shortcuts, answer-key errors and student misconceptions.
- Re-run the complete deterministic suite and compare the raw-material/theme/session crosswalk.

**Cycle 3 — targeted closure**
- After corrections, re-audit each affected claim, example and question; run the full relevant regression suite, including neighboring unchanged items and downstream lesson artifacts.
- Confirm the fix did not alter scope, approved meaning, answer keys, student/teacher boundaries or unrelated approved content.
- If a blocker remains, stop and escalate. Do not loop indefinitely, lower thresholds or mark the package PASS because the cycle limit was reached.

**Mathematics-specific audit rubric**
- **Scope and prerequisites:** grade/strand/objective, vocabulary, prior knowledge, permitted methods, scope boundaries and concept coverage.
- **Concept accuracy:** definitions, properties, conditions, place value, symbols, units, equivalent forms, domain restrictions and edge/boundary cases.
- **Worked solutions:** independently recompute every step; check operation order, equality-preserving transformations, substitutions, diagrams, units, final answers and explanatory reasoning. Flag skipped or invalid steps and shortcuts that do not preserve meaning.
- **Question quality:** stem clarity, objective alignment, one defensible answer unless multi-select is explicit, complete options, plausible but demonstrably wrong distractors, answer key, full solution, rubric/partial credit, difficulty and cognitive demand.
- **Practice progression:** concept recognition and representation → worked/guided practice → independent fluency → application/transfer → cumulative assessment, where appropriate to the objective. Check sufficient variety/quantity, progressive difficulty, no unexplained jumps, repeated clones, accidental clues or answer leakage.
- **Pedagogy and learner presentation:** concrete/visual-to-symbolic progression where appropriate, age-appropriate language, explanation quality, misconception anticipation, hints and actionable feedback, cognitive load and time required for learner thinking.
- **Cross-document consistency:** every objective and taught concept is represented in raw materials and thematic concept; every worked example and question is supported by taught content; theme, story, characters and visual metaphors do not change mathematical truth; teacher and student versions agree while preserving answer-key separation.

**Deterministic proof requirement:** recompute all computable arithmetic, algebraic transformations, substitutions, equivalence, constraints, units and answer keys with exact integer/rational arithmetic or an approved symbolic/numeric checker. Add boundary/property-based fixtures. For geometry and measurement, use subject-specific checks for dimensions, units, constructions and stated relationships. LLM agreement, OCR, confidence scores and plausible prose are not proof. Claims that cannot be deterministically checked must be identified and sent to qualified human review.

Every cycle report records source hashes, source evidence IDs, model/provider/API surface, independence declaration, prompt/rubric/schema versions, request IDs and usage metadata, deterministic results, structured findings, proposed diffs, reviewer dispositions and resulting hashes. AI may propose corrections; only authorized reviewers may accept canonical academic changes. Each accepted change invalidates affected downstream evidence.

## 4. Script and duration gate

Use measured audio duration when available. Before audio exists, estimate using configurable speech-rate ranges and preserve explicit pauses. Record:
- word count and language;
- estimated/measured words per minute;
- speech duration;
- visual-only reading time;
- pause/checkpoint duration;
- transition duration;
- total scene and video duration.

A scene fails when measured audio exceeds its scene slot or when a visual is unavailable long enough for the intended reading/learning task. Do not impose one universal words-per-minute threshold; expose profile and exceptions.

## 5. Canva and visual gate

Every expected scene must map to exactly the intended page(s), or declare a valid multi-page mapping. Inspect:
- page count and dimensions;
- mathematical/formula/diagram correctness;
- script-to-slide semantic alignment;
- legibility at target resolution and mobile-safe viewing;
- text overflow, clipping, contrast, crowded layouts, crop, and overlap;
- visual hierarchy, arrows, highlighting, symbol consistency, and animation order;
- asset provenance and immutable export hash;
- no placeholders, malformed glyphs, generation artifacts, misspellings, or unrelated imagery.

A deck link or thumbnail alone is not sufficient evidence for final render. Branding must not obscure content.

## 6. Audio and caption gate

- Listen to the actual final audio. Waveform existence or HTTP 200 is not approval.
- Verify exact script revision, complete sentence/segment coverage, approved voice/provider/model, pronunciation of Indonesian terms and mathematical notation, natural pacing, pauses, intelligibility, and consistency with on-screen notation.
- Reject clipped/repeated words, missing/duplicated/out-of-order segments, unexpected noise, abrupt cuts, excessive silence, clipping, and discontinuities.
- Captions must be complete, readable, synchronized, correctly encoded, and faithful to spoken content.
- Automatic speech recognition may compare audio to source script; differences require review and must not be silently ignored.

Record waveform duration, peak/loudness, silence, clipping, and segment timing.

## 7. Cross-modal synchronization gate

Every scene binds visual page(s), audio segment(s), subtitle cues, start/end time, and checkpoint markers. Detect missing, duplicated, orphaned, and overlapping mappings. Subtitle duration and audio boundaries must fit scene timing. A checkpoint answer must not leak through narration, slide, subtitle, thumbnail, or transition.

## 8. Pre-render backtest

A full render is allowed only if:
- required source manifest is complete and immutable;
- academic, script, Canva, audio, timing, and cross-modal checks are PASS or reviewed exceptions;
- preview render has been generated and inspected;
- no unresolved P0/P1/P2 findings;
- preview approval references the exact manifest hash.

Quick preview should support one scene, selected scenes, and a low-resolution whole-video pass. Preview is inspection evidence, not a substitute for final MP4 audit.

## 9. Inspect the rendered MP4, not only its source

The post-render audit must inspect actual media bytes:
- container/codec/profile, resolution, frame rate, pixel format, duration, and file size;
- expected audio/video streams, sample rate, channel layout, and A/V duration alignment;
- full decode to end without errors;
- black/frozen frames and unexpected blank intervals;
- scene boundaries and checkpoint timing against the manifest;
- caption presence, encoding, safe area, line length, and cue duration;
- silence, clipping, loudness anomalies, and abrupt audio cuts;
- sampled frames and scene-change frames for OCR/text extraction;
- OCR output against expected on-screen text and mathematical notation;
- expected scene duration/coverage, final frame/ending integrity;
- checksum and exact immutable manifest binding.

OCR/audio analysis is a screening layer only. It cannot certify mathematical meaning or instructional quality; human review remains mandatory.

## 10. Defect severity and release decision

| Severity | Meaning | Decision |
|---|---|---|
| P0 | False/dangerous teaching, wrong fact/equation/answer/step, misleading diagram, checkpoint answer leak | Reject immediately |
| P1 | Material omission or sequence causing false inference, missing explanation, unreadable key notation, broken sequence, major sync/checkpoint failure | Reject |
| P2 | Confusing explanation, distracting audio, poor pacing, visual collision, incomplete captions | Reject until corrected |
| P3 | Minor editorial/cosmetic issue with no comprehension impact | May be accepted only with named reviewer and written rationale |

Release requires:
1. all mandatory pre-render and post-render gates PASS;
2. no unresolved P0/P1/P2 findings;
3. P3 findings resolved or explicitly waived with written rationale;
4. academic approval;
5. production approval;
6. final artifact checksum bound to approval;
7. release package integrity verified.

The academic and production approvals must be recorded by appropriately qualified reviewers. The same person must not be the sole reviewer for both gates on new or high-stakes content. No automatic release based only on score thresholds.

## 11. Lifecycle and immutable outputs

Recommended lifecycle:
`draft → content_validated → storyboard_approved → assets_ready → voice_ready → render_queued → rendered → automated_qa_passed → human_review → approved → published`

Failures must be explicit: `rejected`, `failed`, `needs_revision`, or `withdrawn`. A failed stage cannot be skipped by manually setting a later status. Approval applies to exact source and artifact hashes; any change invalidates affected downstream approvals.

Store published assets immutably with checksums and rollback/unpublish capability. HTML may reference only approved/published video versions. Student HTML must never expose draft, rejected, or unapproved assets.

## 12. Executable gate-to-command map

The commands below are the maintained repository entry points at the time of this review. Run from the repository root after installing the exact committed dependencies. A command proves only its named automated checks; it does not replace human review or external-service verification.

| QA gate / evidence | Command or workflow step | Boundary |
|---|---|---|
| Chapter dossier schema and required-file validation | `npm run chapters:validate` | Structural validation; not academic approval. |
| G04 inventory, session counts, source hashes and readiness preflight | `npm run g04:preflight -- --output <report.json>` | Reports gates; does not grant approval. |
| Session architecture and raw-materials/thematic-concept synchronization | `node scripts/backtest-g04-session-map.mjs` | Deterministic structural consistency. |
| Arithmetic/worked-example regression | `node scripts/backtest-g04-arithmetic.mjs` | Deterministic fixtures only; not full pedagogical review. |
| M09 cross-domain integration | `node scripts/backtest-g04-m09-domain-integration.mjs` | Checks defined integration constraints. |
| Student-safe delivery map | `node scripts/backtest-g04-session-delivery-map.mjs` | Checks IDs, session rows, hints, feedback and student/teacher boundary. |
| Video/session timing and mapping | `node scripts/backtest-g04-video-session-plan.mjs` | Checks plan alignment; not rendered-media inspection. |
| Student HTML generation | `npm run html:g04:build` | Generates draft packages unless all release inputs are independently approved. |
| HTML preview/release hold | `node scripts/backtest-g04-html-preview.mjs` | Verifies preview state and release hold. |
| YouTube publication-record to HTML mapping | `npm run youtube:html-backtest` | Uses deterministic fixtures; not a real channel upload or playback test. |
| Browser/player smoke | `npm run player:browser-smoke` and `node scripts/g04-html-browser-smoke.mjs` | Chromium interaction/rendering checks in CI. |
| Typecheck, lint, unit tests and app build | `npm run typecheck && npm run lint && npm test && npm run build && npm run worker:build && npm run server:build && npm run player:build` | Local code checks; not database/live-service proof. |
| Disposable database migration/RLS smoke | GitHub Actions workflow `.github/workflows/ci.yml`, job `database-migration-smoke` | CI disposable PostgreSQL only; does not authorize or execute production migrations. |
| Renderer container smoke | GitHub Actions workflow `.github/workflows/ci.yml`, job `renderer-container-smoke` | Synthetic render only; not a real lesson media acceptance. |
| API container smoke | GitHub Actions workflow `.github/workflows/ci.yml`, job `api-container-smoke` | Container build only; API authorization tests remain separately required. |
| Real narration/video/YouTube acceptance | Operator-run, credential-authorized production evidence | Must include actual WAV/MP4 hashes, human media inspection, upload record and playback test. No CI fixture can substitute. |

**CI dependency caveat:** until the committed lockfile is repaired, the current workflow's `npm install --package-lock-only` step can regenerate the lockfile before `npm ci`. Therefore a green CI run does not currently prove that a clean checkout can run `npm ci` against the committed lockfile. See roadmap finding B-06.

## 13. Required backtest fixtures

At minimum, include:
- mathematically incorrect slide;
- slide content inconsistent with script;
- audio too long for scene;
- audio missing or duplicated;
- missing Canva page;
- wrong page dimensions;
- subtitle drift;
- checkpoint answer leaked in slide/subtitle/narration;
- black frames or frozen video;
- truncated/corrupt MP4;
- source changed after approval;
- repeated job/idempotency conflict.

Each fixture must assert an expected blocking finding code and severity. Include clean fixtures to prevent validators from rejecting valid assets indiscriminately.

## 13. Scale gate

Do not label the factory batch-ready until:
- a full lesson package can traverse the pipeline with traceable, reproducible, retry-safe stages;
- a known-bad academic fixture is rejected before publication;
- known-bad audio/visual/timing fixtures are rejected by rendered-artifact QA;
- HTML checkpoint pause/answer/feedback/resume passes browser E2E;
- pilot videos pass subject and instructional review;
- immutable asset delivery, checksums, rollback, and batch failure reporting are proven.

Until then, classify production as controlled pilot, not bulk release.
