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

## 6. Reconciliation of the two retained Gemini audit artifacts

Both actual JSON reports were downloaded from GitHub Actions artifact storage and inspected, rather than relying only on their summary in the roadmap.

| Audit | Run / artifact | Audited commit | Model | Disposition |
|---|---|---|---|---|
| First | Run `49221141766`; artifact `16721441310` | `3eeba18c29e185bd5a5f431e9bb783c607a38832` | `gemini-3.8-flash` | HOLD; AUD-001–006 |
| Follow-up | Run `49224406963`; artifact `16722571459` | `9fc43481ac1c007a3c2ac2e6dba8ecaf62854119` | `gemini-3.8-flash` | HOLD; AUD-001–004 |

### Exact-revision check

GitHub file snapshots were fetched from each audited commit and compared byte-for-byte as returned text with `main` at this audit snapshot. None of the four M01 dossier files from the first audit matches current `main`. In the follow-up audit, `chapter.json` matches current `main`, but `raw-materials.md`, `thematic-concept.md`, and `references.md` do not. Thus neither report is an audit of the complete current source bundle.

| File | First-audit commit blob | Follow-up commit blob | Current `main` blob |
|---|---|---|---|
| `chapter.json` | `6d4485883d2ca46835c51f86ea3ae70d4a46ab76` | `c69946b77ecd7179d6fb227e3f3d9c15b08662d6` | `c69946b77ecd7179d6fb227e3f3d9c15b08662d6` |
| `raw-materials.md` | `6aa631a26f40c0283b4c14ff9308114d261a836b` | `5a4cdf98753510920d9ff83e680709898af6b0d5` | `83c5efef99e0a0e4015aef8da775b253b741778a` |
| `thematic-concept.md` | `29d7173f8a99b569efe1301b63d2181657c608a0` | `0fe631b6870e74a936a8e4eb023455f199be9ae9` | `62888e352448131ce1b9ebc26f7047e36643baf1` |
| `references.md` | `6c01c88333c78939961446baa0f127c52fa37969` | `c63a45823ecf55d2fdd9cadf51ba01d65599d5ca` | `083b9c2ce96e35495716e5b63d7d0131dfd76644` |

Git blob identifiers above are SHA-1 object IDs; the JSON artifacts also store SHA-256 input digests. Do not compare those two identifier types as if they were the same digest. A clean local checkout and SHA-256 recomputation is still required for a new exact-input audit manifest.

### Finding-by-finding disposition

| Original finding | What current `main` now shows | Reconciliation |
|---|---|---|
| First AUD-001 / second AUD-001 — source text was pointer-only | Current `references.md` contains short direct quotations for the 2025 Fase B CP (printed p.13) and textbook place-value example (printed p.14), and records textbook concept evidence at pp.6, 18 and 26 plus section boundaries. | **PARTIALLY RESOLVED.** The specific missing short-excerpt gap is addressed. This does not verify all CADAS-authored content, every crosswalk row, or replace qualified independent review. The current inspection did not re-open the official PDFs page-by-page. |
| First AUD-002 — `mathFastMethod` metadata disagreed with raw/theme | Current `chapter.json` sets `required:false`, `status:NO_VALID_SHORTCUT`; raw materials and thematic concept describe the place-value method as a standard routine, not a separate shortcut. | **CLOSED at consistency level.** No shortcut is approved and no speed-effectiveness claim is made. |
| First AUD-003 — edge-case matrix still NEEDS_TEST | Current matrix marks zero/internal-zero, shared-prefix, unequal-length, and multi-number fixtures as added or existing backtests. CI Run #1261 `49481651983` passed the `verify` job, including the G04 arithmetic fixture step. | **CLOSED for deterministic regression implementation.** Does not prove pedagogical effectiveness, completeness of every student item, or academic approval. |
| First AUD-004 — H01–H03 vs canonical session IDs | Current raw materials and thematic concept explicitly mark H01–H03 as DEPRECATED; canonical map uses M01-C1-O1/O2/O3 plus M01-C1-MANUAL. | **CLOSED at documentation/ID authority level.** |
| First AUD-005 / second AUD-003 — workload not tested | Current session times are estimates only; no timed Grade-4 pilot evidence is attached. | **OPEN / HOLD.** |
| First AUD-006 / second AUD-004 — teacher-key exposure | Owner decision dated 2026-12-14 accepts public-repository teacher-key exposure as an operational risk. Structural separation from generated student HTML remains mandatory; current CI includes the student-safe boundary/privacy backtest and Chromium integrated HTML smoke. | **POLICY RESOLVED; technical output gate remains CI-enforced.** Do not relocate keys or change repository visibility under this accepted-risk decision. This is not permission to include keys in student output. |
| Second AUD-002 — nearest-hundreds rounding is CADAS-authored | Current raw materials and thematic concept explicitly call nearest-tens/hundreds rounding a CADAS-authored contextual application, not a separate formal CP or textbook chapter competency. | **BOUNDARY DOCUMENTED; academic disposition remains required.** Midpoint 4.850 remains unscored until the school convention/rubric is approved. |

