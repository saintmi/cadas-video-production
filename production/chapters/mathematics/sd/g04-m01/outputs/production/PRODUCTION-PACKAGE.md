# G04-M01 Production Package — Current Source of Truth

**Chapter:** G04-M01 — Bilangan cacah sampai 10.000  
**Program:** Matematika Reguler, Kelas 4 SD  
**Source pin:** `saintmi/cadas-cara-cerdas@cfd5aedd94476c491748a7e391342fe54757540e`  
**Canonical session plan:** `production/curriculum/mathematics/regular/grade-4-9-session-planning.md`  
**Canonical session allocation:** 1 cycle = 3 online sessions + 1 manual clinic  
**Developer status:** IN PROGRESS — script/storyboard and teacher clinic resource created; final Canva/audio/video/HTML assets and QA still to complete.  
**Teacher review:** DEFERRED — POST-COMPLETION, per owner decision dated 2026-12-15. It is not a blocker for developer work.

## 1. Current authoritative inputs

- `references.md` — source provenance, scope, prerequisites and boundaries.
- `raw-materials.md` — mathematics, worked examples, teacher-only evidence, answer/rubric data.
- `thematic-concept.md` — Numeria story world, learner experience and visual direction.
- `../g04-shared/G04-SESSION-ARCHITECTURE.md` — canonical allocation and instructional contract.
- `../g04-shared/G04-SESSION-STUDENT-DELIVERY-MAP.md` — canonical student-safe prompts, hints, feedback and workload estimates.
- `chapter.json` — machine metadata; not an alternate content source.

The historical package draft dated 2026-12-12 has been superseded. Do not reuse its former H01–H03 task mapping or treat it as an approved production specification.

## 2. Deliverable inventory

