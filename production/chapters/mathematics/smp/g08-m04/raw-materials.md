# RAW MATERIALS — G08-M04
**Judul:** SPLDV. **Status:** CONTENT DRAFT untuk review akademik; belum approved/released. **Alokasi:** 2 siklus, 6 online + 2 manual.

## Tujuan dan batas
Membentuk model dua variabel dari konteks, menyelesaikan SPLDV dengan grafik/substitusi/eliminasi, dan menafsirkan pasangan solusi. Prasyarat: PLSV, koordinat Kartesius dan operasi aljabar. Tidak mencakup sistem tiga variabel atau matriks.

## Konsep inti
SPLDV terdiri dari dua persamaan linear dengan dua variabel. Solusi adalah pasangan (x,y) yang memenuhi kedua persamaan sekaligus. Secara grafik, solusi tunggal adalah titik potong dua garis; garis sejajar berbeda tidak punya solusi; garis berimpit memiliki tak hingga solusi. Substitusi mengganti satu variabel dari persamaan lain. Eliminasi menjumlah/mengurangkan persamaan untuk menghilangkan satu variabel; koefisien harus disetarakan dahulu. Solusi harus dicek pada kedua persamaan dan ditafsirkan dalam konteks.

## Cara Cepat CADAS — pilih eliminasi atau substitusi berdasarkan koefisien
Jika koefisien salah satu variabel mudah dibuat sama/berlawanan, gunakan eliminasi. Jika satu persamaan mudah diubah menjadi x=... atau y=..., gunakan substitusi. Grafik berguna untuk visualisasi/cek, bukan selalu paling presisi untuk nilai eksak. Batas: operasi pada persamaan harus menjaga kesetaraan; jangan hanya mengubah satu suku. Status CANDIDATE_REQUIRES_ACADEMIC_VALIDATION.

## Contoh
x+y=7 dan x−y=1. Jumlahkan: 2x=8, x=4; y=3. Cek: 4+3=7 dan 4−3=1.
3x+2y=16 dan x+y=6. Kalikan persamaan kedua dengan 2: 2x+2y=12; kurangkan dari persamaan pertama: x=4; y=2.

## Bank soal kandidat
| ID | Soal | Kunci | Validator |
|---|---|---|---|
| Q001 | x+y=7, x−y=1 | (4,3) | Substitusi kedua persamaan |
| Q002 | 2x+y=11, x+y=7 | (4,3) | Kurangi persamaan |
| Q003 | 3x+2y=16, x+y=6 | (4,2) | Eliminasi y |
| Q004 | x+2y=8, x=2 | (2,3) | Substitusi |
| Q005 | 2x+y=9, y=3 | (3,3) | Substitusi |
| Q006 | 2x+2y=10, x+y=5 | Tak hingga solusi | Persamaan sama |
| Q007 | x+y=4, x+y=7 | Tidak ada solusi | Garis sejajar |
| Q008 | x=3, y=2; nilai x+y | 5 | Pasangan solusi |
| Q009 | 2x+y=10 dan x=4; y | 2 | Substitusi |
| Q010 | x+y=12, x−y=4 | (8,4) | Jumlah/selisih |
| Q011 | 2x+3y=13, x+y=5 | (2,3) | Eliminasi |
| Q012 | 3x+y=14, x+y=6 | (4,2) | Kurangi persamaan |
| Q013 | Tiket dewasa x dan anak y: x+y=10; x=6. y? | 4 | Substitusi konteks |
| Q014 | 2 buku + 1 pensil Rp11.000; 1 buku + 1 pensil Rp7.000. Harga buku? | Rp4.000 | Selisih persamaan |
| Q015 | Apakah (2,3) memenuhi x+y=5 dan 2x+y=7? | Ya | Cek dua ruas |
| Q016 | Apakah (1,2) memenuhi x+y=5? | Tidak | 1+2≠5 |
| Q017 | Grafik dua garis berpotongan di (3,−1); solusi SPLDV | (3,−1) | Titik potong |
| Q018 | Dua garis sejajar berbeda; jumlah solusi | 0 | Tidak berpotongan |
| Q019 | Dua garis berimpit; jumlah solusi | Tak hingga | Semua titik sama |
| Q020 | Mengapa solusi harus dicek ke kedua persamaan? | Karena harus memenuhi keduanya | Definisi solusi SPLDV |

## Miskonsepsi
| Error | Hint | Feedback |
|---|---|---|
| Solusi hanya memenuhi satu persamaan | Uji pada keduanya | Pasangan solusi harus benar di dua persamaan |
| Mengeliminasi tanpa menyetarakan koefisien | Samakan koefisien dahulu | Operasi harus menghapus variabel secara sah |
| Mengalikan hanya satu suku | Kalikan seluruh ruas | Kesetaraan dijaga pada semua suku |
| Salah membaca titik grafik | Periksa urutan x lalu y | Koordinat ditulis (x,y) |
| Tidak menafsirkan satuan | Kembalikan ke konteks | Solusi harus bermakna di masalah |

## Peta sesi
| Sesi | Fokus | Bukti |
|---|---|---|
| M04-C1-O1 | Explain model dua variabel dan grafik | Model/pasangan |
| M04-C1-O2 | Substitusi | Langkah/cek |
| M04-C1-O3 | Eliminasi dan pemilihan metode | Solusi eksak |
| M04-C1-MANUAL | Klinik model dan eliminasi | Observasi |
| M04-C2-O1 | Explain titik potong dan kasus solusi | Grafik |
| M04-C2-O2 | Masalah kontekstual SPLDV | Model/solusi |
| M04-C2-O3 | Transfer dan verifikasi | Interpretasi |
| M04-C2-MANUAL | Klinik diagnosis SPLDV | Lembar kerja |

## QA
Periksa semua pasangan pada kedua persamaan, operasi eliminasi, titik grafik dan satuan konteks. Metode kandidat sampai review.
