# CADAS Video Production — Full Audit & Gap Report
**Audit date:** 18 December 2026  
**Repository baseline:** `saintmi/cadas-video-production` `main` at `c7e7df7031f888c9873fe820aa353d849f24fdf8`  
**Related application baseline:** CADAS App Production deployment `dpl_AXkVeaSK7HawVrRwJW5DKHD3wyFF`, commit `666fb4a8edd392675835782e13856e87a66f248c`  
**Scope:** canonical roadmap and source-of-truth documents, production standards, CI workflow, renderer/AI workers, G04 artifacts and manifests, YouTube and Canva adapters, media handoff, Vercel project configuration and environment inventory, and the cross-repository CADAS App ingest endpoint.  
**Method:** read-only repository/service inspection plus verification of current deployment/CI metadata. No production DB migration, queue activation, worker scaling, media publication, or YouTube publication was performed.

## 1. Executive verdict

**Overall: PARTIALLY APPLIED — NOT PRODUCTION-COMPLETE.**

The repository has a substantial and coherent technical foundation: canonical chapter dossiers, curriculum/session planning, deterministic HTML generation, a durable render-queue implementation, signed worker identity and RLS protections, an isolated AI-authoring worker, usage/cost reconciliation, HyperFrames integration, Charon TTS integration, QA/backtest tooling, and an authenticated MP4-ingest implementation in the application.

That foundation does not yet meet the original end-to-end operating objective. In particular, the production workflow is not yet a durable, unattended, multi-session material factory; only one G04 session has a verified MP4; the MP4 is still a candidate; durable media retention and the real cross-repository upload have not been proven; YouTube publication is not verified; and the application trial/release stages have not run.

**Technical CI is green, but release readiness is not.** Main commit `c7e7df7` has GitHub Actions run `50259066476` completed successfully, with all seven jobs passing: verify, database-migration-smoke, API-container-smoke, renderer-container-smoke, AI-authoring-worker-container-smoke, HyperFrames-container-smoke, and player-browser-smoke. Those jobs use disposable test infrastructure and do not prove production DB/storage/worker activation, academic approval, upload, YouTube processing, or real teacher/student trial.

## 2. What is applied and evidenced

| Area | Applied evidence | Actual status |
|---|---|---|
| Repository governance | Canonical production source-of-truth map, chapter dossiers, curriculum planning, ownership boundaries, roadmap and release standards | **Implemented baseline**; some governance approvals/checklists remain open |
| G04 curriculum structure | 9 chapters, 12 cycles, 48 sessions: 36 online + 12 manual | **Structurally verified** |
| G04 student HTML | 36 standalone session HTML outputs; session-focused content mapping; student/teacher separation checks | **PASS 36/36 technical backtest**; candidate, not academic release |
| O1 checkpoint player | Source-bound media hash, mandatory pause, student answer capture, local persistence and resume | **Chromium smoke PASS** against the actual v4c candidate |
| Charon audio | Real Gemini/Charon O1 WAV, 415.470 s, hash verified | **O1 only**; not the other 35 sessions |
| HyperFrames | Pinned candidate renderer, typed templates, branded 1080p/30fps output, pre-render and post-render checks | **Candidate path verified**; FFmpeg remains the existing default production renderer |
| Render worker | PostgreSQL lease/heartbeat/retry/dead-letter model, signed worker context, private S3 adapter and artifact read-back in CI | **Source/CI verified only**; production runtime remains off |
| AI authoring | Separate Gemini authoring queue/worker, source/prompt pins, token and budget controls, usage sidecars, ambiguous-usage quarantine | **One-session vertical slice**; production queue disabled |
| Media handoff code | CADAS App `POST /api/packages/media-ingest` and production uploader CLI merged; token configured in both Vercel projects | **Code/config applied**; authenticated upload not yet proven |
| CI | Latest main run `50259066476` | **7/7 PASS** |

