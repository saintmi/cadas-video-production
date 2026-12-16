# CADAS Video Production — Technical Documentation

Folder ini memuat dokumentasi teknis yang dimiliki oleh sistem produksi (generator, worker, provider adapter, production control plane dan operasi produksi). Ini bukan rumah semua dokumentasi CADAS. Rujukan akhir lintas-repo/produk adalah [CADAS Unified Platform Master Roadmap](https://github.com/saintmi/cadas-cara-cerdas/blob/main/docs/ROADMAP.md). Kontrak aplikasi, auth, learner runtime dan database final dimiliki `cadas-cara-cerdas`. Mulai dari [Production Material Authority](../production/README.md) untuk seluruh dokumen materi, kurikulum dan QA produksi; gunakan folder ini hanya untuk kontrak teknis produksi:

- `architecture/`: arsitektur aplikasi, worker dan data flow.

- `operations/`: deployment, secrets, YouTube publishing, quality gates, blocker dan runbooks.
- `assessment/`: evaluator governance dan benchmark.
- `legacy-source/`: arsip snapshot sumber lama, bukan standar aktif.

Setiap kontrak teknis hanya memiliki satu dokumen aktif. Dokumen lama yang digantikan harus diarsipkan atau dihapus setelah seluruh link, implementasi, test dan CI diperbarui. Jangan menyimpan salinan materi akademik di sini.

## Konsolidasi authoring akademik

Dokumen aktif hasil konsolidasi berada di:
- [CADAS Academic Content Standard](../production/standards/ACADEMIC-CONTENT-STANDARD.md)
- [CADAS Production Workflow](../production/standards/PRODUCTION-WORKFLOW.md)

Empat dokumen sumber lama sudah dipindahkan ke [legacy-source](legacy-source/cadas-video-production/README.md) dan path lamanya kini hanya berisi compatibility pointers. Jangan menambah aturan baru ke pointer tersebut; seluruh authoring rules dikelola pada satu standar aktif.

## Production-owned system and provider contracts

- [Product and Learning Platform](architecture/PRODUCT-AND-LEARNING-PLATFORM.md)
- [HTML Learning Player Contract](architecture/HTML-LEARNING-PLAYER-CONTRACT.md)
- [Assessment and Evaluator Governance](assessment/ASSESSMENT-AND-EVALUATOR-GOVERNANCE.md)
- [Production and Release Governance](operations/PRODUCTION-AND-RELEASE-GOVERNANCE.md)
- [Integration index](integration/README.md)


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
