# Legacy source snapshots

This folder preserves original long-form documents copied from the former documentation locations before they are retired.

- These files are **reference snapshots**, not active standards.
- Their original contents and source commit hashes are preserved.
- Maintained, concise contracts live in `docs/architecture/`, `docs/assessment/`, `docs/operations/`, and `production/standards/`.
- Do not edit a snapshot in place. Update the active contract and record any material conflict or supersession in the migration register.
- Do not delete a snapshot until the owner accepts the replacement and all code, links, tests, and operational dependencies are verified.

The application blueprint, production guide, and mathematics development guide were copied from `saintmi/cadas-cara-cerdas` on 12 December 2026. Their source blob SHAs are identical to the archived blob SHAs and are recorded in the migration register.

## Migrated source inventories

- `cadas-cara-cerdas/docs/`: 79 files preserved byte-for-byte centrally (71 Markdown/text + 8 JSON/HTML/SRT/PNG). 46 remain under `legacy-source/cadas-cara-cerdas/`; 22 G04 Bab 1 files and 11 G07-M04 files are in their chapter-local `production/chapters/.../archive/legacy-source/` folders.
- `cadas-video-production` former overlapping standards/pipeline: 4 source documents archived under `legacy-source/cadas-video-production/`; old paths now point to active consolidated standards.
- `cadas-video-production/docs/DELIVERY-PLAN.md`: archived as `DELIVERY-PLAN-HISTORICAL.md`; it contains dated execution ledgers and must not be treated as the current plan.
- `cadas-voice-studio/docs/`: 7 documents copied byte-for-byte to `docs/integration/voice-studio/`; the source repo now contains only a pointer.

The archive preserves source content for manual review. It does not certify every archived statement as current or approved.
