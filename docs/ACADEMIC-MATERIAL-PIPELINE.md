# CADAS Academic Material Pipeline — Chapter Workflow

**Version:** 0.3.0  
**Date:** 11 December 2026  
**Status:** Production standard; academic approval is required before release.

## 1. Satu bab, tiga dokumen kerja

Setiap bab memiliki tepat tiga dokumen kerja yang dipelihara. Ketiganya memiliki fungsi berbeda dan tidak saling menggantikan:

1. `references.md` — sumber kanonis dan immutable source pin, identitas bab, mapping, kompetensi, prasyarat, batas/pengecualian, keputusan akademik, status persetujuan dan riwayat sinkronisasi.
2. `raw-materials.md` — isi akademik: konsep, istilah, metode dan batas penggunaannya, contoh kerja, soal/kunci, validator, miskonsepsi/feedback, serta bahan untuk guru.
3. `thematic-concept.md` — konsep presentasi kepada siswa: tema dan judul pemikat, premis/alur cerita, jumlah video dan sesi, delivery tiap video, pembagian segmen, visual, teknik latihan, checkpoint, feedback, tantangan, dan pengalaman siswa per sesi.

Jangan memecah isi tersebut menjadi banyak dokumen kecil seperti file konsep, metode, bank soal, miskonsepsi, storyboard, atau daftar tema terpisah. Perbarui tiga dokumen kerja ini pada tempatnya. File output produksi tetap boleh dipisahkan per sesi/video karena merupakan hasil kerja, bukan dokumen sumber akademik tambahan.

**Pemisahan tanggung jawab:**
- `references.md` menjawab: dari mana materi berasal dan apa batas yang wajib dijaga?
- `raw-materials.md` menjawab: apa yang diajarkan dan apa jawaban/penalaran yang benar?
- `thematic-concept.md` menjawab: bagaimana materi dan latihan disajikan kepada siswa agar menarik, jelas, aktif, dan terarah?

Konsep tematik tidak boleh menciptakan kompetensi, mengubah urutan akademik, mengesahkan metode yang masih pending, atau mengubah kunci. Jika terjadi konflik, referensi akademik dan raw materials yang telah disetujui menjadi pengendali.

## 2. Struktur dossier dan output

```text
production/chapters/<subject>/<level>/<grade>-<chapter-code>/
  chapter.json
  README.md
  references.md
  raw-materials.md
  thematic-concept.md
  outputs/
    H01/index.html
    H02/index.html
    H03/index.html
    ...
    video-01/ (script, Canva handoff, voice/audio, subtitle, MP4, manifest)
    video-02/
    youtube-package/ (only if publishing is required)
    teacher-test/ (if specified)
    mastery/ (if specified)
    bridge-reinforcement/ (if specified)
  qa/
  versions/CHANGELOG.md
```

`chapter.json` adalah metadata mesin untuk identitas, routing, jumlah output, dan path tiga dokumen. `README.md` hanya pintu masuk singkat. Keduanya bukan dokumen sumber akademik atau tematik keempat/kelima. HTML, script, media, subtitle, manifest dan paket publikasi adalah deliverables.

## 3. Isi minimum tiap dokumen

### references.md
- repository sumber, exact paths, immutable ref/commit dan otoritas sumber;
- identitas mata pelajaran/program/kelas/semester/bab dan mapping;
- kompetensi, prasyarat, cakupan, pengecualian dan ketergantungan urutan;
- alokasi sesi yang didukung sumber;
- keputusan dengan ID, status, alasan dan output terdampak;
- status persetujuan dan riwayat perubahan/revalidasi.

### raw-materials.md
- penjelasan konsep untuk siswa dan istilah penting;
- metode beserta alasan, langkah, syarat, batas, alternatif dan status persetujuan;
- contoh kerja lengkap dan verifikasi;
- tujuan serta bahan per sesi;
- bank soal ber-ID stabil, stimulus, kunci, validator deterministik, alternatif benar dan tingkat kesulitan;
- miskonsepsi, bukti, hint dan feedback korektif;
- bahan Teacher Clinic, asesmen terpisah dan diferensiasi;
- checklist akademik dan daftar hal yang masih pending.

