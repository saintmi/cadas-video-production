# Production chapter dossiers

Each chapter is an independently traceable production record. Use the chapter code as the stable key; never rely on a display title or a temporary output path.

## Required dossier structure

```text
<subject>/<level>/<chapter-code>/
  chapter.json
  README.md
  references/
    source-index.md
    decisions.md
    theme-adaptation.md
  outputs/
    creative-brief.json
    lesson-storyboard.json
    youtube-package/
    video-01/
    video-02/
    H01/ ... Hnn/
  qa/
  versions/
    CHANGELOG.md
```

## Artifact provenance contract

Every generated artifact must be traceable to:
- chapter code and canonical academic source ref/commit;
- source paths and source snapshot hash where applicable;
- thematic title and approval status (creative proposal is not curriculum approval);
- reusable theme ID plus chapter-specific adaptation;
- generator, template and prompt versions;
- input manifest/snapshot and parent artifact IDs;
- output checksum, creation time, QA result and approval state.

Keep generated artifacts in their chapter dossier. A shared cache or CI artifact may accelerate work, but it is not the permanent chapter archive. Never overwrite an approved/released artifact; create a new version and record impact/revalidation.

## Cross-subject theme reuse

Use `production/theme-library/` as a catalog of narrative mechanics. Reuse the structure, not subject content. Each chapter must have a local `references/theme-adaptation.md` that explains how the theme was translated into that discipline and which subject-specific evidence, representations, vocabulary and misconceptions must remain accurate.

## New chapter checklist

1. Confirm source curriculum mapping and pin the source commit.
2. Create a dossier from `_template/`.
3. Register the chapter in the thematic catalog and link a reusable theme.
4. Generate the creative brief and storyboard into the dossier.
5. Produce video, HTML, YouTube package and source assets into separate child folders.
6. Run academic, visual, audio, technical and browser QA.
7. Record review/approval decisions and append the version changelog.
