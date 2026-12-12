# G04 Integrated Curriculum-to-Production Audit

**Date:** 2026-12-12  
**Scope:** G04-M01–M09, Mathematics SD Grade 4  
**Mapping source:** `saintmi/cadas-cara-cerdas` — `docs/materi/reguler/matematika/SD/Kelas 4/MATERIAL-MAPPING-KELAS-4.md`  
**Mapping revision:** main was inspected during this audit; prior dossier baseline records commit `cfd5aedd94476c491748a7e391342fe54757540e`. The current file content must be pinned to a commit SHA before academic lock.

## 1. Mapping coverage

| Chapter | Mapping scope | Required boundary / audit focus | Current decision |
|---|---|---|---|
| M01 | Bilangan cacah sampai 10.000 | Reading/writing, place value, compare/order, compose/decompose, estimation. Do not absorb operations/factors from later chapters. | Content direction owner-accepted; source-page crosswalk open. |
| M02 | Addition/subtraction to 1,000 | Meaning, mental strategies, algorithms, regrouping, estimation, one/two-step contexts. | Revised; primary-source and session-load review open. |
| M03 | Multiplication/division to 100 | Arrays, equal groups, repeated addition, partitive/quotitive division, inverse relation, remainder. | Revised; primary-source and session-load review open. |
| M04 | Factors, multiples, number patterns | Simple factors/multiples, additive patterns, unknown values in equations. Exclude formal prime factorization/KPK-FPB algorithms. | Revised; factor-pair strategy remains candidate pending developmental pilot/review. |
| M05 | Early fractions, decimals, percent | Unit fractions/same denominator, equivalence, concrete links to decimals/percent. Avoid premature unlike-denominator algorithms. | Revised; mapping interpretation and source terminology need reviewer. |
| M06 | Measurement and estimation | Length cm/m, mass g/kg, unit relations; area/volume estimation with non-standard and simple standard units. | Revised; area/volume scope and vocabulary need reviewer. |
| M07 | 2D/early 3D geometry | Triangle/quadrilateral/polygon properties, composition/decomposition in multiple ways, early solids. Exclude formal angle/area/perimeter/complex nets. | Revised; solids list and Q07 cube property held for source confirmation. |
| M08 | Data and representation | Order/compare/present/analyse/interpret tables, picture diagrams, pictograms, bar charts with one-unit scale. | Revised; terminology, labels, pictogram and scale crosswalk open. |
| M09 | Integrated problem solving | Contextual tasks combining number, operations, early fractions, measurement, geometry and data. | Revised; rubric and breadth of integration need academic review. |

This confirms high-level topic coverage against the inspected mapping text only. It does not establish that every sub-competency, source-page reference, or assessment standard has been verified.

## 2. Progression and dependency audit

The mapping states these explicit prerequisite relationships:
- Place value, repeated addition and equal grouping precede multiplication/division.
- Equal sharing/division and the meaning of a whole precede fractions.
- Concrete square/cubic unit iteration precedes area/volume work.
- Mastery support is required for regrouping, remainder meaning, fraction equivalence, unit conversion and scale interpretation.
- Placement/bridge work is required where Phase A prerequisites are not secure.

**Required production implication:** each chapter dossier must include a short prerequisite diagnostic and a remediation route. M09 must not be used to conceal missing prerequisites; it should reveal and route them.

## 3. Session-count and workload decision

The mapping provides month windows and minimum mastery evidence, not a locked number of sessions per chapter. Therefore:
- H01/H02/H03 labels and their subdivisions remain topic clusters, not approved session counts.
- Monthly windows (July through May) are pacing targets, not proof of available teaching weeks.
- The pinned Chapter Session Planning document establishes a **48-session planning baseline** for G04: 36 online + 12 manual, distributed 4/8/8/4/8/4/4/4/4 across M01–M09. This is an initial allocation, not a rigid quota or academic approval.
- Exact dates and actual workload remain open. Reconcile the baseline to the partner school's selected 5-day/6-day calendar, holidays, assessment windows and school events; then validate manual, online, independent practice, remediation and assessment time separately.
- Each proposed session must include objective IDs, prerequisite status, teacher minutes, student practice minutes, item count, feedback/retry time, and mastery evidence.

**Status: OPEN — calendar and workload model required before locking sessions.**

## 4. Cross-chapter production traceability

For each learning objective, the production matrix must link:
`LO_ID → mapping/source reference → raw-material section → worked-example ID → thematic storyboard segment → distinct HTML task ID → hint/feedback ID → mastery evidence → reviewer decision`.

Current batch dossiers have been revised to improve video demonstration and distinct HTML transfer tasks. This integrated audit has not yet verified all links bidirectionally for all nine chapters. Do not infer complete traceability from the presence of appendices.

## 5. Backtest versus academic evidence

| Evidence | Result | What it proves |
|---|---|---|
| Batch 1 arithmetic regression | 14/14 PASS | Selected calculations/logic checks are internally consistent. |
| Batch 2 arithmetic/representation checks | 15/15 PASS | Selected checks pass; not source or pedagogy approval. |
| Batch 3 calculations/logic checks | 15/15 PASS | Selected checks pass; not source or pedagogy approval. |
| CI runs #499–#508 | SUCCESS | Repository automation passed for those runs. |
| Owner acceptance Batch 1 | RECORDED | User accepted the revised Batch 1 working content direction. |
| Official source-page verification M01–M09 | OPEN | Not yet established. |
| Independent academic/instructional review | OPEN | Not yet recorded. |
| Calendar-backed session allocation | OPEN | Not yet calculated/approved. |

