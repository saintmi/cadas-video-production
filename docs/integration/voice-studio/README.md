# Voice Studio Documentation — Central Index

Dokumentasi teknis CADAS Voice Studio dipusatkan di repository `saintmi/cadas-video-production` agar tidak ada standar lintas-repo yang memiliki dua lokasi otoritatif.

## Dokumen yang telah dipusatkan

- [Architecture](ARCHITECTURE.md) — batas produk, workflow, provider, lifecycle, data model, deployment.
- [Automation API](AUTOMATION-API.md) — autentikasi server-to-server, route, payload, respons WAV, checksum.
- [CADAS App Integration](CADAS-APP-INTEGRATION.md) — arsitektur integrasi dan fase implementasi.
- [Deployment](DEPLOYMENT.md) — deployment, keamanan, kebijakan Gemini, release gates.
- [Gemini TTS Selection](GEMINI-TTS-SELECTION.md) — model/voice allowlist dan kontrak request.
- [Gemini TTS](GEMINI-TTS.md) — konfigurasi, kuota, data handling, kebijakan provider.
- [Key Security](KEY-SECURITY.md) — penyimpanan kredensial, quota controls, minimisasi data.

## Temuan audit yang belum ditutup

1. Status persetujuan Google belum konsisten: Architecture dan GEMINI-TTS menyatakan owner telah mengonfirmasi persetujuan; Deployment masih meminta bukti tertulis. Jangan menganggap environment flag sebagai bukti persetujuan dari Google.
2. Durable audio storage dan job/asset retrieval masih belum diimplementasikan menurut integration contract. Asset UUID saat ini hanya mengidentifikasi response, bukan endpoint retrieval.
3. Voice Studio harus tetap menjadi production service internal; CADAS tetap system of record untuk materi, approval, dan published assets.
4. API keys, automation token, dan Vercel bypass secret tidak boleh masuk browser, student HTML, log, atau repository.

Dokumen hasil salin pusat ini mempertahankan konten sumber untuk audit. Perubahan kebijakan berikutnya hanya dilakukan di lokasi pusat setelah konflik di atas ditutup. File sumber lama telah dipindahkan dari folder `docs/` di repo Voice Studio setelah salinan pusat diverifikasi; backup pre-migration tetap tersedia pada commit baseline di migration register.
