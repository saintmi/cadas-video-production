# {{CHAPTER_CODE}} — {{CANONICAL_TITLE}}

**Subject:** {{SUBJECT}} · **Program:** {{PROGRAM}} · **Level:** {{LEVEL}}

A chapter dossier has exactly three maintained working documents:
1. `references.md`
2. `raw-materials.md`
3. `thematic-concept.md`

`README.md` is an entry point and `chapter.json` is machine metadata. They are not additional academic source documents. Read and verify the source pin before filling content. Do not infer missing content from themes or generated media.

For Mathematics, the raw materials must include Cara Cepat CADAS analysis with mathematical proof, domain, edge cases, comparison against a standard method, real efficiency evidence, non-examples and academic approval. Do not invent shortcuts.

## Metadata template status (simplification audit)

- Use `chapter.json` (schemaVersion `1.1.0`) as the current working template for new dossiers.
- `chapter.template.json` (schemaVersion `1.0.0`) is a legacy candidate and must not be used to start new dossiers.
- The legacy file is intentionally retained during review. It will only be removed after a repository-wide search confirms no generator, validator, workflow, or external process depends on it.
- Existing chapter metadata is not mass-migrated by this decision. Any schema migration requires a separate compatibility check and backtest.
- The canonical academic/production rules are in [Academic Content Standard](../../standards/ACADEMIC-CONTENT-STANDARD.md) and [Production Workflow](../../standards/PRODUCTION-WORKFLOW.md).
