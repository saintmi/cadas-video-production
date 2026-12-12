# CADAS Assessment and Evaluator Governance

**Status:** Consolidated governance baseline — benchmark acceptance and production activation are separate.  
**Scope:** Student assessment, AI evaluation, method recognition, confidence, and human review.

## 1. What assessment must distinguish

Do not collapse all performance into one opaque score. Preserve evidence for:
- final-answer correctness;
- validity of working/steps;
- conceptual reasoning;
- method selection and method mastery;
- efficiency/fluency when relevant;
- communication and explanation;
- retention when measured over time.

A correct final answer does not automatically prove a valid method. An incorrect final answer does not mean every preceding step is wrong. Partial credit depends on the approved item rubric.

## 2. Evaluator pipeline

Where applicable, use multiple layers:
1. input normalization and extraction;
2. deterministic validation for supported arithmetic or formal rules;
3. method identification against approved method definitions;
4. reasoning/rubric evaluation;
5. confidence and unsupported-case detection;
6. score calculation by the server from an approved rubric;
7. human review routing and audit trail.

A model critique is a second opinion, not proof of mathematical correctness. Do not treat unsupported symbolic expressions as correct or incorrect merely because a parser cannot evaluate them.

## 3. Uncertainty and teacher authority

Ambiguous handwriting, unsupported notation, conflicting valid methods, low confidence, or a potential critical error must be routed to `needs_review`. Preserve the original response and extracted evidence. Teacher decisions and corrections must be attributable and versioned.

AI must not modify official CADAS methods, rubrics, answer keys, or curriculum scope. Accepted alternative methods must be defined by academic reviewers; they must not be rejected solely for differing from the preferred teaching method.

## 4. Benchmark gate

The existing Free Essay Evaluator benchmark specification proposes an initial minimum of 500 answer variants across at least 30 unique questions, at least 95% score agreement within ±5% of maximum score, and zero critical false acceptances. These are engineering gate proposals, not proof of evaluator readiness. Gold labels, rubrics, critical-error definitions, tolerance, and dataset must be approved by subject-matter reviewers before benchmark execution.

The source benchmark document explicitly states that the expert-gold dataset has not yet been supplied. Therefore no benchmark pass may be inferred from the existence of scripts, environment variables, or a configured model.

## 5. Provider and credential policy

Provider credentials are server-side only. Never put API keys in student HTML, browser bundles, URLs, logs, or committed files. Do not use multiple projects or keys to circumvent provider quotas or terms. On quota errors, follow provider retry guidance and stop/back off; do not automatically rotate to another project unless the provider's written policy expressly permits the intended arrangement.

## 6. Known policy conflict requiring resolution

Two source documents currently express incompatible key-pool behavior:
- `GEMINI_50_KEY_BACKTEST_SETUP.md` describes rotating to another key after 401/403/429.
- The Voice Studio key-security and TTS docs state quota errors stop/back off and prohibit automatic cross-project rotation to bypass limits.

The stricter fail-closed policy applies until the owner verifies provider terms and approves one consistent behavior. The 50-key setup is retained as historical/experimental guidance, not an active production policy.

A second conflict exists in the Voice Studio compliance record: some docs state owner confirmation of Google approval, while the deployment checklist still requires written confirmation. An environment flag is not proof of external approval. Keep Gemini production disabled until the documentary gate is reconciled.

## 7. Activation checklist

- approved rubrics and source solutions;
- expert-gold dataset with provenance and reviewer identities;
- deterministic validator test coverage and unsupported-case abstention;
- independent benchmark results and critical false acceptance audit;
- human review workflow and audit trail;
- provider policy/legal gate;
- privacy/data minimization review;
- production smoke test with non-sensitive data;
- explicit academic and product-owner release approval.

**Source basis:** CADAS application blueprint, AI Free Essay Benchmark, Gemini key-pool setup, and Voice Studio security/TTS documents. Original source files are preserved in the central legacy archive under `docs/legacy-source/cadas-cara-cerdas/` and `docs/integration/voice-studio/archive/source/`.