### First audit input SHA-256 values

The first report recorded these source input digests: metadata `4d569485a7eb4b9386c49962a2facdd339500ed69bd1a8c12875baa0d78985e3`; raw materials `6dd28ff90dcd0eebc54da32dd01d0d557a426a5daeede5fc59e76428e393b251`; thematic concept `7e5151be47bead83c9939d797ba75bd5f36676e42d6f1f73b3ac43996a305b39`; references `dc4af2e5923031f9dd74671ff96f3a20de4ea4be31c81f312c57b18ba82ab341`.

### Follow-up audit input SHA-256 values

The follow-up report recorded: metadata `f22ac7e7e870419dbc9be05556baf5c5d50408f6a866e9e4e6beced2ce4dda24`; raw materials `c2961efa853d8d4e385f0ba075c560af19c75da37b72541104515876604d28d7`; thematic concept `ee457bf9472343fec213c584eb403302666e6957b489f1d609435a70394ea4f1`; references `4d7538bdfa8ec663fe041ac83e79c6e91fc7e20eed5ebb0c827bfdf7944844f0`.

These SHA-256 values are retained as evidence of exactly what those old audits consumed. They are not represented as current-source hashes.

### Required next audit

Dispatch a third live source audit only after computing SHA-256 for the exact current `chapter.json`, `raw-materials.md`, `thematic-concept.md`, and `references.md` inputs and including the canonical session map/source excerpts in the audit evidence. Require the report to include current hashes, all old findings with explicit dispositions, item-by-item coverage, and fail-closed HOLD for any missing official-source content. Keep qualified human academic approval and workload pilot separate from the AI report.


## 7. Current student-safe delivery-map item spot-check — 2026-12-15

**Inspected exact source revision:** `main` at the currently fetched content; Git blob IDs:
- `raw-materials.md`: `83c5efef99e0a0e4015aef8da775b253b741778a`
- `thematic-concept.md`: `62888e352448131ce1b9ebc26f7047e36643baf1`
- `G04-SESSION-STUDENT-DELIVERY-MAP.md`: `dc7bfd652bed50b2bc827674bb40582b10189104`
- `G04-SESSION-ARCHITECTURE.md`: `ba1ff14ded80cadc3616715330051a3fbf8301aa`
- `chapter.json`: `c69946b77ecd7179d6fb227e3f3d9c15b08662d6`

This is a manual recomputation of the three current M01 online rows in the canonical student-safe delivery map. It is not an exhaustive generated-HTML or teacher-key audit.

| Delivery-map ID | Independent prompt / transfer prompt | Independent recomputation | Result / scope |
|---|---|---|---|
| `M01-C1-O1` | Read 6.080; transfer: read 8.006 and explain the two zero positions. | 6.080 = enam ribu delapan puluh. 8.006 = delapan ribu enam; zeros occupy hundreds and tens. | Arithmetic/notation spot-check PASS. Pedagogical adequacy and full hint/feedback behavior not tested. |
| `M01-C1-O2` | Value of digit 8 in 2.083; transfer: decompose 5.040 and explain absent hundreds/ones. | 8 is in tens, value 80. 5.040 = 5.000 + 40; no hundreds or ones contribution. | Arithmetic/notation spot-check PASS. |
| `M01-C1-O3` | Order 2.604, 2.640, 2.046; transfer: round 3.480 to nearest hundred and explain distance. | 2.046 < 2.604 < 2.640. 3.480 is 20 from 3.500 and 80 from 3.400, so nearest hundred is 3.500. | Arithmetic spot-check PASS. Rounding remains a CADAS-authored contextual application; confirm school convention and reviewer disposition before scored mastery. |

