# {{CHAPTER_CODE}} — {{CANONICAL_ACADEMIC_TITLE}}

**Subject:** {{SUBJECT}} · **Level:** {{LEVEL}} · **Grade:** {{GRADE}} · **Program:** {{PROGRAM}}

This dossier is the permanent production record for one curriculum chapter. Read this file and all references before continuing work.

## Source of truth

- Canonical academic title and scope: {{SOURCE_REPOSITORY}} at {{SOURCE_COMMIT}}.
- The thematic title is a creative proposal until explicitly approved.
- Record exact source paths in `references/source-index.md`.
- Never infer missing academic content from a theme, thumbnail or earlier generated output.

## Required archive

- `chapter.json`: identity, source pin, scope and output map.
- `references/`: source index, decisions and subject-specific theme adaptation.
- `outputs/creative-brief.json` and `outputs/lesson-storyboard.json`.
- `outputs/video-01/` … `outputs/video-nn/`: separate video production packages.
- `outputs/H01/` … `outputs/Hnn/`: separate learner HTML units.
- `outputs/youtube-package/`: thumbnail and metadata per video.
- `qa/`: academic, visual, audio, technical and browser evidence.
- `versions/CHANGELOG.md`: append-only production history.

## Continuation protocol

1. Recheck the pinned curriculum source and compare its current commit.
2. Read decisions, creative brief, storyboard, manifests and previous QA.
3. If source changed, mark dependent artifacts `NEEDS_REVALIDATION`.
4. Create a new version; never overwrite an approved/released artifact.
5. Record input IDs, generator/template/prompt versions and output SHA-256.
6. Do not claim approval or release without named review evidence.
