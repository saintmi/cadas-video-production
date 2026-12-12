# G04 Iterative Internal Backtest + External LLM Audit Protocol

**Repository:** https://github.com/saintmi/cadas-video-production  
**Branch policy:** `main` only. Do not create a feature branch.  
**Scope:** G04-M01–M09, executed in three mandatory batches.  
**Governing authoring standards:**
- `docs/RAW-MATERIALS-GENERATION-STANDARD.md`
- `docs/THEMATIC-CONCEPT-GENERATION-STANDARD.md`
- `docs/G04-REVISION-AND-AUDIT-PLAN.md`
- `docs/G04-SESSION-COUNT-AUDIT.md`
- `docs/G04-SESSION-ARCHITECTURE.md`
- `docs/G04-CROSS-CHAPTER-COHERENCE.md`

## 1. Authority and precedence

1. Pinned official curriculum/source documents and approved CADAS mapping.
2. Latest approved chapter raw materials.
3. Matching latest thematic concept, which must derive from the raw materials.
4. Video script/storyboard/scene manifest.
5. Integrated student HTML package.
6. Generated media, metadata and release artifacts.

Never allow a derivative video or HTML package to introduce, omit, contradict or silently reinterpret the current raw-materials or thematic-concept documents. A change to either governing document invalidates all affected derivatives until revalidated.

## 2. Mandatory iterative loop

For each batch:
1. Read the latest standards and all raw-materials, thematic-concept and references files for every chapter in the batch directly from GitHub `main`.
2. Revise the raw materials and thematic concepts; do not begin final video/HTML/Canva production.
3. Run internal backtests, including deterministic calculations, source/curriculum crosswalk, session counts, instructional choreography, and cross-chapter consistency.
4. If any internal gate fails, revise and rerun the complete affected regression set. Do not send an internally failing batch as if it were ready.
5. When internal checks pass, give the external LLM the batch-specific prompt below. The LLM must inspect the repository directly, not merely audit a pasted summary.
6. Record its exact model/provider, date, inspected commit SHA, report, findings, severity and exact file/line evidence.
7. Resolve every BLOCKER and MAJOR finding; resolve MINOR findings or document a justified deferral that does not affect correctness, clarity, accessibility or production.
8. Rerun internal backtests after every correction.
9. Send a follow-up external audit prompt against the new commit. The external reviewer must verify the correction and check for regressions in related files and adjacent chapters.
10. Repeat until external audit reports PASS with zero unresolved findings and internal backtests pass on the exact same commit.
11. Record human academic and instructional approval separately. External LLM PASS is not a substitute for human approval.

## 3. Mandatory backtest dimensions

| Gate | Required test | Failure examples |
|---|---|---|
| Source fidelity | Every scope/claim maps to pinned source or traceable approved interpretation | invented page, unsupported term, wrong phase |
| Curriculum boundary | Scope and exclusions match Regular Grade 4 Phase B | importing TKA/Fase C topics |
| Raw-material correctness | Definitions, notation, worked examples, answer keys and accepted alternatives are correct | wrong calculation, incomplete definition |
| Cara Cepat CADAS | proof/domain/edge cases/benchmark/reviewer state or explicit NO_VALID_SHORTCUT | unproven trick labelled approved |
| Theme fidelity | Theme is age-appropriate and maps to each objective without distorting mathematics | story mechanic changes quantities or introduces concepts |
| Video teaching quality | Problem → brief think prompt → continuous demonstration → method and rationale → answer/check → common error → variation | passive slides, unexplained answer, long silent pause |
| Immediate HTML handoff | Video is embedded in one integrated HTML experience; immediately followed by a new parallel task, guided input, progressive hints, explanatory feedback, independent practice and transfer | video detached from practice, same question repeated, quiz-only page |
| Session architecture | Match canonical 48-session allocation and cycle contract; activity-level minutes/workload realistic | 3-session chapter where 2 cycles are allocated |
| Raw/theme synchronization | Identical session IDs, objective, example, video segment, HTML item, hint/feedback, evidence and time budget | mismatched IDs or changed numbers |
| Cross-chapter coherence | Prerequisites, sequence, terminology, theme world, scope and non-duplication align M01→M09 | teaching a prerequisite later, duplicated or missing scope |
| Mastery evidence | Separate concept, standard method, approved fast method, independent solving, fluency if relevant, retention | treating view/completion/one item as mastery |
| Accessibility and age fit | captions/transcripts, keyboard/touch, focus, reduced motion, text alternatives, contrast, humane feedback | colour-only instruction, inaccessible drag-only task |
| Privacy and release boundary | student assets contain no teacher keys/rubrics; no premature publish | public answer key or release claim without approval |

