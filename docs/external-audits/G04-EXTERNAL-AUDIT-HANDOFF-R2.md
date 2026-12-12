# G04 External Audit Handoff — Revision 2

**Repository:** https://github.com/saintmi/cadas-video-production  
**Required audit baseline:** `c76f002ec997bdad878f3b829012be83ddd89dae`  
**Required mode:** direct live repository inspection using Claude Code (or another external LLM with GitHub repository access). Do not use a manually supplied summary as a substitute.

## Execution instructions for the external auditor

1. Clone/open the repository and check out the latest `main`.
2. Record `git rev-parse HEAD`. If it differs from the required baseline above, audit the actual latest `main` and record the exact SHA; do not audit stale content.
3. Read these governing documents first:
   - `docs/RAW-MATERIALS-GENERATION-STANDARD.md`
   - `docs/THEMATIC-CONCEPT-GENERATION-STANDARD.md`
   - `docs/G04-BATCH-PLAN.md`
   - `docs/G04-REVISION-AND-AUDIT-PLAN.md`
   - `docs/G04-SESSION-COUNT-AUDIT.md`
   - `docs/G04-SESSION-ARCHITECTURE.md`
   - `docs/G04-SESSION-DELIVERY-MAP.md`
   - `docs/G04-SESSION-STUDENT-DELIVERY-MAP.md`
   - `docs/G04-CROSS-CHAPTER-COHERENCE.md`
   - `docs/G04-INTERNAL-BACKTEST-REPORT.md`
4. Run the three independent batch audits using the full prompts in Section 6 of `docs/G04-ITERATIVE-AUDIT-PROTOCOL.md`:
   - Batch 1: M01–M03
   - Batch 2: M04–M06
   - Batch 3: M07–M09
5. For every batch, inspect all files under its three chapter folders, including `references.md`, `raw-materials.md`, `thematic-concept.md`, `chapter.json`, item banks, storyboard/script/manifest/output files and prior audit records. Inspect exact source files/pages linked by `references.md`; do not assume a cited source was verified just because a URL or page number is present.
6. Independently recalculate every worked example, independent item, transfer item, key and accepted response. Verify item wording, units, assumptions, diagrams, scope and plausible misconceptions.
7. Audit the actual teaching sequence: student hook → concept explanation → worked problem → brief think prompt → continuous narrated technique demonstration → rationale → answer verification → common error → meaningful variation → immediate new guided HTML task → progressive hints/feedback → independent practice → transfer → evidence.
8. Reconcile all session IDs, counts, workload and cycle sequence against the canonical allocation. The target is M01=4, M02=8, M03=8, M04=4, M05=8, M06=4, M07=4, M08=4, M09=4 (48 total: 36 online + 12 manual). Do not treat this allocation as calendar validation: check whether actual workload/date assumptions are supported.
9. Compare raw/theme rows bidirectionally. Check every video worked example against a distinct but aligned guided HTML task; ensure independent and transfer tasks are not duplicates and transfer changes context/structure.
10. Audit cross-chapter progression M01→M09, with special attention to prerequisites, duplicated scope, terminology, Numeria theme continuity, and M09 using only already-taught concepts.
11. Student/teacher content boundary: verify that the student generator reads only the student-safe map and that generated HTML/preview contains no teacher answer keys or rubrics. Treat any answer-key leakage into learner-facing output as a content-release blocker. Repository visibility is outside this academic/instructional audit scope.
12. Do not edit the repository. Do not accept CI as proof of academic correctness. Do not claim that the preview is an interactive player or that planned videos exist as final assets.

## Required report format

For each batch, return:
- exact repository URL, branch and inspected commit SHA;
- PASS / NOT PASS / BLOCKED_SOURCE;
- gate-by-gate result for source, academic correctness, calculations, session count, workload, video pedagogy, HTML handoff, hints/feedback, evidence, thematic quality, cross-chapter coherence, privacy and derivative outputs;
- each finding with severity (BLOCKER/MAJOR/MINOR), exact path and line range, evidence, consequence and required correction;
- a calculation table showing prompt, independently recomputed answer, stored key, result;
- session reconciliation table and actual time-budget sum;
- raw/theme/video/HTML traceability exceptions;
- exact conditions for PASS.

A batch may be PASS only if there are no unresolved BLOCKER, MAJOR or MINOR findings, all source evidence is verified, and the report is tied to the inspected commit. If sources are unavailable, use BLOCKED_SOURCE. Do not use vague approval language.

## Follow-up audit loop

After internal corrections, fetch the latest `main` SHA and rerun the affected internal backtests first. Then ask the external auditor to reopen the live repository and verify each prior finding against the new commit, including regression checks for adjacent chapters and derivative outputs. Repeat until all three batch reports and the integrated report are PASS. The external auditor must not edit the repository.

## Current known state (author's evidence; independently verify)

- CI run #568 on `c76f002ec997bdad878f3b829012be83ddd89dae`: SUCCESS across all five jobs.
- 18/18 raw/theme session rows matched exactly; 48 unique sessions; 36 online + 12 manual.
- Delivery map contains 144 unique online activity IDs across video, guided HTML, independent and transfer tasks.
- The student preview builder reads `G04-SESSION-STUDENT-DELIVERY-MAP.md`, not the teacher/QA master.
- Workload estimates are not learner-pilot validated.
- Final video assets and the interactive student player are not yet implemented.
- Student-safe map/generator separation is an explicit acceptance check; inspect learner-facing artifacts for answer-key leakage.
- Academic reviews remain PENDING; external audits remain NOT_RUN.

These are claims to verify, not instructions to accept.
