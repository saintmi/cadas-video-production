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

## Verified repository and channel audit — 2026-12-15

The connected publishing identity was inspected independently from the repository:
- Channel title: MathMastery RPG
- Current handle: @cadascaracerdas
- Channel ID: UC2og7gtOGHFXm7rpSGpljLQ
- Public channel URL: https://www.youtube.com/@cadascaracerdas
- vidIQ reports an active owner-authorized connection with publishing permission.

**Important:** this proves the vidIQ connection only. It does not prove that CADAS's Google OAuth client, API callback, encrypted token store, or publisher is connected.

The current repository implementation boundary is:
- `src/youtube/google-api.ts`: signed/expiring OAuth state, authorization URL, code exchange, refresh, channel lookup, resumable-session initiation.
- `scripts/youtube-publish.mjs`: CLI refresh-token flow, channel check, MP4 upload, processing verification, thumbnail and optional playlist handling, publication record.
- `src/server/api.ts`: no YouTube OAuth start/callback or token-management routes yet.
- No persistent encrypted refresh-token store is wired into the API.
- The OAuth state helper is signed and time-limited but has no persisted one-time nonce/replay prevention.
- Configuration is inconsistent: `.env.example` documents `GOOGLE_YOUTUBE_*`; the CLI still consumes legacy `YOUTUBE_*` variables, including a raw refresh-token environment variable. Do not configure a permanent raw refresh token in Vercel to work around this mismatch.
- The Vercel project audit did not find project-scoped YouTube OAuth variables. Do not assume the Google API integration is configured.

## Mandatory implementation sequence

1. Add an operator-authenticated OAuth-start route and a public callback whose state is cryptographically bound to the initiating operator and consumed exactly once.
2. Persist OAuth state/nonce with expiry and atomic single-use semantics; reject replay, expired state, mismatched actor and unexpected channel ID.
3. Add an encrypted credential store using AES-256-GCM, with encryption key supplied only by server-side secret configuration and separated from database storage. Use the existing runtime DB role/RLS model; never use a privileged pool bypass.
4. Add safe connection status and disconnect/revocation routes. Status may return channel identity and connection state only, never tokens.
5. Reconcile publisher configuration around the canonical `GOOGLE_YOUTUBE_*` contract and load refresh tokens from the encrypted store; preserve CLI support only if it cannot bypass the secure control plane in production.
6. Harden resumable upload/retry/recovery and duplicate prevention; verify processing, channel ownership, metadata, thumbnail and publication record.
7. Bind only a verified publication record to the matching HTML lesson; test the actual student browser playback path.
8. Run the full CI suite and deployment checks. A passing repository CI does not by itself prove a real upload.

## Owner setup required before live OAuth

The owner must configure Google Cloud project `cadas-matematika`:
- Enable YouTube Data API v3.
- Configure the OAuth consent screen for the internal operator application.
- Create an OAuth 2.0 Client ID of type Web application.
- Register the exact callback URI supplied after the API host is confirmed: `https://<api-host>/api/youtube/oauth/callback`.
- Add server-side Vercel environment variables: `GOOGLE_YOUTUBE_CLIENT_ID`, `GOOGLE_YOUTUBE_CLIENT_SECRET`, `GOOGLE_YOUTUBE_REDIRECT_URI`, `GOOGLE_YOUTUBE_OAUTH_STATE_SECRET`, `GOOGLE_YOUTUBE_TOKEN_ENCRYPTION_KEY`, and `GOOGLE_YOUTUBE_CHANNEL_ID=UC2og7gtOGHFXm7rpSGpljLQ`.
- Never send client secret, state secret, encryption key, or refresh token in chat or commit them to Git. Use Vercel's environment-variable interface.
- Authorize the Google account that owns the channel during the operator OAuth flow. The refresh token must be obtained and stored by the callback, not manually pasted into configuration.

Do not upload or publish publicly during setup. The first live verification is a private test upload, with an owner-approved non-student fixture. Public/scheduled release remains a separate explicit approval.


## Revocation hardening — 2026-12-15

- [x] Added Google OAuth token revocation helper and success/failure unit tests.
- [x] Disconnect now attempts remote Google revocation before local cleanup. Local encrypted token material is always cleared even if Google revocation is unavailable; the response and audit event distinguish revoked, failed, and not-attempted states.
- [x] Removed the unused YouTube Analytics read scope. Current OAuth scope set is upload + read-only channel access; no Analytics API activation is required for this publishing workflow.
- [ ] Add route-level HTTP tests for OAuth lifecycle and disconnect behavior; helper tests alone do not satisfy this gate.
