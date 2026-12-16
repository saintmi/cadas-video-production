# CADAS Production Links & Owner Handoff

**Repository role:** `cadas-video-production` is the upstream material supplier; `cadas-cara-cerdas` is the final learner-facing application and acceptance authority. The final cross-repository/product roadmap is [cadas-cara-cerdas/docs/ROADMAP.md](https://github.com/saintmi/cadas-cara-cerdas/blob/main/docs/ROADMAP.md). This handoff records production operator links and evidence only.

**Reviewed:** 2026-12-16 (repository ownership and supplier role reconciliation)  
**Purpose:** canonical operator entry points and explicit readiness boundary for the CADAS lesson-production chain.  
**Release rule:** G04 materials remain drafts until the owner completes source verification and records written academic approval. This document does not grant approval or publish content.

## Canonical application links

| System | Production URL | GitHub source | Current verified boundary |
|---|---|---|---|
| CADAS Learning Platform | https://lescadas.site | https://github.com/saintmi/cadas-cara-cerdas | Vercel production domain is verified and a READY deployment exists. The repository still describes the platform as an MVP under controlled pilot verification; live student/teacher workflows need owner provisioning and a real browser pilot. |
| CADAS Voice Studio | https://cadas-voice-studio.vercel.app | https://github.com/saintmi/cadas-voice-studio | Vercel production domain is verified and a READY deployment exists. Server-to-server TTS can return WAV bytes and metadata. Durable Voice Studio storage, later asset retrieval, and full CADAS UI integration are not yet complete. |
| CADAS Video Production | https://cadas-video-production.vercel.app | https://github.com/saintmi/cadas-video-production | Vercel production domain is verified. Latest deployment for the G04 documentation changes must be checked to READY before treating the newest revision as deployed. CI is a separate gate. |

Vercel project dashboards:
- [CADAS Learning Platform](https://vercel.com/appmi/cadas-cara-cerdas)
- [CADAS Voice Studio](https://vercel.com/appmi/cadas-voice-studio)
- [CADAS Video Production](https://vercel.com/appmi/cadas-video-production)

## YouTube destination

**Requested future handle:** `@cadascaracerdas` (not yet changed/verified as available). YouTube handle changes must be confirmed by the channel owner in YouTube Studio → Customization → Profile → Handle → Publish. After confirmation, update all public links/metadata to `https://www.youtube.com/@cadascaracerdas`.

- Connected channel: **MathMastery RPG**
- Channel: https://www.youtube.com/@mathmasteryrpg
- Channel ID: `UC2og7gtOGHFXm7rpSGpljLQ`
- vidIQ connection currently reports owner access and `canPublish: true`.

**Important:** the repository currently generates a validated local upload package (thumbnail, metadata, chapters, checklist) with status `prepared_not_published`. It does not upload, schedule, create playlists, or publish automatically. The connected vidIQ account is a possible publishing path, but a tested end-to-end handoff from CADAS Video to this channel has not been established. A human must review each actual lesson's title, thumbnail, audience setting, visibility, rights, captions, and final video before publishing.

## Source documents requiring owner verification for G04

1. **Buku siswa kelas IV (Hobri dkk., 2022), Bab 1 — Bilangan Cacah sampai 10.000**  
   [Official repository record](https://repositori.kemendikdasmen.go.id/35863/) · [Direct PDF](https://repositori.kemendikdasmen.go.id/35863/1/Matematika-BS-KLS-IV.pdf)  
   Verify exact page citations and section A–I claims recorded in G04 references; confirm terminology and examples actually attributed to this book. Dossier-derived material in M02–M09 must not be mistaken for quotations from separate source chapters that were not located.

2. **Panduan Mata Pelajaran Matematika Fase A–F, Revisi 3 (Pusat Kurikulum dan Pembelajaran, 2025)**  
   [Official repository record](https://repositori.kemendikdasmen.go.id/33608/) · [Direct PDF](https://repositori.kemendikdasmen.go.id/33608/1/5.%20Final%20Panduan%20Mata%20Pelajaran%20Matematika_12_09_2025_Revisi%203.pdf)  
   Verify Fase B curriculum wording and the exact mapping boundaries for number, operations, algebra/patterns, measurement, geometry, and data; check that G04-M01–M09 do not import Fase C competencies. Pay particular attention to the M04 factor/multiple/pattern scope, M05 fraction/decimal/percent interpretation, M06 mass/weight terminology, M07 geometry vocabulary/solid-shape list, and M08 chart scope.

3. **CADAS internal curriculum mapping (pinned source revision)**  
   [MATERIAL-MAPPING-KELAS-4.md at commit cfd5aedd94476c491748a7e391342fe54757540e](https://github.com/saintmi/cadas-cara-cerdas/blob/cfd5aedd94476c491748a7e391342fe54757540e/docs/materi/reguler/matematika/SD/Kelas%204/MATERIAL-MAPPING-KELAS-4.md)  
   Verify that this is the intended approved CADAS mapping and that its version is still authoritative for this production cycle.

### Owner verification record to complete

For each source, record: `source_id`, version/date, pages/sections checked, exact claim or mapping checked, outcome (`VERIFIED` / `CORRECTED` / `UNVERIFIED`), correction/reference note, verifier (owner/teacher), and date. Do not mark a source VERIFIED merely because the repository record opens; inspect the PDF pages themselves.

## G04 production status — 2026-12-12

- Owner review of all nine G04 raw-materials and thematic-concept dossiers was recorded in [G04 owner approval](../../production/approval-records/G04-OWNER-APPROVAL-2026-12-12.md). This is approval to produce drafts, not a public release or YouTube publication authorization.
- Nine chapter-specific production packages (video narration/storyboard outline, student HTML learning path, three checkpoint prompts and asset gates) are stored in each chapter's `outputs/production/PRODUCTION-PACKAGE.md`.
- The CI build now generates nine student HTML draft modules with reviewed lesson material, three open-response checkpoints each, per-student/per-class localStorage, and active-student-only reset. These are not auto-graded, and answer keys/rubrics are not embedded.
- **HTML build:** the current verify job builds all nine G04 student HTML draft modules on every CI run; latest full CI [#1166 — 5/5 jobs PASS](https://github.com/saintmi/cadas-video-production/actions/runs/49306736592) at commit `c6b527b0…`. A historical artifact copy from CI #462 (`cadas-g04-student-html-cac0f4d…`) was downloaded and statically checked at the time: 9/9 files, 3 checkpoints each, lesson content present, local progress save and active-student reset present; regenerate a fresh artifact from the current commit for release-bound evidence.
- Canva slide-generation jobs were started for all nine chapters (2026-12-12). G04-M01 deck is an editable draft: [Operasi Arsip Rahasia](https://www.canva.com/d/W4AfyexFIF9noOV). Canva is now an OPTIONAL authoring provider, not a required production dependency; decks must not be treated as final visual assets, and production may use any AI-selected toolchain that passes QA.
- Final MP4 rendering remains blocked on immutable asset ingestion, Charon WAV generation and durable asset registration, subtitle timing, and production worker/storage connection. The current HTML draft therefore has a video placeholder; it is not yet a complete video-embedded lesson.

## Production chain and readiness

Target sequence after the owner gate:

1. **Source and academic approval:** owner verifies the three source references above, reviews all nine G04 dossiers, Cara Cepat domain/guardrails, keys/rubrics and protocol, then records written academic approval against the exact dossier/manifest revision.
2. **Lesson authoring:** CADAS Learning Platform supplies the approved lesson content and immutable version/source manifest.
3. **Visual assets:** Canva exports must be ingested as immutable, hash-verified source assets. Current blocker register says page export/download and OCR/asset registration are not complete.
4. **Narration:** CADAS Video calls CADAS Voice Studio server-to-server with the approved script; returned WAV and metadata must be stored durably by CADAS. Current Voice Studio integration returns WAV in the response, but durable asset registry/retrieval and full CADAS UI integration remain incomplete.
5. **Preview and QA:** render preview; validate mathematics, script, visuals, audio, subtitles, accessibility, scene timing and player checkpoints; human review records decisions bound to exact hashes.
6. **Final render:** only after all mandatory pre-render gates pass; run actual MP4 decode/probe and post-render audit.
7. **Release:** require separate academic and production approvals bound to the same manifest and final MP4 checksum. Publish approved HTML/video package to CADAS Learning Platform.
8. **YouTube:** generate the upload pack; after explicit per-video editorial approval, upload/schedule to the connected channel, verify returned YouTube video ID/URL, then write it back to the chapter record. Update 2026-12-14: `scripts/youtube-publish.mjs` already implements OAuth refresh, channel identity check, resumable upload, processing-status polling (processingStatus=succeeded / uploadStatus=processed), duration and source-hash verification and immutable publication records, and the HTML builder rejects incomplete publication records; what remains unverified is a real-channel upload E2E with student-context playback and exact session binding, which requires owner-authorized credentials.

## Known integration blockers (do not hide these)

The current blocker register remains authoritative. Material gaps include:
- persistent CADAS Video database/OIDC provisioning and production storage/worker runtime;
- durable CADAS Audio asset storage/retrieval and verified end-to-end handoff;
- reviewer approval UI and live authenticated workflow;
- HTML Player release API/storage and LMS integration;
- verified real-channel YouTube upload/processing/binding E2E.

Removed from the blocker list per owner decisions recorded in the roadmap (2026-12-14): OCR (QA instrument only, not a G04 prerequisite) and Canva page export (Canva is an optional provider, not a mandated dependency).

A Vercel READY deployment means the web application is deployed; it does not prove these service-to-service production workflows are operational. No production database migration, external service provisioning, public student release, or YouTube publication is authorized by this document.

## CI and deployment verification

- [CADAS Video CI](https://github.com/saintmi/cadas-video-production/actions)
- [CADAS Video deployments](https://vercel.com/appmi/cadas-video-production)
- [Voice Studio deployments](https://vercel.com/appmi/cadas-voice-studio)
- [CADAS Learning Platform deployments](https://vercel.com/appmi/cadas-cara-cerdas)

Always verify the exact commit SHA, all five CI jobs, and the matching Vercel production deployment before announcing a release.


## Comprehensive academic and thematic source revision — 2026-12-12

The owner requested a full revision of all existing chapter `raw-materials.md` and `thematic-concept.md` dossiers, with special depth for G04-M01–M09. The governing standards are:
- [Raw Materials Generation Standard](../../production/standards/ACADEMIC-CONTENT-STANDARD.md)
- [Thematic Concept Generation Standard](../../production/standards/ACADEMIC-CONTENT-STANDARD.md)
- [G04 Revision & Audit Plan](../../production/chapters/mathematics/sd/G04-INTEGRATED-AUDIT.md)

Both canonical templates under `production/chapters/_template/` were expanded. This is a framework update only; existing chapter dossiers are not automatically complete or approved. All existing raw/thematic dossiers must be audited and revised with source evidence. The previous G04 owner approval authorizes production drafts only and does not replace new academic approval after this revision.

The current owner-provided CADAS application guide was reread from `saintmi/cadas-cara-cerdas/docs/aplikasi/PANDUAN_UTAMA_APLIKASI_CADAS.md`. Governing learning constraints: human-led instruction; all student learning content in one integrated HTML package; YouTube embedded rather than assigned separately; AI supports assessment/analysis/reporting and is not the student's teacher; mastery dimensions remain separate; alternative valid methods are accepted; timer is configured, not globally compulsory; copy/paste and translation restrictions follow the platform's policy.

The YouTube publishing contract remains governed by `YOUTUBE-PUBLISHING.md`; channel branding/metadata must not be invented or finalized independently of the channel owner and the approved actual lesson. Metadata package defaults to `prepared_not_published`; publishing remains an explicit operator action.
