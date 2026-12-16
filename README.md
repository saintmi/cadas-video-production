# CADAS Video Production

`cadas-video-production` is the production workspace and upstream material supplier for CADAS: curriculum/source dossiers, learning design, video/HTML/audio production, generator workflows, QA and release evidence. Its strategic target is to become a **Qualified CADAS Material Supplier** for `cadas-cara-cerdas`.

The final CADAS cross-repository/product roadmap is maintained in [`cadas-cara-cerdas/docs/ROADMAP.md`](https://github.com/saintmi/cadas-cara-cerdas/blob/main/docs/ROADMAP.md). That application roadmap controls the overall product, supplier/application contract, integration, application acceptance and final release. This repository's [`roadmap.md`](roadmap.md) governs production strategy and supplier qualification within this domain.

> **Start here for materials:** [Production Material Authority](production/README.md). It is the single navigation point for curriculum references, chapter dossiers, raw materials, thematic concepts, outputs and QA within the production repository.

## Repository boundaries

- **This repository:** production-owned standards and chapter source documents; video, HTML and audio production tools; generated media packages; production QA, supplier qualification and release evidence.
- **cadas-cara-cerdas:** the CADAS learning application and its runtime.
- **Canva:** visual authoring. Approved exports/snapshots used in production are tracked here.
- **ChatGPT:** operator interface, not the authoritative store of production state.

CADAS Voice Studio remains a separate audio-generation service. The production priority is verified voice output and its integration into lesson assets; no separate Voice Studio technical-documentation set is required for this workflow.

## Non-negotiable quality principle

A successful render, a green CI run, or an attractive theme is not evidence of academic correctness. Academic accuracy, learning design, visual correctness, narration correctness, timing, accessibility, playback, and human approvals are separate gates. A failed hard gate blocks release.

## Production entry points

- [Production source of truth and document map](production/README.md)
- [Chapter registry](production/chapters/CHAPTER-REGISTRY.md)
- [Chapter dossier rules and template](production/chapters/README.md)
- [Reusable theme library](production/theme-library/README.md)
- [Technical application documentation](docs/)
- [FFmpeg worker documentation](worker/README.md)
- [Edu3D / G04 animated HTML implementation plan](EDU3D-G04-ANIMATED-HTML-IMPLEMENTATION-PLAN.md)

## YouTube publishing package

Build an offline upload package with:

~~~bash
npm install
npm run youtube:build -- examples/youtube-g07-m04.json
~~~

The package is a draft for editorial review. It does not upload or publish to YouTube. See [YouTube publishing guide](docs/operations/YOUTUBE-PUBLISHING.md).

## Student HTML Player

Build the player with npm run player:build, then run npm run player:browser-smoke for Chromium checks covering checkpoint pause, local progress, reset, and parent messaging. Chapter-specific student HTML remains in that chapter's outputs/ folder.

## Initial technical status

Check the [blocker register](docs/operations/BLOCKER-REGISTER.md) and latest CI before treating any phase as verified. Integrations are not operational until end-to-end verified against their real services.
