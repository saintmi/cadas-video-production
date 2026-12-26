# External AI Video Production Package Contract

**Version:** 1.0.0-draft  
**Status:** Draft contract; implementation and provider compatibility not yet certified.

## Purpose

Define a portable, provider-independent handoff from CADAS learning-content preparation to an external AI video generator. The canonical lesson, scene order, narration, and instructional intent remain authoritative in CADAS; provider prompts are derived outputs.

## Package contents

A package contains:
- immutable lesson identity, curriculum mapping, source revision, learning objectives, audience/grade, language, and academic status;
- chosen visual style and rationale;
- ordered scenes with pedagogical purpose, target duration, narration/dialogue, on-screen text, visual prompt, negative prompt, camera/motion direction, transition, and continuity constraints;
- reference-image manifest with asset IDs, hashes, intended use, provenance, and per-scene binding;
- audio, subtitle, aspect-ratio, resolution, frame-rate, and delivery constraints;
- provider-neutral instructions plus optional provider-specific adapter payloads;
- quality requirements, rights evidence, generation metadata, and expected outputs.

## Authority and accuracy

1. Curriculum, source material, formulas, worked steps, answer keys, and approved narration are canonical. Generator output cannot change them.
2. Generative video is used for scenes, environments, characters, atmosphere, and motion where appropriate.
3. Exact equations, numbers, labels, graphs, captions, and UI overlays must be rendered deterministically in post-production or HTML. Do not rely on text drawn inside generated footage.
4. Scene order and narration are locked to the package version. Any change creates a new package revision and invalidates downstream QA.
5. Reference images guide visual identity, composition, palette, character/object continuity, and spatial layout. They are not sources of academic truth.

## Style selection

- Preserve all eight existing style identifiers and definitions. Inventory and map them before changing registry code.
- Two dedicated school-explanation styles are:
  - `2d_educational_explainer`: exact diagrams, algebra transformations, typography, graphs, flat illustration, and step-by-step motion.
  - `3d_educational_explainer`: geometry, spatial relationships, physical processes, object structure, and motion in space.
- Use 2D when exact symbolic reasoning dominates. Use 3D only when depth or spatial relationships materially improve understanding.
- Do not infer or rename the other six styles; their IDs must be read from the existing registry before mapping.

## Provider adapter boundary

An adapter may translate canonical scenes into a provider's prompt format, submit jobs where supported, poll status, retrieve outputs, and normalize metadata. It must not rewrite academic content. Manual export/import is a supported initial adapter when no stable, documented API is available.

Provider eligibility requires current verification of:
- API or permitted UI workflow, regional availability, quota, cost, output duration/resolution, and reliability;
- commercial-use and education-use rights, retention/training policy, privacy, and restrictions;
- reference image support, seed/continuity features, audio support, and output provenance.

Never automate account multiplication or quota circumvention. Store credentials server-side and outside source control. Apply explicit per-job and per-project spending limits.

## QA and acceptance

A generated file is only a candidate. Acceptance requires:
- valid media decode, dimensions, frame rate, duration, audio stream, and file integrity;
- scene coverage, ordering, narration alignment, and continuity checks;
- academic correctness of all deterministic overlays, formulas, labels, and captions;
- accessibility: captions/transcript, contrast, readable typography, reduced-motion alternative where applicable;
- reference asset and output hashes, provider/model/settings, generation job ID, rights evidence, and package revision;
- existing CADAS pre-render, post-render, manifest, and Student Player acceptance gates.

A provider output must be rejected if it introduces incorrect equations, misleading diagrams, unsupported claims, inconsistent objects, or narration/visual mismatch.

## Versioning and lifecycle

`draft → content_locked → package_validated → provider_submitted → output_ingested → technical_qa → instructional_qa → accepted | rejected → player_delivery`

Each transition records package hash, actor/service, timestamp, provider metadata, and findings. Provider failure or quota exhaustion must permit substitution without changing canonical lesson content.

## Pilot boundary

The G09R-M02 pilot package is explicitly a candidate based on source material currently marked draft. It is for schema/adapter testing only; it is not academically approved, not authorized for student release, and must not be published as final learning content.
