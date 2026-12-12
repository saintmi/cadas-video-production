# CADAS Technical Documentation

Dokumentasi teknis CADAS dipusatkan dalam repository ini. Mulai dari [production/README.md](../production/README.md) untuk semua materi, dan gunakan folder ini hanya untuk dokumentasi sistem:

- `architecture/`: arsitektur aplikasi, worker dan data flow.
- `integration/`: kontrak CADAS app, Learning Player, Voice Studio, API dan format data.
- `operations/`: deployment, secrets, YouTube publishing, quality gates, blocker dan runbooks.
- `assessment/`: evaluator governance dan benchmark.
- `legacy-source/`: arsip snapshot sumber lama, bukan standar aktif.

Setiap kontrak teknis hanya memiliki satu dokumen aktif. Dokumen lama yang digantikan harus diarsipkan atau dihapus setelah seluruh link, implementasi, test dan CI diperbarui. Jangan menyimpan salinan materi akademik di sini.

## Konsolidasi authoring akademik

Dokumen aktif hasil konsolidasi berada di:
- [CADAS Academic Content Standard](../production/standards/ACADEMIC-CONTENT-STANDARD.md)
- [CADAS Production Workflow](../production/standards/PRODUCTION-WORKFLOW.md)

Empat dokumen sumber lama sudah dipindahkan ke [legacy-source](legacy-source/cadas-video-production/README.md) dan path lamanya kini hanya berisi compatibility pointers. Jangan menambah aturan baru ke pointer tersebut; seluruh authoring rules dikelola pada satu standar aktif.

## Centralized application and service contracts

- [Product and Learning Platform](architecture/PRODUCT-AND-LEARNING-PLATFORM.md)
- [HTML Learning Player Contract](architecture/HTML-LEARNING-PLAYER-CONTRACT.md)
- [Assessment and Evaluator Governance](assessment/ASSESSMENT-AND-EVALUATOR-GOVERNANCE.md)
- [Production and Release Governance](operations/PRODUCTION-AND-RELEASE-GOVERNANCE.md)
- [Integration index](integration/README.md)
- [Voice Studio central documentation](integration/voice-studio/README.md)

Long-form source blueprints are preserved under [legacy-source](legacy-source/README.md) for traceability; they are not maintained as parallel standards.

- [Assessment documentation index](assessment/README.md)
- [Free Essay Benchmark](assessment/FREE-ESSAY-BENCHMARK.md)

## Chapter-level cross-program records

- [G04 shared program records](../production/chapters/mathematics/sd/g04-shared/README.md) — session architecture, separate teacher/student delivery maps, HTML/video contract, and cross-chapter QA.
- [G04 integrated audit](../production/chapters/mathematics/sd/G04-INTEGRATED-AUDIT.md) — internal audit disposition and external/release gates.

The five previous root-level G04 session documents have been retired from active use. Their maintained versions now live in `production/chapters/mathematics/sd/g04-shared/`; scripts and backtests read those canonical paths. Do not add new G04 session records at the root of `docs/`.

## Technical documentation indexes

- [Architecture](architecture/README.md)
- [Integration](integration/README.md)
- [Operations](operations/README.md)
