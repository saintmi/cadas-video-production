# New chapter dossier template

Copy this folder to the correct subject/level location and replace every `{{...}}` token before production. Do not copy sample academic content into a new chapter.

Required files:
- `chapter.json`: schema version, chapter code, subject, level, grade, canonical title, thematic title proposal/status, source ref and output map.
- `README.md`: source boundaries, scope, output locations and how to continue.
- `references/source-index.md`: pinned curriculum files and synchronization protocol.
- `references/decisions.md`: append-only decision log with status and impact.
- `references/theme-adaptation.md`: subject-specific adaptation of the reusable theme.
- `outputs/`: generated artifacts, separated by video and HTML unit.
- `qa/`: evidence, findings, approvals and revalidation.
- `versions/CHANGELOG.md`: append-only production history.

## Required status vocabulary

`DRAFT`, `IN_REVIEW`, `APPROVED`, `RELEASED`, `NEEDS_REVALIDATION`, `BLOCKED_EXTERNAL`.

A thematic title can be `PROPOSED` or `APPROVED_CREATIVE`; neither status changes the canonical academic title.