## 3. Critical gaps against the original objective

### G-01 — MP4 ingest request size is incompatible with Vercel Functions limits
**Severity: P0 — integration cannot carry the current real artifact.**

The new App endpoint and uploader advertise a 250 MiB limit and send the MP4 as one binary request through a Vercel Function. The App Production deployment is on the team's Hobby plan. Vercel's documented default Function request-body limit is 4.5 MB. The 20 MiB public-beta path requires Fluid Compute and Performance 4 GB memory, and is not available on Hobby. The current O1 MP4 is about 25.2 MB, so it exceeds even the 20 MiB beta threshold and is far above the default limit.

Consequences:
- The route returning 401 to an unauthenticated probe proves the route and auth guard are live; it does **not** prove a successful upload.
- The uploader's 250 MiB local check does not override the platform request limit.
- The first real O1 upload is expected to fail before the handler can store the media.

**Required fix:** replace the proxy-through-function upload with a server-authorized direct-to-Blob upload flow (short-lived upload token, constrained path/content type/size, server-side finalization and checksum verification), or use the already-designed private S3-compatible storage path. Do not raise the function limit or upgrade the plan without owner approval. Add a representative upload test using the actual O1 file size and verify a subsequent download hash.

Official Vercel references:
- https://vercel.com/docs/errors/function_payload_too_large
- https://vercel.com/changelog/vercel-functions-now-support-request-bodies-up-to-20mib

### G-02 — Media retention is temporary, not durable
**Severity: P0/P1 — artifact continuity and reproducibility are not secured.**

The v4c WAV/MP4 and evidence were retained in snapshot `snap_285f7a36c15f9961d238c96445c4`, created 18 December and scheduled to expire 25 December 2026. This is temporary Vercel Sandbox snapshot storage, not the private immutable object store required by the worker architecture. Earlier sandbox sessions stopped and their binaries became unavailable.

**Required fix:** choose an already-approved durable destination; upload WAV, MP4, subtitles/transcript, scene plan, thumbnail, QA reports and manifest; read every object back; verify hashes; record retention/backup policy. Do not assume a Git manifest or temporary sandbox URL is the media itself.

### G-03 — Only one of 36 online sessions has a verified MP4
**Severity: P1 — G04 video batch incomplete.**

G04 has 36 online HTML sessions. Only `M01-C1-O1` has a verified MP4 candidate. The other 35 HTML sessions use the interactive-material fallback. The 36/36 HTML backtest is not a 36/36 video-production result.

**Required fix:** after the O1 timing/source decision and durable storage are resolved, generate and QA the remaining mapped sessions in bounded, resumable batches. Each session needs its own narration/audio, visual/scene mapping, checkpoint timing, thumbnail/metadata, MP4 decode/media audit, and hash-bound manifest.

### G-04 — O1 remains CANDIDATE_HOLD
**Severity: P1 — no release.**

The verified candidate is 1920×1080, 30 fps, 415.50 s; the narration is 415.470 s. The canonical scene plan target is 360.000 s, leaving a 55.470 s variance. Candidate timing was scaled separately; the canonical plan was not approved or silently changed. Technical render/craft/media QA passed, but this does not close source-level academic review, owner decision, teacher/student trials, or final release gates.

**Required fix:** resolve the duration decision against the canonical learning objective and narration; then regenerate the canonical plan or approved narration, rerun source-bound checkpoint and timing checks, and obtain exact-hash academic/owner dispositions. Do not trim or speed up audio merely to satisfy the target.

### G-05 — Academic/source audit and approval remain open across G04
**Severity: P1 — academic release not ready.**

The latest G04 preflight is `PASS_WITH_RELEASE_GATES_OPEN`: 9 chapters / 48 sessions, zero structural failures, but 36 approval/publication warnings. The recorded state still has academic reviews PENDING, external audits NOT_RUN, owner reviews invalidated by source revisions, and zero verified YouTube publication records.

