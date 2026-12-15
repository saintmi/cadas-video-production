# Integrasi YouTube API Resmi Google

**Status:** adapter OAuth/API dan kontrak awal tersedia; koneksi produksi belum aktif sampai Google Cloud OAuth client, callback route, penyimpanan token terenkripsi, dan pengujian kanal pemilik selesai.

## Tujuan

Menghubungkan CADAS Video Production langsung ke kanal resmi CADAS (kanal lama MathMastery RPG) melalui YouTube Data API v3 dan YouTube Analytics API. Integrasi ini tidak bergantung pada kredit vidIQ.

## Keamanan dan batasan

- Semua kredensial Google bersifat server-side; jangan pernah memakai prefiks VITE_.
- OAuth memakai authorization-code flow, offline access, dan signed state dengan masa berlaku 10 menit.
- Scope awal dibatasi untuk upload dan baca kanal.
- Upload awal harus private; publikasi/penjadwalan publik memerlukan persetujuan operator yang eksplisit.
- Jangan mengirim refresh token melalui chat, issue, commit, log, atau browser storage.
- Simpan refresh token hanya dalam penyimpanan server terenkripsi (AES-256-GCM), dengan kunci enkripsi terpisah dari database.
- Jangan menganggap kanal pendidikan otomatis Made for Kids. Penentuan audience harus dilakukan operator untuk setiap video sesuai kebijakan YouTube.
- Aplikasi internal operator harus dipisahkan dari aplikasi CADAS yang ditujukan kepada anak. Patuhi YouTube API Services Terms dan Developer Policies.
- Periksa status API project dan persyaratan audit/verifikasi YouTube sebelum mengaktifkan upload publik.

## Google Cloud setup

1. Pilih Google Cloud project khusus CADAS publishing.
2. Aktifkan YouTube Data API v3 dan YouTube Analytics API.
3. Konfigurasikan OAuth consent screen untuk aplikasi operator sesuai tipe akun Google.
4. Buat OAuth 2.0 Client ID tipe Web application.
5. Tambahkan callback persis: https://<host-api-cadas>/api/youtube/oauth/callback.
6. Masukkan GOOGLE_YOUTUBE_CLIENT_ID, GOOGLE_YOUTUBE_CLIENT_SECRET, GOOGLE_YOUTUBE_REDIRECT_URI, GOOGLE_YOUTUBE_OAUTH_STATE_SECRET, dan GOOGLE_YOUTUBE_TOKEN_ENCRYPTION_KEY ke secret manager/Vercel server environment.
7. Jangan menyimpan refresh token di .env.example atau Git.

## Adapter yang sudah tersedia

src/youtube/google-api.ts menyediakan signed OAuth state, authorization URL dengan offline access dan scope minimum, authorization-code exchange, refresh access token, identifikasi kanal melalui channels.list(mine=true), dan pembukaan resumable upload session. Upload session helper tidak mengirim byte video; upload bytes, callback HTTP, token storage, playlist, thumbnail, dan analytics belum disebut selesai.

## Implementasi bertahap — 2026-12-15

- [x] Menambahkan primitive AES-256-GCM untuk mengenkripsi/dekripsi refresh token dengan kunci 32-byte hex dari konfigurasi server; envelope menyimpan versi, nonce, authentication tag, dan ciphertext saja.
- [x] Menambahkan unit test untuk round-trip, nonce unik, kunci salah, ciphertext tamper, envelope tidak valid, dan token kosong.
- [x] Menambahkan skema tabel OAuth state/connection dengan RLS owner-scoped pada migration `0012_youtube_oauth_storage.sql` (belum diterapkan ke database).
- [x] Menambahkan signed OAuth state yang terikat ke ID dan identitas operator pemulai; verifikasi state mengembalikan payload terverifikasi.
- [ ] Mengonsumsi nonce secara atomik di callback dan menyimpan refresh token terenkripsi melalui API/control-plane.
- [x] Menambahkan endpoint `POST /api/youtube/oauth/start`, callback Google, `GET /api/youtube/connection`, dan `DELETE /api/youtube/connection`.
- [x] Callback memverifikasi signed state, actor CADAS, nonce database sekali pakai, masa berlaku, dan channel ID sebelum menyimpan token AES-256-GCM.
- [x] Menambahkan pemanggilan revoke token Google saat disconnect; token lokal tetap dihapus walaupun endpoint revoke Google gagal, dan hasil revocation dicatat tanpa kredensial.
- [ ] Menambahkan contract tests khusus untuk seluruh route OAuth dan skenario replay.
- [ ] Menghubungkan publisher ke token store terenkripsi dan melakukan private upload fixture.

