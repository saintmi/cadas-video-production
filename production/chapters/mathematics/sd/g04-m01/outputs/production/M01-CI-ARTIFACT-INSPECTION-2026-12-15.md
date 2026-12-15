# G04-M01 CI artifact inspection — 2026-12-15

## Exact CI evidence

- Commit: `ef36e1c6f08a553498067c5d08d64b76dbc8e7e1`
- Workflow run: [CI #1338 / 49494236176](https://github.com/saintmi/cadas-video-production/actions/runs/49494236176)
- Conclusion: SUCCESS, 5/5 jobs.
- Jobs: `verify`, `player-browser-smoke`, `api-container-smoke`, `renderer-container-smoke`, `database-migration-smoke`.
- Verify job explicitly completed: G04 preflight/source hash manifest, session map and raw/theme synchronization, arithmetic/worked-example fixtures, video segment mapping, YouTube metadata/thumbnail package, student HTML compilation/build, HTML preview/release hold backtest, and verified YouTube-link backtest.
- Player browser job explicitly completed Chromium checkpoint-player tests, integrated G04 student HTML tests, and retained M01 animated-scene visual QA.

## Retained artifacts downloaded and inspected

| Artifact | Artifact ID | SHA-256 / evidence |
|---|---:|---|
| G04 student HTML | 16856951812 | `a1c1984a9d857deaa8d6fd61183a84f5cdb32c344e6c7327e58000cd2464e58b` |
| G04 pilot preflight | 16856891808 | `G04-PILOT-PREFLIGHT.json` |
| YouTube sample package | 16856632222 | Contains metadata, description, tags, thumbnail, storyboard and upload checklist; this is a sample package, not a published video. |
| M01 animated visual QA | 16855724295 | `dbcd493441ee7edbac8a96c3ae1b70ac65c9ec63b36fb712e13af3870efa3550` |

The student HTML artifact contains nine chapter files (M01–M09) because the shared CI job builds the chapter set. This is not authorization to expand the active production scope beyond M01.

## M01 HTML artifact inspection

- Extracted `g04-m01/outputs/student-html/index.html`: 38,669 bytes.
- SHA-256: `5b35fb542f1e31181ed0b3b46a0c61a720b5ab90bf17ccbd475fd555e5c2073c`.
- It contains the three canonical video elements and matching guided HTML tasks:
  - `V-G04-M01-C1-O1.mp4` / `H-G04-M01-C1-O1`
  - `V-G04-M01-C1-O2.mp4` / `H-G04-M01-C1-O2`
  - `V-G04-M01-C1-O3.mp4` / `H-G04-M01-C1-O3`
- The archive contains only the HTML files; it does not contain a `media/` directory or any MP4/WAV/SRT/VTT.
- HTML itself explicitly says the final video asset and verified YouTube video are not available, and provides an interactive fallback. It labels the output as a preview / not for student release in the retained visual QA screenshot.
- Therefore the generated HTML is a technically built preview with video slots, **not** the final integrated video lesson.

## Visual QA artifact

- Desktop preview: `animated-numeria-scene.png`, SHA-256 `b31293e8653bf63d7415d977ea46f74070802f3f9450b7c7b285e4975efa1bff`.
- Mobile preview: `animated-numeria-scene-mobile.png`, SHA-256 `ba6b3c1a5758bc3191d5b0c971dbfc72458131a0cf9c33f110ce0cdb4e19ef1d`.
- The screenshot confirms the interactive scene and three online-session cards render in desktop and narrow mobile layouts. It also visibly labels the artifact as a draft preview, and each video slot says the final MP4 is not yet available.
- This is a screenshot/layout QA artifact, not evidence of real narration, video decode, final MP4 or publication.

## Preflight disposition

The machine-readable preflight reports `PASS_WITH_RELEASE_GATES_OPEN`, scope 9 chapters / 48 sessions / 36 online / 12 manual. For M01 it records:
- production status: `DEVELOPER_PRODUCTION_IN_PROGRESS`
- academic review: `DEFERRED_POST_COMPLETION`
- external audit: `NOT_RUN`
- publication records: 0

Reported open blocker categories are `sourceAndSessionStructure`, `humanAcademicAndOwnerApprovals`, `teacherAnswerKeyExposure`, and `realMediaAndYouTube`. Respect the owner decision: teacher academic review is deferred until the complete package exists; do not reopen it as an implementation prerequisite. The separate repository-key exposure category is an accepted owner risk in prior roadmap decisions and must not be silently reclassified by this artifact note.

## Remaining M01 production work

1. Complete and inspect the instructional visual deck, including explicit 10.000 boundary and 4.860 estimation scenes.
2. Generate real Charon narration WAVs through the authorized Voice Studio machine-to-machine or operator-authenticated path; never use mock audio.
3. Measure the WAVs, then create and verify SRT/VTT from actual timing.
4. Render three MP4s and run media decode, duration, audio/video sync, sampled-frame, caption, and content checks.
5. Put the real media assets beside the generated HTML, rerun the builder and Chromium/media backtests, and retain the exact final package/hash.
6. Keep teacher academic review deferred until all developer assets and technical QA are complete; then hand the package to Les CADAS teachers.

## Security boundary

Voice Studio's `POST /api/voiceover` checks `isAuthorizedStudioRequest`: it accepts a configured server-side CADAS automation bearer token or the operator password. The token/password and provider keys must remain secret. This inspection did not decrypt, print, copy, or bypass any secret, and did not call the protected endpoint. The current connected action surface has no supported authenticated HTTP POST action for this endpoint. Continue with the supported secure integration path only.
