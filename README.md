# CADAS Video Production

CADAS Video Production is the single workspace for CADAS academic materials, learning design, video/HTML production, and audio generation. It is also the production control plane for validating, rendering, auditing, and releasing learning assets.

> **Start here:** [Production Source of Truth](production/README.md). This is the single navigation point for curriculum references, chapter dossiers, raw materials, thematic concepts, outputs, and QA.

## Repository boundaries

- **This repository:** all production standards and chapter source documents; video, HTML and audio production tools; generated media packages; production QA and release evidence.
- **cadas-cara-cerdas:** the CADAS learning application and its runtime.
- **Canva:** visual authoring. Approved exports/snapshots used in production are tracked here.
- **ChatGPT:** operator interface, not the authoritative store of production state.

CADAS Voice Studio code remains a separate service repository. Its documentation has been centralized under `docs/integration/voice-studio/` here; the Voice Studio repository retains only a pointer README. This documentation consolidation does not claim that the service code, deployment, environment, or end-to-end runtime have been migrated.

## Non-negotiable quality principle

A successful render, a green CI run, or an attractive theme is not evidence of academic correctness. Academic accuracy, learning design, visual correctness, narration correctness, timing, accessibility, playback, and human approvals are separate gates. A failed hard gate blocks release.

## Production entry points

- [Production source of truth and document map](production/README.md)
- [Chapter registry](production/chapters/CHAPTER-REGISTRY.md)
- [Chapter dossier rules and template](production/chapters/README.md)
- [Reusable theme library](production/theme-library/README.md)
- [Technical application documentation](docs/)
- [FFmpeg worker documentation](worker/README.md)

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
