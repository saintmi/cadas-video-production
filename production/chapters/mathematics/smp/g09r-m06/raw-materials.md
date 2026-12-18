# RAW MATERIALS — G09R-M06
**Judul:** Transformasi geometri. **Status:** CONTENT DRAFT untuk review akademik; belum approved/released. **Alokasi:** 1 siklus, 3 online + 1 manual.

## Tujuan dan batas
Menerapkan refleksi, translasi, rotasi dan dilatasi pada titik/garis/bangun di bidang koordinat serta menafsirkan faktor skala. Prasyarat: koordinat Kartesius, aturan transformasi dan kesebangunan. Tidak mencakup matriks transformasi.

## Konsep inti
Translasi menambah vektor pada setiap titik; refleksi mencerminkan terhadap garis/sumbu; rotasi memutar terhadap pusat dengan sudut/arah; dilatasi mengalikan jarak dari pusat dengan faktor skala. Pusat transformasi harus dinyatakan. Transformasi isometri (translasi, refleksi, rotasi) mempertahankan jarak/ukuran; dilatasi mengubah ukuran kecuali k=1. Urutan transformasi dapat memengaruhi hasil.

## Cara Cepat CADAS — tulis aturan koordinat sebelum menggambar
Tentukan pusat/garis acuan → tulis aturan (x,y) → terapkan ke setiap titik → plot hasil → periksa bentuk/ukuran. Batas: rotasi harus menyebut arah dan sudut; dilatasi harus menyebut pusat dan faktor. Status CANDIDATE_REQUIRES_ACADEMIC_VALIDATION.

## Contoh
Refleksi sumbu-x (2,−3)→(2,3). Translasi (2,−3) oleh (−1,4)→(1,1). Rotasi 90° berlawanan jarum jam pusat O: (x,y)→(−y,x). Dilatasi pusat O k=2: (3,−1)→(6,−2).

## Bank soal kandidat
| ID | Soal | Kunci | Validator |
|---|---|---|---|
| Q001 | Refleksi (3,−2) sumbu-x | (3,2) | (x,−y) |
| Q002 | Refleksi (3,−2) sumbu-y | (−3,−2) | (−x,y) |
| Q003 | Refleksi (−4,5) garis y=x | (5,−4) | Tukar koordinat |
| Q004 | Translasi (2,1) oleh (3,−4) | (5,−3) | Tambah vektor |
| Q005 | Translasi (−1,3) oleh (−2,5) | (−3,8) | Tambah vektor |
| Q006 | Rotasi 180° (4,−1) pusat O | (−4,1) | (−x,−y) |
| Q007 | Rotasi 90° CCW (2,3) pusat O | (−3,2) | (−y,x) |
| Q008 | Rotasi 90° CW (2,3) pusat O | (3,−2) | (y,−x) |
| Q009 | Dilatasi k=2 pada (−2,3) pusat O | (−4,6) | Kali 2 |
| Q010 | Dilatasi k=1/2 pada (6,−4) pusat O | (3,−2) | Kali 1/2 |
| Q011 | Panjang 5 dilatasi k=3 | 15 | 5×3 |
| Q012 | Luas berubah jika k=2 | 4 kali | k² |
| Q013 | Apakah translasi mengubah panjang sisi? | Tidak | Isometri |
| Q014 | Apakah refleksi mengubah orientasi? | Ya, membalik orientasi | Pencerminan |
| Q015 | Apakah rotasi 90° mengubah ukuran? | Tidak | Isometri |
| Q016 | Dilatasi k=−1 pusat O setara dengan apa? | Rotasi 180° pusat O | (−x,−y) |
| Q017 | Translasi vektor (a,b) pada (x,y) | (x+a,y+b) | Aturan |
| Q018 | Refleksi sumbu-y pada x=−5,y=2 | (5,2) | Ubah tanda x |
| Q019 | Jika k=3, luas bangun ×? | 9 | k² |
| Q020 | Mengapa pusat rotasi/dilatasi harus diketahui? | Menentukan hasil transformasi | Pusat adalah acuan |

## Miskonsepsi
| Error | Hint | Feedback |
|---|---|---|
| Refleksi sumbu-x mengubah x | Ingat sumbu cermin | y berubah tanda |
| Rotasi tanpa arah | Tentukan CW/CCW | Arah mengubah aturan |
| Dilatasi dianggap translasi | Ukur dari pusat | Dilatasi mengubah jarak dari pusat |
| Pusat transformasi tidak disebut | Tandai pusat | Hasil bergantung pusat |
| Luas dikali k | Ada dua dimensi | Luas dikali k² |

## Peta sesi
| Sesi | Fokus | Bukti |
|---|---|---|
| M06-C1-O1 | Explain refleksi dan translasi | Aturan koordinat |
| M06-C1-O2 | Rotasi dan pusat transformasi | Plot |
| M06-C1-O3 | Dilatasi dan faktor skala | Koordinat/ukuran |
| M06-C1-MANUAL | Klinik transformasi bangun | Observasi |

## QA
Periksa pusat, arah rotasi, tanda koordinat, faktor skala dan invariants. Semua item/metode kandidat sampai review.
