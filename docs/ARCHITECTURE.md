# CADAS Video — Arsitektur Teknis

## 1. Prinsip arsitektur

Gunakan modular monolith untuk control plane dan worker terpisah untuk pekerjaan media yang berat. Ini menjaga kompleksitas awal tetap terkendali sekaligus memisahkan rendering dari request web.

### Logical components

1. **Web application** — project dashboard, asset studio, validator findings, preview player, render queue, audit/approval.
2. **API/control plane** — autentikasi, RBAC, project/asset/version lifecycle, job submission, status APIs.
3. **Validation engine** — rule-based deterministic checks, pluggable semantic validators, evidence records.
4. **Integration adapters** — Canva adapter dan CADAS Audio adapter. Semua provider-specific behavior berada di adapter.
5. **Queue** — durable jobs dengan idempotency, lease, heartbeat, retry/backoff, dead-letter state.
6. **Media worker** — export fetch, media normalization, FFmpeg renderer, preview renderer, post-render probes.
7. **Storage** — immutable source snapshots, audio, design exports, previews, MP4, subtitles, posters, audit evidence.
8. **Database** — relational source of truth for metadata, versions, approvals, job state, and audit.
9. **Observability** — structured logs, metrics, correlation IDs, event history.

## 2. Deployment boundary

- Web/API dapat berada di platform web/serverless selama request tetap singkat.
- FFmpeg render dan full-file audit berjalan pada container/worker yang sesuai, bukan di serverless request berdurasi pendek.
- Worker mengakses queue/database/storage melalui credentials least-privilege.
- ChatGPT invokes supported APIs/connectors; it must not be the only process runner.
- CADAS Video is independent of CADAS main app availability, except during downstream release synchronization.

## 3. Source-of-truth model

CADAS Video owns project, scene, asset references, validation evidence, render jobs, and approvals. Canva owns editable design documents. CADAS Audio owns its audio generation service. The immutable exports/audio bytes used in a particular production version are copied or referenced by immutable object version and checksum in CADAS Video.

Every render manifest is frozen and identifies:
- project/video/version IDs;
- source package hash;
- script and scene manifest hashes;
- exact Canva export object hashes and page mappings;
- exact audio object hashes and voice/model metadata;
- subtitles and checkpoint manifest hashes;
- renderer image/version, FFmpeg version, fonts, and output profile;
- validation run IDs and policy version.

## 4. Suggested lifecycle state machine

`DRAFT`, `READY_FOR_VALIDATION`, `VALIDATING`, `VALIDATION_FAILED`, `PREVIEW_QUEUED`, `PREVIEW_RENDERING`, `PREVIEW_READY`, `PREVIEW_REJECTED`, `READY_FOR_FULL_RENDER`, `RENDER_QUEUED`, `RENDERING`, `RENDERED`, `POST_AUDITING`, `POST_AUDIT_FAILED`, `AWAITING_APPROVAL`, `APPROVED`, `RELEASED`, `CANCELLED`.

Transitions occur through domain services, not direct UI mutation. Each transition records actor, timestamp, reason, prior state, new state, and source hash.

## 5. Asset integrity and invalidation

Use content-addressed or immutable object storage. New versions are appended. The source manifest hash is the canonical fingerprint. Any change to a content-bearing input or production configuration creates a new manifest version and invalidates:
- validation runs relying on prior content;
- preview approval tied to prior content;
- full-render approval;
- post-render approval for an artifact whose source no longer matches.

Approval records must bind to exact content hash, not just project/video ID.

## 6. Integration contracts

### Canva
Adapter functions should cover:
- connection/status verification;
- lookup/read design metadata and pages;
- export/download pages or design in production-ready format;
- capture exact export version, dimensions, page count, and checksum.

Do not treat transient thumbnails as render source. If provider export is unavailable, support an explicit uploaded export package; record it as manually supplied, with origin and checksum.

### CADAS Audio
Adapter functions should cover:
- provider health and authenticated connection;
- create speech from exact script revision;
- query generation status;
- retrieve WAV/audio artifact;
- verify format, sample rate, channels, duration, checksum;
- retain provider/model/voice configuration.

For the existing pilot, default voice is Gemini Charon. Never claim E2E until a real authenticated generation and artifact retrieval is verified.

## 7. Validator framework

Each validator returns:
```ts
type Finding = {
  code: string;
  severity: "P0" | "P1" | "P2" | "P3";
  message: string;
  evidence?: Record<string, unknown>;
  location?: { sceneId?: string; page?: number; timeMs?: number };
  confidence?: number;
  requiresHumanReview?: boolean;
};

type ValidationReport = {
  validator: string;
  validatorVersion: string;
  inputManifestHash: string;
  status: "PASS" | "FAIL" | "REVIEW";
  findings: Finding[];
  createdAt: string;
};
```

Validators must be deterministic where possible. AI-based semantic checks are advisory evidence unless independently grounded and sufficiently certain. P0–P2 always block. P3 requires reviewer disposition.

## 8. Queue and worker

Job payload contains only identifiers and immutable manifest hash, never mutable full content copied without versioning. Worker obtains a lease, validates manifest, executes, heartbeat-updates progress, stores outputs, and records terminal state. A retry must be safe. Reconciliation detects stale leases and orphaned artifacts. Concurrency is bounded per deployment.

## 9. Security

- server-side secrets only;
- no provider tokens in browser logs, client bundles, or source control;
- least-privilege service tokens;
- signed short-lived artifact download URLs;
- role checks on every mutation;
- audit event for validation override, approval, release, and integration changes;
- size/type limits on uploaded assets;
- validate remote URLs and restrict SSRF;
- verify MIME/magic bytes rather than trusting filenames;
- sanitize text passed to FFmpeg filter graphs and avoid shell interpolation;
- isolate media processing from API process.

## 10. Initial implementation choice

The repository is initially empty. Start with a minimal TypeScript modular application, deterministic domain validation package, manifest schema, fixture tests, and a simple web dashboard. Choose deployment/runtime specifics after checking existing organizational platform constraints; do not introduce production cloud resources or databases without explicit authorization.
