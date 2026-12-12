# G04 Session Architecture — 48-session allocation

**Scope:** Mathematics Regular, SD Grade 4, chapters M01–M09.  
**Source pin:** CADAS chapter session plan `saintmi/cadas-cara-cerdas@cfd5aedd94476c491748a7e391342fe54757540e`.  
**Status:** Allocation baseline; workload values remain estimates until learner pilot.

## 1. Canonical allocation

Each cycle contains O1 Explain, O2 Guided Practice, O3 Apply & Reason, and one Manual Teacher Clinic. The manual clinic is the fourth session in the cycle.

| Chapter | Cycles | Sessions | Online IDs |
|---|---:|---:|---|
| M01 | 1 | 4 | M01-C1-O1/O2/O3 |
| M02 | 2 | 8 | M02-C1/C2-O1/O2/O3 |
| M03 | 2 | 8 | M03-C1/C2-O1/O2/O3 |
| M04 | 1 | 4 | M04-C1-O1/O2/O3 |
| M05 | 2 | 8 | M05-C1/C2-O1/O2/O3 |
| M06 | 1 | 4 | M06-C1-O1/O2/O3 |
| M07 | 1 | 4 | M07-C1-O1/O2/O3 |
| M08 | 1 | 4 | M08-C1-O1/O2/O3 |
| M09 | 1 | 4 | M09-C1-O1/O2/O3 |
| **Total** | **12** | **48** | **36 online + 12 manual** |

Each cycle has one manual session ID: `<chapter>-C<n>-MANUAL`.

## 2. Instructional contract

- O1 explicitly teaches the concept and demonstrates a worked example; it is not replaced by a pre-test or drill.
- O2 provides guided practice, progressive hints, and explanatory feedback.
- O3 applies and transfers the taught concept to a new context without introducing an untaught concept.
- Manual clinic uses learner evidence for diagnosis, intervention, practice, feedback, and transfer recheck. Direct teacher explanation/demo is capped at 15 minutes in a 60-minute clinic.
- Session count is not a proxy for video count. Workload estimates are not measured learner timing.
- Every session ID and objective must be synchronized between the chapter raw materials, thematic concept, teacher master delivery map, and student-safe delivery map.

## 3. Canonical supporting records

- [Teacher/QA delivery master](G04-SESSION-DELIVERY-MAP.md) — detailed session prerequisites, IDs, prompts, hints, feedback, evidence, workload, teacher follow-up, and answer keys. Never expose this file to student HTML.
- [Student-safe delivery map](G04-SESSION-STUDENT-DELIVERY-MAP.md) — derived prompt/task data without teacher answer keys. The student HTML generator may read only this file.
- [Cross-chapter coherence QA](qa/G04-CROSS-CHAPTER-COHERENCE.md) — prerequisite, scope, thematic continuity, and M09 integration checks.
- [Integrated G04 audit](../G04-INTEGRATED-AUDIT.md) — internal audit disposition and remaining external/release gates.
- [Integrated HTML/video player contract](G04-HTML-VIDEO-PLAYER.md) — student delivery and media behavior.

## 4. Change control

If the allocation, source mapping, or workload assumptions change, update the affected raw/theme dossiers and both delivery maps in the same change. Preserve teacher/student separation. Rerun session-map, video-plan, HTML-preview, and chapter-level backtests. This architecture is a planning baseline, not evidence that final media exists or that workload has passed a learner pilot.
