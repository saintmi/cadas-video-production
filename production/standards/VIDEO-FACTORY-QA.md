# CADAS Video Factory — Rendered Asset QA

**Status:** Production quality contract. Implementation readiness must be assessed separately.  
**Applies to:** All subjects, grades, lesson videos, and variants.

## 1. Release principle

A successful render is not a successful lesson. Publication requires academic, instructional, language, audio, visual, timing, accessibility, technical, and human-review gates. Any P0/P1/P2 defect blocks release.

## 2. Traceability

Each render job must pin:
- lesson/package and competence IDs;
- approved source document versions and commit;
- narration script and storyboard versions;
- scene, cue, checkpoint, and caption IDs;
- visual/audio asset versions and checksums;
- voice/model/provider configuration;
- renderer and render-profile version;
- expected output duration, resolution, frame rate, and accessibility rules.

Generative tools may propose assets but may not silently overwrite approved facts, answer keys, definitions, or mathematical steps.

## 3. Academic and instructional QA

- Every mathematical/factual statement maps to an approved source or verified derivation.
- Recompute arithmetic and transformations deterministically where possible; check signs, units, notation, variable definitions, and answer keys.
- Narration, captions, equations, diagrams, and labels must express the same result.
- One clear objective or a clearly structured objective sequence per video.
- Prerequisites must be respected; each worked example shows reasoning, not just the answer.
- Avoid unexplained jumps, excessive cognitive load, and animations that imply invalid operations.
- Checkpoints test the intended skill. Video cues may pause, but HTML owns answer capture, validation, feedback, and resume. Do not reveal checkpoint answers before an attempt.

## 4. Audio and caption QA

- Listen to the actual final audio. Waveform existence or HTTP 200 is not approval.
- Verify Indonesian pronunciation, mathematical symbols, variable names, abbreviations, natural pacing, complete narration, pauses, and consistency with on-screen notation.
- Reject clipped/repeated words, missing segments, unexpected noise, abrupt cuts, and excessive silence.
- Captions must be complete, readable, synchronized, correctly encoded, and faithful to the spoken content.

## 5. Visual QA

Inspect at target mobile playback size:
- legibility of equations, diagrams, and captions;
- crop, overlap, contrast, symbol consistency, arrows, and highlighting;
- animation order against reasoning order;
- branding not obscuring content;
- no placeholders, malformed glyphs, generation artifacts, misspellings, or unrelated imagery.

## 6. Inspect the rendered MP4, not only its source

Automated checks should inspect:
- container/codec/profile, resolution, frame rate, pixel format, duration, and file size;
- expected audio/video streams, sample rate, channel layout, and A/V duration alignment;
- black/frozen frames and unexpected blank intervals;
- scene boundaries and checkpoint timing against the manifest;
- caption presence, encoding, safe area, line length, and cue duration;
- silence, clipping, loudness anomalies, and abrupt audio cuts;
- sampled frames and scene-change frames for OCR/text extraction;
- OCR output against expected screen text and mathematical notation;
- final checksum and immutable asset identity.

OCR/audio analysis is a screening layer only. It cannot certify mathematical meaning or instructional quality; human review remains mandatory.

## 7. Defect severity and release decision

| Severity | Meaning | Decision |
|---|---|---|
| P0 | False/dangerous teaching, wrong equation/answer, misleading diagram, answer leak | Reject immediately |
| P1 | Missing explanation, unreadable key notation, broken sequence, major sync/checkpoint failure | Reject |
| P2 | Distracting audio, poor pacing, visual collision, incomplete captions | Reject until corrected |
| P3 | Cosmetic defect with no impact on comprehension | May be accepted only with named reviewer and written rationale |

Release requires zero open P0/P1/P2 defects, deterministic checks passing, and recorded approval by both an academic/subject reviewer and an instructional/production reviewer. The same person must not be the sole reviewer for both gates on new or high-stakes content.

## 8. Lifecycle and immutable outputs

Recommended lifecycle:
`draft → content_validated → storyboard_approved → assets_ready → voice_ready → render_queued → rendered → automated_qa_passed → human_review → approved → published`

Failures must be explicit: `rejected`, `failed`, `needs_revision`, or `withdrawn`. A failed stage cannot be skipped by manually setting a later status. Approval applies to exact source and artifact hashes; any change invalidates affected downstream approvals.

Store published assets immutably with checksums and rollback/unpublish capability. HTML may reference only approved/published video versions. Student HTML must never expose draft, rejected, or unapproved assets.

## 9. Scale gate

Do not label the factory batch-ready until:
- a full lesson package can traverse the pipeline with traceable, reproducible, retry-safe stages;
- a known-bad academic fixture is rejected before publication;
- known-bad audio/visual/timing fixtures are rejected by rendered-artifact QA;
- HTML checkpoint pause/answer/feedback/resume passes browser E2E;
- pilot videos pass subject and instructional review;
- immutable asset delivery, checksums, rollback, and batch failure reporting are proven.

Until then, classify production as controlled pilot, not bulk release.
