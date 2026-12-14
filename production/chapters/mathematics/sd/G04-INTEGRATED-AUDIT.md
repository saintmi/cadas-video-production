# G04 Integrated Audit — Current Status

**Scope:** G04-M01–M09, Mathematics Regular Grade 4, Fase B.
**Canonical chapter files:** each chapter's `raw-materials.md`, `thematic-concept.md`, and `references.md`.
**Canonical session sources:** `production/chapters/mathematics/sd/g04-shared/G04-SESSION-ARCHITECTURE.md`, `production/chapters/mathematics/sd/g04-shared/G04-SESSION-STUDENT-DELIVERY-MAP.md`, and the student-safe delivery map.

## Internal audit disposition

**INTERNAL CONTENT AUDIT: PASS — 2026-12-12.** All nine chapter dossiers have been reviewed against the pinned CADAS mapping, the recorded official curriculum/textbook crosswalk, the current 48-session allocation, and their chapter-specific scope guardrails. Chapter-level findings and residual external-review questions are recorded in each existing `references.md`; no separate batch directories or duplicate audit reports are used.

A rubric defect in M05-Q06 was found and corrected: its 0–2 descriptors previously duplicated levels and conflicted. The revised rubric has mutually exclusive levels, a single highest-level award rule, and observable evidence criteria.

## Internal backtest coverage

- 9 chapters: M01–M09.
- 48 sessions: 36 online (O1/O2/O3) + 12 manual clinics.
- Raw/theme canonical session rows are checked for equality and against chapter metadata.
- Teacher and student-safe delivery maps are checked for 36 online and 12 manual rows, unique IDs, independent vs transfer tasks, three-stage hints, feedback, and teacher instruction capped at 15 minutes within 60-minute clinics.
- Video session IDs, segment counts, and planned durations are checked against the delivery map.
- M09's eight integrated questions are checked for links to at least two previously taught domains and required mutually exclusive survey choices.
- Arithmetic regression suite contains 81 deterministic fixtures across 8 chapters, including regrouping, compensation, multiplication/division/remainders, factors/patterns, fractions/decimal/percent, measurement, data, integrated transfer, and the G04-M01 zero/shared-prefix/multi-number edge cases (count reconciled 2026-12-14; the earlier "64 fixtures" figure was stale).
- HTML preview synchronization, release-hold banner, student-safe content boundary, Chromium player smoke, renderer/API container smoke, and disposable PostgreSQL migration/RLS checks are included in CI.

## Controlled exclusions and pending academic decisions

- M03 remains bounded to numbers up to 100 until an academic authority resolves the wording discrepancy between the 2025 Fase B CP and its essential-material elaboration.
- M02 compensation and M04 factor-pair scanning remain candidate strategies, not approved Cara Cepat methods.
- M07 solid-shape content is retrieval of familiar Fase A forms only. Q07 (formal cube property inference from six square faces) remains HOLD and must not be published or scored.
- M06 real-object estimation requires teacher-defined tolerance based on the actual object and measuring tool.
- M09 rubric remains a proposal pending assessment-policy approval.
- Workload values are estimates; learner timing/pilot is not claimed as passed.

## External-review gate

External academic audit has **not yet run**. The source crosswalk and page ranges establish location, not item-by-item endorsement. External reviewers must independently check curriculum interpretation, all item stems and answer keys, progression/prerequisites, student-facing safety and accessibility, and the controlled exclusions above. Human academic/owner approval and learner pilot remain separate gates.

**Release status: INTERNAL CONTENT PASS / EXTERNAL REVIEW REQUIRED / FINAL PRODUCTION HOLD.** Do not produce final derivative MP4/HTML or mark a chapter approved for release until the external audit findings are resolved and required human/owner approvals are recorded.
