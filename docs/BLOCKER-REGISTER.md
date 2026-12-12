# CADAS Video — Blocker Register and Release Audit

> **Status note (12 Dec 2026):** This register contains dated implementation snapshots and historical CI baselines. Do not treat the run numbers or blocker states below as current without checking the latest workflow/deployment evidence. The active documentation and release rules are in [Production and Release Governance](operations/PRODUCTION-AND-RELEASE-GOVERNANCE.md), [Production Workflow](../production/standards/PRODUCTION-WORKFLOW.md), and [Operations Handoff](OPERATIONS-HANDOFF.md). G04 program-level records now live in [g04-shared](../production/chapters/mathematics/sd/g04-shared/README.md). The original G04 revision-plan reference has been superseded by the [Integrated G04 Audit](../production/chapters/mathematics/sd/G04-INTEGRATED-AUDIT.md).


**Last reviewed:** 2026-12-12  
**Repository:** `saintmi/cadas-video-production`  
**Branch policy:** `main` only; no feature branches  
**Operator handoff:** [Canonical CADAS production links, owner source verification, and release gates](OPERATIONS-HANDOFF.md)  
**Latest CI-verified baseline commit:** `cac0f4d4a5b8d239c825e2d55a151cec93a60a6d`  
**Verification note:** CI 5/5 PASS pada baseline `cac0f4d` (run [48933408484](https://github.com/saintmi/cadas-video-production/actions/runs/48933408484)); run tersebut juga membangun dan menyimpan sembilan HTML draft G04. Commit dokumentasi setelah baseline ini tetap harus diverifikasi dengan run CI-nya sendiri.  
**Latest CI:** [#231 PASS](https://github.com/saintmi/cadas-video-production/actions/runs/48693281142)  
**Branch policy:** main only; one branch.

## Verified release foundation

CI #206 completed all five jobs successfully:

1. `verify`: npm install, blocking high/critical audit, TypeScript typecheck, unit/contract tests, lint, production build, renderer build, student player build, and API build.
2. `api-container-smoke`: standalone control-plane API container builds.
3. `database-migration-smoke`: migrations 0001–0007 apply and replay on disposable PostgreSQL; signed RLS, queue lifecycle, API CRUD, idempotency, user provisioning, project-admin grant/revoke and cross-project isolation pass.
4. `renderer-container-smoke`: isolated non-root FFmpeg worker renders a synthetic video, audits the actual MP4, and rejects symlink path escapes.
5. `player-browser-smoke`: Chromium verifies checkpoint pause, answer capture, local progress, parent messaging, and active-student reset.

The repository still has exactly one branch: main. CI #231 completed all five jobs successfully on the thematic-generator commit. Its verify job passed typecheck, lint, production build, 69 automated tests, thumbnail/package generation and artifact upload; API container, disposable database migration, FFmpeg renderer and Chromium player smoke jobs also passed. The new generated thematic package artifact is retained for 14 days.

## Current blocker register

| ID | Priority | Area | Current evidence and remaining work |
|---|---|---|---|
| B-01 | P0 | Persistent control plane | OIDC/JWKS API, signed database identity context, project/video/manifest/validation/render/approval/release routes, user provisioning and membership APIs are implemented. A dedicated persistent database and real OIDC provider are not provisioned or connected. |
| B-02 | P0 | Canva page export | Canva design page metadata and thumbnails can be read. Immutable page export/download, ingestion, OCR and asset registration are not complete. |
| B-03 | P0 | CADAS Audio | WAV/media inspection exists. Live Charon generation, authenticated retrieval, retry and real asset registration have not been verified. |
| B-04 | P0 | Academic evidence | Manifest rules and artifact-bound approval APIs exist. Real lesson claims still need source evidence, reviewer decisions and evidence persisted against the final manifest. |
| B-05 | P0 | Visual/OCR audit | Actual MP4 probe/decode, black-frame and audio metrics exist. OCR, math/layout inspection and scene-by-scene comparison against the Canva source remain. |
| B-06 | P0 | Durable worker runtime | SQL claim/heartbeat/retry/finish functions and transactional outbox enqueue are tested. A long-running outbox publisher and FFmpeg queue consumer are not yet connected to the API. |
| B-07 | P0 | Object storage | Private immutable S3-compatible storage, upload intents, checksum verification, retention and signed downloads are not implemented or provisioned. |
| B-08 | P0 | Two G07-M04 pilot videos | No real Canva exports, Charon narration, final MP4s, production approvals or release packages have been verified. Synthetic CI media is not a pilot deliverable. |
| B-09 | P1 | Approval UI | Artifact-bound approval routes and database reviewer-separation triggers exist. A reviewer-facing UI and live authenticated workflow remain. |
| B-10 | P1 | HTML Player release integration | Standalone player package and Chromium checkpoint tests pass. The release API/storage pipeline does not yet publish the generated package or connect student progress to the LMS backend. |
| B-11 | P1 | Batch/reliability operations | Dead-letter operations UI, worker fleet metrics, alerting, fault injection and batch controls remain. |
| B-13 | P1 | YouTube publishing assets | Local offline pack generator CI verified: official CADAS logo bundled, four themes, 1280×720 PNG, title/description/tags/hashtags/category/playlist suggestion/validated chapter timecodes, public-text sanitization, 500-character weighted tag budget, upload decision checklist, JSON/TXT/CSV reports and thumbnail SHA-256. CI #204 retains a downloadable example package for 14 days. Actual example PNG was visually inspected. Human review for each real lesson remains; YouTube OAuth upload/scheduling/playlist creation not implemented. |
| B-12 | P0 | Production provisioning | No dedicated CADAS Video database, OIDC secrets, private storage, production worker or production deployment has been provisioned. |

## Important boundaries

- CI uses disposable PostgreSQL only. Migrations 0001–0007 have **not** been applied to a persistent database.
- No CADAS learning-platform or APPMI database has been reused.
- No new Neon project/branch has been created.
- No production deployment or public release has been made.
- A synthetic MP4 passing FFmpeg audit is technical evidence only; it is not a lesson-quality or academic sign-off.
- YouTube CI uses an example brief and synthetic/local logo composition. It does not establish that real pilot video titles, descriptions, chapters or thumbnail framing have been human-approved.
- The standalone HTML Player currently stores progress locally per learner name/class. It does not claim server-side gradebook persistence.
- YouTube publishing output is a local draft. It does not upload or publish a video, create a playlist, or schedule a release.

## Exit criteria

A blocker closes only when implementation, regression tests, CI for the exact commit, and required real-service evidence all exist. Provider credentials/provisioning are dependencies only for their respective E2E steps; repository implementation should continue independently.


## Thematic learning experience handoff (current implementation; CI pending)

The canonical curriculum title for G07-M04 is **Bentuk Aljabar dan Persamaan Linear**. **Laboratorium Kode Aljabar** is a proposed creative story wrapper only; the source curriculum does not approve this as the official theme. CADAS Video now has:
- a typed thematic chapter catalog entry for the pilot;
- a validated creative brief with story premise, student role, world, hook question, visual motifs, and learning objectives;
- a six-stage engagement arc (HOOK, DISCOVER, EXPLAIN, GUIDED_MISSION, CHALLENGE, REFLECT);
- explicit O1/O2/O3/Teacher Clinic intent;
- creative-brief.json and lesson-storyboard.json outputs in the publishing package;
- a thematic YouTube title/description and an adventure visual preset;
- optional lessonExperience in the production manifest and storyBeat on each scene.

This is an initial G07-M04 integration, not yet the complete class 4–9 theme catalog. It does not claim live Canva illustration generation or final lesson-video E2E. Mathematical examples, answer keys, and diagrams remain subject to source-linked academic validation and human approval.


## Thematic learning experience handoff — verified CI scope

CI #231 on commit 264985354ed67fa0ac69fbbe6362b5c3e52716c9 passed all five jobs. The verify job passed 69 tests across 13 test files, including the new creative-brief, storyboard, production-manifest theme fields, and YouTube package tests. The workflow uploaded artifact **cadas-youtube-sample-264985354ed67fa0ac69fbbe6362b5c3e52716c9** (157,132 bytes; expires 2026-12-25).

Verified implementation scope:
- G07-M04 chapter identity: Laboratorium Kode Aljabar / Bentuk Aljabar dan Persamaan Linear.
- Story premise, learner role, world, hook question, visual motifs and explicit objectives.
- Six-stage engagement arc and O1/O2/O3/Teacher Clinic session arc.
- Creative brief and lesson storyboard JSON outputs.
- Story-led YouTube metadata and adventure-quest thumbnail generation.
- Optional lessonExperience and per-scene storyBeat in production manifest schema.
- Existing control-plane, database smoke, renderer and player checks remained green.

Not verified by this CI:
- Full class 4–9 plus TKA theme catalog import.
- Live Canva page creation/export and real illustration review.
- Live Charon TTS production and final MP4 pilot acceptance.
- Student/teacher usability evidence that the new stories improve interest and understanding.


## Chapter dossier and reusable theme storage (CI pending)

New implementation work adds a permanent chapter folder convention under `production/chapters/<subject>/<level>/<grade>-<chapter-code>/`, with a G07-M04 dossier, pinned curriculum source references, decision log, output map, QA folder and changelog. The generator can route registered chapter packages into that folder and writes input snapshot, source provenance and reusable theme reference alongside the generated assets. A separate shared theme library allows narrative patterns to be reused across Mathematics, Science, languages and Social Studies without copying subject content. This work is not marked verified until CI passes.


## Academic and thematic dossier revision — 2026-12-12

New governing standards and expanded chapter templates have been committed:
- `production/standards/ACADEMIC-CONTENT-STANDARD.md`
- `production/standards/ACADEMIC-CONTENT-STANDARD.md`
- `production/chapters/mathematics/sd/G04-INTEGRATED-AUDIT.md`

**Status: framework committed; comprehensive chapter-content revision remains OPEN.** No old chapter dossier is promoted to approved by this update. Existing video/Canva/HTML/metadata derived from previous source versions must be marked NEEDS_REVALIDATION after chapter revisions. The chapter registry reports 78 dossier codes, while recursive tree inventory returned 79 chapter directories; reconcile the discrepancy before declaring complete coverage.

The CADAS application guide establishes human-led learning, a single integrated HTML learning experience, embedded YouTube video, AI as assessment/analysis support rather than student teacher, distinct mastery dimensions, and package/teacher-configured timers. These are authoring constraints, not an excuse to invent missing academic source content.
