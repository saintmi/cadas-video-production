# CADAS HTML Learning Player Contract

**Status:** Consolidated product/technical contract — confirm implementation against current code and CI.  
**Scope:** Student package delivery, runtime isolation, progress, and evidence.

## 1. Student experience

HTML is the integrated student learning experience. A package may contain:
- learning objectives and prerequisite reminders;
- explanations, diagrams, examples, and approved CADAS methods;
- embedded learning video and audio where appropriate;
- guided practice, independent practice, transfer, and assessment;
- progressive hints, feedback, and reflection;
- progress state and submission controls.

A video is an asset within the learning package, not a separate mandatory learning destination. A PDF or external reading must not fragment the intended student flow where the same content can be integrated accessibly in HTML.

## 2. Package identity and immutability

Every package must carry stable identifiers and version metadata, including package ID/version, subject, level, program, competence/objective IDs, source references, assessment configuration, asset references, status, and approval provenance.

An assignment must pin an exact package version. Publishing a new version must not silently change the package already assigned to a student or rewrite historical evidence.

## 3. Runtime security

Generated or uploaded HTML is untrusted content. Execute it in an appropriately isolated sandbox with a narrowly defined communication contract. Do not expose privileged application credentials, provider API keys, automation tokens, database credentials, or unrestricted parent-window access.

Validate message origin and source, schema, package/session identity, and allowed event types. Reject unexpected messages. Student HTML must not be able to invoke privileged application operations directly.

## 4. Learning and evidence lifecycle

At minimum, distinguish:
1. package assigned;
2. package opened;
3. activity started;
4. response/checkpoint recorded;
5. activity submitted;
6. teacher/assessment review;
7. mastery decision;
8. follow-up or remediation.

Opening a package or completing a video is engagement evidence, not proof of competence. Assessment evidence must preserve the learner's response, package version, item/competence identity, timestamps, and applicable rubric/validator version.

## 5. Progress persistence

Progress must be resumable and bound to the correct learner, assignment, package version, and session. Define which state is local draft state and which state is server-confirmed. Handle offline/reconnect and duplicate submissions idempotently. Do not silently overwrite a newer server state with stale local state.

A reset action must be scoped to the active learner's intended assignment/session and clearly explain what will be removed. It must never reset other learners' progress.

## 6. Assessment and feedback

Use response types appropriate to the competence: numeric, short text, structured reasoning, ordering, matching, selected response, or other validated interaction. Do not use multiple-choice as a substitute when the objective requires a worked method.

Hints should scaffold rather than disclose the answer prematurely. Feedback must be tied to a validated rule, accepted answer, or approved rubric. If the evaluator is uncertain, route to review rather than inventing a score.

## 7. Acceptance matrix

| Area | Required evidence |
|---|---|
| Isolation | Sandbox tests; blocked top-navigation/network/storage escape; origin/source validation |
| Package integrity | Version pinning; invalid/missing asset behavior; manifest/schema validation |
| Progress | Save/resume; reload; offline/reconnect; duplicate event/submission |
| Learner isolation | Cross-student and cross-assignment access tests |
| Accessibility | Keyboard, focus, labels, contrast, scaling, mobile layout |
| Assessment | Correctness, partial credit, invalid input, uncertainty and teacher review |
| Release | Actual deployed player smoke test and traceable evidence |

Do not mark the player accepted because an HTML file renders or a unit test passes. All required browser, API, security, persistence, and role-isolation tests must be evidenced.

**Source basis:** Application Blueprint sections on HTML delivery, assignment/progress, runtime security, event tracking, and the learning package contract, preserved in the [legacy source](../legacy-source/cadas-cara-cerdas/aplikasi/PANDUAN_UTAMA_APLIKASI_CADAS.md).
