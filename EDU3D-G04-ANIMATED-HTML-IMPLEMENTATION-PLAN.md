# EDU3D / G04 Animated HTML Implementation Plan

**Status:** IN PROGRESS  
**Canonical scope:** G04-M01 pilot first; expand to the remaining G04 chapters only after the pilot passes.  
**Owner:** CADAS Video Production  
**Last updated:** 2026-12-13  
**Rule:** Update this checklist in the same work cycle whenever implementation, evidence, a blocker, or a gate changes. A checked item must point to a verifiable artifact, test, or review result. CI green is not academic approval.

## Outcome

Deliver a student-ready, visually engaging G04 HTML learning experience with animated instructional scenes, embedded lesson video when the MP4 asset is available, interactive practice/checkpoints, learner-specific progress persistence, and clear fallback behavior. The HTML must remain usable when video media is unavailable. Academic content must remain derived from the chapter's approved source dossiers and canonical session planning.

## Non-negotiable constraints

- [x] Read the canonical grade 4–9 session planning document and G04 shared session/delivery maps before changing session counts or lesson scope.
- [x] Preserve chapter source-of-truth, raw materials, thematic concept, references, and teacher-key separation.
- [x] Do not mark academic approval, external audit, final video QA, or student release as passed without evidence and authorized review.
- [x] Do not add a third repository or make Canva/Spline/paid 3D authoring tools mandatory.
- [x] Prefer reusable 2D motion graphics and deterministic SVG/CSS animation for the first fast pilot; use 3D only where it improves conceptual understanding.
- [x] Keep current CI, security boundaries, browser compatibility, accessibility, local progress, and student privacy intact. Existing learner controls were preserved and desktop/mobile Chromium verification passed in run `49058533937`.

## Phase 0 — Baseline and design lock

- [x] Inspect current renderer, production manifest, player, G04 HTML generator, G04-M01 dossier, and current CI baseline.
  - Evidence: current source reviewed on 2026-12-13; baseline commit `91c6943dd3c28f8e193a3bd0a9d3ad30bdad3d8c`; CI run `49054493209` succeeded.
- [x] Read canonical session planning and shared G04 delivery maps; record exact G04-M01 session/video/HTML mapping.
  - Evidence: G04-M01 = 1 cycle / 4 total sessions / 3 online (O1/O2/O3) + 1 manual; one chapter HTML experience contains the three online session video/activity flows. Student-safe IDs: V-G04-M01-C1-O1/O2/O3. Source: canonical session plan, G04-SESSION-ARCHITECTURE.md, G04-SESSION-STUDENT-DELIVERY-MAP.md.
- [x] Inspect all G04-M01 academic examples, student tasks, thematic storyboard, and release gates; identify which content can be animated without altering its mathematics.
  - Evidence: used the approved-in-draft examples 3.286, 7.003, 2.150; place-value columns; zero placeholders; and left-to-right comparison 5.308 vs 5.380. No scope expansion or answer-key content added.
- [ ] Define an animation scene contract that can be rendered in both HTML and MP4 from the same scene/timeline data. (Not started; current pilot is HTML-only and must not be represented as dual-output.)
- [x] Record the initial visual direction for “Operasi Arsip Rahasia: Buka Kode Kota Numeria” (Nara guide, Codebreaker learner role, scanner, place-value racks, comparison gate, number decomposition machine).
  - Evidence: implemented Nara guide, animated Numeria console, four place-value racks, example selector, decomposition display, and comparison gate in `scripts/g04-m01-animated-experience.mjs`.

## Phase 1 — Animated HTML pilot

- [x] Implement a self-contained, responsive animated scene runtime for G04-M01 using browser-native CSS/JS (no remote runtime dependency).
  - Evidence: `scripts/g04-m01-animated-experience.mjs`; CSS motion, responsive rack layout, interactive example selection, comparison gate, and reduced-motion fallback.
- [x] Implement the first concept-aligned scene: Numeria mission hook, four place-value racks, zero as a position holder, comparison challenge, and compose/decompose examples. Remaining transitions/scenes are still planned.
- [x] Add reduced-motion support, keyboard-accessible native buttons, readable labels, and static-content fallback when motion is reduced or scripting is unavailable.
- [x] Integrate animation into the generated G04-M01 student HTML without leaking teacher answers or keys.
  - Evidence: `scripts/build-g04-student-html.mjs` includes the experience only for G04-M01; other chapters are unchanged.
