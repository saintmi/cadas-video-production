# CADAS Documentation Backup — 2026-12-12

This manifest freezes the source-control baseline before documentation simplification. No source documents have been deleted or overwritten as part of this backup.

## Repository snapshots

| Repository | Branch | Baseline commit | Snapshot |
|---|---|---|---|
| `saintmi/cadas-video-production` | `main` | `18e07ea5af4ee9b42a4273c13e955ad636118519` | [Commit](https://github.com/saintmi/cadas-video-production/commit/18e07ea5af4ee9b42a4273c13e955ad636118519) |
| `saintmi/cadas-cara-cerdas` | `main` | `c506febc112d4be3d07ad8702c30b0585343ab73` | [Commit](https://github.com/saintmi/cadas-cara-cerdas/commit/c506febc112d4be3d07ad8702c30b0585343ab73) |
| `saintmi/cadas-voice-studio` | `main` | `44302675d7b6dbcd0dd6d8bfd0b83e44e1fd5a47` | [Commit](https://github.com/saintmi/cadas-voice-studio/commit/44302675d7b6dbcd0dd6d8bfd0b83e44e1fd5a47) |

## Restore procedure

To inspect or restore the exact pre-simplification state, check out the corresponding commit SHA above. These are full Git commit snapshots, not exports of selected Markdown files. The original repositories and their histories remain intact.

## Scope and safety

- This backup records all three repository baselines before the simplification changes below.
- Simplification work will be committed only to `cadas-video-production` unless a source-repository pointer or compatibility change is required.
- No source document will be deleted merely because a consolidated replacement exists.
- Any moved document must have its references, scripts, tests, and CI dependencies updated before the old path is retired.
- Newer documents are not automatically authoritative solely because of their date; approval status, specificity, and evidence are considered.