## 4. Session-count invariants

Canonical G04 allocation: M01=4, M02=8, M03=8, M04=4, M05=8, M06=4, M07=4, M08=4, M09=4; total 48 (36 online + 12 manual). One cycle = O1 Explain + O2 Guided Practice + O3 Apply & Reason + Manual Teacher Clinic. Do not treat topic clusters or video counts as sessions.

## 5. Severity and PASS rules

- **BLOCKER:** source/academic error, wrong answer, scope violation, missing required cycle/session, misleading teaching, or unsafe release/privacy issue.
- **MAJOR:** broken video-to-HTML learning chain, session workload mismatch, serious raw/theme inconsistency, missing mastery evidence, inaccessible core task.
- **MINOR:** editorial or low-impact consistency defect.
- **PASS:** all internal checks pass; external LLM confirms no unresolved BLOCKER/MAJOR/MINOR findings; all corrections are verified on the same commit; human approval is separately recorded.
- **NOT PASS:** any unresolved finding, missing evidence, unavailable source, or audit performed on a stale commit.
- **BLOCKED_SOURCE:** source cannot be inspected or its scope cannot be established. Never convert this to PASS by inference.

## 6. External audit prompts

### Batch 1 — G04-M01–M03

You are an independent academic and instructional auditor. Inspect the live repository directly: https://github.com/saintmi/cadas-video-production. Work only on the current `main` commit. Read the two governing standards, revision plan, session count audit and canonical session architecture first. Then inspect all files in:
- `production/chapters/mathematics/sd/g04-m01/`
- `production/chapters/mathematics/sd/g04-m02/`
- `production/chapters/mathematics/sd/g04-m03/`

Also inspect the pinned mapping and source references linked by each `references.md`. Do not assume source pages are verified unless the repository evidence proves direct inspection. Audit M01 number/place value/zero/decomposition/comparison/estimation; M02 operation meaning/regrouping/mental compensation/estimation/one- and two-step stories; M03 arrays/groups/repeated addition/partitive and quotitive division/inverse relationship/remainders. Recalculate every example and answer independently. Verify the 4/8/8 session allocations, all O1/O2/O3/manual IDs and activity-level workload, the complete video worked-example choreography, and the distinct immediate HTML tasks with hints/feedback/transfer. Check prerequisites and handoff across M01→M02→M03. Inspect actual file contents and cite exact paths and line ranges. Do not edit files. Return a structured report: inspected commit SHA; PASS/NOT PASS/BLOCKED_SOURCE; gate-by-gate table; each finding with severity, file, line, evidence, correction; arithmetic retest; session-count reconciliation; cross-chapter dependency findings; and exact conditions for PASS. Do not give a generic approval.

### Batch 2 — G04-M04–M06

Inspect the live repository directly: https://github.com/saintmi/cadas-video-production, current `main` commit. Read the governing standards, G04 revision plan, session count audit and canonical session architecture. Inspect every file under:
- `production/chapters/mathematics/sd/g04-m04/`
- `production/chapters/mathematics/sd/g04-m05/`
- `production/chapters/mathematics/sd/g04-m06/`

