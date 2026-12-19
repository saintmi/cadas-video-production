# G04 Integrated Student HTML + Video Player

**Status:** DRAFT PREVIEW / NOT FOR STUDENT RELEASE  
**Scope:** Mathematics Reguler, SD Kelas 4, chapters G04-M01 through G04-M09  
**Canonical allocation:** 36 online sessions + 12 manual teacher clinics.

## 1. Output

Run:

```bash
npm run html:g04:build
node scripts/backtest-g04-html-preview.mjs
```

The canonical physical output is **9 chapter-level HTML player containers**, one for each chapter M01–M09:

`production/chapters/mathematics/sd/g04-mXX/outputs/student-html/index.html`

Each chapter container must expose its three online O1/O2/O3 sessions as separately addressable learning experiences. Therefore the curriculum has **36 addressable online sessions but 9 physical HTML container files**. Do not describe this as 36 standalone HTML files. The 12 manual teacher clinics are intentionally excluded from student-facing HTML.

**Implementation verification remains required:** this document defines the output contract, but does not certify the current builder. Before candidate-ready, tests must prove all 9 chapter containers are generated and each of the 36 canonical session IDs can be opened, resumed, and completed independently without state leakage across sessions. The build manifest schema, session-to-container mapping, shared-asset inventory, output hashes, and CADAS app-ingest unit must be explicitly recorded and tested. Until that evidence exists, status remains `DRAFT PREVIEW / NOT FOR STUDENT RELEASE` and the implementation/app-ingest gate is P1 / HOLD.

## 2. Source hierarchy and synchronization

- `references.md`: source provenance and scope boundaries.
- `raw-materials.md`: academic objective, worked-example plan, guided HTML task and evidence.
- `thematic-concept.md`: student title, story premise, learning promise and chapter experience.
- `production/chapters/mathematics/sd/g04-shared/G04-SESSION-STUDENT-DELIVERY-MAP.md`: student-safe video/task IDs, independent and transfer prompts, staged hints, workload estimate and evidence.
- Teacher-only answer keys and rubrics are held in the chapter's designated restricted QA/source records. There is no active shared `G04-SESSION-DELIVERY-MAP.md` in this repository; do not treat that historical path as a dependency. The student builder must read only the student-safe delivery map and permitted student-facing source fields.

The HTML generator checks that the raw-materials session row, student-safe delivery row, video ID and guided HTML ID agree. It does not import teacher answer keys.

## 3. Integrated learning sequence

Every online session has one embedded HTML5 video slot, followed by:

1. Guided HTML task from the matching raw-materials row.
2. Independent practice prompt.
3. Transfer prompt with a changed context/structure.
4. Three-stage hint ladder.
5. Explanatory feedback from the student-safe delivery map.
6. Learner response capture and local progress save/resume.

The player asks for student name and class. Local progress is keyed by chapter, session, learner name and class. Reset affects only the selected session for the currently active learner. There is no default timer and no automatic correctness score in this preview; open responses require appropriate assessment/review.

The player emits platform progress events through `postMessage` only when it can determine the embedding parent origin from the referrer.

## 4. Video asset contract

Each session video is a separate asset with the exact canonical Video ID:

`outputs/student-html/media/V-G04-MXX-CY-OZ.mp4`

The HTML embeds the matching relative MP4 path. Do not rename video IDs or point one session to another session's video. Add the final caption file and transcript after measured audio/render QA; do not claim caption synchronization before that check.

Thematic concepts set the narrative world, hook, student role and learning promise. Raw materials set the mathematical content, worked example and boundaries. The video must teach the approved concept and demonstrate its method; it must not merely read slide text. The HTML task must be different from the video example.

The planned O1/O2/O3 segment durations in the source documents are estimates. Final durations must be measured from the actual narration and render.

## 5. Preview and release restrictions

- The page always carries the draft/release-hold banner while academic/external/owner approval is pending.
- If an MP4 is missing, the page reports the missing asset. The activity can be opened without video only by adding `?preview=1`; this is a QA path, not a student-release bypass.
- No teacher answer key, rubric, reviewer note or private clinic content may be included in the student package.
- A passing HTML backtest verifies structure and source synchronization, not the correctness of every visual asset or student mastery.
- Final release still requires real MP4/audio/caption assets, Canva visual inspection, cross-modal synchronization, browser/mobile/accessibility QA, external academic audit and renewed human academic/owner approval.
