# CADAS Academic Material Pipeline — Simplified Chapter Workflow

**Version:** 0.2.0  
**Date:** 11 December 2026  
**Status:** Production standard; academic approval is required before release.

## 1. One chapter, two working documents

Every chapter has exactly two maintained academic working documents:

1. `references.md` — source links and immutable source pin, chapter identity, curriculum scope, prerequisites, exclusions, decisions, thematic adaptation, approval status and source-change history.
2. `raw-materials.md` — all chapter teaching content in one place: concepts, methods, worked examples, question bank and keys, misconceptions/feedback, session map, video narration/production notes, HTML interaction plan, teacher guidance, assessment and QA checklist.

Do not split these into separate concept/method/question/misconception/theme/storyboard/reference files. Update the two documents in place. Keep the curriculum source repository as the academic authority; production copies and adapts it, never silently replaces it.

## 2. Output folders are deliverables, not extra academic source documents

Outputs are generated from the two documents and saved under the chapter folder. Create only what the chapter actually needs:

```text
production/chapters/<subject>/<level>/<grade>-<chapter-code>/
  chapter.json
  README.md
  references.md
  raw-materials.md
  outputs/
    H01/index.html
    H02/index.html
    H03/index.html
    ...
    video-01/ (script, Canva handoff, voice/audio, subtitle, MP4, manifest)
    video-02/
    youtube-package/ (only if publishing is required)
    teacher-test/ (if specified)
    mastery/ (if specified)
    bridge-reinforcement/ (if specified)
  qa/
  versions/CHANGELOG.md
```

`chapter.json` is machine-readable identity/routing metadata, not a third academic document. `README.md` is a short entry point. HTML and media outputs may contain their own necessary technical metadata, but do not duplicate academic source content.

## 3. What belongs in the two documents

### references.md
- repository, exact paths, immutable ref/commit and source authority;
- subject/program/grade/semester/chapter identity and mapping;
- competencies, prerequisites, inclusions/exclusions and sequence dependencies;
- source-backed session allocation and curriculum calendar where relevant;
- decisions with ID, status, reason and affected output;
- theme/story proposal and approval state;
- source-change and revalidation log.

### raw-materials.md
- student-facing concept explanations and key terms;
- methods with rationale, steps, conditions, limits, alternatives and approval status;
- fully worked examples;
- session-by-session objectives and content map;
- item bank with stable IDs, prompts, keys, deterministic validators, accepted alternatives and difficulty;
- misconceptions, evidence, hints and corrective feedback;
- video narration, segment/timecode, on-screen text and production notes;
- per-session HTML screens, interactions, checkpoints, feedback and evidence;
- teacher clinic guidance, separate assessment and differentiation plans;
- release checklist and outstanding items.

Keep unsupported or unreviewed fields marked `PENDING`; do not fill gaps with invented curriculum content. Reguler and TKA remain separate tracks.

## 4. Session and media rules

Follow the approved CADAS academic plan: one 60-minute teacher meeting and three online HTML sessions per operational week/cycle. Each chapter's source plan determines how many cycles and sessions it needs. The first HTML of a new topic must explicitly teach it; later sessions may practise or extend it. Any new technique must be explained before practice.

Video is embedded in the relevant HTML; it is not a separate student assignment. For procedural content use video segment → checkpoint → student action → feedback → continuation. If precise pause/resume is unreliable, segment the video and place HTML checkpoints between segments.

HTML must use interactions suited to the learning objective, not one generic question template. Progress saving, resume, event, submission, security and mobile/browser behavior must follow the current Learning Player contract.

## 5. Subject-specific guardrails

Mathematics: teacher-authored/checked Canva whiteboard for all official notation, numbers, signs, diagrams and solutions; deterministic validation where practical; explain why each step is valid; accept valid alternative methods unless a named method is explicitly assessed.

Other subjects reuse the two-document structure and quality gates, not mathematics-specific pedagogy. Their representations, evidence, questions and validators must fit the discipline.

## 6. Production gates

| Gate | Evidence |
|---|---|
| G0 Source | References pinned; scope/prerequisites/exclusions confirmed |
| G1 Academic | Raw material, methods, examples, keys and feedback reviewed |
| G2 Learning design | Session, video and HTML map aligned |
| G3 Production | Scripts, media and HTML generated from approved material |
| G4 Technical | Package, security, mobile/browser, progress/resume and submit tests pass |
| G5 Release | Academic and technical approval tied to exact output version |

A green CI or rendered video is not academic approval or proof of student learning.

## 7. Source changes and versioning

Every output records its chapter code, raw-material version, references/source commit, generator/template version and output version. If the curriculum source or raw material changes, identify dependent outputs and mark them `NEEDS_REVALIDATION`. Never overwrite an approved/released output without version history.

## 8. Pilot rule

Use G07-M04 to prove the simplified two-document workflow. Complete its references and raw materials, produce one integrated video-to-HTML vertical slice, validate it against the Learning Player, then replicate the proven pattern. Do not claim the full catalogue is ready until each chapter has been source-pinned and audited.