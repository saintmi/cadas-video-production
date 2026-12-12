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

## 12. Required backtest fixtures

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
