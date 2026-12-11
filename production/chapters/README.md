# Chapter production archive

Every curriculum chapter produced by CADAS Video has its own permanent dossier. Do not save final outputs only in a shared `output/` folder or temporary CI workspace.

## Directory convention

`production/chapters/<subject>/<level>/<grade>-<chapter-code>/`

Examples:
- `mathematics/smp/g07-m04/`
- `science/smp/g07-s01/`
- `bahasa-indonesia/smp/g09-bi01/`

Each dossier contains `chapter.json`, `README.md`, `references/`, `outputs/`, `qa/`, and `versions/`. Generated videos, HTML, narration, subtitles, Canva exports, YouTube packages, metadata, prompts and test evidence are stored under the matching chapter. Use immutable versioned subfolders for approved/released assets.

## Shared theme references

Cross-subject theme families live in `production/theme-library/`. A chapter references a stable `reusableThemeId` and stores its own adapted brief/storyboard. Do not copy a theme master into every chapter or overwrite it with chapter-specific content.

## Required provenance on every artifact

Record chapter code, artifact ID/version, academic source commit/paths, generator version, input snapshot/hash, theme ID/version, prompt/template version, creation date, status, checksum for binary files, and QA/approval references.

## Status vocabulary

`draft`, `in_review`, `approved`, `released`, `superseded`, `needs_revalidation`. Only a human academic/production approval can move a lesson artifact to approved/released.


## New chapter setup

Start from [the chapter dossier template](_template/README.md). Do not add a chapter to the generator registry until its canonical source and dossier exist.
