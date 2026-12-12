# CADAS Raw Materials Generation Standard

**Version:** 1.0.0 · **Status:** Governing authoring standard · **Owner:** Academic team

## Purpose and hierarchy
This document governs how chapter-level `raw-materials.md` is researched, written, reviewed and approved. It is a general methodology, not a substitute for a chapter's official curriculum source.

Order of authority:
1. Official curriculum/source document pinned in chapter `references.md`.
2. Approved CADAS mapping and academic decisions with traceable reviewer/date.
3. Chapter `raw-materials.md` as the current academic teaching specification.
4. `thematic-concept.md` as presentation/learning-experience specification.
5. Scripts, Canva, audio, HTML and YouTube metadata as derivative outputs only.

An AI-generated draft, CI pass, owner permission to prepare drafts, or a complete-looking dossier is not academic approval.

## Mandatory rules
- Preserve source wording, scope, sequence, grade/phase and exclusions. Mark interpretation as interpretation.
- Separate official-source claims, CADAS mapping, academic decisions, pedagogical proposals and synthetic examples.
- Cite page/section/table/item IDs for claims. If not verified, label `UNVERIFIED`; never manufacture page references.
- Never import advanced concepts from a neighboring grade or TKA into Regular.
- Keep answer keys/rubrics teacher-private and out of student/public assets.
- Every student-facing example must have a stable ID, a verified solution and a corresponding misconception/feedback record where relevant.
- Each generated package must record source commit, document versions, generator/template versions, asset IDs and hashes.
- Source change invalidates affected derived outputs until revalidation.

## Required chapter content
1. Identity, scope, curriculum mapping and evidence crosswalk.
2. Learning objectives, prerequisites, diagnostics and exclusions.
3. Concept dependency map and teaching sequence.
4. Precise definitions, notation, representations, vocabulary and boundaries.
5. Standard method: rationale, student-operational steps, examples, non-examples and verification.
6. Mathematics: Cara Cepat CADAS method discovery and proof/benchmark or `NO_VALID_SHORTCUT`.
7. Worked examples, item bank, validators, accepted alternatives, scoring rubrics.
8. Misconceptions, staged hints, explanatory feedback, escalation to teacher.
9. Session map, practice progression, assessment blueprint and evidence dimensions.
10. Accessibility, language, teacher notes, approval and decision log.

## Cara Cepat CADAS — validation protocol
A candidate is not official. For each target item type:
- specify domain, preconditions, exclusions and failure cases;
- prove mathematical equivalence/correctness;
- test positive/negative/zero/fraction/decimal/large/small/special values as relevant;
- test non-examples and likely student misuses;
- compare with standard method on matched tasks;
- record accuracy, completion time over multiple attempts, step count, explainability and sample composition;
- keep answer accuracy separate from official-method mastery;
- accept other mathematically valid methods;
- require named academic reviewer approval before marking `APPROVED`.

If no shortcut is demonstrably valid and more efficient, use `NO_VALID_SHORTCUT`; teach the most transparent efficient standard method instead. No trick is better than a false shortcut.

## Evidence and mastery
Evidence should separately support Concept Mastery, Standard Method Mastery, Fast Method Mastery (only where approved), Independent Problem Solving, Exam Fluency where relevant, and Retention. Do not infer mastery from video views, session completion, or one isolated item.

## Student HTML contract
All student-facing learning content is delivered in one integrated HTML Learning Player package: objective, reading/material, visual explanation, approved method, worked examples, embedded YouTube video, practice, hints, feedback and assessment as relevant. No video-only assignment, detached PDF/reading, or unrelated quiz page. The AI does not teach the student independently; human-designed instruction and approved feedback are authoritative.

The package must align with the CADAS Learning Platform's package identity/version, progress, save/resume, submission, event and sandbox contracts. Timer is configured by package/teacher, not globally forced. Copy/paste and translation restrictions follow the platform policy; do not imply that client HTML alone can guarantee browser restrictions.

## Approval
Minimum academic gate:
- source inspection and page pin check;
- mapping/scope review;
- mathematical/content correctness;
- examples, keys, rubric and accepted alternatives;
- Cara Cepat evidence or documented NO_VALID_SHORTCUT;
- feedback and assessment validity;
- teacher-private/public separation;
- human reviewer identity, decision, date, document version/hash.

Only then can status become `APPROVED`. Release has separate production and academic gates.
