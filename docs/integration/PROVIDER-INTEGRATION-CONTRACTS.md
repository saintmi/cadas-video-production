# Provider Integration Contracts

## Canva

The connected Canva tools expose design metadata, design-level text, page IDs/dimensions and temporary thumbnails, but do not themselves expose a production export/download action. The direct Canva Connect REST API does expose asynchronous PNG exports:
- `POST /rest/v1/exports` with `design_id`, `format.type="png"`, and selected one-based page numbers;
- poll `GET /rest/v1/exports/{exportId}` until `success` or `failed`;
- download the returned signed URLs immediately (they expire after 24 hours).

The candidate adapter `src/integrations/canva-export.ts` implements this flow, validates HTTPS Canva download hosts, verifies PNG signatures and byte limits, and computes SHA-256. The `canva:export-import` worker CLI stores each export as an immutable content-addressed object in the private S3-compatible bucket and emits page/design/export-job provenance. It accepts either a user access token (`CANVA_ACCESS_TOKEN`) or Canva service-app credentials (`CANVA_CLIENT_ID`, `CANVA_CLIENT_SECRET`) with `service:design:content:read`.

Service-app access is subject to Canva account/app eligibility and team/design sharing. User access tokens are short-lived; unattended production should use the approved service-app flow or a separately implemented secure user-token refresh lifecycle. Never persist signed download URLs as asset URIs.

The existing snapshot adapter still labels metadata-only evidence `metadata_and_thumbnails`. Exported bytes become candidate assets, not academic approval. Page mapping, design revision, export job ID, SHA-256, and OCR/visual audit must be bound into the immutable manifest before pre-render validation. The current render queue continues to accept only already-pinned private S3 assets; this CLI is an import/preparation step, not an implicit render-time Canva fetch.

For the existing Canva design `DAHdPUEymow`:
- title: "Bentuk Aljabar";
- 9 pages, each 1920×1080;
- content is G07-M04 algebra, not the G04-M01 Grade 4 video pilot;
- it is not accepted as a G04-M01 asset source. The separate `DAHdfAIXTks` design “Pabrik Paket Numeria” covers multiplication/division and is also not the G04-M01 source.

G04-M01 currently has a 10-page Canva-ready slide plan and narration/storyboard, but no matching Canva design was found in the connected account search. The current O1 script/slide plan also needs source reconciliation against thematic-concept section 5 (2.150 vs 6.570 / 1.025 / 8.070) before academic final render.

## CADAS Audio

The Voice Studio server-to-server endpoints inspected in `saintmi/cadas-voice-studio` are:
- `GET /api/status` — authenticated readiness/configuration response;
- `POST /api/tts` — JSON `{ text, credentialSlot?, model?, voice? }`, returns WAV bytes;
- `POST /api/voiceover` — JSON `{ srtText, credentialSlot?, model?, voice? }`, returns timeline-composed WAV bytes.

Both generation endpoints require server-to-server authorization and support Gemini voice selection. The pilot voice remains Charon.

Relevant response headers:
- `X-CADAS-Asset-Id`, `X-CADAS-Asset-Sha256`;
- `X-TTS-Provider`, `X-TTS-Model`, `X-TTS-Voice`;
- `X-TTS-Duration-Ms` on `/api/tts` represents generation elapsed time, **not WAV playback duration**;
- `X-TTS-Total-Duration-Ms` on `/api/voiceover` represents the declared SRT timeline duration.

CADAS Video therefore measures WAV duration from RIFF/WAVE bytes. It must not use generation elapsed time as narration duration. The adapter verifies WAV container structure, sample rate, channels, bit depth, data length, and derives actual duration.

## Security and readiness

- Provider credentials stay server-side.
- Never expose provider secrets through Vite client variables or browser responses.
- A successful health check does not prove a generation job succeeded.
- A mock-mode WAV is not accepted as student-ready audio.
- A real E2E test must generate audio with Gemini Charon, retrieve bytes, verify checksum, inspect measured duration, and retain the resulting immutable artifact.
- Do not claim Canva export or CADAS Audio E2E readiness until those transactions have been run against the real services.