- [x] Preserve existing guided, independent, transfer activities, hints, feedback, save/resume, and active-learner-only reset. Generator changes only inject the M01 scene; preservation was verified by the Chromium smoke in run `49058533937`.
- [x] Add automated source-to-output checks for scene presence, academic examples, interactive controls, reduced-motion support, and chapter isolation.
  - Evidence: `scripts/backtest-g04-html-preview.mjs`.
- [x] Run generator and G04 HTML backtest; fix all failures.
  - Evidence: CI verify job passed in run `49057961060`; all nine G04 chapter HTML packages were generated and integrated G04 HTML backtest passed.
- [x] Run the integrated HTML Chromium smoke and fix all failures.
  - Evidence: run `49058533937` passed; desktop and 390px mobile viewport checks, session interaction, media fallback, progress save/resume/reset, and screenshot capture all succeeded.
  - Latest finding: the missing-MP4 test timed out because the video used `preload=none`, so the browser did not request media and dispatch an error. Changed to `preload=metadata` in `2452bbeb`, but Chromium still did not initiate media loading. The learner start handler now explicitly calls `video.load()` in `3dbaab1`; browser still did not dispatch an error for the unavailable source. Added a 1.5-second no-metadata fallback and a `loadedmetadata` recovery path in `e767bd0`; Chromium now passes the fallback test. The screenshot was being captured before the fallback timer completed, so moved visual capture after all three video slots settle in `0a1d9f4`.
- [x] Capture desktop and mobile visual QA artifacts. Chromium smoke writes `animated-numeria-scene.png` and `animated-numeria-scene-mobile.png`; CI retains both in the visual QA artifact.
- [x] Review desktop and mobile Chromium screenshots and record visual issues.\n  - Evidence: desktop screenshot inspected; 390px mobile screenshot inspected and horizontal overflow assertion passed.
  - Finding: Numeria scene is visually coherent, but the page shell was too plain and missing MP4 slots showed black empty players.
- [x] Improve the page shell and missing-media fallback.\n  - Evidence: polished responsive shell; missing MP4 slots hide after no-metadata timeout and display a helpful fallback; `loadedmetadata` restores a playable video.
  - Evidence: `scripts/build-g04-student-html.mjs` adds a polished responsive visual hierarchy and hides the empty player on media error while retaining a clear status message.

## Phase 2 — Shared scene-to-video output

- [ ] Extend the scene contract to describe timing, visual state, narration/audio reference, captions, and checkpoint moments.
- [ ] Add deterministic renderer support for animated SVG/HTML scene frames or an equivalent headless-browser capture path; do not label still-image rendering as animation.
- [ ] Render a short G04-M01 MP4 proof with narration and synchronized scene timing.
- [ ] Verify MP4 duration, dimensions, frame rate, audio stream, caption timing, scene coverage, and playback in Chromium.
- [ ] Ensure HTML and MP4 are generated from the same scene manifest and pass a synchronization backtest.
- [ ] If Voice Studio output is used, verify actual WAV bytes/duration/hash and durable asset storage; do not rely only on declared metadata.

## Phase 3 — G04-M01 release-quality QA

- [ ] Academic deterministic backtest: arithmetic, place value, examples, equivalence, comparison logic, and all prompts.
- [ ] Human academic review of the revised instructional experience and visual representations.
- [ ] Thematic/engagement review: narrative clarity, child-appropriate pacing, visual hierarchy, and reward not confused with mastery.
- [ ] HTML functional QA: all activities, progress persistence, reset isolation, video fallback, accessibility, and responsive layout.
- [ ] Video QA: visual quality, narration clarity, audio sync, captions, encoding, and no placeholder assets.
- [ ] External LLM audit using a prepared evidence bundle; resolve findings.
- [ ] Renewed owner/teacher approval after the current raw/theme/session revisions.
- [ ] Update chapter dossier, production package, and this plan with exact artifact references and final gate outcomes.

## Phase 4 — Expand across G04

- [ ] Reuse the validated scene system for G04-M02 through G04-M09, following canonical session planning and each chapter's raw materials/thematic concept.
- [ ] Generate the exact HTML/video deliverable count required by the canonical session plan; do not infer counts from a generic template.
- [ ] Run chapter-level academic, media, HTML, and browser backtests for every chapter.
- [ ] Confirm all G04 chapter packages are independently stored in their chapter folders and cross-referenced.

## Definition of done

- [x] G04-M01 student HTML is visually polished, responsive, interactive, and usable without MP4.
  - Evidence: generated HTML artifact and Chromium desktop/mobile QA in run `49058533937`; MP4 absence triggers a visible fallback instead of a blank player.
