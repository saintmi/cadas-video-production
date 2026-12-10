# CADAS Video — Blocker Register and Audit

**Last reviewed:** 2026-12-10  
**Branch:** main  
**Policy:** a blocker to production acceptance is not a reason to stop independent implementation.

## Executive assessment

The repository now has a documented product contract, a React application shell, a deterministic manifest validator, test fixtures, CI, and an initial PostgreSQL schema. This is an early engineering foundation, not yet a functioning end-to-end production system. The current validator can verify structural evidence and supplied metadata; it cannot independently prove mathematical correctness or understand a Canva page unless an export/OCR/semantic evidence pipeline supplies inspectable content.

## Blockers by workstream

| ID | Severity | Workstream | Current evidence | Required closure | Owner |
|---|---|---|---|---|---|
| B-01 | P0 | Persistence/API/auth | SQL schema exists; no deployed API, DB connection, session auth or RBAC | Implement API, authentication, roles, audit events and migrations; security tests | Engineering |
| B-02 | P0 | Canva integration | Metadata/page adapter and contract tests exist; production export/download operation is not exposed by the connected Canva tool contract | OAuth/token handling, design/page inventory, production export retrieval, immutable storage, page mapping | Engineering + provider access if OAuth grant required |
| B-03 | P0 | CADAS Audio integration | WAV response inspector and contract tests exist; live authenticated generation/retrieval has not been verified | Authenticated job creation, polling, WAV retrieval, checksum, measured duration, transcript/ASR evidence | Engineering + service credentials |
| B-04 | P0 | Academic semantic backtest | Structural validator only | Source-grounded claim/solution checks, deterministic math checks where possible, evidence-linked AI review, human academic sign-off | Engineering + academic reviewer |
| B-05 | P0 | Visual content audit | Required-term checks can consume OCR text, but no page-export/OCR/layout-analysis pipeline exists | Canva export ingestion, OCR/layout analysis, formula/diagram inspection, scene-script alignment, human review | Engineering |
| B-06 | P0 | Renderer/worker | FFmpeg scene renderer and Docker smoke pass; durable queue integration and real Canva/audio asset retrieval are still absent | Containerized FFmpeg worker, preview/full render, leases, retries, idempotency, output profiles | Engineering |
| B-07 | P0 | Post-render audit | Post-render audit rules and fixtures exist; automatic FFprobe/full-decode/frame/audio extraction is not yet wired to the worker | FFprobe, full decode, frame/audio sampling, subtitle sync, checksum binding, findings | Engineering |
| B-08 | P0 | Artifact storage | Schema accepts object URIs; no storage adapter configured | Private object storage, immutable versions, signed URLs, retention and integrity checks | Engineering + storage provisioning |
| B-09 | P1 | Review/approval workflow | Approval table schema only; no UI/API enforcement | Separate academic/production approval tied to exact manifest and artifact hashes | Engineering + reviewers |
| B-10 | P1 | CADAS learning integration | Not implemented | Release manifest, HTML player compatibility, checkpoint event contract, browser E2E | Engineering |
| B-11 | P1 | Batch operations | No production queue UI/metrics | Batch import, bounded concurrency, cancellation, retries, dead-letter and operational dashboard | Engineering |
| B-12 | P1 | Deployment/runtime | Vercel project linked without deployment; worker host not provisioned | Deploy control plane after CI/security gates; provision container worker separately | Engineering; explicit owner approval for production resources |

## Audit findings and risk analysis

### A. What is actually verified
- GitHub Actions run [48570789398](https://github.com/saintmi/cadas-video-production/actions/runs/48570789398) completed successfully for commit `6df8cab9811beaa8aeea4bb56565d84f0e9278f2`.
- The run passed dependency install, TypeScript typecheck, unit tests, and Vite production build.
- Repository is using one working branch: `main`.
- Initial SQL schema and richer validator are committed after that successful run; those later commits require their own CI result.

### B. Important validator limitations
1. Word-count timing is an estimate, not a replacement for measured audio duration.
2. Transcript token coverage is a coarse mismatch detector; it is not pronunciation assessment or semantic equivalence.
3. Extracted Canva text can detect missing required terms but cannot verify whether a mathematical diagram is visually correct.
4. OCR can misread symbols such as minus signs, exponents, fractions, and variable names. Any uncertain mathematical extraction must go to human review.
5. A manifest PASS means only that the checks implemented for that manifest passed. It must never be presented as academic approval or authorization to render.

### C. Architecture risk
- Vercel/serverless is suitable for short control-plane requests, not long FFmpeg rendering.
- Render and full-file audit should run in an isolated container worker.
- A database schema alone is not an operational queue; leases, retries, heartbeat, idempotency and reconciliation require worker code.
- Provider tokens must stay server-side. No client-side environment variable may expose Canva or CADAS Audio secrets.
- No production database, object storage, or worker resources should be created without explicit deployment authorization.

### D. Quality risk
The highest-risk failure is a false PASS: an incorrect formula, misleading diagram, wrong narration, or leaked checkpoint answer reaches students. The design therefore keeps deterministic checks, semantic evidence, human academic review, production review, and post-render audit as separate gates. No aggregate score may override a P0/P1/P2 finding.

## Current implementation evidence update (2026-12-10)\n\n- Pre-render validator now checks measured WAV duration, transcript token coverage, Canva page metadata/text evidence, scene timing, and checkpoint answer-term leakage.\n- Canva adapter is deliberately limited to metadata and temporary thumbnails; it does not claim page export capability.\n- CADAS Audio WAV inspector derives playback duration from RIFF data bytes, not generation latency headers.\n- Post-render audit rule engine has regression fixtures for missing streams, failed decode, wrong resolution/duration, black frames, clipping, and excessive silence.\n- FFmpeg worker renders still-image scenes with narration into H.264/AAC MP4; Docker-based synthetic render smoke has passed in run 48574016437.\n- Dependency audit identified seven advisories in the original Vite/Vitest/Zod versions. These were upgraded; latest dependency audit on run 48574250962 reports zero vulnerabilities.\n- Database migration is committed but not applied. No database, object storage, Canva export, real Gemini WAV, or student-ready MP4 has been provisioned/verified.\n\n## Exit criteria for all P0 blockers

P0 is closed only when each workstream has executable tests and a real integration/artifact test where applicable. A UI indicator, environment variable, mock response, or successful render process alone is insufficient evidence.
