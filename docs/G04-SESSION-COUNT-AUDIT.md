# G04 Session Count Audit — reconciled 2026-12-12

**Scope:** G04-M01–G04-M09, raw materials, thematic concepts, chapter references, CADAS Class 4 mapping, and the canonical chapter session-planning document.  
**Controlling mapping:** `saintmi/cadas-cara-cerdas` commit `cfd5aedd94476c491748a7e391342fe54757540e`.  
**Additional controlling allocation:** `docs/materi/reguler/matematika/CHAPTER-SESSION-PLANNING-MATEMATIKA-KELAS-4-9.md` at the same pinned commit.

## 1. Corrected session-count decision

The earlier audit correctly rejected the assumption that every chapter automatically has three online sessions plus one additional clinic. However, it did not fully reconcile the canonical Chapter Session Planning document, which explicitly assigns cycles and totals per chapter.

The canonical plan defines **one cycle = four sessions**:
- O1 — Explain.
- O2 — Guided Practice.
- O3 — Apply & Reason.
- Manual — Teacher Clinic.

It assigns the following G04 allocation:

| Chapter | Cycles | Online sessions | Manual sessions | Total |
|---|---:|---:|---:|---:|
| G04-M01 | 1 | 3 | 1 | 4 |
| G04-M02 | 2 | 6 | 2 | 8 |
| G04-M03 | 2 | 6 | 2 | 8 |
| G04-M04 | 1 | 3 | 1 | 4 |
| G04-M05 | 2 | 6 | 2 | 8 |
| G04-M06 | 1 | 3 | 1 | 4 |
| G04-M07 | 1 | 3 | 1 | 4 |
| G04-M08 | 1 | 3 | 1 | 4 |
| G04-M09 | 1 | 3 | 1 | 4 |
| **TOTAL** | **12** | **36** | **12** | **48** |

**This 48-session allocation is the current planning baseline.** It supersedes the withdrawn estimate of 27–31 online sessions and nine clinics, and also supersedes any assumption that every chapter has exactly one cycle.

## 2. Calendar windows

The pinned mapping gives these target teaching windows:
- M01: July.
- M02: July–August.
- M03: August.
- M04: September.
- M05: October.
- M06: January.
- M07: February.
- M08: March–April.
- M09: May.

These are target windows, not exact dated timetables. The 48-session chapter allocation is grounded in the canonical session-planning document; exact meeting dates still require the approved school calendar, holidays, examinations and school-specific closures. Do not invent dates or compress cycles into holiday windows.

## 3. Consequence for current chapter dossiers

Existing H01–H03 rows are **topic clusters**, not necessarily final session IDs. They must be mapped into the cycle model:
- One-cycle chapters require O1/O2/O3/Manual.
- Two-cycle chapters require Cycle 1 O1/O2/O3/Manual and Cycle 2 O1/O2/O3/Manual.
- H-clusters can be retained as topic labels, but they cannot replace the required session specifications.

The current dossier files are not yet fully reconciled to this allocation. In particular M02, M03 and M05 require six distinct online session designs plus two manual evidence-led clinics each. Their raw-materials and thematic-concept session maps must agree exactly.

## 4. Required fields for every actual session

Each session must record:
- Stable session ID, cycle number, O1/O2/O3/Manual type, student-facing title.
- Target calendar window and whether online or manual.
- Measurable objective, prerequisites, competence IDs and exclusions.
- Teaching sequence and explicit concept explanation where required.
- Video ID/segment, where used; video is embedded in the same integrated HTML experience.
- Worked example ID, distinct HTML practice item IDs and transfer item ID.
- Guided and independent practice, staged hints and explanatory feedback.
- Activity-level time budget and total realistic workload.
- Evidence dimension: concept, standard method, approved fast method, independent solving, exam fluency where relevant, retention.
- Teacher intervention trigger, manual follow-up and completion criteria.
- Next dependency and source/document version.

## 5. Video and HTML relationship

Session count and video count are independent. One video can be segmented across multiple online sessions; one online session may use multiple short demonstrations. Every core technique must still have a complete worked problem, short think prompt, continuous demonstration, rationale, answer verification, misconception/error, meaningful variation and a different aligned HTML task.

HTML must remain the single integrated student experience: embedded video, reading/explanation, worked examples, guided practice, hints, feedback, independent practice, transfer and evidence capture. A video view or completed checkpoint alone is not mastery.

## 6. Current status

- **Allocation baseline:** 48 total = 36 online + 12 manual.
- **Chapter distribution:** 4, 8, 8, 4, 8, 4, 4, 4, 4.
- **Exact calendar dates:** OPEN pending dated school calendar reconciliation.
- **Raw/thematic session-map reconciliation:** NOT PASS until all 18 chapter files reflect the cycle allocation.
- **Instructional workload validation:** OPEN; test whether each session's planned minutes and practice load are realistic.
- **Production:** BLOCKED until all three batches pass and required human academic approval is recorded.

## 7. Batch sequence

Batch 1 = M01–M03; Batch 2 = M04–M06; Batch 3 = M07–M09. Each batch must pass source, academic, instructional, arithmetic, session, video-to-HTML, thematic and cross-chapter audits. External LLM audit is independent review evidence, not human academic approval.