- [ ] Animated scenes accurately teach the mapped mathematics and are not merely decorative.
- [ ] MP4 and HTML share the same scene source and are demonstrably synchronized.
- [x] All automated checks and browser tests pass.
  - Evidence: all five jobs succeeded in run `49058533937`.
- [ ] Media assets are real, playable, and QA-verified; no placeholder is represented as final.
- [ ] Academic review, external audit, and owner approval are explicitly recorded before student release.

## Progress log

### 2026-12-13 — Plan created; baseline inspected
- Repository baseline: `91c6943`.
- Latest inspected CI baseline: run `49054493209`, conclusion `success`.
- Confirmed current FFmpeg worker builds each scene from a still image plus audio; it does not currently create animated scene motion.
- Confirmed the G04 generator already produces integrated HTML for 9 chapter dossiers and 36 online video slots, with student response flows and local persistence checks.
- Confirmed G04-M01 is not academically release-approved: chapter metadata has academic review pending, external audit not run, and production hold.
- Canonical session planning and both shared maps read; G04-M01 allocation recorded above.
- Implemented the first HTML-only animated Numeria scene and added deterministic and Chromium assertions. These tests are authored but not yet verified by CI.
- Important limitation: this is animated 2D/CSS/JS, not 3D and not yet MP4 animation. The existing worker still renders still images plus audio.
- CI run `49058533937` passed all five jobs: verify, Chromium player/browser smoke, renderer container, API container, and database migration smoke.
- Generated and retained nine G04 student HTML chapter packages; G04-M01 has one animated Numeria scene and three online session/video slots. The chapter allocation remains 4 sessions total (3 online + 1 manual).
- Desktop and 390px mobile screenshots were inspected. The mobile test confirmed no horizontal overflow and all four place-value racks remain present.
- HTML preview package: `cadas-g04-student-html-d6c7125157e38d56259c8f663ac915c247b3724a`; visual QA package: `cadas-g04-m01-animated-visual-qa-d6c7125157e38d56259c8f663ac915c247b3724a`.
- Release status remains DRAFT / HOLD: no final MP4 assets, no shared HTML/MP4 scene manifest, no external academic audit, and no renewed owner/teacher approval yet.
- Next action: define the shared scene/timeline contract and use it to produce the first animated MP4 from the same source as the HTML scene.

## YouTube publishing → student HTML link integration (required release dependency)

**Audit status (2026-12-13): NOT COMPLETE — publishing and HTML URL handoff are not yet wired end to end.**

- [x] Inspect the current YouTube package generator, Google API adapter, CI workflow, and G04 HTML generator.
  - Evidence: `scripts/youtube-package.mjs` generates a 1280×720 thumbnail, metadata, tags, and an upload checklist; its report is explicitly `prepared_not_published`. CI runs only `youtube:build` against a sample and asserts that same non-published status.
  - Evidence: `src/youtube/google-api.ts` contains OAuth URL/state, code exchange, refresh, channel lookup, and resumable-upload session initialization helpers. It does not implement the complete upload-byte transfer, upload completion/status verification, thumbnail upload, playlist assignment, or persistence of the resulting video ID/watch URL.
  - Evidence: `src/server/api.ts` has no YouTube OAuth/publish routes. `scripts/build-g04-student-html.mjs` currently points each video slot to a local `./media/<videoId>.mp4` path and does not inject a YouTube watch URL or embed URL.
  - Evidence: current CI verifies local package generation only; it does not authenticate to a YouTube channel or verify an uploaded video.
- [ ] Complete the server-side YouTube OAuth connection flow with encrypted refresh-token storage, channel identity confirmation, least-privilege scopes, and safe token refresh. Credentials and tokens must never enter student HTML or browser bundles.
- [ ] Implement the complete resumable upload lifecycle: transfer video bytes, finalize upload, fetch and verify the resulting video resource, upload the generated thumbnail, apply metadata, and assign/create the intended playlist. Default uploads to private; public/unlisted visibility requires explicit operator approval and correct audience/disclosure/license decisions.
- [ ] Persist a verified per-session publication record containing chapter/session ID, YouTube video ID, canonical watch URL, embed URL, privacy status, upload status, thumbnail status, and source artifact hash. Never synthesize a video ID or URL from a filename.
- [ ] Connect final MP4 QA approval to the YouTube publish queue. A missing/failed upload must remain visibly pending and must not be reported as published.
- [ ] Update the G04 HTML generator to consume only verified publication records. Provide a direct “Tonton video di YouTube” link and an embedded YouTube player when a verified URL exists; retain the local-media/friendly fallback path when it does not. Ensure links are per-session and point to the correct video.
- [ ] Add deterministic tests for OAuth callback/state validation, token refresh, resumable upload completion/failure/retry, thumbnail/metadata/playlist application, publication-record validation, and HTML URL injection. Add browser tests that click/resolve each session link and verify the correct video ID.
- [ ] Add a credential-free mocked YouTube integration test to CI. Keep a separate operator-run private-channel smoke test for real credentials; never expose credentials in CI logs. Do not claim real YouTube publishing is verified until this test has been performed against the authorized CADAS channel.
- [ ] Backtest all nine G04 HTML outputs: every published online session has the correct direct YouTube URL; unpublished sessions show an explicit pending state and no dead or guessed link.
- [ ] Update this plan and the chapter dossiers with exact upload IDs, URLs, artifact hashes, and test evidence. Release remains HOLD until the academic, video, YouTube, and human approval gates pass.

