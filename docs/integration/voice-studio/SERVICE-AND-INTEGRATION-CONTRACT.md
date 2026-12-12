# CADAS Voice Studio — Service and Integration Contract

**Status:** API handoff available; durable production integration is not complete.  
**Owner boundary:** CADAS owns curriculum, lesson content, approval, student delivery, and published-asset metadata. Voice Studio is an adult-operated internal narration service.

## 1. Product and security boundary

Voice Studio is not a student application and does not expose public TTS endpoints. Students never call Voice Studio or receive provider credentials. Generated audio remains a draft until a human operator listens to it and accepts it.

Target flow:

`CADAS approved script/SRT → CADAS backend → Voice Studio API → WAV response + metadata → CADAS durable storage/database → teacher review → approved video/HTML assembly`

All calls are server-to-server. Do not call Voice Studio from browser JavaScript or student HTML.

## 2. Current API capability

### Authentication

Trusted CADAS backend callers send:
- `x-cadas-automation-token: <CADAS_AUTOMATION_TOKEN>` or `Authorization: Bearer <CADAS_AUTOMATION_TOKEN>`;
- `x-vercel-protection-bypass: <configured bypass secret>` when Vercel Deployment Protection is enabled.

Both credentials must be stored only in server-side Vercel environment variables. Human operators may continue using the studio password route. Never expose either credential in browser code, student HTML, GitHub, logs, URLs, or client-side environment variables.

### Routes

| Route | Request | Response |
|---|---|---|
| `GET /api/status` | Authenticated status request | Provider readiness, allowlisted models/voices, masked credential-slot metadata; no secrets |
| `POST /api/tts` | `{text, model, voice, credentialSlot}` | WAV bytes in the response body |
| `POST /api/voiceover` | `{srtText, model, voice, credentialSlot}` | Timeline-aligned WAV bytes; subtitle gaps remain silent; max 60 cues and 12 speech groups |

Both audio routes return:
- `Content-Type: audio/wav`;
- suggested attachment filename;
- `X-CADAS-Asset-Id` UUID for that generation response;
- `X-CADAS-Asset-Sha256` checksum of exact response bytes;
- `X-CADAS-Asset-Status: generated`;
- provider/model/voice and timing/segment metadata headers.

The UUID is not a persistent lookup key. Voice Studio returns the WAV immediately and does not retain it for a later GET retrieval. CADAS must stream the bytes to its own durable object storage, verify SHA-256, and persist the storage key and metadata.

### Server-side example

```ts
const response = await fetch(process.env.CADAS_VOICE_STUDIO_URL + "/api/voiceover", {
  method: "POST",
  headers: {
    "content-type": "application/json",
    "x-cadas-automation-token": process.env.CADAS_VOICE_STUDIO_TOKEN!,
    "x-vercel-protection-bypass": process.env.CADAS_VOICE_STUDIO_BYPASS!,
  },
  body: JSON.stringify({ srtText, model, voice, credentialSlot }),
});
if (!response.ok) throw new Error("Voice Studio request failed");
const wav = Buffer.from(await response.arrayBuffer());
const assetId = response.headers.get("x-cadas-asset-id");
const checksum = response.headers.get("x-cadas-asset-sha256");
if (!wav.length || !assetId || !checksum) throw new Error("Incomplete audio response");
// Upload to CADAS-owned durable storage, verify checksum, persist metadata.
```

## 3. Target service architecture

- Web UI: Vercel.
- Server endpoints: adult-operator authentication plus token-authenticated server-to-server automation routes.
- Provider adapter: `SpeechProvider.synthesize({text, model, voice, style, format})`; Gemini adapter is server-only and fail-closed behind policy/configuration gates.
- Persistent job metadata: database adapter.
- Audio: durable object-storage adapter; never rely on Vercel ephemeral filesystem.
- Secrets: encrypted at rest; decrypted only during server-side execution.
- Audit events: operator, action, time, affected record, and outcome.

Logical target entities include production projects, versioned scripts, audio jobs, audio segments, provider-project metadata (no plaintext secrets), usage observations, and audit events. These are target architecture, not a claim that all tables/endpoints are implemented.

## 4. Lifecycle

Target job lifecycle:

`draft → queued → generating → generated → reviewing → approved → exported`

Failures must be explicit and recoverable. A failed segment must never cause an incomplete script to be exported as complete. Regeneration creates a new immutable version; it must not silently overwrite approved media.

## 5. Integration phases and verified status

| Capability | Current state |
|---|---|
| Machine-to-machine authentication | Available |
| TTS and SRT voiceover routes | Available |
| WAV returned in same HTTP response | Available |
| Response UUID and SHA-256 checksum | Available |
| CADAS durable WAV storage | Not verified/implemented end-to-end |
| Persistent job API and later GET retrieval | Not implemented |
| CADAS database asset registry integration | Not verified |
| CADAS authoring UI action/status/retry | Not implemented |
| Human audio approval recorded in CADAS | Not implemented |

The service is integrated only when CADAS can generate, persist, retrieve, review, approve, and play a versioned asset without exposing credentials to the browser or students.

## 6. Deployment and production readiness

Before production activation:
- configure persistent metadata storage and durable audio object storage;
- configure adult-operator authentication and allowlist;
- set `AUTH_SECRET` and `KEY_ENCRYPTION_KEY` in Vercel only;
- verify all provider calls are server-side and secrets never appear in browser bundles/network responses;
- configure payload limits, timeout, concurrency, rate limits, retries, and idempotency;
- configure script/audio retention, deletion, backup, and restore;
- test WAV header, duration, checksum, partial failure, and human approval;
- run authenticated integration smoke tests against a controlled environment.

A Vercel READY deployment or a successful WAV response does not prove durable storage, full CADAS integration, or policy approval.

## 7. Related canonical policies

- [Gemini TTS Provider and Voice Policy](GEMINI-TTS-PROVIDER-AND-VOICE-POLICY.md)
- [Credential and Data Security](CREDENTIAL-AND-DATA-SECURITY.md)
