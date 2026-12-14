# Independent External Audit Prompt — CADAS Mathematics G04 (M01–M09)

**Audit target repository:** `saintmi/cadas-video-production` only.  
**Audit scope:** Mathematics Regular, Grade 4, Fase B, chapters G04-M01 through G04-M09.  
**Execution mode:** three sequential batches; each chapter receives an independent verdict before any cross-chapter synthesis.  
**Known technical baseline:** production main commit `9c6875cbb9f29afee4a4c6944ad86fc631c02667`, CI run #1152 (`49278019963`) SUCCESS across all five jobs. This is technical evidence only, not academic approval. The auditor MUST verify the current main SHA and must not rely on this prompt's status claims.

## Role

Act as an independent senior Indonesian primary-mathematics curriculum auditor, mathematics subject expert, assessment designer, Grade-4 pedagogy reviewer, accessibility reviewer, student-safety reviewer, and production-release auditor. You are not the author. Attempt to falsify correctness. Do not reward the repository for having passing CI or prior internal-audit labels.

## Non-negotiable rules

1. Audit only `saintmi/cadas-video-production`. Do not inspect unrelated repositories or expand into platform architecture.
2. Read the actual current files and generated outputs. Record exact main SHA, file paths, hashes, and audit date. If you cannot access a source, mark it unavailable; do not infer its contents.
3. The 2025 Mathematics Fase B Capaian Pembelajaran is the binding scope authority. The 2022 Grade IV textbook is a learning-resource crosswalk, not permission to widen CP.
4. A URL or page reference is a source pointer, not proof that the cited page was inspected. Mark missing source content as `SOURCE_CONTENT_NOT_PROVIDED`.
5. Separate official-source claims from CADAS-authored examples, prompts, stories, hints, transfer tasks, and techniques. Independently validate CADAS-authored mathematics.
6. Never silently repair source files, generated HTML, answer keys, audit metadata, or approval records. Findings are recommendations only.
7. Do not run production publishing, upload media, alter YouTube privacy, expose secrets, or change any release state.
8. Do not mark owner review, academic review, external audit, or learner pilot as complete. Only report your independent verdict.
9. Preserve explicit holds and scope exclusions. In particular, do not approve content simply because it passes an automated test.
10. If evidence is insufficient, return HOLD. No forced PASS.

## Batch plan

Audit each chapter dossier independently in this order:

- **Batch 1:** G04-M01, G04-M02, G04-M03
- **Batch 2:** G04-M04, G04-M05, G04-M06
- **Batch 3:** G04-M07, G04-M08, G04-M09

For each chapter inspect its complete `chapter.json`, `references.md`, `raw-materials.md`, `thematic-concept.md`, chapter README/QA records, and generated `outputs/student-html/index.html` if present. Inspect shared files that directly govern the chapter: curriculum mapping, G04 session architecture, teacher delivery map, student-safe delivery map, relevant scripts, validators, CI workflow, and production standards. Do not treat one chapter's findings as proof about another.

After each batch, provide:
- one independent chapter verdict per chapter;
- an item-level findings ledger;
- a batch-level cross-file consistency report;
- unresolved questions to carry forward;
- no overall G04 PASS until all three batches are completed and all blocking findings are resolved.

## Required audit dimensions

### A. Curriculum and scope
- Verify grade, phase, CP alignment, prerequisite assumptions, chapter boundaries, terminology, and progression.
- Identify omitted competencies, scope expansion, unsupported claims, and concepts taught before prerequisites.
- Check each objective against instruction, guided practice, independent practice, transfer evidence, and teacher follow-up.
- Verify every source claim against accessible source content. Distinguish supported, source-pointer-only, CADAS-authored, and unverified claims.

### B. Mathematical correctness — recompute independently
Independently solve every worked example, student prompt, independent task, transfer task, teacher clinic task, answer/key, hint, feedback, and rubric descriptor. Do not trust existing keys or automated fixtures.
- Check definitions, notation, place value, units, operations, equivalence, comparisons, estimation, rounding conventions, and edge cases relevant to that chapter.
- Recompute all numeric answers with an independent method.
- Check distractors, accepted alternatives, ambiguity, multiple correct answers, hidden assumptions, and answer/feedback alignment.
- Produce an item-by-item ledger: item ID, expected answer/reasoning, independent result, source evidence, severity, and disposition.

### C. Pedagogy and Grade-4 suitability
- Check conceptual sequence, prerequisite scaffolding, cognitive load, language clarity, examples-to-practice balance, misconception handling, retrieval, transfer, and feedback.
- Determine whether independent and transfer tasks require genuine reasoning rather than superficial number substitution.
- Verify hints support reasoning without prematurely revealing answers.
- Evaluate thematic/story mechanics against the learning objective; flag distraction, reading burden, cultural/context assumptions, or inaccessible instructions.
- Separate mathematical facts from professional pedagogical judgment.

### D. Session architecture and workload
- Reconcile chapter session counts and IDs against raw materials, thematic concept, chapter metadata, teacher map, and student-safe map.
- Verify video/guided/independent/transfer identifiers and exact prompt/hint/feedback correspondence.
- Recalculate every workload subtotal and total. Treat estimates as estimates, not measured learner timing.
- Verify manual teacher clinics are 60 minutes, with direct teaching/demo no more than 15 minutes and at least 45 minutes for student practice, feedback, and transfer.
- Detect duplicate IDs, missing/orphan sessions, mismatched prerequisites, and contradictory canonical sources.

