# CADAS Voice Studio — Documentation Index

Voice Studio documentation is consolidated into three active contracts:

1. [Service and Integration Contract](SERVICE-AND-INTEGRATION-CONTRACT.md) — product boundary, architecture, API routes/authentication, binary WAV handoff, CADAS integration phases, deployment and verified implementation status.
2. [Gemini TTS Provider and Voice Policy](GEMINI-TTS-PROVIDER-AND-VOICE-POLICY.md) — allowed models/voices, request format, quota rules, provider compliance gate and official references.
3. [Credential and Data Security](CREDENTIAL-AND-DATA-SECURITY.md) — secret handling, operator access, data minimization, quota behavior and security acceptance.

## Open policy/integration gates

- Written Google policy confirmation is not evidenced consistently across the old source docs. An environment flag is not external approval. Keep Gemini production disabled until the exact written confirmation and scope are recorded.
- The API returns WAV bytes and checksum metadata, but Voice Studio does not persist WAV for later retrieval. CADAS-side durable storage, asset registry, UI, and end-to-end smoke test remain unverified.
- The 50-key rotation setup is archived and must not be used to bypass project quotas. Use explicit credential selection and provider-compliant backoff.

## Historical source material

The seven original Voice Studio documents are preserved under [archive/source/](archive/source/README.md). Their old filenames remain as compatibility pointers only. Do not maintain duplicate policy or integration requirements in those files.