**Important owner-policy distinction:** these holds must not suppress safe HTML candidate generation or handoff. The production pipeline must continue producing candidates and attaching PASS/HOLD/FAIL evidence. These holds do prevent academic approval and Full Release in the application.

**Required fix:** complete item-level official-source traceability and independent/qualified review for all nine dossiers; resolve each finding; bind reviewer/owner dispositions to exact current source hashes; regenerate affected descendants and backtests after any source change.

### G-06 — AI authoring is a vertical slice, not the complete automatic material factory
**Severity: P1 — original automation scale objective unmet.**

The dedicated AI authoring worker and queue are implemented and tested against disposable PostgreSQL. The first slice is limited to G04-M01 O1. Migrations 0012–0014 are exercised in CI only; the production queue remains disabled; no approved production pricing policy, dedicated AI DB login/context secret, private artifact bucket, or live worker deployment has been verified. The render queue is a separate lifecycle and must not be reused as the AI authoring queue.

The deterministic G04 HTML batch runner can build/resume chapters in a persistent workspace, but it is not the multi-host durable AI content-generation queue. The current implementation does not prove unattended generation of all 36 G04 online sessions, much less Mathematics grades 4–9.

**Required fix:** keep the AI queue separate; complete provider/project mapping and pricing-policy approval, persistent DB/storage/worker readiness, mocked crash/failure injection, budget and usage reconciliation tests, and a controlled cost-capped pilot. Then prove all 36 sessions can enqueue, resume, recover and reconcile candidate/evidence counts without manual per-session copy/paste. Do not activate production queue or spend until explicit approval.

### G-07 — Canva adapter exists, but live Canva production is unverified
**Severity: P2 — optional authoring integration not proven.**

The Canva export/import adapter exists and stores selected exports through the private S3 adapter in its intended runtime. No verified live G04 Canva export/import transaction is recorded. G04-M01 has a Canva-ready slide plan but no confirmed matching Canva design; the architecture correctly permits deterministic HTML/SVG scene templates when Canva is not the best fit.

**Required fix:** run a real authorized Canva export only where the scene plan requires it; otherwise document the deterministic template choice and retain source/hash/visual inspection evidence. Do not make Canva a universal dependency.

### G-08 — YouTube package generation is not YouTube publication
**Severity: P1 — distribution objective unmet.**

The repository can build YouTube metadata/upload packages and has publisher/processing-verification logic. There are zero verified G04 publication records in the latest preflight. No actual upload, processing-complete check, re-fetch, channel/privacy/duration verification, or exact-session HTML playback proof is recorded.

**Required fix:** after final MP4 and release disposition, execute the authorized YouTube flow; verify processing and re-fetch the published video; bind video ID, channel, privacy, duration, MP4 hash, thumbnail and metadata into the exact package manifest. A successful upload request alone is not publication proof.

### G-09 — CADAS App media ingest is only a storage endpoint, not complete package ingestion
**Severity: P1 — cross-repository handoff incomplete.**

The App endpoint writes a content-addressed Blob URL and returns a receipt. It does not register a media row, bind the URL into a package manifest/HTML, create a package version, or publish the package. The Video Production uploader requires `CADAS_PACKAGE_MEDIA_INGEST_TOKEN` in its process environment; Vercel's sensitive-value retrieval does not expose the value, so a local CLI execution has not been proven. The current App implementation stores the object with public Blob access; this needs an explicit access-policy decision because a public URL is not protected by application assignment/role checks.

**Required fix:** solve G-01 with direct-to-Blob or private storage; define a server-side finalization/binding step in CADAS App; verify exact package/version/media hash, URL reachability, authorization and access policy. Keep the token server-side. Do not print, expose, or commit it.

### G-10 — Trial dashboard and Full Release have not been exercised
**Severity: P1 — no learner acceptance evidence.**

