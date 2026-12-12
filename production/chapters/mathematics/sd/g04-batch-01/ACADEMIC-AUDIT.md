# Batch 1 Academic Audit — G04-M01–M03

Date: 2026-12-12  
Audit result: **NOT PASS — BLOCKED_SOURCE / CONTENT REVISION REQUIRED**  
Audited inputs: current `references.md`, `raw-materials.md`, `thematic-concept.md` for M01–M03 and pinned CADAS Class 4 mapping commit `cfd5aedd94476c491748a7e391342fe54757540e`.

## Findings

| ID | Severity | Chapter | Finding | Required correction / retest |
|---|---|---|---|---|
| B1-A01 | BLOCKER | M02 | References only pin the CADAS mapping; no chapter-specific official source/curriculum crosswalk or primary source pages are pinned. | Find and pin authoritative source(s), verify exact scope, or retain BLOCKED_SOURCE. |
| B1-A02 | BLOCKER | M03 | References only pin CADAS mapping; no chapter-specific official source/curriculum crosswalk or primary source pages are pinned. | Find and pin authoritative source(s), verify exact scope, or retain BLOCKED_SOURCE. |
| B1-A03 | MAJOR | M01 | References explicitly say A–D vs book A–I crosswalk and printed page numbers remain unverified. | Verify PDF page images/text and record precise page/section evidence. |
| B1-A04 | MAJOR | M02 | H03 overloads mental strategies, compensation, estimation and 1–2-step word problems into one row. | Split topic cluster into separately teachable session candidates; allocate actual sessions only after calendar/workload analysis. |
| B1-A05 | MAJOR | M01–M03 | Session maps omit per-activity minutes, workload/item count, staged hint/feedback sequence and unique HTML practice item IDs. | Add complete session contracts; do not infer final count from H01–H03 labels. |
| B1-A06 | MAJOR | M01–M03 | Draft examples are not consistently linked to storyboard example IDs and distinct new HTML transfer items. | Build one traceability matrix per chapter and cross-check both directions. |
| B1-A07 | MAJOR | M01–M03 | Candidate methods are not backed by student pilot/efficiency evidence and reviewer approval. | Keep CANDIDATE/NO_VALID_SHORTCUT status; do not label Cara Cepat CADAS APPROVED. |
| B1-A08 | MINOR | M01–M03 | Theme packages propose a video/module count before final calendar session allocation. | Label asset count as media proposal only, independent of session count. |

## Mathematical spot-checks

The following arithmetic was recalculated independently:
- M01: 4.052 = 4.000 + 50 + 2; 4.052 = 4.000 + 40 + 12; 4.860 rounded to nearest hundred = 4.900; distances 40 and 140.
- M02: 248 + 135 = 383; 402 − 178 = 224; 199 + 36 = 235; 398 + 205 = 603; 286 + 147 − 95 = 338; 602 − 298 = 304; 385 + 168 − 219 = 334; 700 − 299 = 401.
- M03: 4×6 = 24; 24÷4 = 6; 26÷6 = 4 remainder 2; 7×6 = 42; 45−42 = 3.

These spot-checks establish arithmetic consistency only. They do not verify curriculum scope, source alignment, age appropriateness, misconception coverage or student learning efficacy.

## Corrections completed in this audit pass
- Corrected batch status to NOT PASS, not IN_PROGRESS/PASS ambiguity.
- Reclassified H01–H03 as topic clusters; no chapter session count is approved.
- Identified M02 H03 overload and required H04 candidate for contextual word-problem transfer.
- Required each session to contain a video worked example, brief active think prompt, continuous technique demonstration, why it works, answer verification, common error, variation, guided practice, and a different HTML practice task with staged hints/feedback.
- Preserved source blockers; no unsupported source citations or fabricated page references were added.

## Retest decision
**NOT PASS.** No BLOCKER can be closed by arithmetic checks or CI success. M02/M03 source crosswalk and M01 source-page verification remain open. Academic approval remains pending. Batch 1 must not trigger video/HTML/Canva generation.


## Retest addendum — source crosswalk reconciliation (2026-12-12)

The original findings B1-A01, B1-A02 and B1-A03 are stale as written and must not be treated as current missing-crosswalk blockers:

- **M01:** references.md now records the official textbook crosswalk A–D, printed pp. 4–27. The official PDF table of contents and section headings confirm A starts p. 4, B p. 12, C p. 16, D p. 24. This closes the missing page-range crosswalk finding only; item/activity-to-source verification remains open.
- **M02:** references.md records E–F, printed pp. 28–38 (addition and subtraction up to 1,000). This closes the missing chapter-level crosswalk finding only; item-level validation remains open.
- **M03:** references.md records G–H, printed pp. 39–47 (multiplication and division up to 100). This closes the missing chapter-level crosswalk finding only; item-level validation remains open. The 2025 guide discrepancy between CP and essential-material elaboration remains documented; do not widen the boundary beyond 100 without academic decision.

The official PDF is the 2022 Matematika untuk SD/MI Kelas IV, Hobri dkk. The checked table of contents is printed page v (PDF page 4); the A–D section headings are printed pp. 4, 12, 16 and 24 respectively. Source location verification does not itself approve the CADAS partition or every derived task.

### Current Batch 1 disposition after reconciliation

- Missing chapter-level crosswalk for M02/M03: **CLOSED**.
- M01 missing printed page-range crosswalk: **CLOSED**.
- Exact item/activity source traceability and academic content review: **OPEN**.
- M02 H03 overload: **REVISED** into H03A/H03B topic clusters; confirm workload and distinct session design in the delivery map.
- Activity-level time estimates exist in the canonical delivery map (O1/O2 = 20 min; O3 = 25 min; manual clinic = 60 min) but are **NOT PILOT-VALIDATED**.
- Full student journey and item-level raw/theme/video/HTML traceability require further audit.
- Cara Cepat methods remain candidate or NO_VALID_SHORTCUT; no unapproved method may be represented as approved.
- Independent external LLM audit and named human academic approval remain **NOT RUN / PENDING**.

**Overall Batch 1: NOT PASS / HOLD.** Do not retain the obsolete claim that M02/M03 have no chapter-level source crosswalk. Do not promote the batch to PASS on the basis of page-range verification or arithmetic regression alone.


## Retest addendum — method terminology and video plan (2026-12-12)

- M01's left-to-right place-value comparison is now classified as the **standard comparison routine**, not a separate Cara Cepat shortcut. The mathematical justification was corrected: one unit at the first differing place exceeds the maximum combined value of all lower places. No special shortcut is approved for M01.
- The M01/M02/M03 theme video packaging now reconciles with the canonical delivery map: M01 = 3 session segments / 17 planned video minutes; M02 and M03 = 6 segments / 34 planned video minutes each. These are planning estimates, not finished assets.
- The crosswalk page-range findings for M01–M03 are closed as documented in the source-reconciliation addendum. Item-level source traceability remains open.
- A CI regression now checks video IDs, segment counts and planned durations across all nine chapters. Latest run #574 on commit eb2fd05824109a727b028577ae44e6ce70d215bb passed the new video/session-plan step; final overall run status must be checked on the latest main commit.

Batch 1 remains **NOT PASS / HOLD** pending item-level academic review, learner-pilot validation, full storyboard/HTML traceability, independent external review and human academic approval.