| Deliverable | Location / ID | Current state |
|---|---|---|
| Source dossier | `references.md`, `raw-materials.md`, `thematic-concept.md` | Present; internal source and consistency checks recorded; teacher review deferred |
| Session allocation | `../g04-shared/G04-SESSION-ARCHITECTURE.md` | 3 online + 1 manual |
| Student-safe delivery map | `../g04-shared/G04-SESSION-STUDENT-DELIVERY-MAP.md` | Present; exact prompt/ID checks in CI |
| Video scripts/storyboards | [M01-VIDEO-SCRIPT-STORYBOARD.md](M01-VIDEO-SCRIPT-STORYBOARD.md) | Created; narration WAV not yet generated |
| Teacher clinic resource | [M01-TEACHER-CLINIC-RESOURCE.md](M01-TEACHER-CLINIC-RESOURCE.md) | Created; reserved for post-production teacher handoff |
| Canva visual deck | [Operasi Arsip Rahasia — 12 pages](https://www.canva.com/d/u-cgntpJk5DNCsR) (design ID `DAHdyjj_Kcs`) | New 12-page 1920×1080 deck; extracted text coverage PASS for required M01 examples and handoffs. Page-by-page visual QA, export, checksum and O1/O2/O3 timecode map remain NOT VERIFIED. Old 8-page deck `DAHdfNU7f6M` is reference only. |
| Narration audio | 3 WAV assets, one per video ID | Not yet available |
| Captions/transcript | SRT/VTT per video | Not yet available; must be timed against actual WAV |
| Rendered video | `V-G04-M01-C1-O1.mp4`, `V-G04-M01-C1-O2.mp4`, `V-G04-M01-C1-O3.mp4` | Not yet available |
| Student HTML | `outputs/student-html/index.html` | Generator and CI preview checks exist; final generated package with actual MP4s not yet verified |
| Teacher/clinic handoff | M01 teacher resource + private teacher evidence in raw materials | Draft resource created; answer keys must remain out of student delivery |
| YouTube metadata | Per-video title/description/thumbnail package | Not yet generated/verified |
| Final QA manifest | Exact source/asset hashes + render/browser/media evidence | Not yet available |

## 3. Canonical video-to-HTML mapping

| Video ID | Objective | Video teaching example | Immediate guided HTML task |
|---|---|---|---|
| V-G04-M01-C1-O1 | Read/write numbers through 10.000; zero placeholders | 3.286, 7.003, 10.000 boundary, 2.150 | H-G04-M01-C1-O1: read 5.070 and explain zeros |
| V-G04-M01-C1-O2 | Digit value and decomposition | 2.150 and 4.052 | H-G04-M01-C1-O2: decompose 4.206 |
| V-G04-M01-C1-O3 | Compare/order and contextual estimation | 4.582 vs 4.528; 4.860 estimate | H-G04-M01-C1-O3: compare 6.407 and 6.470 |

The video must not give the answer to its guided HTML task, independent item or transfer item. The HTML then continues with independent practice and transfer, as specified in the student-safe delivery map. Manual clinic is not a fourth online video.

## 4. Required production sequence

1. Complete and inspect the editable Canva deck. Verify every mathematical example and every slide against the script, mobile legibility, contrast, typography, and the CADAS brand kit. Record page IDs and export hash.
2. Generate three separate narration WAV files using the CADAS Voice workflow and requested Charon voice. Record provider/model/voice metadata and exact source script hash.
3. Measure each WAV duration and inspect pronunciation, pacing, clipping, silence and completeness. Revise the script/audio if required.
4. Produce SRT/VTT from the measured WAV; verify every cue against spoken narration and mathematical notation.
5. Render one MP4 per canonical video ID. Record codec, dimensions, frame rate, duration, audio stream details and SHA-256.
6. Run full decode and post-render QA: black/frozen frames, audio/video alignment, scene timing, captions, sampled frames/OCR, math text and human playback inspection.
7. Generate the student HTML with the exact three video assets in the matching sessions. Keep teacher answer/rubric data out of all student-facing files and payloads.
8. Run all M01 validators, HTML preview, browser/mobile/accessibility checks, player save/resume checks, and repository CI. Fix failures and rerun; never weaken validators.
9. Generate YouTube metadata and thumbnail assets for each video. Do not publish until all developer media/HTML QA is complete and the post-completion teacher review/release process is ready.
10. Assemble the teacher handoff package with source versions, student HTML, video/audio assets, teacher clinic guide, assessment keys/rubrics and known limitations. Teacher review occurs at this point, after developer completion.

## 5. Media QA acceptance

A generated MP4 is not usable merely because a file exists. Each final media asset must have:
- exact canonical video ID and source/script hash;
- complete narration and matching slide/scene sequence;
- verified mathematical notation and no answer leakage;
- measured duration and synchronized subtitles;
- full media decode without corruption;
- no unintended black/frozen frames, clipping, missing audio or abrupt cuts;
- readable mobile-safe visuals and accessible captions/transcript;
- immutable checksum and reproducible manifest.

## 6. Student HTML acceptance

- One integrated player for the three online sessions; each video is embedded in its matching O1/O2/O3 lesson.
- Video completion does not substitute for the learner task.
- Guided prompt, staged hints, explanatory feedback, independent practice and transfer remain in canonical order.
- Student identity and progress behavior follow the player contract; reset is scoped to the active learner/session.
- No teacher key, rubric, teacher clinic notes or private metadata appears in the student package.
- Missing media must be clearly reported; do not mark a video as completed when it is absent.
- Run the actual generated HTML in browser tests; a source-level validator alone is insufficient.

## 7. Teacher review policy

The owner has explicitly directed that Les CADAS teachers review the **finished material package only after developer work is complete**. This is a post-completion handoff, not a prerequisite for implementing the engine, generating materials, running internal QA or fixing technical defects. Do not ask the owner again whether teacher review should happen now. Do not repeatedly raise teacher approval or learner workload pilot as a developer blocker. At handoff, provide the teacher with the completed package and request their professional academic/teaching review. Until then, label it accurately as developer/technical work in progress or technical PASS where supported; never claim teacher approval prematurely.

## 8. Current known limitations

- No final WAV, SRT/VTT or MP4 assets have been verified in the repository at the time this package was updated.
- The old 8-page Canva deck `DAHdfNU7f6M` is reference only. The new 12-page deck `DAHdyjj_Kcs` includes the required 10.000 boundary and 4.860 estimation scenes; extracted text coverage passed. Per-page visual inspection, export hash and timing map are still open.
- The integrated HTML builder and CI tests are available, but a final generated HTML package embedding the three real MP4 assets has not yet been verified.
- Historical external Gemini audit artifacts do not audit the exact current source bundle. The attempted new AI Gateway request was rejected with HTTP 403 because billing was not configured; no new external audit report exists.
- Teacher review is intentionally deferred until after the complete developer package exists.

This package is the live production checklist, not evidence that missing assets have been created. Update each row only when its actual output and QA evidence are available.


## CI artifact evidence update — 2026-12-15

CI #1338 / run `49494236176` completed SUCCESS 5/5 on commit `ef36e1c6f08a553498067c5d08d64b76dbc8e7e1`. The retained HTML artifact contains the M01 HTML (38,669 bytes; SHA-256 `5b35fb542f1e31181ed0b3b46a0c61a720b5ab90bf17ccbd475fd555e5c2073c`) with all three canonical video slots and matching guided tasks. However, the artifact ZIP contains no `media/` folder or real MP4/WAV/SRT/VTT. The HTML explicitly displays a missing-media notice and interactive fallback; the retained visual QA screenshot is marked draft preview / not for student release. This proves HTML build and browser-preview QA, not final video integration.

The same run retained M01 animated-scene desktop/mobile visual QA and a YouTube sample metadata/thumbnail package; no live YouTube publication record exists. Machine preflight remains `PASS_WITH_RELEASE_GATES_OPEN`; M01 production is still in progress, teacher academic review is deferred post-completion, external audit not run, and publication count is zero.

Full evidence, artifact IDs, checksums, and remaining actions: [M01-CI-ARTIFACT-INSPECTION-2026-12-15.md](M01-CI-ARTIFACT-INSPECTION-2026-12-15.md).


## Production update — Canva 12-page deck and CI #1339 (2026-12-15)

- New production deck created: [Operasi Arsip Rahasia — 12 pages](https://www.canva.com/d/u-cgntpJk5DNCsR), design ID `DAHdyjj_Kcs`, 1920×1080. The prior 8-page design `DAHdfNU7f6M` remains a reference only.
- Full extracted text from all 12 pages was inspected. Required core scenes are present, including 10.000 as the five-digit chapter boundary and 4.860 estimated toward 4.900 with 4.800/4.900 comparison. Exact place-value examples and the 3 guided-task handoffs are not answered in the deck.
- Text/content coverage: PASS at extraction level. Visual QA per page, slide export, file hash, narration timing, and mapping from page IDs to O1/O2/O3 timecodes: NOT YET VERIFIED. Speaker notes are empty; narration remains governed by the separate approved storyboard.
- CI #1339 / run `49518524029` completed SUCCESS 5/5 on commit `f065775b7e6b2a7de316c548696ca903a0de8d7f`. This confirms source/build/test pipeline only; it does not validate the Canva deck, real audio, MP4s, or final media-integrated HTML.
- Voice Studio authenticated POST limitation remains open. Do not substitute Canva-generated narration for the selected Charon voice.


## Responsive HTML visual QA — CI #1341 (2026-12-15)

- CI #1341 / run `49533023069` completed SUCCESS 5/5 on commit `9153874ae532acea019e4f28ac7197aad339cd5d`.
- Downloaded and inspected the retained Chromium visual QA artifact `16875726708`: desktop screenshot 1280×5013 and mobile screenshot 390×7537. Responsive layout and vertical mobile stacking PASS for this draft preview.
- The Numeria interactive scene's 5.308 vs 5.380 comparison matches `raw-materials.md` (5.308 < 5.380). The preview also correctly explains the placeholder zeros in 7.003.
- O1/O2/O3 cards honestly show that MP4 files are unavailable and provide the interactive fallback. The draft banner remains visible; media completion is not falsely claimed.
- Detailed screenshots, SHA-256 values, findings and limitations: [M01-HTML-VISUAL-QA-2026-12-15.md](M01-HTML-VISUAL-QA-2026-12-15.md).
- This is **responsive HTML preview QA only**. It does not close Canva visual QA/export, accessibility/persistence checks, Charon WAV, captions, real MP4 render, final media integration or student release gates.


## Automation-readiness and source QA update — 2026-12-15

- Canonical HTML generator static review confirmed student name/class inputs are blank and required (no seeded demo identity), progress is scoped by chapter/session/name/class, and local progress state includes answers, hints, completion and video time. These are source-level findings only; full persistence/resume and accessibility testing remain open.
- Corrected a real template punctuation defect in `scripts/build-g04-student-html.mjs` (`folder media. .` → `folder media.`). The corrected generator still requires rebuild, targeted backtest and full CI before technical PASS is assigned.
- Canva design `DAHdyjj_Kcs` exposes 12 page IDs, each 1920×1080. Page metadata is verified; visual page QA and export are still not verified because the connected Canva interface currently returns thumbnail URLs without inspectable image payloads and no export/download action is exposed.
- The detailed automation-readiness contract and stage-by-stage acceptance requirements are recorded in the root `roadmap.md` Section 0.0.30. The intended engine must be reusable across chapters, deterministic/resumable, provenance-preserving, strict about student/teacher separation, and fail closed on missing media. M01 remains the reference implementation; no M02–M09 rollout before M01 is complete.