The application owns trial decisions and Full Release. The agreed gate requires two distinct teacher PASS trials and two distinct student PASS trials on the same artifact hash. There is no verified trial evidence for the current O1 candidate, and the package handoff itself is not yet complete.

**Required fix:** after package ingestion and safe player availability, run actual teacher/student trials in the app, capture events and decisions against the exact artifact hash, route NEEDS REVISION to production, and require new hashes and fresh trials after changes. Do not create dummy approvals or treat AI/CI PASS as trial evidence.

### G-11 — Persistent runtime, monitoring and operational recovery remain unproven
**Severity: P1/P2 — source/CI is ahead of production operations.**

Render and AI worker implementations, RLS migrations and object-storage adapters pass disposable CI. Production DB migrations, render queue activation, AI queue activation, worker replicas, private bucket provisioning, recovery drills, durable alerts/metrics and operational dashboards remain deliberately unperformed or unverified.

**Required fix:** after dependencies and explicit approval, rehearse against disposable infrastructure, verify backup/restore, apply only authorized migrations to the existing target, provision least-privilege runtime credentials and private storage, deploy workers at conservative scale, and run health/lease/duplicate/retry/dead-letter/recovery drills. Keep queue flags off until the entire chain is verified.

### G-12 — Multi-subject and grade expansion has not started at production scale
**Severity: P2 — long-term scope not met.**

The canonical priority is Mathematics grades 4–9 first. Current proven production evidence is concentrated in G04; no reconciled batch evidence proves Mathematics grades 5–9, and Bahasa Indonesia, IPA and English still need their own canonical mappings, source registries and subject-specific validators. Do not reuse Mathematics assumptions as universal pedagogy.

**Required fix:** complete the repeatable G04 factory first, then add grade-level Mathematics batches using canonical mappings. Only then add subject adapters and their own source/evidence profiles.

## 4. Vercel deployment control

On 18 December 2026, Vercel accepted the CADAS Video Production project setting `commandForIgnoringBuildStep=exit 0`. Vercel's documented Ignored Build Step behavior is exit code 0 = skip/cancel the Git-triggered build; non-zero (normally 1) = continue. The project remains Git-linked, so Git pushes may still create a **CANCELED** deployment record; this is a build/deploy guard, not a Git disconnection. GitHub Actions CI is unaffected. No new production deployment was created by this setting change. The latest Git-triggered deployment for commit `c7e7df7` remains CANCELED; the latest READY Video Production deployment is still the older `dd2912d` commit.

The team's Hobby plan rejected Deployment Policies with `pro_plan_required`. The project update succeeded using the Ignored Build Step fallback. The available project-read response does not echo this field, so the configuration update is recorded as accepted by Vercel but still needs a real skipped-push verification before calling the behavior independently proven. If the requirement is to eliminate even CANCELED Git deployment records, disconnect the Git integration in Vercel Settings; that action is not available through the connected project-setting tool used in this audit.

## 5. Recommended execution order

1. **P0 — Fix upload architecture:** replace the 250 MiB function-proxy request with direct-to-Blob or private S3 upload and server-side finalization; test the real 25 MB O1 file.
2. **P0 — Durable media retention:** store/read-back/hash-verify O1 WAV/MP4 and all associated evidence in approved persistent storage.
3. **P1 — Close O1 source/timing:** resolve the 55.470 s discrepancy, source traceability, academic and owner disposition on exact hashes.
4. **P1 — Complete G04 production batch:** generate/QA the remaining 35 session videos, captions, thumbnails and metadata; maintain candidate-first handoff.
5. **P1 — Prove app integration:** ingest exact HTML + MP4 package, bind durable media URI and manifest, verify safe playback and package-version immutability.
6. **P1 — YouTube verification:** publish only after appropriate approval and verify processing/re-fetch/hash/session mapping.
7. **P1 — Trial and Full Release:** run two teacher and two student trials on the same exact artifact hash; implement revision/retrial loop.
8. **P1 — Production runtime:** only after owner authorization, provision/verify existing DB, private storage, worker identities, queue flags, monitoring and recovery.
9. **P2 — Scale Mathematics 4–9:** prove resumable batch generation and cost/throughput controls across all mapped grades.
10. **P2 — Expand subjects:** create subject-specific mapping/source/validator adapters for Bahasa Indonesia, IPA and English.

