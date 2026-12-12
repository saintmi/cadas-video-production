# G04 Batch Execution Plan — Raw Materials & Thematic Concepts

**Scope:** all nine Grade 4 Regular Mathematics chapters.  
**Rule:** finish each batch's raw materials + thematic concepts, run an independent audit, fix findings, then mark the batch review-ready. No video/HTML/Canva generation until all batches pass.

## Batch boundaries

| Batch | Chapters | Purpose |
|---|---|---|
| Batch 1 | G04-M01, G04-M02, G04-M03 | Number sense, operations, multiplication/division |
| Batch 2 | G04-M04, G04-M05, G04-M06 | Factors/patterns, fractions/representations, measurement |
| Batch 3 | G04-M07, G04-M08, G04-M09 | Geometry, data, integrated problem solving |

## Calendar/session-count rule
The controlling Class 4 mapping defines **3 online sessions + 1 manual session per subject per week**, with chapter teaching windows by month. It does not assign exactly three online sessions to each chapter. Existing H01–H03 rows are topic clusters only. Final per-chapter sessions are allocated after the approved calendar weeks and content workload are reconciled. Manual cadence is shared across the weekly subject schedule, not automatically one additional clinic per chapter. See `docs/G04-SESSION-COUNT-AUDIT.md`.

## Work sequence inside each batch
1. Verify source references and current mapping commit. Inspect official source pages directly; mark unverified page claims as pending.
2. Complete the crosswalk: source → competency → subtopic → session → evidence.
3. Revise every chapter's `raw-materials.md` in the batch: objectives, scope, prerequisites, concept sequence, methods, examples, items, answers/rubrics (private), misconceptions, hints, feedback, session map and workload.
4. Revise every matching `thematic-concept.md`: student hook/title, age-appropriate narrative, scene-level video demonstration, short think prompt, continuous explanation, correct technique and why, error/non-example, variation, HTML handoff, session practice choreography, accessibility and derivative-output requirements.
5. Reconcile raw and thematic session IDs, objectives, examples, video segments and HTML item IDs. Every core video example must map to a different but aligned HTML practice item.
6. Run academic audit and creative/instructional audit separately. Record findings by severity (BLOCKER/MAJOR/MINOR), exact file/section, evidence and correction.
7. Correct all BLOCKER/MAJOR findings and rerun audit. No self-approval: approval state stays `ACADEMIC_REVIEW` until human reviewer accepts.
8. Freeze batch document versions/hashes and mark existing downstream outputs `NEEDS_REVALIDATION`.

## Batch acceptance checklist
- [ ] All chapter sources and mapping crosswalks are verified or explicitly blocked; no fabricated citation/page.
- [ ] No competency drift or duplicate coverage across chapters.
- [ ] Session count justified by objective/practice workload, not arbitrary template.
- [ ] Every session has time budget, guided practice, independent transfer, feedback and evidence.
- [ ] Worked solutions independently recalculated/checked.
- [ ] Cara Cepat CADAS either proven and benchmarked or explicitly `NO_VALID_SHORTCUT`.
- [ ] Video demonstrates problem → technique → reasoning → answer → check → error → variation without long silent pause.
- [ ] HTML activity is a new task with input, hints, feedback and transfer; not merely a quiz after video.
- [ ] Teacher keys/rubrics are private.
- [ ] Theme does not distort academic content or introduce out-of-scope concepts.
- [ ] Accessibility and student age fit reviewed.
- [ ] Raw/thematic cross-consistency verified.
- [ ] Human academic reviewer and creative reviewer decisions recorded against version/hash.
- [ ] No video/HTML generation starts until Batch 1, 2 and 3 all pass.

## Audit artifacts per batch
Create under `production/chapters/mathematics/sd/g04-batch-0X/`:
- `BATCH-REVIEW.md` — scope, source pins, chapter statuses, decisions.
- `ACADEMIC-AUDIT.md` — source/curriculum/content/solution audit.
- `INSTRUCTIONAL-AUDIT.md` — video/HTML/session and learner experience audit.
- `FINDINGS.md` — severity, location, evidence, correction, retest.
These are batch records, not replacements for chapter dossiers.

## Stop conditions
Stop and mark `BLOCKED_SOURCE` if official source scope is ambiguous or inaccessible. Do not invent content to keep production moving. A batch cannot be PASS while any BLOCKER/MAJOR remains or human approval is missing.
