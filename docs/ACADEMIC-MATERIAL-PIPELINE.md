# CADAS Academic Material Pipeline — Chapter Workflow

**Version:** 0.4.0  
**Date:** 11 December 2026  
**Status:** Production standard; academic approval is required before release.

## 1. Satu bab, tiga dokumen kerja

Setiap bab memiliki tepat tiga dokumen kerja yang dipelihara:

1. `references.md` — sumber kanonis dan immutable source pin, identitas bab, mapping, kompetensi, prasyarat, batas/pengecualian, keputusan akademik, status persetujuan dan riwayat sinkronisasi.
2. `raw-materials.md` — isi akademik: konsep, istilah, metode inti, contoh kerja, soal/kunci, validator, miskonsepsi/feedback, serta bahan untuk guru.
3. `thematic-concept.md` — konsep presentasi kepada siswa: tema/judul pemikat, premis/alur cerita, jumlah video dan sesi, delivery tiap video, visual, teknik latihan, checkpoint, feedback, tantangan dan pengalaman siswa per sesi.

Pemisahan tanggung jawab: references = dari mana materi berasal dan apa batasnya; raw materials = apa yang diajarkan dan apa yang benar; thematic concept = bagaimana materi disajikan agar siswa tertarik, memahami, berlatih dan menguasai.

Jangan memecah isi tersebut menjadi banyak dokumen kecil. Output produksi boleh dipisahkan per sesi/video karena merupakan hasil kerja, bukan dokumen sumber tambahan.

## 2. Struktur dossier

```text
production/chapters/<subject>/<level>/<chapter-code>/
  chapter.json
  README.md
  references.md
  raw-materials.md
  thematic-concept.md
  outputs/
    H01/index.html ... Hnn/index.html
    video-01/ (script, Canva handoff, audio, subtitle, MP4, manifest)
    video-02/
    game-practice/
    teacher-test/
    mastery/
    bridge-reinforcement/
    youtube-package/
  qa/
  versions/CHANGELOG.md
```

`chapter.json` adalah metadata mesin. `README.md` hanya pintu masuk. Keduanya bukan dokumen sumber akademik/tematik keempat atau kelima. Tidak semua bab harus memiliki semua jenis output; buat sesuai mapping dan kebutuhan.

## 3. Isi minimum dokumen

### references.md
- repository, exact paths, immutable ref/commit dan otoritas sumber;
- identitas mata pelajaran/program/kelas/semester/bab dan mapping;
- kompetensi, prasyarat, cakupan, pengecualian dan urutan;
- alokasi sesi yang benar-benar didukung sumber;
- keputusan, status persetujuan, riwayat perubahan dan output terdampak.

### raw-materials.md
- penjelasan konsep siswa dan istilah;
- metode inti beserta alasan, langkah, syarat, batas, alternatif dan status;
- contoh kerja lengkap dan verifikasi;
- tujuan dan bahan per sesi;
- soal ber-ID stabil, stimulus, kunci, validator, alternatif benar dan kesulitan;
- miskonsepsi, bukti, hint dan feedback;
- bahan guru, asesmen dan diferensiasi;
- checklist akademik dan hal pending.

### thematic-concept.md
- tema/judul pemikat, premis dan alasan kecocokan;
- jumlah video, sesi online/manual dan siklus;
- tujuan, segmen, narasi, visual, transisi dan checkpoint setiap video;
- peta delivery tiap sesi: hook, explain, guided practice, independent practice, feedback, reflection;
- teknik latihan, variasi tantangan, hint dan feedback;
- gaya visual/bahasa, motivasi dan aksesibilitas;
- pola yang bisa dipakai ulang dan elemen yang harus dirancang ulang;
- status produksi, approval dan checklist rilis.

Field yang tidak didukung sumber harus ditandai `PENDING`; jangan mengisi kekosongan dengan asumsi. Jangan menebak jumlah video/sesi. Tetapkan setelah analisis beban materi dan teknik. Reguler dan TKA tetap terpisah.

## 4. Kebijakan wajib Cara Cepat CADAS untuk Matematika