## 6. Release decision

**Do not mark G04 released, do not publish O1, do not enable production AI/render queues, do not migrate the production database, and do not scale workers on the basis of this audit.** The correct current state is:

- Repository/code: substantial implementation, latest CI 7/7 PASS.
- G04 HTML: candidate batch 36/36 technical PASS.
- O1 media: verified candidate, CANDIDATE_HOLD.
- G04 videos: 1/36 candidate MP4; 35/36 not yet produced.
- Durable media: not proven.
- App MP4 ingest: route/config deployed, real authenticated upload not proven; current request-size design is incompatible with the Vercel Function limit.
- YouTube: 0 verified publication records.
- Teacher/student trial: not run.
- Full Release: not eligible.
- Production queues/database/workers: intentionally inactive.

This report distinguishes implemented code, CI evidence, live service configuration, candidate artifacts, academic approval, trial evidence and Full Release. No one category is treated as proof of another.


## 7. Cross-repository documentation drift

The CADAS App roadmap section 10.36 still describes PR #16 as open/CI pending and says the endpoint has not been deployed, while the live repository/service state shows PR #16 merged and App Production deployment `dpl_AXkVeaSK7HawVrRwJW5DKHD3wyFF` READY on commit `666fb4a8`. The App roadmap section 10.35 also predates that deployment. This is a documentation freshness gap, not proof that the route or media upload is fully operational. The App roadmap should be reconciled by the application owner in a separate documentation-only change; it was not edited in this audit to avoid triggering an unrequested CADAS App Production deployment.


## 8. Mathematics G04–G09 content-readiness baseline (CI run 50266140003)

The structural curriculum audit is **RECONCILED**: 54 chapter dossiers, 80 cycles, 320 sessions, 240 online sessions and 80 manual clinics; no missing dossiers, allocation gaps or malformed manifests. This proves the allocation inventory only.

The separate content-readiness audit, run after the G04 HTML build, reports:
- 54 chapter dossiers inspected.
- 9/54 (all G04) are **READY_FOR_ACADEMIC_REVIEW** at the content-document/session-map level; this is not academic approval.
- 45/54 (all G05–G09) have **CONTENT_GAP** due to unfinished raw materials/thematic concepts and incomplete authoritative session maps.
- 54/54 still have one or more approval/review gates open.
- Generated G04 HTML outputs exist in CI workspace; the audit counts repository build outputs, not durable package registration. The O1 MP4 remains a held candidate in a temporary snapshot, not a committed/released media artifact.
- The AI authoring worker is still hard-scoped to G04-M01 O1. The Video Production Vercel Production environment inventory does not include `GEMINI_CREDENTIALS_JSON`, `AI_WORKER_DATABASE_URL`, `OBJECT_STORAGE_ENDPOINT`, `OBJECT_STORAGE_BUCKET`, or the worker access credentials required by its current runtime. No production worker can be claimed as configured.

This changes the P2 interpretation materially: G05–G09 are not waiting merely for HTML rendering. Their chapter folders and curriculum allocation exist, but the authored instructional source, complete session map, method/shortcut disposition, examples, problem banks, answer validation, misconceptions and hints still need to be created and audited before a batch runner may produce student HTML.

**Next authoring gate:** complete and independently review one chapter at a time, starting G05-M01, then run the content-readiness audit and the chapter-specific mathematics/answer validators. Only when the chapter passes may the HTML candidate batch runner enqueue its online sessions. Never generate 240 empty/template HTML files and call them materials.
