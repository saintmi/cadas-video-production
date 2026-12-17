# CADAS Video Production

CADAS Video Production is the single workspace for CADAS academic materials, learning design, video/HTML production, and audio generation. It is also the production control plane for validating, rendering, auditing, and releasing learning assets.

> **Start here:** [Production Source of Truth](production/README.md). This is the single navigation point for curriculum references, chapter dossiers, raw materials, thematic concepts, outputs, and QA.

## Repository boundaries

- **This repository:** all production standards and chapter source documents; video, HTML and audio production tools; generated media packages; production QA and release evidence.
- **cadas-cara-cerdas:** the CADAS learning application and its runtime.
- **Canva:** visual authoring. Approved exports/snapshots used in production are tracked here.
- **ChatGPT:** operator interface, not the authoritative store of production state.

CADAS Voice Studio remains a separate audio-generation service. The production priority is verified voice output and its integration into lesson assets; no separate Voice Studio technical-documentation set is required for this workflow.

## Non-negotiable quality principle

A successful render, a green CI run, or an attractive theme is not evidence of academic correctness. Automated validation findings and academic review state are preserved as candidate evidence; they do not block HTML candidate generation or delivery to the app-side Trial Dashboard. This repository has no human approval gate. The main CADAS app owns trial access, reviewer decisions, quorum, revision routing, and final Full Release. Production-side hard safety/integrity checks may block unsafe artifact execution or corrupted artifact delivery, but must not suppress candidate creation.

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
