# G04 Internal Backtest Report — Initial Repository Audit

**Audit date:** 2026-12-12  
**Inspected baseline:** `main@50555b6843670142007f916efc8ccdb418a89cc4`  
**Current result:** **NOT PASS — no final video/HTML production.**  
**Scope:** G04-M01–M09; current standards, raw materials, thematic concepts, references, session planning, CI validators and HTML generator.

## Executive result

The repository has a useful academic-authoring framework and a passing structural/technical CI baseline, but it does not yet provide evidence that all nine G04 chapters have passed the requested academic and instructional backtests.

The latest verified CI before the new audit-control documentation was run #512 on commit `4d65825786a3e235899c91076c08a1efe91770cb`, conclusion SUCCESS. That CI runs `scripts/validate-chapter-dossiers.mjs`, builds nine draft student HTML packages and performs the existing product/build checks. It does not independently verify the mathematical truth of every chapter item, the canonical 48-session allocation, the raw/theme session-map equality, the full video-to-HTML teaching sequence or cross-chapter curriculum coherence.

## Findings

### BT-G04-001 — Current academic dossiers are not approved

**Severity:** BLOCKER  
**Evidence:**
- M01 raw materials says DRAFT and its crosswalk is DRAFT; references mark page ranges unverified.
- M02 and M03 raw materials explicitly state that detailed chapter specifications were not found in the pinned source; the content is a mapping-based operational draft.
- M04–M09 raw materials identify themselves as draft academic materials based on mapping and have not reached academic lock.
**Required correction:** verify each source crosswalk, distinguish source-derived content from approved interpretation, record evidence, and obtain human academic review. Do not convert missing source evidence into PASS.

### BT-G04-002 — Session count reconciled; activity workload still pending

**Severity:** MAJOR (workload sub-gate remains open)  
**Evidence:**
- Canonical chapter session plan assigns 48 total sessions: M01=4, M02=8, M03=8, M04=4, M05=8, M06=4, M07=4, M08=4, M09=4.
- All 18 raw/theme dossiers now contain identical session rows and IDs: 48 total, 36 online and 12 manual. The new `scripts/backtest-g04-session-map.mjs` enforces this in CI.
- The dossiers explicitly retain `PENDING_WORKLOAD_VALIDATION`; activity-level minutes and learner workload have not yet been timed or validated.
**Required correction:** validate realistic activity minutes and workload for every session, then update the same values in raw and theme files and extend the CI backtest to reject mismatches.

### BT-G04-003 — HTML generator does not yet implement the required video-led learning chain

**Severity:** BLOCKER  
**Evidence:** `scripts/build-g04-student-html.mjs` currently:
- inserts a text placeholder stating the final video will be added after Canva/Charon work;
- does not embed a playable video;
- extracts checkpoint prompts but does not implement staged hints or explanatory feedback;
- does not implement a complete guided-practice → independent-practice → transfer sequence;
- renders student responses in textareas and stores them locally, but does not prove the required instructional handoff.
**Required correction:** implement the integrated HTML learning experience only after academic content is approved: embedded video, explicit reading/concept/method, immediate new parallel guided task, short student input/worked reasoning, progressive hints, explanatory feedback, independent practice and transfer, evidence capture. Keep teacher keys/rubrics private. Add browser tests for the actual learning flow, not only storage/reset.

### BT-G04-004 — Current CI chapter validator is structural, not an academic backtest

**Severity:** BLOCKER  
**Evidence:** `scripts/validate-chapter-dossiers.mjs` checks dossier file presence, chapter.json working-document mappings, existence of a Cara Cepat section, presence of video/session words, source metadata and total dossier count. It does not parse/reconcile actual G04 session allocations, test calculations, compare raw/theme IDs, verify distinct video/HTML item IDs, check hints/feedback, test scope dependencies or assess workload.
**Required correction:** add a dedicated G04 internal backtest script and fixtures; integrate it into CI. A structural validator PASS must not be labelled an academic/instructional PASS.

