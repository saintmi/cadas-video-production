# Provider Integration Contracts

## Canva

The connected Canva tools currently expose:
- design metadata and design-level text content;
- page IDs, page numbers, dimensions, and temporary thumbnail URLs.

The current adapter normalizes these into `CanvaDesignSnapshot`. It intentionally labels its evidence level `metadata_and_thumbnails`.

**Not available through the connected tool contract at this time:** an immutable production page-export/download operation. Therefore:
- thumbnails are not accepted as final render assets;
- temporary signed URLs are not persisted as canonical asset URIs;
- deck-wide extracted text is not assigned to individual pages;
- per-page OCR and export hash remain required before page content can pass pre-render audit.

For the existing pilot deck `DAHdPUEymow`:
- Canva reports title "Bentuk Aljabar";
- 9 pages;
- each page is 1920×1080;
- design-level text is readable, but page-level content attribution and immutable export bytes are not established by metadata alone.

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