**Release rule:** “YouTube package generated” is not “video uploaded”; “video uploaded” is not “HTML linked”; and “HTML contains a link” is not proof that the link resolves to the correct public/private-accessible lesson. All three states must be separately verified.
### Implementation progress — YouTube upload and HTML handoff (2026-12-13)

- [x] Add an operator-run resumable YouTube upload command with refresh-token authentication, strict expected-channel ID check, privacy gate, explicit made-for-kids setting, source MP4 SHA-256, post-upload resource verification, thumbnail upload, and playlist assignment. Code: `scripts/youtube-publish.mjs`; npm command: `npm run youtube:publish -- <final.mp4> <youtube-metadata.json> <publication-record.json>`.
- [x] Add verified publication-record consumption to the G04 HTML builder. Only a record with `status=published_verified`, matching session ID, an 11-character YouTube video ID, and exact canonical watch/embed URLs is allowed to render. The HTML then embeds the privacy-enhanced YouTube player and adds a direct watch link. Invalid records fail the build; absent records retain the explicit pending/local-media fallback.
- [x] Add the publishing CLI to package scripts.
- [ ] Add and pass deterministic mocked upload lifecycle tests, including failure/retry, thumbnail, playlist and channel mismatch cases.
- [ ] Configure YouTube OAuth credentials and refresh token in the deployment/secure operator environment; confirm the expected CADAS channel ID. Do not put tokens in GitHub files, HTML, or logs.
- [ ] Generate the three canonical G04-M01 narration audio files and MP4s from the approved/revised source dossiers; verify actual voice files, measured durations, captions, scene timing, and final media QA. Current dossier status remains draft; current M01 MP4 assets are not available.
- [ ] Run a real private/unlisted channel smoke upload and verify playback, audio, thumbnail, playlist, and privacy from YouTube.
- [ ] After authorized academic/owner release approval, publish with explicit public-release approval; then rebuild HTML and browser-test each session's direct link and embedded playback.
- [ ] Extend the same verified pipeline to G04-M02 through G04-M09 only after the M01 pilot passes all gates.

**Important boundary:** the code path is now present, but no actual G04 video/audio has been uploaded or published. CI can validate the offline pipeline; only a real authorized YouTube upload and playback check can prove release.

- [x] Add a CADAS Voice Studio narration client that downloads actual WAV bytes, rejects mock/test-tone provider output, verifies RIFF/WAVE structure, checks returned SHA-256 against actual bytes, probes audio stream/duration, and writes an asset manifest. Command: `npm run voice:generate -- <narration.txt> <output.wav> [asset-manifest.json]`.
- [ ] Voice generation remains blocked until the Voice Studio's Gemini policy gate is legitimately approved and the server is configured for Gemini (not mock), with valid server-side automation token and provider credentials.

- [x] Add a CI backtest that injects temporary verified YouTube publication fixtures for all three G04-M01 online sessions, builds the HTML, checks each embed/watch URL maps to the exact session, then removes fixtures and restores the non-published preview. CI step: `npm run youtube:html-backtest`.
- [x] Make the learner runtime tolerate YouTube iframe cards as well as local MP4 cards; local video time/progress handlers are guarded, and YouTube playback is explicitly not misreported as tracked completion. The learner can manually open activities after watching.
- [ ] Latest verified implementation baseline for the independent full audit: CI [#1166](https://github.com/saintmi/cadas-video-production/actions/runs/49306736592), 5/5 jobs PASS at commit `c6b527b0b1f5303dd25e04c7cbc117e0d5ca10e3`. This is not evidence for later commits. Re-check the latest `main` commit's own CI before claiming current-head verification.
