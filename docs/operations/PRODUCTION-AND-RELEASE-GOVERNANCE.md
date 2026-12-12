# CADAS Production and Release Governance

**Status:** Consolidated operating baseline — pending final owner review.  
**Scope:** Academic-to-production handoff, asset provenance, QA, versioning, release.

## 1. One source, controlled outputs

The academic dossier is the source of truth. Production tools generate controlled outputs from approved source versions. Canva, Voice Studio, rendering services, YouTube, and HTML exports must not become independent sources of academic truth.

Each output must be traceable to chapter/package ID, source commit, versions of references/raw materials/thematic concept, generator/template version, asset IDs, and checksums where applicable.

## 2. Required production sequence

1. Source lock: pin official references, mapping, scope, prerequisites, and approved decisions.
2. Academic authoring: complete raw materials, worked examples, answer keys, validators, rubrics, misconceptions, and method evidence.
3. Academic review: record reviewer, version, findings, and approval. Draft status is not approval.
4. Learning design: build thematic concept, session plan, video plan, exercises, feedback, and transfer tasks from the reviewed academic source.
5. Media production: create storyboard, script, voice, video, captions, and other assets from pinned inputs.
6. HTML assembly: integrate approved lesson content, media, interactions, progress, and assessment in one student experience.
7. Technical QA: test browser/device behavior, security, persistence, accessibility, event contracts, and asset loading.
8. Academic acceptance: compare the actual HTML/video/audio/captions against the approved source; verify all numbers, symbols, diagrams, narration, prompts, and keys.
9. Release: pin immutable versions, record approval and test evidence, and publish only after all applicable gates pass.

## 3. Quality gates

- **Academic correctness:** source traceability, correct concepts, examples, methods, answers, and rubrics.
- **Instructional quality:** age-appropriate sequencing, manageable cognitive load, active practice, feedback, and independent transfer.
- **Language and voice:** correct language, pronunciation, pacing, complete narration, and synchronized captions.
- **Visual quality:** accurate diagrams, legible equations, consistent notation, accessible contrast, and no misleading imagery.
- **Technical quality:** playable media, correct duration, HTML runtime, responsive behavior, progress, event integrity, and safe asset loading.
- **Release governance:** human approval, immutable manifest, provenance, checksums, rollback/unpublish path, and no unresolved critical defect.

A successful render, a green CI run, or a successful API response does not by itself approve a lesson or media asset.

## 4. Version and change impact

Never overwrite a released asset. Regeneration creates a new version. When any source, script, subtitle, voice, visual asset, generator, or template changes, mark dependent outputs `NEEDS_REVALIDATION`. Keep old approved versions and their evidence available for audit.

## 5. Asset and repository boundaries

- CADAS application: system of record for curriculum/package approvals, assignments, student evidence, and references to published assets.
- CADAS Video Production: central documentation, chapter dossiers, production manifests, QA evidence, and controlled output records.
- Voice Studio: internal production service for narration; it does not own academic content or student delivery.
- Canva: editable visual design source; final asset metadata and approvals must be recorded in CADAS-controlled records.
- YouTube: distribution channel, not master source or interactive HTML replacement.
- Durable storage: immutable approved media and package assets; do not rely on ephemeral function filesystems.

## 6. Status vocabulary

Use explicit, non-interchangeable states such as `DRAFT`, `SOURCE_PENDING`, `ACADEMIC_REVIEW_PENDING`, `DESIGN_PENDING`, `PRODUCTION_PENDING`, `TECHNICAL_QA_PENDING`, `APPROVED`, `RELEASED`, and `NEEDS_REVALIDATION`.

A PASS is scoped to the test/gate actually run. Do not report overall PASS while an academic, security, provider-policy, or release gate remains open.

## 7. Historical plans

Old execution plans, branch names, CI run numbers, and deployment status notes are snapshots, not current instructions. Current implementation truth must be checked against the active repository, latest CI, deployment, and production evidence before any release decision.

**Source basis:** CADAS production guide and learning video factory specification, with the production workflow consolidated in [Production Workflow](../../production/standards/PRODUCTION-WORKFLOW.md). The original production guide is preserved at [legacy source](../legacy-source/cadas-cara-cerdas/produksi/PANDUAN_PRODUKSI_MATERI_CADAS.md).