### thematic-concept.md
- tema induk, judul pemikat dan status persetujuannya;
- premis cerita/peran siswa serta alasan tema cocok dengan bab;
- jumlah video, jumlah sesi online/manual, siklus dan relasi video-HTML;
- tujuan, segmen, narasi, visual, transisi dan checkpoint untuk setiap video;
- peta delivery per sesi: hook, explain, guided practice, independent practice, feedback, reflection;
- teknik latihan yang cocok untuk tiap kompetensi, variasi tantangan dan pola hint/feedback;
- gaya visual, bahasa, interaksi, motivasi dan aksesibilitas;
- pola yang dapat dipakai ulang lintas bab serta elemen yang harus dirancang ulang;
- status produksi, gerbang persetujuan dan checklist sebelum rilis.

Jaga agar isi akademik rinci dan kunci tetap berada di `raw-materials.md`; dokumen tematik cukup merujuk ID materi/soal jika diperlukan. Jangan menduplikasi bank soal di dalamnya.

Field yang belum didukung sumber atau belum direview harus ditandai `PENDING`/status yang sesuai. Jangan mengisi kekosongan dengan asumsi. Reguler dan TKA adalah track terpisah.

## 4. Aturan sesi dan media

Ikuti rencana akademik CADAS yang disetujui: satu pertemuan guru 60 menit dan tiga sesi HTML online per siklus operasional, kecuali mapping bab menetapkan alokasi lain. Jumlah siklus/sesi tiap bab harus mengikuti sumber. HTML pertama pada topik baru wajib mengajarkan konsep/teknik baru secara eksplisit; sesi berikutnya dapat membimbing latihan atau penerapan. Teknik baru harus dijelaskan sebelum siswa diminta menggunakannya.

Video ditanamkan pada HTML yang relevan, bukan tugas terpisah. Pola prosedural: segmen video → checkpoint → tindakan siswa → feedback → segmen berikutnya. Jika pause/resume video tidak andal, pecah menjadi segmen dan letakkan checkpoint HTML di antaranya. Soal checkpoint harus menguji transfer, bukan mengulang persis contoh video.

Setiap HTML harus memiliki pola interaksi yang sesuai tujuan sesi, bukan satu template soal generik. Progress save/resume, event, submission, security dan perilaku mobile/browser harus mengikuti kontrak Learning Player terkini.

## 5. Guardrail per mata pelajaran

Matematika: guru membuat/memeriksa whiteboard Canva untuk notasi, angka, tanda, diagram dan solusi resmi; validator deterministik digunakan bila sesuai; setiap langkah diberi alasan; metode alternatif yang valid diterima kecuali metode tertentu sedang dinilai secara eksplisit.

Mata pelajaran lain memakai struktur tiga dokumen dan gerbang mutu yang sama, bukan menyalin pedagogi Matematika. Representasi, bukti, pertanyaan, validator dan tema harus sesuai disiplin.

## 6. Gerbang produksi

| Gate | Bukti |
|---|---|
| G0 Source | Referensi dipin; cakupan, prasyarat dan pengecualian dikonfirmasi |
| G1 Academic | Raw materials, metode, contoh, kunci dan feedback direview |
| G2 Thematic/Learning Design | Tema, delivery, sesi, video, latihan dan HTML selaras dengan sumber akademik |
| G3 Production | Script, media dan HTML dibuat dari bahan yang disetujui |
| G4 Technical | Package, security, mobile/browser, progress/resume dan submit lulus tes |
| G5 Release | Persetujuan akademik dan teknis terikat pada versi output yang tepat |

CI hijau atau video berhasil dirender bukan bukti persetujuan akademik atau bukti hasil belajar siswa.

## 7. Perubahan sumber dan versioning

Setiap output mencatat kode bab, versi references, raw materials dan thematic concept, source commit, generator/template version, serta output version. Jika salah satu dokumen kerja berubah, petakan dependensi dan tandai output terdampak `NEEDS_REVALIDATION`. Jangan menimpa output approved/released tanpa riwayat versi.

## 8. Aturan pilot

Gunakan G07-M04 untuk membuktikan alur tiga dokumen: sinkronkan references, lengkapi raw materials, setujui thematic concept, lalu produksi satu vertical slice video-to-HTML dan validasi dengan Learning Player. Setelah pola terbukti, replikasi per bab. Jangan menyatakan seluruh katalog siap sebelum setiap bab dipin sumbernya dan diaudit.