### BT-G04-005 — Source evidence is uneven across the nine chapters

**Severity:** BLOCKER  
**Evidence:**
- M01 references pin a specific CADAS Bab 1 specification but explicitly state source page references have not been rechecked against the official PDF.
- M02/M03 lack chapter-specific source specs in the pinned location, per their own raw-material status.
- M04–M09 references contain mapping/source pointers, but each chapter's source-page/term crosswalk still requires direct verification.
**Required correction:** inspect the actual official source files, pin page/section IDs only when verified, and record `UNVERIFIED` where the source cannot be inspected. Do not claim all nine source crosswalks pass based on a shared mapping table.

### BT-G04-006 — Cross-chapter prerequisite and thematic synchronization not yet proven

**Severity:** MAJOR  
**Evidence:** current raw/theme documents have chapter-specific story proposals and topic clusters, but no complete, tested M01→M09 dependency and session-evidence matrix. Some theme titles differ from the creative titles in the pinned mapping; this may be a deliberate chapter-specific adaptation but must be documented and reviewed rather than assumed consistent.
**Required correction:** publish a cross-chapter matrix covering prerequisites, scope, term continuity, theme progression, reused patterns, non-duplication and M09 dependency closure. Preserve chapter-specific theme proposals only when they support the approved raw materials and source mapping.

### BT-G04-007 — Cara Cepat CADAS approval is not established for all chapters

**Severity:** MAJOR  
**Evidence:** multiple chapters explicitly label candidate methods, pending tests or unestablished shortcut status. The existence of a section with the phrase “Cara Cepat CADAS” is not proof that a method is valid or approved.
**Required correction:** prove and benchmark the method with domain/edge cases and reviewer approval, or explicitly record `NO_VALID_SHORTCUT`. Do not force a trick into every chapter.

## Current gate matrix

| Gate | Result | Reason |
|---|---|---|
| Structural dossier CI | PASS on baseline #512 | Structural checks and build pipeline passed |
| Source/curriculum crosswalk | NOT PASS | Source verification incomplete |
| Academic correctness for all 9 chapters | NOT PASS | Draft status and item-level audit outstanding |
| Cara Cepat CADAS | NOT PASS | Some candidates/pending decisions |
| 48-session architecture | PARTIAL PASS | 48 IDs and raw/theme rows synchronize; activity-level minutes/workload still pending |
| Video teaching sequence | NOT PASS | Plans exist but source-linked scene-level proof not complete |
| Video → immediate HTML guided practice | NOT PASS | Current generator has placeholder video and no staged hint/feedback flow |
| Independent practice and transfer | NOT PASS | Not implemented/proven in generated HTML |
| Cross-chapter coherence | NOT PASS | No complete tested dependency matrix |
| External LLM audit | NOT RUN | No external report tied to a repository commit |
| Human academic approval | PENDING | Must be separately recorded |

## Decision

**G04 overall: NOT PASS.** Session-count synchronization has now passed its deterministic CI gate, but this does not clear the outstanding workload, source, academic, video/HTML or external-audit gates.  
**Batch 1: NOT PASS. Batch 2: NOT PASS. Batch 3: NOT PASS.**

The newly added session architecture and external audit protocol are controls and plans, not evidence that the chapter content has already passed. Continue revision and internal backtesting. Do not start final Canva/video/HTML production or promote generated draft HTML as final student material.

## External audit execution note

An external Claude model is available through the connected Vercel AI Gateway. It can be called with the exact chapter and standard contents fetched from GitHub `main`, together with the inspected commit SHA and batch prompt. The model does not independently hold GitHub credentials or browse the repository itself; the audit handoff must therefore include the complete source files retrieved directly from the repository, not a manually prepared summary. This provides an independent model review of the actual repository snapshot. No external audit has been run yet because the internal batch gates are currently NOT PASS; the protocol requires internal PASS before external acceptance review. Once internal gates pass, submit each batch's full fetched file set to Claude and save the complete report under the corresponding batch dossier.
