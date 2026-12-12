# CADAS Video Production

CADAS Video is the production control plane for high-quality instructional videos in the CADAS ecosystem.

It orchestrates Canva (visual design) and CADAS Audio (narration/TTS), validates lesson content and timing before full rendering, renders deterministic video artifacts, then independently audits the rendered output before release.

## Product boundary

- **ChatGPT**: conversational control surface used by the operator and AI assistant to plan, create, inspect, and orchestrate production through connected services.
- **CADAS Video**: primary application and source of truth for projects, assets, versions, validations, render jobs, audit evidence, approvals, and releases.
- **Canva**: visual authoring service; CADAS Video stores design references and immutable snapshots/exports used for production.
- **CADAS Audio**: narration service; CADAS Video requests audio generation and stores immutable audio artifacts and metadata.
- **CADAS learning application**: downstream consumer of approved video packages and learning checkpoints.

The production system must remain usable without an open ChatGPT conversation. ChatGPT is an operator interface, not the runtime or job queue.

## Non-negotiable quality principle

A successful render is not evidence of instructional quality. Academic accuracy, learning design, visual correctness, narration correctness, timing, accessibility, technical playback, and human approvals are separate gates. A failed hard gate blocks full rendering or release as appropriate.

## YouTube publishing package

CADAS Video can generate an offline upload-ready package alongside an audited lesson video. It produces a 1280×720 PNG thumbnail with the official locally bundled CADAS logo, Indonesian title/description, tags, hashtags, Education category suggestion, playlist suggestion and optional chapter timecodes.

```bash
npm install
npm run youtube:build -- examples/youtube-g07-m04.json
```

The G07-M04 creative proposal uses the thematic title **Laboratorium Kode Aljabar** with the canonical academic title **Bentuk Aljabar dan Persamaan Linear**. The story title is explicitly marked as proposed and is not a curriculum-approved title. Its package includes a learner-engagement brief and storyboard: hook → discover → explain → guided mission → challenge → reflect. The production manifest can carry the same lesson experience and assign story beats to scenes. The story is the invitation; explicit mathematical teaching, verified examples, helpful feedback, and learner confidence are the learning outcome. Visual presets include adventure-quest, math-chalkboard, concept-spotlight, practice-challenge, and general-learning. CI retains a sample generated package as a downloadable workflow artifact for 14 days. Generated material is a draft for editorial review; the command does not upload or publish on YouTube. See [YouTube publishing guide](docs/YOUTUBE-PUBLISHING.md).

## Chapter-scoped production archive

Every chapter has a permanent dossier under `production/chapters/<subject>/<level>/<grade>-<chapter-code>/`. Official generator runs with a registered `chapterCode` and no explicit output path are automatically stored in that chapter's `outputs/` directory, together with the input snapshot and source provenance. Cross-subject reusable theme patterns live separately in `production/theme-library/`; each chapter records its own adaptation and approval status. Start new chapters from the [chapter dossier template](production/chapters/_template/README.md). See [chapter archive rules](production/chapters/README.md), [shared theme library](production/theme-library/README.md), and the [G07-M04 dossier](production/chapters/mathematics/smp/g07-m04/README.md).

## Documentation

- [Application reference](docs/PRODUCT-REFERENCE.md)
- [Canonical production links and owner handoff](docs/OPERATIONS-HANDOFF.md)
- [Delivery plan P0–finalization](docs/DELIVERY-PLAN.md)
- [Quality gates](docs/QUALITY-GATES.md)
- [Integration contracts](docs/INTEGRATION-CONTRACTS.md)
- [Blocker register and audit](docs/BLOCKER-REGISTER.md)
- [Control-plane implementation boundary](docs/CONTROL-PLANE-CONTRACT.md)
- [Pilot Canva audit — Video 1](docs/pilot/G07-M04-VIDEO-1-CANVA-AUDIT.md)
- [FFmpeg worker](worker/README.md)
- Student HTML Player package: `npm run player:build`, then `node dist-player/src/player/cli.js <manifest.json> <video.mp4> <output-dir> [parent-origin]`. The package supports MP4 and WebM sources and includes `player-data.js`, so the static HTML can be opened without fetching its manifest; for LMS embedding, set an explicit parent origin and serve from HTTPS. `npm run player:browser-smoke` exercises checkpoint pause, local progress, reset, and parent messaging in Chromium.
- [Architecture](docs/ARCHITECTURE.md)

## Initial status

This repository contains the product reference, implementation plan, quality gates, architecture, initial manifest backtest, Canva/Audio adapters, post-render audit rules, and an isolated FFmpeg worker foundation. Check the blocker register and latest CI before treating any phase as verified. Features are considered implemented only when code and automated tests exist; integrations are not considered operational until end-to-end verified against their real services.
