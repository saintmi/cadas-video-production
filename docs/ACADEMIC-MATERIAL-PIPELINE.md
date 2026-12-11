# CADAS Academic Material Pipeline — Source-Grounded Production Standard

**Version:** 0.1.0  
**Date:** 11 December 2026  
**Status:** Working standard; subject-specific academic approval remains mandatory.

## 1. Purpose

This document connects CADAS curriculum planning and academic source material to chapter-scoped video and interactive HTML production. It prevents production from starting with a theme or video concept before the chapter's competencies, methods, examples, questions and evidence are sufficiently specified.

**Authority rule:** academic source documents determine what is taught; the production dossier determines how approved content is presented. A story, game mechanic, thumbnail or video must never expand, narrow or silently alter the approved academic scope.

## 2. Source hierarchy and change control

For each chapter, record exact repository, immutable commit/ref and source paths.

1. **Curriculum and material mapping** — chapter identity, sequence, semester, grade/program, competencies, prerequisites, exclusions and relationship to adjacent chapters.
2. **Chapter academic specification** — learning objectives, concept explanations, approved/candidate methods, examples, misconceptions, representations and assessment evidence.
3. **Academic Content & Module Development Blueprint v0.5** — common teaching rhythm, teacher ownership, video/HTML alignment, assessment, remedial and approval rules.
4. **Application & HTML Learning Platform Blueprint** — package, player, persistence, submission, security and event contracts.
5. **Chapter production dossier** — source-linked adaptation, creative brief, storyboard, raw material, scripts, HTML map, generated assets and QA evidence.
6. **Shared theme library** — reusable narrative mechanics only; never an academic source.

If sources conflict, do not silently reconcile them. Record the conflict, identify the controlling approved document/version and obtain an academic decision where needed. A changed source commit invalidates dependent outputs until their impact is reviewed.

## 3. Chapter intake — do not invent missing curriculum

Before production, import the approved chapter catalogue separately for Reguler by subject/level/grade/semester and TKA by subject/grade/domain. Do not merge Reguler and TKA merely because topics overlap. TKA preparation must retain its own objective, stimulus, item blueprint, practice and analysis.

For each chapter, capture: stable chapter code and canonical academic title; programme, subject, level, grade, semester and planned cycle count; source mapping and immutable source pin; competencies/subcompetencies and measurable outcomes; prerequisites and bridge triggers; explicit inclusions and exclusions; approved/candidate methods, limitations and alternatives; chapter sequence dependencies; planned teacher/manual and online sessions; assessment evidence and teacher decision points.

Unknown chapter codes or absent source documents must be marked SOURCE_MISSING / MAPPING_REQUIRED; never generate a guessed chapter or theme.

## 4. Raw academic material required per chapter

A chapter is not ready for video/HTML production until its dossier contains, or explicitly marks as pending:

1. **Concept notes:** student-friendly explanation for every competency, prerequisite recall and key vocabulary.
2. **Method record:** official/approved method, step-by-step reasoning, why it works, conditions, limitations, valid alternatives and non-examples. Candidate methods remain clearly labelled pending approval.
3. **Worked examples:** verified examples with every intermediate step and a source/author.
4. **Question bank:** stable IDs, competency, intended method, prompt/stimulus, key, deterministic validation rule, accepted equivalent answers, difficulty and provenance.
5. **Misconception register:** observable error patterns, likely causes, diagnostic distractors, hints and corrective explanation. A single wrong answer is not enough to diagnose a stable misconception.
6. **Representation guide:** diagrams, models, notation, labels, values/units and accessibility requirements; include warnings against misleading metaphors.
7. **Video source pack:** approved teaching points, teacher script, segment/timecode plan, on-screen text, visual instructions and checkpoint placement.
8. **HTML learning map:** screen-by-screen sequence, interactions, questions, feedback, save/resume evidence and completion rules.
9. **Teacher pack:** manual clinic/lesson guidance and aligned paper exercises where applicable.
10. **Assessment/differentiation:** Teacher Test, optional Mastery and need-based Bridge/Reinforcement specifications, kept as distinct package types.
11. **Review record:** academic reviewer, technical QA, version, approval state and unresolved issues.

A field without evidence remains explicitly PENDING; it must not be filled with model-generated assumptions and then treated as approved content.

## 5. Common weekly learning rhythm

Follow the approved CADAS academic blueprint: one 60-minute face-to-face teacher meeting and three core HTML sessions completed at home per operational week/cycle. HTML 1 teaches the basic technique with teacher explanation/video and meaningful checkpoints; HTML 2 gives light repetition of the same technique with suitable variation; HTML 3 applies a harder variation or next related technique, explaining any new technique before practice. Additional Bridge/Reinforcement is need-based, not a compulsory fourth core session.

