# CADAS Video — Quality Gates and Backtest Specification

## 1. Purpose

This specification converts quality expectations into executable checks. Each gate produces a versioned report bound to the exact source manifest hash. A gate cannot be marked passed by an unverified checkbox.

## 2. Pre-production gate

Required inputs:
- learning objective and learner level;
- source lesson/material and provenance;
- approved key concepts, definitions, examples, solutions, and assessment/checkpoint intent;
- narration script segmented by scene;
- scene manifest with learning purpose and target duration;
- Canva design/page mapping;
- audio artifact or explicit pending-audio state;
- subtitle/checkpoint mapping.

Missing required inputs produce BLOCKED, never PASS.

## 3. Academic gate

Checks:
- every taught claim maps to a source concept or explicitly approved explanation;
- formulas and worked examples are internally consistent;
- calculations/answer keys are recomputed where deterministic;
- variables, units, notation, and labels remain consistent;
- no contradictory statements between scenes;
- no answer is revealed before the learner checkpoint;
- examples match the stated learning objective and learner level.

P0: incorrect facts, formulas, answer, solution step, or misleading mathematical diagram.  
P1: material omission or sequence causing a false inference.  
P2: confusing explanation that materially impairs understanding.  
P3: minor editorial issue.

A semantic AI reviewer cannot autonomously certify high-stakes correctness from confidence alone. For quantitative content, deterministic recomputation or human academic approval is required.


## 3A. Source-linked academic evidence manifest

Every scene must reference one or more academic checks. Each check records:
- exact claim being taught;
- source reference/revision;
- claim category (definition, concept, worked example, calculation, notation, checkpoint);
- decision (pending, verified, rejected);
- verification method (deterministic, human, AI-assisted);
- evidence and reviewer identity where required.

Rejected claims are P0. Pending claims are P1. An AI-assisted result without human confirmation is P1. A human verification without reviewer identity or without evidence is P1. A scene without a valid academic-check reference is P1.

A `verified` value in a demo fixture is not a production approval. Production approvals must be recorded through authenticated reviewer actions and bound to the immutable manifest hash.

## 4. Script and duration gate

Per-scene timing model should use measured audio duration when available. Before audio exists, estimate using configurable speech-rate ranges and preserve explicit pauses. Record:
- word count and language;
- estimated/measured words per minute;
- speech duration;
- visual-only reading time;
- pause/checkpoint duration;
- transition duration;
- total scene and video duration.

A scene fails when measured audio exceeds its scene slot or when the visual is not available long enough for the intended reading/learning task. Do not rely on one universal words-per-minute threshold; expose profile and exceptions.

## 5. Canva visual gate

Every expected scene must map to exactly the intended page(s), or declare a valid multi-page mapping. Inspect:
- page count and dimensions;
- math/formula/diagram correctness;
- script-to-slide semantic alignment;
- legibility at target resolution and mobile-safe viewing;
- text overflow, clipping, contrast, crowded layouts;
- correct visual hierarchy and emphasis;
- asset provenance and immutable export hash.

A deck link or thumbnail alone is not sufficient evidence for final render.

## 6. Audio gate

Inspect:
- exact script revision used;
- complete sentence/segment coverage;
- correct voice/provider/model (pilot: Gemini Charon);
- waveform duration, clipping, peak level, silence, and discontinuities;
- pronunciation of domain vocabulary and mathematical notation;
- pace and intelligibility;
- no missing, duplicated, or out-of-order segment.

Automatic speech recognition may be used to compare generated speech to source script, but differences require review and must not be silently ignored.

## 7. Cross-modal synchronization gate

Every scene binds its visual page(s), audio segment(s), subtitle cues, start/end time, and checkpoint markers. Detect missing, duplicated, orphaned, and overlapping mappings. Subtitle duration and audio segment boundaries must fit scene timing. A checkpoint cannot reveal its answer in narration, slide, subtitle, or thumbnail.

## 8. Pre-render backtest

A full render is allowed only if:
- required source manifest is complete and immutable;
- academic/script/Canva/audio/timing/cross-modal checks are PASS or reviewed exceptions;
- a preview render has been generated and inspected;
- no unresolved P0/P1/P2 findings;
- preview approval references the exact manifest hash.

Quick preview should support one scene, selected scenes, and a low-resolution whole-video pass. A preview is evidence for inspection, not a substitute for final MP4 audit.

## 9. Post-render audit

The audit must examine actual media bytes:
- FFprobe container/stream metadata;
- full decode to end without errors;
- frame sampling and scene boundary inspection;
- black/frozen frame detection;
- OCR or text/frame inspection where suitable;
- audio loudness/peak/silence/clipping analysis;
- audio-to-script comparison where available;
- subtitle timing and content checks;
- expected scene duration/coverage;
- final frame and ending integrity;
- checksum and exact manifest binding.

Automated visual/text recognition can miss subtle academic errors. Required human review remains in force for the pilot and any material change.

## 10. Release gate

Release requires:
1. all mandatory pre-render and post-render gates PASS;
2. no unresolved P0/P1/P2 findings;
3. all P3 findings resolved or explicitly waived with written rationale;
4. academic approval;
5. production approval;
6. final artifact checksum bound to approval;
7. release package integrity verified.

No automatic release based solely on score thresholds.

## 11. Backtest fixtures

Test fixtures must include at minimum:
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
- changed source after approval;
- repeated job/idempotency conflict.

Each fixture must assert an expected blocking finding code and severity. Also include clean fixtures to prevent validators from rejecting valid assets indiscriminately.