Vault dan signed-state helper kini digunakan oleh API OAuth. Migration 0012 belum diterapkan ke database mana pun. OAuth belum dapat digunakan sampai environment Vercel disetel dan migration diterapkan melalui proses yang disetujui. Publisher masih belum membaca token store; private upload belum diuji.

## Acceptance sebelum operasional

- [ ] OAuth consent menyebut CADAS Video Production dan tujuan akses YouTube.
- [ ] Pengguna mengotorisasi akun pemilik kanal yang benar.
- [ ] Callback memverifikasi state dan menolak replay/expired state.
- [ ] Refresh token dienkripsi at rest dan tidak pernah dikembalikan oleh API.
- [ ] Kanal terhubung ditampilkan sebagai nama + channel ID; token tidak ditampilkan.
- [ ] Uji read-only berhasil untuk kanal yang dipilih.
- [ ] Uji upload private memakai video dummy yang disetujui.
- [ ] Thumbnail, playlist, caption, dan status audience diuji terpisah.
- [ ] Tidak ada video yang menjadi public/scheduled tanpa persetujuan operator.
- [ ] Audit log mencatat actor, channel ID, video ID, dan keputusan publikasi tanpa token.

## Related

- YouTube publishing package: YOUTUBE-PUBLISHING.md
- Control-plane contract: CONTROL-PLANE-CONTRACT.md

## Current implementation status — 2026-12-15

The connected channel identity is:
- Channel title: MathMastery RPG
- Handle: @cadascaracerdas
- Channel ID: UC2og7gtOGHFXm7rpSGpljLQ

A third-party vidIQ connection is not evidence that CADAS's Google OAuth connection is configured. Only the CADAS OAuth callback and encrypted database connection row establish the application connection.

### Implemented in `integration/youtube-end-to-end`

- OAuth start/callback, operator-bound signed state, persisted one-time nonce, expiry/replay protection and expected-channel verification.
- AES-256-GCM encrypted refresh-token storage; safe connection status endpoint; local credential erasure and Google token revocation after the local transaction commits.
- Server-side token provider that reads the active operator's connection through a caller-supplied signed RLS context, decrypts the refresh token in memory, refreshes an access token and rechecks the exact channel. Refresh tokens are never returned to the client.
- Publisher CLI now uses the encrypted owner connection and RLS-scoped database context; it no longer accepts a raw `YOUTUBE_REFRESH_TOKEN`.
- Resumable chunked upload with acknowledged-range reconciliation. Upload session URLs are encrypted and persisted; byte offsets and video IDs are stored durably.
- Idempotency key is bound to target channel, MP4 SHA-256, chapter code and session ID. Re-running the same fixture resumes/reconciles or returns the existing verified publication instead of creating a second upload.
- Publisher verifies processed channel, title, description, tags, category, audience declaration, privacy status, duration and thumbnail resource before marking the job verified.
- Migration 0013 adds owner/RLS-scoped upload jobs and immutable verified publication records. Migrations 0012/0013 grant only required privileges to `cadas_video_runtime` when that role exists.
- Publication JSON is written to `outputs/youtube-publications/<sessionId>.json`. The G04 HTML builder accepts only complete verified records and checks exact session mapping, channel ID, privacy status, video/watch/embed IDs, processing, duration, source hash, title, verification timestamp and thumbnail evidence.
- CI includes deterministic MP4 fixture generation, resumable upload helper tests, secure token-provider tests, OAuth/connection HTTP tests, migration/RLS/privilege smoke, HTML mapping backtests and Chromium iframe-binding checks.

### Current CI evidence

- CI run #1422 / 49559126860 passed 5/5 jobs for commit `c56ef6e`, including the Chromium test that binds a synthetic private YouTube publication to the exact G04 session iframe.
- Later changes add immutable publication provenance, thumbnail URL evidence, deterministic fixture generation and a manually approved private-upload workflow. Their latest-head CI is pending; do not treat #1422 as verification of commits after `c56ef6e`.
- No live Google OAuth, real YouTube upload, production database migration, Vercel environment change or deployment has been performed.