Teacher/manual questions must use the same explanation, method and terminology as the corresponding video and HTML. Do not force identical duration, question counts or interaction patterns across unrelated competencies.

## 6. Video and HTML are one learning experience

All online student learning is delivered through one integrated CADAS HTML Learning Player package. Video is embedded in the HTML; it is not a separate student task. The HTML may combine learning objectives and prerequisite recall; teacher video/short segments; meaningful interactive checkpoints; explanation cards, worked examples and labelled visuals; guided practice and helpful feedback; independent/transfer questions where appropriate; reflection and progress save.

For procedural content, use: **video segment → meaningful checkpoint → student action → validation/feedback → continuation**. If precise pause/resume is unreliable, split the teacher video into sequential segments with HTML checkpoints between them. Do not invent final YouTube IDs or placeholder URLs.

Interactions must match the competency: classify, order, match, manipulate a model, choose an operation, enter a short value, construct a representation or explain reasoning. Do not use a generic multiple-choice skin for every objective.

Practice and assessment are separate. Teacher Test, Game Practice, Mastery and Bridge/Reinforcement have distinct package identities and evidence; their scores must not be conflated.

## 7. Subject-specific production guardrails

### Mathematics
- The authoritative teaching video is manually authored by the teacher as a Canva whiteboard/presentation.
- Mathematical notation, digits, signs, diagrams and worked solutions must be manually authored and checked; AI video generation must not create official mathematical notation or solutions.
- Present one mathematical idea/step at a time; explain why the step is valid.
- Keep all values and notation identical across video, HTML, teacher exercises and answer keys.
- Use deterministic mathematical validation wherever practical.
- Accept mathematically valid alternatives unless the assessment explicitly measures a named method; report method mastery separately.

### Other subjects
Reuse governance and dossier structure, not mathematics' visual style or methods. Choose subject-specific evidence, representations, interactions and validation. A science investigation, language/text analysis and social-studies source investigation require distinct content and criteria.

## 8. Theme and story rules

A chapter may adapt a reusable theme family from production/theme-library/, but it must record its own thematic title proposal and approval state; learner role, bounded problem and hook; subject-specific evidence and actions; visual motifs and possible misleading metaphors; connection of each story beat to a learning objective; adaptation reviewer and approval.

Keep the canonical academic title visible beside any thematic title. Reuse narrative mechanics, not another chapter's examples, props, diagrams, questions or factual claims. A proposed thematic title is not curriculum approval.

## 9. Production gates

| Gate | Required evidence | Failure outcome |
|---|---|---|
| G0 Source integrity | Current mapping, exact source pins, scope and exclusions | Stop; source/mapping review |
| G1 Academic readiness | Objectives, methods, examples, questions, keys, misconceptions and evidence | No official script/HTML |
| G2 Learning design | Session mapping, video/HTML alignment and interaction rationale | Revise storyboard/map |
| G3 Asset production | Teacher-approved script, verified visuals, narration and immutable source assets | No full render |
| G4 Package validation | Schema, security, mobile/browser, bridge, progress, resume and submission | Do not assign/publish |
| G5 Academic + technical QA | Correct content, answer keys, usability, accessibility and runtime | Return for correction |
| G6 Human release approval | Academic and production approval bound to exact artifact/version | No release/upload |

A successful render or green CI is not evidence of academic quality or student learning impact. Pilot evaluation should separately measure initial interest, video retention, practice completion, conceptual progress, hint usefulness and learner confidence.

## 10. Required chapter dossier layout

Each chapter dossier should contain chapter.json, README.md, references/source-index.md, references/decisions.md, references/theme-adaptation.md, references/academic-content-map.md, raw-material/concepts/, raw-material/methods/, raw-material/worked-examples/, raw-material/question-bank/, raw-material/misconceptions/, raw-material/teacher-guide/, outputs/creative-brief.json, outputs/lesson-storyboard.json, video folders, H01…Hnn folders, optional game-practice/teacher-test/mastery/bridge-reinforcement packages, youtube-package/, qa/ and versions/CHANGELOG.md.

Only create folders/files relevant to the chapter's approved plan; keep all chapter outputs under that chapter dossier. Preserve drafts and approved versions distinctly.

## 11. Immediate pilot sequence

1. Reconcile G07-M04 against the pinned CADAS curriculum source and latest source repository state.
2. Complete its academic-content map and identify missing raw material per H01–H06 and both videos.
3. Audit candidate methods before naming or teaching them as official CADAS methods.
4. Produce and review raw material before final video scripts and interactive HTML.
5. Pilot one HTML/video checkpoint vertical slice; validate browser/mobile, persistence, resume and submission.
6. Only then replicate the approved pattern to other chapters in the catalogue.

**Current boundary:** This standard does not claim that all chapters have been imported, that G07-M04 raw material is complete, or that HTML packages are integrated with the live CADAS learning platform.