### Newly detected cross-document traceability gap

The canonical student-safe delivery map uses item identifiers `G04-M01-C1-O1-IP01`, `...-TR01`, `O2-IP01`, `O2-TR01`, `O3-IP01`, and `O3-TR01`. These six identifiers/prompts are not represented as matching item records in the inspected M01 `raw-materials.md` item table, which instead lists `G04-M01-D01`, `D02`, `M01`, `M02`, `T01`, and `T02`. The thematic concept's older canonical-session addendum also references D01/D02/T01/T02 rather than the delivery-map IP01/TR01 IDs.

This is not evidence that the current delivery-map answers are mathematically wrong. It is a traceability/versioning defect: the current student-facing independent/transfer prompts cannot yet be followed by stable item ID to a matching teacher-side expected answer, rubric, misconception mapping and approved source/CADAS-authored classification. Resolve by either (a) adding the exact six delivery-map items and teacher-only answer/rubric records to the authoritative raw-materials/QA source with stable IDs, or (b) explicitly declaring the map prompts as self-contained student prompts and defining a separate, versioned teacher-evidence record keyed to those exact IDs. Do not copy teacher keys into the student-safe map.

### Workload arithmetic

The three current map rows reconcile exactly:
- O1: 6 + 4 + 4 + 5 + 1 = 20 minutes.
- O2: 5 + 6 + 4 + 4 + 1 = 20 minutes.
- O3: 6 + 5 + 6 + 6 + 2 = 25 minutes.
- Manual clinic: 5 + 10 + 30 + 10 + 5 = 60 minutes; teacher instruction/demo = 10 minutes.

**Result:** PASS for arithmetic recomputation of these six independent/transfer prompts and planned duration arithmetic only. Workload remains NOT MEASURED; item-to-teacher-key traceability remains OPEN; academic approval remains OPEN.


## 8. Resolution of delivery-map item traceability finding — 2026-12-15

The six canonical student item IDs are now recorded in a teacher-side answer/evidence table in `raw-materials.md` Section 4A, and the thematic concept's canonical O1/O2/O3 rows now reference those same exact IDs. The student-safe delivery map remains answer-free.

Updated Git blob IDs on the audit branch:
- `raw-materials.md`: `a85f2f1b3ec152a2dcf3ebef2b4bf2006e1ccb6c`
- `thematic-concept.md`: `56573344022c2a3b7ae387e4ce7f3110be6662db`
- `scripts/backtest-g04-session-delivery-map.mjs`: latest source commit `2b0e793629eb804d7c5c4a1add398769b589e6c7` (file blob is recorded in Git history).

**Scope of resolution:** documentation-level item-to-teacher-answer/rubric linkage is now present for all six IDs. The new backtest assertions require every M01 independent/transfer ID to appear in raw materials and thematic concept, and require the teacher evidence table to exist. This extends the prior session-map test, which checked video/guided IDs but not independent/transfer teacher traceability.

**Not yet verified:** the new test has not run on this commit at the time this entry was written; no PASS is claimed until CI completes. This check verifies ID presence, not mathematical correctness, semantic consistency, uniqueness, or answer-key leakage. The six item arithmetic spot-checks above remain a limited manual recomputation only. External academic review, exact current-hash Gemini audit, learner workload pilot and renewed owner approval remain OPEN.


## 9. Canonical raw/theme session-map reconciliation — 2026-12-15

The first delivery-item linkage correction updated the thematic concept's canonical O1/O2/O3 rows but initially left the corresponding raw-materials rows on the old D01/D02/T01/T02 references. CI preflight runs #1273 and #1274 exposed this exact mismatch through the existing strict row-equality check (`raw/theme session maps differ`). This was a genuine failed gate, not a flaky test.

The raw-materials canonical O1/O2/O3 rows have now been synchronized to the exact same six student delivery IDs and teacher-evidence reference as the thematic concept. A direct programmatic comparison of the four canonical M01 rows (O1/O2/O3/MANUAL), using the same row parser and JSON equality semantics as `scripts/g04-pilot-preflight.mjs`, now returns:
- raw rows: 4
- thematic rows: 4
- exact row equality: PASS
- current raw blob: `a0a5f899663636e30dfdf829b4be98670f6ffde9`
- current thematic blob: `56573344022c2a3b7ae387e4ce7f3110be6662db`