Fokus utama pembelajaran Matematika CADAS adalah penguasaan cara cepat atau teknik efisien yang sahih. Karena itu **setiap dossier bab Matematika wajib memiliki analisis Cara Cepat CADAS di raw-materials.md dan delivery-nya di thematic-concept.md**.

Untuk setiap bab:
1. Temukan tipe soal/kompetensi yang benar-benar dapat dipercepat.
2. Pilih satu metode inti CADAS paling relevan; jangan menumpuk trik yang tumpang tindih.
3. Jelaskan langkah shortcut kepada siswa dalam bentuk operasional, bukan sekadar nama trik.
4. Buktikan dasar matematisnya dan nyatakan domain/syarat penggunaan.
5. Uji variasi representatif, kasus batas, angka nol/negatif/pecahan/koefisien/satuan/bentuk khusus sesuai topik.
6. Bandingkan dengan metode standar pada soal setara. Tunjukkan penghematan langkah atau waktu tanpa mengorbankan akurasi, alasan dan pemahaman.
7. Sertakan contoh cocok, non-contoh, kapan tidak boleh dipakai, risiko miskonsepsi dan alternatif benar.
8. Latihan HTML harus membuat siswa dapat memilih dan menerapkan shortcut secara konsisten; timer baru digunakan setelah akurasi stabil.
9. Catat validasi, reviewer/owner, tanggal, versi dan keputusan approval.

Status metode: `NEEDS_METHOD_DISCOVERY` → `VALIDATION` → `ACADEMIC_APPROVAL` → `APPROVED`. Jangan menyebut shortcut resmi sebelum persetujuan.

Jika setelah analisis tidak ada shortcut yang lebih benar/efisien, catat `NO_VALID_SHORTCUT` dengan alasan dan strategi paling efisien yang tetap sahih. Ini bukan alasan untuk mengarang trik. Jawaban benar dengan metode lain tetap diterima; akurasi jawaban dan penguasaan metode inti dinilai terpisah.

Untuk Matematika, guru memeriksa sendiri notasi, angka, tanda, diagram dan solusi resmi. AI dapat membantu storyboard/visual pendukung, tetapi bukan otoritas matematika.

## 5. Aturan sesi dan media

Ikuti rencana CADAS yang disetujui dan mapping bab. HTML pertama pada topik baru harus mengajarkan konsep/teknik baru; teknik baru dijelaskan sebelum latihan. Video ditanamkan pada HTML, bukan tugas terpisah. Pola: segmen video → checkpoint soal baru → tindakan siswa → feedback → segmen berikutnya. Jika pause/resume tidak stabil, gunakan segmen video terpisah dengan checkpoint HTML di antaranya.

Setiap HTML memiliki interaksi yang sesuai tujuan, bukan template soal generik. Progress save/resume, event, submission, security dan mobile/browser mengikuti kontrak Learning Player terkini.

## 6. Gerbang produksi

| Gate | Bukti |
|---|---|
| G0 Source | Referensi dipin; cakupan/prasyarat/pengecualian dikonfirmasi |
| G1 Academic | Konsep, metode/Cara Cepat, contoh, kunci, validator dan feedback direview |
| G2 Thematic/Learning Design | Tema, delivery, sesi, video, latihan dan HTML selaras |
| G3 Production | Script, media dan HTML dari bahan yang disetujui |
| G4 Technical | Security, mobile/browser, progress/resume dan submit lulus |
| G5 Release | Approval akademik dan teknis terikat versi output |

CI hijau atau video berhasil dirender bukan persetujuan akademik atau bukti hasil belajar.

## 7. Perubahan sumber dan versioning

Setiap output mencatat kode bab, versi tiga dokumen kerja, source commit, generator/template dan output version. Jika sumber berubah, tandai output terdampak `NEEDS_REVALIDATION`. Jangan menimpa output approved/released tanpa riwayat versi.

## 8. Pilot dan replikasi

G07-M04 adalah pilot tiga dokumen dengan 2 video, 6 HTML dan 2 Teacher Clinic sesuai sumbernya. Bab lain tidak otomatis menyalin alokasi tersebut. Gunakan [CHAPTER-REGISTRY.md](../production/chapters/CHAPTER-REGISTRY.md) sebagai daftar kerja dan lengkapi dossier berdasarkan sumber tiap bab.
