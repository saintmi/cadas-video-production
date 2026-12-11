# Integrasi YouTube API Resmi Google

**Status:** adapter OAuth/API dan kontrak awal tersedia; koneksi produksi belum aktif sampai Google Cloud OAuth client, callback route, penyimpanan token terenkripsi, dan pengujian kanal pemilik selesai.

## Tujuan

Menghubungkan CADAS Video Production langsung ke kanal resmi CADAS (kanal lama MathMastery RPG) melalui YouTube Data API v3 dan YouTube Analytics API. Integrasi ini tidak bergantung pada kredit vidIQ.

## Keamanan dan batasan

- Semua kredensial Google bersifat server-side; jangan pernah memakai prefiks VITE_.
- OAuth memakai authorization-code flow, offline access, dan signed state dengan masa berlaku 10 menit.
- Scope awal dibatasi untuk upload, baca kanal, dan baca YouTube Analytics.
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