### Manual private MP4 test workflow

Workflow: `.github/workflows/youtube-private-test.yml`

- It is `workflow_dispatch` only and the approval checkbox defaults to false.
- It always sets `YOUTUBE_PRIVACY_STATUS=private`; public/unlisted upload is not an option in this workflow.
- It creates a synthetic 8-second MP4 with video and audio, uploads it using the encrypted connection, waits for processing, verifies metadata and thumbnail, writes the immutable publication record for `G04-M01 / M01-C1-O1`, builds the student HTML and verifies the exact iframe binding in Chromium.
- It retains the MP4, metadata, thumbnail, publication record and HTML as a seven-day workflow artifact.
- The video remains private on the channel. The Chromium check verifies the iframe binding only; private video playback for an unauthenticated student is intentionally not claimed.
- The workflow must be present on the repository's default branch before GitHub exposes it for manual dispatch. PR #3 is still draft; do not merge it until all latest-head CI gates pass and the owner approves.

### Owner setup required before the live test

Do not send secrets through chat or commit them to Git. Use the Google Cloud, Vercel and GitHub environment settings.

1. **Google Cloud / OAuth**
   - Enable YouTube Data API v3.
   - Create an OAuth 2.0 Web application client.
   - Register the exact callback URI configured for the API: `https://<api-host>/api/youtube/oauth/callback`.
   - Use the same OAuth client ID/secret for the API and publisher.
   - The API requires `GOOGLE_YOUTUBE_CLIENT_ID`, `GOOGLE_YOUTUBE_CLIENT_SECRET`, `GOOGLE_YOUTUBE_REDIRECT_URI`, `GOOGLE_YOUTUBE_OAUTH_STATE_SECRET`, `GOOGLE_YOUTUBE_TOKEN_ENCRYPTION_KEY` and `GOOGLE_YOUTUBE_CHANNEL_ID`.
   - The refresh token is obtained through the operator OAuth flow and stored encrypted; never paste a refresh token into configuration.

2. **Target database**
   - Apply migrations `0012_youtube_oauth_storage.sql` and `0013_youtube_upload_jobs.sql` only after the target database is backed up and the owner authorizes the migration.
   - The publisher must use the `cadas_video_runtime` connection role, not a privileged bypass connection.
   - `API_CONTEXT_SECRET` must match the signed RLS context configuration; `GOOGLE_YOUTUBE_TOKEN_ENCRYPTION_KEY` must match the key used by the API to encrypt the stored refresh token.
   - The owner identity is resolved by `OIDC_ISSUER` + `GOOGLE_YOUTUBE_OPERATOR_SUBJECT`; the subject must match the active CADAS user that completed OAuth.

3. **GitHub environment `youtube-private-test`**
   - Secrets: `DATABASE_URL` (runtime-role connection string), `API_CONTEXT_SECRET`, `GOOGLE_YOUTUBE_CLIENT_SECRET`, `GOOGLE_YOUTUBE_TOKEN_ENCRYPTION_KEY`.
   - Variables: `OIDC_ISSUER`, `GOOGLE_YOUTUBE_OPERATOR_SUBJECT`, `GOOGLE_YOUTUBE_CLIENT_ID`, `GOOGLE_YOUTUBE_CHANNEL_ID`.
   - The database must already contain the active encrypted YouTube connection for that same operator and channel.

4. **Run the test only after the above setup**
   - Open GitHub Actions and select **YouTube Private MP4 Integration Test**.
   - Confirm the private-upload approval input. Select the audience declaration (`made_for_kids`) deliberately; do not guess it.
   - The workflow uses the fixed test binding `G04-M01 / M01-C1-O1`, and the generated HTML is an integration artifact only. It does not commit or deploy that HTML.
   - If the workflow is rerun with the same deterministic fixture and session, the idempotency key prevents duplicate uploads.

### Not yet authorized or completed

- No production DB migration has been run.
- No Google Cloud or Vercel secrets have been configured by this work.
- No deployment or PR merge has been performed.
- No live OAuth connection or YouTube upload has been attempted.
- Public/scheduled publishing and unauthenticated student playback require a separate explicit approval and test.
