# G09R-M02 AI Generator Pilot — QA Gate

**Status:** NOT RUN / CANDIDATE ONLY  
**Source status:** `raw-materials.md` = CONTENT DRAFT.  
**Release:** prohibited until source content and package are approved under the repository's academic/release process.

## Scope alignment

The canonical G09R-M02 mapping covers equivalent expressions, PLSV, linear inequalities, SPLDV, modeling, and solution interpretation. This 128-second pilot is deliberately a micro-lesson covering variable meaning, a cost expression, distributive equivalence, equality, and one PLSV worked solution. It does not claim to teach the full chapter or cover inequalities/SPLDV.

## Deterministic arithmetic checks

- Fixed cost + variable cost: `20.000 + 5.000x` — illustrative scenario, not a real tariff.
- Distributive: `3(20.000 + 5.000x) = 60.000 + 15.000x` — both terms multiplied by 3.
- PLSV: `4x + 3 = 19`; subtract 3 from both sides → `4x = 16`; divide both sides by 4 → `x = 4`.
- Substitution: `4(4) + 3 = 19` → `19 = 19`.

## Required pre-submission checks

- [ ] Validate JSON against `schemas/external-ai-production-package.schema.json`.
- [ ] Assert unique scene IDs and contiguous scene order starting at 1.
- [ ] Assert total scene duration equals `output.targetDurationSeconds` (128 seconds).
- [ ] Assert all referenced asset IDs exist in the reference asset manifest.
- [ ] Assert every scene has narration, prompt, negative prompt, and pedagogical purpose.
- [ ] Validate exact equation strings and arithmetic independently.
- [ ] Confirm no answer to a future student checkpoint is revealed in the video.
- [ ] Confirm overlay text is authored separately and not generated inside footage.
- [ ] Confirm actual audio duration and subtitle timings after TTS; planned duration is not evidence of synchronization.

## Reference-image status

Two concept reference images were generated in the authoring conversation. They are visual candidates only and are not yet committed as binary assets in this repository. Before ingestion:
- inspect each for malformed anatomy/geometry, unwanted pseudo-text, watermark, and composition defects;
- choose and crop individual panels where needed; avoid using a collage as a single per-scene reference;
- record source generation metadata, prompt revision, date, asset owner, rights/usage evidence, and SHA-256;
- upload the actual files to immutable asset storage and bind their real URI/hash in the package;
- replace placeholder provenance text only after those steps.

## External provider comparison

No provider was submitted a generation request in this pilot. Google Flow, Google Vids, VidoGrid, and alternatives remain candidates pending current API/UI workflow, commercial-use rights, privacy, regional availability, cost, and output-capability verification.

## Result

No PASS is declared. This document is the required checklist for subsequent schema, academic, image, provider, media, accessibility, and Student Player tests.
