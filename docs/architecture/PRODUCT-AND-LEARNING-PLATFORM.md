# CADAS Product and Learning Platform Contract

**Status:** Consolidated working baseline — implementation and owner review remain separate gates.  
**Scope:** Product vision, learning model, roles, and platform boundaries.

## 1. Product definition

CADAS is a human-led, technology-supported learning institution/platform. It is not a school replacement. Teachers and the academic team own instruction and academic decisions; the platform delivers learning experiences and records evidence; AI assists assessment and analysis but does not replace the teacher.

## 2. Non-negotiable product principles

1. **Human-led learning:** teachers and the academic team own teaching, intervention, and academic approval.
2. **HTML-first student experience:** the student accesses one integrated learning package rather than disconnected lesson documents, videos, and exercises.
3. **Mastery based on evidence:** progress depends on demonstrated competence, not merely opening a page, watching a video, or completing a task.
4. **Method aware:** distinguish conceptual understanding, standard-method mastery, approved CADAS fast-method mastery, independent problem solving, exam fluency where relevant, and retention.
5. **AI-assisted, teacher-accountable:** AI may evaluate and recommend; uncertain or consequential cases are routed to a human reviewer.
6. **Multi-subject capable:** the platform must not hard-code mathematics assumptions into generic platform contracts.
7. **Versioned learning:** each assignment references a specific package version; later edits must not silently alter a learner's active or completed assignment.

## 3. Program boundaries

- **Regular:** long-term concept development, competence, practice, and retention.
- **TKA intensive:** diagnostic mapping, prerequisite repair, exam-aligned practice, strategy, and readiness checks.

Regular and TKA may share a competence graph where appropriate, but their source mapping, scope, pacing, and assessment intent remain explicit and separate. Never import a TKA-only expectation into Regular without academic approval.

## 4. Learning model

The operating model may combine online practice and teacher-led meetings. A commonly used planning baseline is three online learning tasks and one teacher-led meeting per week; chapter plans must still be grounded in the approved calendar, curriculum, student workload, and teacher decision. Do not turn this baseline into a universal fixed session count.

Online learning supports explanation, demonstration, practice, assessment, and evidence capture. Teacher-led time is used for diagnosis, correction, method verification, feedback, and enrichment.

## 5. Roles and accountability

- **Student:** accesses assigned packages, submits work, resumes progress, and sees only permitted results.
- **Teacher:** reviews evidence, intervenes, verifies uncertain methods, and records academic decisions.
- **Parent/guardian:** sees only the linked learner's permitted progress and reports.
- **Academic team:** owns curriculum mapping, source approval, methods, rubrics, and academic QA.
- **Administrator:** manages accounts, classes, schedules, platform configuration, and access.
- **AI services:** assist assessment and analysis within approved contracts; they cannot approve curriculum or change official methods.

## 6. System boundary

The CADAS application is the system of record for users, classes, assignments, learning evidence, assessment decisions, package versions, approvals, and published asset references. Production tools such as Canva and Voice Studio create candidate assets; they do not become the academic source of truth.

Technical implementation contracts are maintained separately:
- [HTML Learning Player Contract](HTML-LEARNING-PLAYER-CONTRACT.md)
- [Assessment and Evaluator Governance](../assessment/ASSESSMENT-AND-EVALUATOR-GOVERNANCE.md)
- [Integration contracts](../integration/README.md)
- [Production workflow](../../production/standards/PRODUCTION-WORKFLOW.md)

## 7. Governance

Product requirements, implementation status, and release evidence are different things. A requirement in this document does not prove that a feature is implemented. Implementation status must link to code, tests, CI, deployment, and production evidence. Historical execution logs are archived, not treated as current status.

**Source basis:** CADAS Application & HTML Learning Platform Blueprint, preserved at [legacy source](../legacy-source/cadas-cara-cerdas/aplikasi/PANDUAN_UTAMA_APLIKASI_CADAS.md). The source is retained intact for traceability; this concise contract is the maintained product-level reference.