This direct comparison is a targeted local model-side content comparison, not a substitute for CI. The latest commit containing the synchronized raw rows must complete all five required CI jobs before the correction is marked CI PASS. The six teacher-side answer records remain in raw-materials Section 4A; the student map remains free of teacher keys.


## 10. Clean CI-checkout source digests for M01 audit input — 2026-12-15

The preflight ran in GitHub Actions from a clean checkout of commit `0eb67066623bafd44676ae700b80dcd209280258` (Run #1277 / 49485257568). It emitted these SHA-256 digests. The dossier and canonical map files below have not changed in later audit-branch commits; later commits changed audit scripts, prompts, ledger and roadmap only.

| Audit input | SHA-256 from clean CI checkout |
|---|---|
| `chapter.json` | `f22ac7e7e870419dbc9be05556baf5c5d50408f6a866e9e4e6beced2ce4dda24` |
| `raw-materials.md` | `f4029e8d5bb4c7792b4ced9fc5f99aee4f0ca502b51e5f8f6d3cf7d5a3bc8181` |
| `thematic-concept.md` | `df2c69cb7a72a4755e4aa9363bc8fa9f86912b9b97a145cc5a8ad7d1eb0bdaa1` |
| `references.md` | `7fed9c781140ed10125c7adae578b34ffcddc70e3486518bcc43c7f169696997` |
| `G04-SESSION-STUDENT-DELIVERY-MAP.md` | `056772fb1dec09832d8cfda99a9009b9749e4decfc776861e9c24fd74e1ec838` |
| `G04-SESSION-ARCHITECTURE.md` | `7ad5406eb752206e98f3425c06a7f46288c8531852740ddf34c62481ee7bc5aa` |

**Important limitation:** the clean-checkout preflight did not hash chapter README or the audit system prompt; the expanded Gemini runner now hashes those inputs in its own output manifest. No SHA-256 for those two files is asserted here. The live Gemini audit itself remains NOT RUN. The source bundle digests above are reproducible evidence for the six listed files only, not an external audit verdict.


## 11. O2 transfer-task hint/feedback defect corrected — 2026-12-15

A further instructional audit of the canonical delivery map found that O2's single hint/feedback sequence was specific to the independent prompt (value of digit 8 in 2.083) but did not scaffold the different transfer prompt (decomposition of 5.040). The transfer prompt therefore had no task-specific hint progression or explanatory feedback, despite the row-level invariant requiring both independent and transfer tasks to be supported.

**Correction in the student-safe delivery map:**
- IP01 now has its own H1/H2/H3 sequence and feedback for locating the 8 in the tens place and determining its value.
- TR01 now has a separate H1/H2/H3 sequence: place 5.040 into four place-value columns; identify each place; mark zero-value columns and combine the nonzero values. Feedback states `5.040 = 5.000 + 40` and explains the zero hundreds/ones.
- Teacher follow-up now distinguishes the two likely error patterns.

**Validator extension:** `scripts/backtest-g04-session-delivery-map.mjs` now requires separate IP01 and TR01 hint/feedback labels and H1/H2/H3 for each M01 O2 task.

**Status:** source correction and regression assertion committed on the audit branch. The new assertion has not yet completed CI at the time of this entry. This closes the specific missing-scaffold defect at source level only; it does not establish observed child usability, pedagogical effectiveness or workload. Re-run the exact current commit's full CI before calling it verified.


## 12. O2 hint-label CI regression corrected — 2026-12-15

CI run #1286 / 49485892711 failed the existing delivery-map backtest because the new task-specific O2 ladder used labels `H1`, `H2`, `H3` without the colon delimiter required by the shared validator's established format (`H1:`, `H2:`, `H3:`). The defect was formatting/contract mismatch, not an academic-content error.

**Correction:** normalized the O2 IP01 and TR01 hint labels to the same colon-delimited format used by all other canonical delivery-map rows. The exact-count and O2 task-specific assertions remain enabled. Re-run the newest full CI; no PASS is claimed until it completes.


## 13. O2 feedback-label case mismatch corrected — 2026-12-15

After adding the required colon delimiters, CI run #1290 / 49486034612 still failed the generic hint/feedback validator because the new labels were lowercase `IP01 feedback:` / `TR01 feedback:`, while the shared validator requires the exact case-sensitive label `Feedback:`. The O2-specific assertion also used the lowercase form.

**Correction:** normalized both map labels to `IP01 Feedback:` and `TR01 Feedback:`; updated the O2-specific assertion to require those exact labels. The mathematical wording and hint sequence are unchanged. This is a formatting-contract correction discovered by CI, not a content PASS. Await latest full CI.


## 14. O3 independent/transfer hint separation corrected — 2026-12-15

A follow-on review found the same structural weakness in O3: the original shared hint cell mixed ordering guidance (IP01) with nearest-hundred estimation guidance (TR01), and its final feedback explained only the rounding result. The two tasks test different reasoning processes, so a shared sequence was insufficient.

**Correction:** O3 now has separate IP01 and TR01 H1/H2/H3 sequences and separate feedback:
- IP01 scaffolds ordering 2.604, 2.640 and 2.046 by comparing thousands, then hundreds/tens, then placing the values.
- TR01 scaffolds 3.480 rounding by identifying neighboring hundreds, computing both distances, then comparing the distances. Feedback explains 20 vs 80 and the 3.500 result.

**Validator extension:** the delivery-map backtest now requires independent and transfer-specific hint/feedback ladders for both M01 O2 and O3. O1 retains one shared ladder because both prompts are the same reading/zero-placeholder skill.

This is a source-level pedagogical consistency correction. It does not prove actual Grade-4 comprehension or workload; latest full CI is still required.


## 15. Explicit 10.000 upper-bound coverage added — 2026-12-15

An item-coverage audit found that the M01 canonical student map tested 4-digit examples with internal zeros but did not explicitly assess the chapter's stated upper boundary, 10.000. The official Grade IV textbook learning objectives say “membaca bilangan cacah sampai 10.000” and “menuliskan bilangan cacah sampai 10.000” (printed p. 2; PDF page index 13); the book's final section-D exercise asks learners to decompose Rp10.000 (printed p. 28). This establishes the boundary value as part of the chapter's content, while the book's worked place-value table itself uses four columns. The evidence does not require CADAS to invent a fifth column; it supports teaching 10.000 as **sepuluh ribu / 10 ribuan**.

**Correction:**
- M01 O1 transfer prompt now includes reading 10.000 as the chapter upper boundary, alongside 8.006 and its two zero positions.
- O1 hints/feedback and teacher evidence now state that 10.000 is read as sepuluh ribu and can be expressed as 10 ribuan.
- Raw materials and thematic concept identify the boundary explicitly and distinguish it from four-digit examples.
- `references.md` records the official textbook p. 28 decomposition exercise as the source anchor.
- The delivery-map backtest now fails if O1 omits 10.000 in the transfer prompt, sepuluh ribu in hints, the raw/theme boundary explanation, or the official p. 28 reference anchor.

**Mathematical note:** 10.000 = 10 × 1.000. Do not label 10.000 as a four-digit number. Do not require a formal ten-thousands column unless the reviewer confirms that as a separate instructional expectation.

**Status:** source and validator changes committed; newest full CI is required. This closes the explicit upper-bound coverage omission at source level only; no learner performance or academic approval is implied.


## 16. Guided-task contract restored; hints now target the activity the player actually renders — 2026-12-15

Inspection of the actual student HTML builder and integrated HTML backtest exposed a deeper contract mismatch. The builder renders the raw/theme `New HTML task` cell as the **guided practice prompt** and attaches the delivery-map's single H1/H2/H3/Feedback ladder to that guided stage. Independent and transfer prompts are rendered as separate later stages. Therefore, the earlier attempt to put separate IP01/TR01 hint ladders into the same cell was not compatible with the current player: the builder parsed only the first generic `Feedback:` and placed the hint controls under guided practice.

**Corrected instructional/data contract:**
- Raw/theme O1/O2/O3 rows now define distinct guided prompts under H-G04-M01-C1-O1/O2/O3:
  - O1: read 5.070 and explain the zero placeholders.
  - O2: decompose 4.206 by place value.
  - O3: compare 6.407 and 6.470 and identify the first differing place.
- Raw materials Section 4B contains teacher-side expected answers and scoring evidence for all three guided HTML IDs.
- Student delivery-map H1/H2/H3/Feedback cells now scaffold these guided prompts. Independent and transfer tasks retain their own separate prompts and teacher evidence in Section 4A; they are not mislabeled as guided tasks.
- `scripts/backtest-g04-session-delivery-map.mjs` now verifies guided IDs link to one canonical row plus one teacher-evidence row and that the M01 guided evidence table exists.
- `scripts/backtest-g04-html-preview.mjs` now checks that all three guided prompts are present in generated student HTML, in addition to independent/transfer prompts.

**Privacy boundary:** the raw/theme guided task cell contains only student-facing prompt text; it no longer contains teacher-key references or rubric notes. Teacher answers remain in raw-materials Section 4B and are not injected into the generated student HTML.

**Verification:** the new source/backtest changes require latest-head CI. The prior failures #1300 and #1305 are retained: #1300 found that HTML backtest still expected a single generic Feedback parser; #1305 exposed an assertion-order ReferenceError. Both are being corrected in source/test code, not waived. No PASS until the latest five-job CI completes.


## 17. Canonical independent/transfer IDs retained after guided-task separation — 2026-12-15

CI #1311–#1313 caught that the guided-task correction had removed the independent/transfer IDs from the raw/theme canonical rows, even though their teacher-side records remained in raw Section 4A and their prompts remained in the student delivery map. The validator correctly rejected this broken cross-document traceability.

**Correction:** raw/theme canonical-row evidence cells now explicitly reference each session's independent and transfer IDs while the guided-task column remains reserved for the distinct guided prompt. A direct content comparison using the same canonical-row parser confirms:
- raw canonical rows: 4 (O1/O2/O3/MANUAL);
- thematic canonical rows: 4;
- exact raw/theme row equality: PASS;
- each of six student-map independent/transfer IDs: 1 occurrence in student map, 2 in raw materials (canonical row + teacher answer table), 1 in thematic concept;
- each guided HTML ID: 2 occurrences in raw materials (canonical row + Section 4B teacher evidence), 1 in thematic concept.

This is a direct model-side content comparison, not a substitute for CI. The newest commit must pass the delivery-map and integrated HTML backtests plus all remaining required jobs. No PASS is claimed yet.


## 18. Technical item crosswalk separated from student-visible evidence copy — 2026-12-15

A further student-output review found that putting internal independent/transfer item IDs directly into the raw/theme canonical row's `Evidence` cell would cause the HTML builder to display those technical IDs as student-facing evidence text. The IDs are needed for traceability, but they do not belong in lesson copy.

**Correction:** removed the internal IDs from the student-rendered evidence cell and created a separate `M01 independent/transfer item crosswalk` section in both raw materials and thematic concept. The six IDs remain in the teacher-side answer table (raw Section 4A) and in the crosswalk; thematic concept contains each ID once in its crosswalk. The raw/theme canonical rows remain identical and student-readable.

**Validator:** still requires exactly one ID in the student-safe map, two in raw materials (teacher answer table + crosswalk), and one in thematic concept (crosswalk); it now also requires the crosswalk heading in both source documents. This keeps traceability without exposing internal IDs in generated lesson evidence copy.

This supersedes the placement described in Section 17; the item links remain intact but now live in dedicated crosswalk sections, not the rendered evidence cell. The newest full CI must verify both the map validator and integrated HTML backtest.


## 19. Latest integrated HTML backtest findings corrected — 2026-12-15

CI #1320 / 49487313882 identified two issues after the guided-task and 10.000 changes:

1. The added 10.000 boundary example had also been placed in the teacher-only “Contoh kerja tambahan” bullet list, raising its expected QA fixture count from 8 to 9. The example already exists in the student-facing reading section and in the O1 teacher evidence; the duplicate teacher-only bullet was unnecessary and has been removed. The student/teacher boundary remains intact.
2. O3 guided feedback used the literal less-than symbol `<`. The builder correctly HTML-escapes it to `&lt;`, while the backtest compared the unescaped source string against generated HTML. The feedback wording is now “6.407 lebih kecil daripada 6.470 …”, preserving the explanation without a raw HTML metacharacter.

These are source/test contract corrections, not reasons to weaken the backtest. Re-run latest full CI and verify both the 8-bullet teacher-only fixture and O3 feedback in generated HTML.
