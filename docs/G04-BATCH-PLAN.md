# G04 Review Sequence (single-source workflow)

G04 contains nine chapter dossiers. The three groups below define review order only; they do not create batch directories or duplicate chapter documents.

| Review group | Chapters |
|---|---|
| 1 | M01–M03 |
| 2 | M04–M06 |
| 3 | M07–M09 |

For every chapter, update only its existing `raw-materials.md`, `thematic-concept.md`, and `references.md`. Chapter findings, retest results and approval status live in that chapter's `references.md`. Do not create batch-specific copies.

The canonical session architecture and delivery map define IDs, examples, HTML tasks, hints, feedback, workload and teacher evidence. Do not duplicate those details elsewhere.

Review dimensions: source fidelity, curriculum boundary, mathematical correctness, accepted alternatives, prerequisites, theme fit, video-to-HTML handoff, guided-to-independent progression, session workload, accessibility, cross-chapter coherence and human academic approval.

Run deterministic backtests and CI after changes. External review findings must be incorporated into chapter files in place; do not save separate batch reports. A review group is ready only when every included chapter has no unresolved blocker or major defect, internal checks pass, and academic approval is recorded.

No final video/HTML/Canva generation until all nine chapters pass.