Inspect pinned mapping/source references; verify that source claims and page citations are actually evidenced. Audit M04 factor/multiple distinction, additive/growing patterns and unknown values; M05 equal whole/equal parts, unit fractions, same-denominator comparison, equivalence and only concrete fraction-decimal-percent links; M06 cm/m, g/kg, estimation, length/area/volume distinctions and units. Recalculate every visible numerical example, item, key and feedback. Verify allocations 4/8/4, all required cycle session IDs, time budgets, video demonstrations, immediate new HTML practice, staged hints, explanatory feedback, independent transfer and teacher evidence. Check dependency handoff from M03→M04→M05→M06 and no out-of-scope Fase C/TKA material. Inspect actual repository files, cite exact path/line evidence, do not edit. Return inspected SHA, gate-by-gate PASS/NOT PASS/BLOCKED_SOURCE, severity-ranked findings, calculation retests, session audit and exact conditions to pass. Do not mark PASS if source or workload evidence is missing.

### Batch 3 — G04-M07–M09

Inspect the live repository directly: https://github.com/saintmi/cadas-video-production, current `main` commit. Read all governing standards, G04 revision plan, session count audit and canonical session architecture. Inspect every file under:
- `production/chapters/mathematics/sd/g04-m07/`
- `production/chapters/mathematics/sd/g04-m08/`
- `production/chapters/mathematics/sd/g04-m09/`

Verify source mapping and scope; audit M07 shape classification by properties/orientation, composition/decomposition and approved solids; M08 tables, picture charts, pictographs, one-unit bar scale and bounded claims; M09 integrated problem solving using only previously taught G04 competencies. Recalculate every number and answer, verify every diagram/data label and unit, and ensure no M09 item requires a concept not approved in M01–M08. Verify allocations 4/4/4, session IDs, workload, O1 teaching, O2 guided practice, O3 transfer, manual evidence review, video-to-new-HTML-task continuity, hints, feedback and mastery. Check coherence across all M01–M09, including no missing prerequisite, scope duplication or theme inconsistency. Inspect repository files directly and cite exact paths/line evidence. Do not edit. Return inspected SHA, gate-by-gate status, severity-ranked findings, calculation/data retests, session reconciliation, dependency matrix and exact PASS conditions.

### Follow-up audit after corrections

Reopen the live repository directly and identify the new `main` commit SHA. Read the prior external audit report and the corrected files, but do not trust the author's statement that an issue is fixed. Independently verify each previous finding against the changed lines and rerun the relevant calculations, source checks, session IDs, workload, video-to-HTML mapping and adjacent-chapter regression checks. Inspect all files that depend on a changed raw-material or thematic-concept decision, including the corresponding references, storyboard/script/manifest and HTML package if present. Identify newly introduced defects. Return a finding-by-finding matrix: previous finding, expected correction, evidence observed, retest result, regression result, status. PASS only if every prior finding is demonstrably resolved, no new BLOCKER/MAJOR/MINOR finding remains, and the inspected commit SHA is stated. Otherwise NOT PASS and produce the next correction list. Do not edit files or substitute a summary for repository inspection.

## 7. Audit handoff and evidence

Save each external report under the corresponding batch dossier as `EXTERNAL-AUDIT-R<n>.md`. Include provider/model, run date, inspected commit SHA, exact prompt version, report text and findings. The internal operator then updates `FINDINGS.md`, fixes the repository, reruns internal backtests and requests the next external audit. Never claim an external audit was performed until its report is received and tied to a commit.


## 8. External execution availability — 2026-12-12

A Claude Sonnet 4.6 call through the connected Vercel AI Gateway was attempted for Batch 1 against the current GitHub snapshot. The provider returned HTTP 403 and stated that a payment method must be added to the Vercel dashboard to enable AI Gateway credits. No external audit was executed and no report exists. Do not label any batch externally audited or PASS.

**Required direct-repository route:** run the batch prompts in Section 6 from Claude Code with `saintmi/cadas-video-production` opened at the current `main` branch and repository read access. Claude Code must report the exact `git rev-parse HEAD`, inspect the live files itself, and cite paths/line ranges. Do not paste a manually written summary as a substitute. If the Vercel Gateway is later enabled, the automated alternative is to fetch complete files from GitHub and send them as snapshot context; record that it is snapshot-fed, not live browsing.
