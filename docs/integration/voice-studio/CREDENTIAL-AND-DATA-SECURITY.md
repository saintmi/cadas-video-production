# CADAS Voice Studio — Credential and Data Security

**Status:** Mandatory fail-closed security policy for internal production service.

## 1. Credential handling

- Never commit provider keys, automation tokens, bypass secrets, database credentials, or encryption keys to Git.
- Never place secrets in browser bundles, localStorage, URL parameters, client-visible logs, student HTML, or downloadable manifests.
- Never return a credential to the browser after import.
- Encrypt credentials before persistent storage using an application encryption key held only in deployment secrets.
- Decrypt only during server-side request execution and minimize plaintext lifetime.
- Show only a masked label and non-reversible fingerprint.
- Support revocation, disablement, and replacement without exposing the old value.
- Restrict key use to the required provider API where supported.

## 2. Key/project registry

Store non-secret metadata separately:
- operator-supplied project label and project identifier;
- credential fingerprint;
- enabled/disabled state and last validation time;
- enabled model IDs;
- observed RPM/TPM/RPD and observation timestamp;
- usage and error history.

Do not store plaintext API keys in database tables. Do not assume different keys mean different quota pools; quotas are per project.

## 3. Quota-respecting behavior

- On 429, stop or back off according to provider retry guidance.
- Surface project/model and error category to the operator.
- Do not automatically switch to another project to bypass a depleted project's documented limit.
- Do not spread one workload across free projects to evade an API limitation.
- Obtain express provider approval before any centralized multi-project arrangement.
- Use an approved paid tier or another authorized arrangement for reliable production throughput.

## 4. Data minimization and access

- Do not send student names, IDs, grades, performance records, or other personal data to TTS.
- TTS inputs should contain narration text only, without student-specific information.
- Logs should store request IDs, model, text length, duration, checksum, and error category; avoid full sensitive scripts or audio payloads.
- Scripts and generated audio are restricted to authenticated adult operators.
- Student playback must use CADAS delivery infrastructure, not Voice Studio endpoints.

## 5. Required server-side secrets

Names only:
- `AUTH_SECRET`
- `KEY_ENCRYPTION_KEY`
- provider credentials, only after external policy approval;
- database and object-storage credentials;
- `CADAS_AUTOMATION_TOKEN` and Vercel protection-bypass secret for server-to-server integration.

Actual values belong in Vercel Environment Variables or ignored local `.env.local`; never commit them.

## 6. Security acceptance

Before release, prove:
- no secret appears in browser bundles, API status payloads, logs, URLs, or student package;
- only adult-operator roles can access scripts/audio;
- machine tokens and Vercel bypass secrets are scoped server-side;
- quota errors stop/back off without cross-project rotation;
- audio object storage is private, authenticated, checksummed, and covered by retention/deletion and backup/restore controls.
