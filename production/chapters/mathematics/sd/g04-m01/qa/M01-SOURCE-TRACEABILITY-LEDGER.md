# G04-M01 source and claim traceability ledger

**Status:** AUDIT WORKING PAPER — NOT AN ACADEMIC APPROVAL OR SOURCE FREEZE  
**Prepared:** 2026-12-15  
**Scope:** G04-M01, Bilangan cacah sampai 10.000

## 1. Immutable inputs inspected

| Input | Git blob identifier | Role |
|---|---|---|
| `references.md` | `083b9c2ce96e35495716e5b63d7d0131dfd76644` | Official source pins and excerpts recorded by the dossier |
| `raw-materials.md` | `83c5efef99e0a0e4015aef8da775b253b741778a` | Academic claims, worked examples, item drafts, keys, hints and feedback |
| `thematic-concept.md` | `62888e352448131ce1b9ebc26f7047e36643baf1` | Learning experience and video/HTML intent |
| `chapter.json` | `c69946b77ecd7179d6fb227e3f3d9c15b08662d6` | Machine metadata and current gate statuses |
| `G04-SESSION-STUDENT-DELIVERY-MAP.md` | `dc7bfd652bed50b2bc827674bb40582b10189104` | Sole maintained student-safe session prompt/workload map |
| `G04-SESSION-ARCHITECTURE.md` | `ba1ff14ded80cadc3616715330051a3fbf8301aa` | Cycle/session allocation and instructional constraints |
| `grade-4-9-session-planning.md` | `3e992c79680a30b84ec1c243ee94f7db9e5346d6` | Canonical cross-grade Mathematics mapping and allocation |

These are Git blob identifiers, not SHA-256 checksums of the underlying file contents. Recompute cryptographic file hashes in a clean checkout before freezing a release manifest.

## 2. Claim-source disposition

| Claim / item family | Evidence recorded in dossier | Classification | Disposition |
|---|---|---|---|
| Fase B number sense through 10,000; reading/writing, comparing/ordering, place value and composition/decomposition | `references.md` records the 2025 Mathematics guide, binding CP at printed p.13, elaboration at p.58, and a short CP excerpt | Official curriculum scope anchor | SOURCE ANCHOR RECORDED; full CP interpretation and chapter boundary still need qualified review |
| Place-value reading and digit values including zero placeholder | `references.md` records textbook p.14 excerpts for 2.150, digit 5 in tens place and 0 in ones place | Official textbook example / concept support | SOURCE ANCHOR RECORDED; this does not verify all CADAS examples or generated instruction |
| Textbook Chapter 1 sections A–D | `references.md` records sections A–D, printed pp.4–27; E–I are allocated to later CADAS chapters | Resource crosswalk | PARTIAL CROSSWALK; independently confirm page/claim fit and that E–I outcomes do not enter M01 |
| 3.286, 7.003, 6.570, 1.025 and other reading examples | Draft examples in `raw-materials.md` | CADAS-authored worked examples | RECOMPUTE / REVIEW; these are not textbook quotations |
| Place-value table and 2.150 = 2.000 + 100 + 50 + 0 | Raw materials; textbook p.14 excerpt supports tens/ones place concept | CADAS presentation of source-aligned concept | Full mathematical and instructional review remains required |
| Comparisons 4.582/4.528; 5.308/5.380; 6.307/6.370; 7.406/7.398 | Raw materials' worked examples and standard place-value argument | CADAS-authored mathematical explanation | RECOMPUTE / REVIEW every prompt and feedback path |
| Unequal digit length: 987 < 1.003 | Raw materials' boundary note | CADAS-authored boundary example | VERIFY Grade-4 presentation and place-value explanation |
| Decompositions 6.849, 4.052, 7.304, 8.206 and equivalent 4.000+40+12 | Raw materials and draft items D02/M02 | CADAS-authored examples/items | RECOMPUTE / REVIEW; accept equivalent decompositions unless canonical form is explicitly required |
| Estimation to nearest thousand | 2025 guide p.58 as recorded in references | Official estimation anchor | SOURCE ANCHOR RECORDED |
| Nearest tens/hundreds rounding, including 4.860→4.900 and 7.940→7.900 | Raw materials explicitly classify these as CADAS-authored contextual applications | CADAS-authored extension for reasonableness, not formal quoted textbook chapter outcome | SCOPE / RUBRIC REVIEW REQUIRED; do not elevate to standalone CP/mastery outcome |
| Midpoint 4.850 to nearest hundred | Raw materials note equal distances and need for an agreed convention | CADAS-authored assessment edge case | HOLD until school convention and rubric are approved; half-up CI fixture is not academic authorization |
| Open estimate: number of classroom shelf books | Raw materials defines no universal numeric key; it assesses strategy, assumptions and reasonableness | CADAS-authored open task | RUBRIC REVIEW REQUIRED; do not imply a single exact answer without actual data |
| Draft items D01, D02, M01, M02, T01, T02 and keys | Raw materials Section 4 | CADAS-authored assessment items | ITEM-BY-ITEM AUDIT REQUIRED: stem, key, alternatives, ambiguity, hints, feedback and scope |
| Error patterns E01–E04, hints and corrective feedback | Raw materials Section 5 | CADAS-authored diagnostic hypotheses | PEDAGOGY / MATH REVIEW REQUIRED; one response alone must not diagnose a learner |
| O1/O2/O3 video examples and task objectives | Raw materials, thematic concept and student-safe delivery map | CADAS learning/production design | ALIGNMENT CHECK REQUIRED; final video assets are not present/accepted |
| Numeria, Nara, Codebreaker, game mechanics and badges | Thematic concept | CADAS-authored narrative wrapper | THEME REVIEW REQUIRED for age-fit and clarity; not academic source content |
| No dedicated Cara Cepat shortcut | Raw materials and chapter metadata both state `NO_VALID_SHORTCUT` / standard place-value routine | CADAS method decision | CONSISTENT AS DRAFT; no shortcut or speed-effectiveness claim is approved |