## 6. Release decision

**Integrated G04 status: NOT READY FOR DERIVATIVE PRODUCTION.**

Batch 1 has owner acceptance but source/instructional checks remain open. Batches 2 and 3 are revised with pending source, academic and instructional review. No MP4/HTML/Canva final generation should be treated as authorized from this audit alone.

## 7. Next closure sequence
1. Pin current mapping and authoritative source versions/commits.
2. Verify page/section crosswalk for each chapter and resolve terminology/scope findings.
3. Build a single G04 learning-objective and assessment traceability matrix.
4. Calculate session workload against the actual Balikpapan 2026/2027 calendar and approved weekly delivery rhythm.
5. Obtain independent academic and instructional review; record named role, date, evidence and decision.
6. Only then update batch status and authorize derivative production.


## 8. Source inventory — references dossier review

The nine `references.md` files were read directly on `main`. Findings:
- M01 has a detailed source package path in the mapping repository and names the official Grade 4 Mathematics student book and 2025 Mathematics Phase A–F guide. However, the A–D versus A–I crosswalk and printed page numbers are explicitly unverified. M01 remains source-review open.
- M02 and M03 explicitly state that no chapter-specific canonical source package was found at the pinned mapping commit. Their worked examples are CADAS pedagogical drafts based on the mapping, not quotations from a separate official chapter specification.
- M04–M09 each cite the pinned CADAS mapping as the controlling scope, but their own references.md files state that detailed chapter specifications/source crosswalks still need review. Specific open interpretation points are recorded for M05 (fraction wording), M06 (measurement terminology/scope), M07 (solid-shape list/Q07), M08 (representation terminology/scale) and M09 (assessment rubric).
- The mapping repository main commit inspected is `cfd5aedd94476c491748a7e391342fe54757540e` (dated 2026-12-11); it is also the commit recorded by the dossier references. No later mapping commit was found at inspection time.

**Decision:** mapping coverage is a valid CADAS operational baseline, but it is not sufficient by itself to claim textbook page-level alignment for M02–M09. Preserve that distinction. Where the mapping is the only controlling specification, label content as CADAS-designed material aligned to mapping, not as content sourced from a chapter in a textbook.

## 9. Balikpapan 2026/2027 calendar evidence

The official Disdikbud Kota Balikpapan calendar landing page was located:
- https://disdikbud.balikpapan.go.id/kalender-pendidikan-tahun-ajaran-2026-2027
- It displays two official calendar images: 5-day effective-learning week and 6-day effective-learning week.
- The page links a Google Drive folder titled “KALDIK 2026-2027”.
- The calendar image marks the first school day in July 2026, semester reporting/holidays, national/religious holidays, assessment windows and end-of-year reporting/holiday periods.
- The 5-day image's numbered effective-learning days reach 121; the 6-day image reaches 136. These are day counters in the calendar graphic, not a direct count of weekly CADAS meetings.

**Planning rule:** use the official 5-day or 6-day calendar version matching the partner school's actual schedule. Until the partner school's weekly schedule is confirmed, do not choose one silently. Calendar markings are school calendar evidence; CADAS tutoring sessions (one manual plus three online activities per subject per week) are a separate delivery layer and must be scheduled around school closures and assessment periods.

The current mapping's month windows (M01 July; M02 July–August; M03 August; M04 September; M05 October; M06 January; M07 February; M08 March–April; M09 May) are pacing intentions. They must be reconciled to the selected calendar image and actual weekly tutoring availability before session counts are locked.

## 10. Evidence ledger — next verification work

| Area | Evidence currently available | Gap before closure |
|---|---|---|
| M01 | Official book and 2025 guide named; CADAS source-package path identified | Open exact official PDF and verify printed/page-image references plus A–D/A–I crosswalk |
| M02–M03 | Pinned mapping and mathematical draft examples | Identify and pin official source/ATP support for each objective; distinguish curriculum-level alignment from textbook chapter sourcing |
| M04 | Pinned mapping scope | Primary-source/curriculum evidence for simple factors, multiples, additive patterns and unknown values |
| M05 | Pinned mapping scope and documented working interpretation | Reviewer decision on phrase “pecahan pembilang satu dan penyebut sama”; source terminology for decimal/percent concrete model |
| M06 | Pinned mapping scope | Source confirmation for area/volume estimation and terminology |
| M07 | Pinned mapping scope | Source confirmation of early 3D solids and whether cube property item Q07 is in scope |
| M08 | Pinned mapping scope | Source confirmation of picture diagram/pictogram/bar chart one-unit scale terminology and expected interpretation |
| M09 | Integrated mapping statement | Rubric and evidence criteria derived from component competencies, reviewed independently |
| Calendar | Official Disdikbud Balikpapan calendar page and 5-/6-day calendar images | Confirm which calendar variant applies to the partner school and its actual weekly CADAS schedule |