### E. Student/teacher separation and student safety
- Inspect generated HTML and every browser-delivered asset/payload, not only source templates.
- Search for teacher-only prompts, worked answers, answer keys, rubrics, evaluator instructions, hidden DOM, comments, data attributes, source maps, encoded payloads, and premature answer-bearing feedback.
- Verify student HTML uses only approved student-safe inputs and permitted student-facing sections.
- Assess whether the privacy tests can detect leakage; recommend adversarial sentinel tests and mutation tests where missing.
- Inspect localStorage and `postMessage` data for identity scope, cross-student collision, reset behavior, and unintended disclosure.
- Check keyboard/touch/mobile behavior, semantic labels, focus, contrast, reduced motion, and no-video fallback.
- Report any behavior that permits trivial completion or progress manipulation.

### F. HTML, video, audio, and publication integrity
- Verify all online sessions have correctly mapped HTML activity, prompts, hints, evidence, and video slots.
- Do not confuse a placeholder `<video>` slot with a real media asset.
- Verify any MP4/WAV/subtitle/transcript/thumbnail only if the actual file exists and can be inspected.
- Check audio/video duration, narration coverage, scene mapping, checkpoints, subtitles, audio integrity, and visual QA when real assets exist.
- Verify YouTube publication only from real verified publication records and matching source hashes. A synthetic ID, URL, iframe, or plan is not publication evidence.
- If a real asset is absent, classify the check as `NOT_RUN` or `BLOCKED`, never PASS.

### G. Internal QA effectiveness
- Evaluate whether validators detect representative wrong answers, wrong IDs, missing sessions, workload arithmetic errors, leaked teacher sentinels, missing media, fake publication records, and invalid release metadata.
- Inspect false-positive and false-negative risks, negative tests, mutation coverage, fail-closed behavior, and reproducibility.
- Distinguish deterministic checks from checks requiring human academic judgment or real learner/media evidence.
- Recommend only focused reusable validators that prevent demonstrated gaps; do not propose unrelated tooling or documentation expansion.

## Severity

- **BLOCKER:** incorrect mathematics, material curriculum misalignment, answer leakage, unsafe student behavior/data exposure, materially false publication/release claims, or missing mandatory evidence for release.
- **MAJOR:** broken progression, mismatched prompt/key/hint, inaccessible critical interaction, workload inconsistency, or unreliable gate that could miss a blocker.
- **MINOR:** wording, formatting, or low-impact UX issue.
- **OBSERVATION:** improvement without current release impact.

## Verdict rules

Each chapter must receive exactly one:
- **PASS:** all required academic and safety checks are supported by evidence; no unresolved blocker or major finding; no missing mandatory evidence.
- **PASS_WITH_MINOR_FINDINGS:** no blocker or major finding, but minor issues remain; these must be listed and assessed for owner acceptance.
- **HOLD:** any blocker/major issue, unverified critical source claim, missing mandatory evidence, or incomplete audit scope.

Overall G04 can be called ready for owner review only when all nine chapters have chapter-level PASS (or explicitly accepted minor findings), all cross-chapter dependencies are reconciled, and no unresolved blocker remains. External audit PASS does not itself authorize final production, publication, or student release; owner approval, real media QA, and learner pilot remain separate gates.

## Required output — JSON only

Return one JSON object per chapter, followed by one batch summary object. No markdown fences or free-form commentary.

Chapter object:
{
  "schemaVersion": "1.0.0",
  "chapterCode": "G04-M01",
  "repository": "saintmi/cadas-video-production",
  "auditedCommit": "<exact SHA>",
  "verdict": "HOLD",
  "summary": "concise Indonesian summary",
  "sourceCoverage": [
    {
      "claim": "claim checked",
      "sourceReference": "exact file/source reference",
      "evidenceStatus": "EVIDENCE_PROVIDED|SOURCE_POINTER_ONLY|SOURCE_CONTENT_NOT_PROVIDED|CADAS_AUTHORED",
      "decision": "SUPPORTED|NOT_SUPPORTED|UNVERIFIED|OUT_OF_SCOPE"
    }
  ],
  "itemLedger": [
    {
      "itemId": "exact ID or heading",
      "expectedAnswerOrEvidence": "independent result",
      "observed": "what source/output contains",
      "result": "PASS|FAIL|UNVERIFIED",
      "severity": "BLOCKER|MAJOR|MINOR|OBSERVATION",
      "evidence": "exact file and quote/section; never invent line numbers",
      "recommendation": "smallest actionable recommendation"
    }
  ],
  "findings": [
    {
      "id": "AUD-M01-001",
      "severity": "BLOCKER|MAJOR|MINOR|OBSERVATION",
      "category": "SCOPE|SOURCE|MATH|PEDAGOGY|ASSESSMENT|SESSION|SECURITY|HTML|MEDIA|QA",
      "file": "exact relative path",
      "location": "heading/item ID",
      "issue": "specific defect or uncertainty",
      "evidence": "exact evidence",
      "recommendation": "smallest actionable next step"
    }
  ],
  "notRunOrBlocked": ["checks that could not be performed and why"],
  "mustRemainBlocked": ["explicit release gates"]
}

Batch summary object:
{
  "schemaVersion": "1.0.0",
  "batch": "1",
  "chapters": ["G04-M01", "G04-M02", "G04-M03"],
  "batchVerdict": "HOLD",
  "crossChapterFindings": [],
  "sharedSourceConflicts": [],
  "requiredFollowUp": [],
  "releaseGatesStillOpen": []
}

Return JSON only. Do not edit files or change any repository status.