## 3. M01 item and session coverage

### Draft raw-material item IDs

| ID | Competency | Expected answer to independently verify |
|---|---|---|
| G04-M01-D01 | Read 7.003 | tujuh ribu tiga |
| G04-M01-D02 | Digit value in 4.052 | 50 |
| G04-M01-M01 | Compare 6.409 and 6.490 | < |
| G04-M01-M02 | Decompose 8.206 | 8.000 + 200 + 6 |
| G04-M01-T01 | Order 3.905, 3.950, 3.509, 3.590 | 3.509 < 3.590 < 3.905 < 3.950 |
| G04-M01-T02 | Estimate 4.860 to nearest hundred | 4.900; distances 40 vs 140 |

The expected answers above are recomputations for these six listed draft items only. They do not establish correctness of every HTML question, unseen variant, distractor, scoring path, adaptive response or learner interpretation.

### Canonical session structure

| Session | Delivery map row | Planned duration | Consistency result |
|---|---|---:|---|
| M01-C1-O1 | Read 6.080; transfer 8.006 | 20 min (6+4+4+5+1) | ID present in delivery map, raw materials and thematic concept |
| M01-C1-O2 | Digit value in 2.083; transfer decomposition 5.040 | 20 min (5+6+4+4+1) | ID present in delivery map, raw materials and thematic concept |
| M01-C1-O3 | Order 2.604, 2.640, 2.046; estimate 3.480 to nearest hundred | 25 min (6+5+6+6+2) | ID present in delivery map, raw materials and thematic concept |
| M01-C1-MANUAL | Transfer check on 7.040 / 6.307 vs 6.370 | 60 min (5+10+30+10+5) | ID present in delivery map, raw materials and thematic concept |

A programmatic text scan found 3 M01 online rows and 1 manual row in the student-safe map. All four session IDs occur in all three maintained chapter/session documents. This verifies literal ID presence and row count, not semantic correctness of each prompt, hint, video or artifact.

## 4. Explicit unresolved questions / blockers

1. Audit every CADAS-authored prompt, key, accepted alternative, worked example, hint and feedback against its learning objective, scope and grade-level accessibility.
2. Independently recheck official PDF excerpts and printed-page references before academic freeze. This ledger records what the dossier states and is not a fresh page-by-page PDF inspection.
3. Decide the scope/treatment of nearest-tens/hundreds rounding as contextual number-sense work; do not represent it as a separate formal CP outcome without academic authority.
4. Obtain a school-approved midpoint-rounding convention and rubric before scoring midpoint items.
5. Run a representative Grade-4 timed workload pilot; current durations are planning estimates only.
6. Obtain qualified independent academic review and renewed owner approval tied to exact current source hashes.
7. Produce the complete external audit report from exact current inputs; canonical expected `qa/EXTERNAL-AUDIT-REPORT.md` is absent at this audit snapshot.
8. Keep final blueprint/media/YouTube/student release on HOLD until academic, source, runtime/credential, media and publication gates close.

## 5. Disposition

**SOURCE TRACEABILITY: PARTIAL / HOLD**  
**ITEM MATHEMATICAL AUDIT: PARTIAL — six draft items recomputed; full item bank and generated HTML not exhaustively audited here**  
**SESSION STRUCTURE CONSISTENCY: PASS (literal ID/row-count check only)**  
**WORKLOAD VALIDATION: NOT RUN**  
**QUALIFIED ACADEMIC APPROVAL: NOT PRESENT**  
**FINAL PRODUCTION / RELEASE: HOLD**

No status in this document authorizes final video, YouTube upload, production deployment, student release or promotion of a draft chapter to academic-approved status.
