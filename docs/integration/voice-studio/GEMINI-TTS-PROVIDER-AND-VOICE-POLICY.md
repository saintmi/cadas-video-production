# Gemini TTS — Provider and Voice Policy

**Status:** Configuration reference; production use remains blocked until the external policy gate is documented and approved.  
**Verification basis in source docs:** Google Gemini Developer API documentation checked 4 December 2026; re-verify before enabling production.

## 1. Default and allowed configuration

| Setting | Default |
|---|---|
| Model | `gemini-3.8-flash-lite-tts` |
| Voice | `Kore` |
| Language | Bahasa Indonesia; automatic language detection |
| Output | WAV, 16-bit PCM, 24 kHz mono by default |
| API | Gemini Developer API, Interactions endpoint |

Allowed models:
- `gemini-3.8-flash-lite-tts` — default workhorse for high-throughput routine narration.
- `gemini-3.8-flash-tts` — optional higher-fidelity/expressive narration.

The server must enforce model and voice allowlists. Never accept arbitrary provider model IDs from the browser.

The studio source documents list these 30 prebuilt voices:
`Kore`, `Zephyr`, `Puck`, `Charon`, `Fenrir`, `Leda`, `Orus`, `Aoede`, `Callirrhoe`, `Autonoe`, `Enceladus`, `Iapetus`, `Umbriel`, `Algieba`, `Despina`, `Erinome`, `Algenib`, `Rasalgethi`, `Laomedeia`, `Achernar`, `Alnilam`, `Schedar`, `Gacrux`, `Pulcherrima`, `Achird`, `Zubenelgenubi`, `Vindemiatrix`, `Sadachbia`, `Sadaltager`, and `Sulafat`.

Kore is the default. The voice selector may expose documented short style descriptors. Do not expose additional/extended voices until their availability, terms, and behavior are independently checked.

## 2. Request and response handling

The documented Gemini 3.8 TTS request uses the v1beta Interactions API. Transcript text is passed verbatim as user input. Sustained delivery instructions belong in speech metadata, not prefixed to the transcript. The selected voice is sent in generation configuration.

Validate provider output as WAV/RIFF before accepting it. Preserve valid WAV bytes; wrap raw PCM only when the provider explicitly reports a compatible PCM MIME type.

## 3. Credential and quota selection

- The operator explicitly selects one credential slot/project for a job.
- The server validates model and voice against allowlists.
- On 429/quota error, stop or back off according to provider retry guidance.
- Never automatically rotate to another project, pool quotas, or spread one workload across free projects to bypass documented limits.
- Do not infer that multiple API keys create multiple quota pools; quotas are per project.
- For dependable production throughput, use an approved paid tier or another arrangement expressly authorized by Google.
- The old 50-key setup is historical/experimental and is not an active production policy.

## 4. External policy gate — unresolved evidence conflict

The Gemini API Additional Terms effective 23 March 2026 restrict use as part of an API Client directed toward or likely to be accessed by people under 18. CADAS materials are intended for school-age learners, while Voice Studio is described as an adult-operated internal authoring tool.

The source documents conflict:
- Architecture and an older Gemini TTS guide state that the CADAS owner confirmed Google approval.
- Deployment checklist and the newer TTS selection guide still require written policy clarification/confirmation.
- `GEMINI_POLICY_APPROVED=true` is an internal environment flag; it is not evidence of approval supplied by Google.

**Fail-closed rule:** until the exact written Google confirmation, its scope, date, and covered use case are stored in the project compliance record and verified by the owner, do not enable production Gemini calls. The environment flag alone cannot close this gate.

## 5. Data handling

- Never submit student names, IDs, grades, performance records, or other personal data to TTS.
- Inputs should contain narration text only, without student-specific information.
- Free Tier data handling may allow Google to use content to improve products; re-check current terms and avoid sensitive/confidential content.
- Do not upload student personal data or confidential lesson records.

## 6. Required validation

Automated tests should cover default model/voice, allowlist rejection, request schema, selected model/voice propagation, WAV response extraction, quota/backoff, and provider error handling. Production inference still requires an authorized live API key and a separate smoke test; unit tests do not prove a live Google request succeeded.

## 7. Official references

- [Speech generation](https://ai.google.dev/gemini-api/docs/speech-generation)
- [Pricing](https://ai.google.dev/gemini-api/docs/pricing)
- [Rate limits](https://ai.google.dev/gemini-api/docs/rate-limits)
- [Gemini API Additional Terms](https://ai.google.dev/gemini-api/terms)
- [Google APIs Terms of Service](https://developers.google.com/terms)
