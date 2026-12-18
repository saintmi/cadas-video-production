# RAW MATERIALS — G08-M02
**Judul:** Aljabar dan ekuivalensi. **Status:** CONTENT DRAFT untuk review akademik; belum approved/released. **Alokasi:** 1 siklus, 3 online + 1 manual.

## Tujuan dan batas
Melakukan operasi bentuk aljabar, distributif, penyederhanaan ekspresi, substitusi dan pemodelan. Prasyarat: variabel, suku sejenis dan operasi tanda. Tidak mencakup penyelesaian SPLDV atau faktorisasi polinomial tingkat lanjut.

## Konsep inti
Ekspresi ekuivalen memiliki nilai sama untuk semua nilai variabel dalam domain yang ditetapkan. Suku sejenis digabung melalui koefisien; distributif mengalikan setiap suku; tanda negatif di luar kurung berlaku untuk semua suku. Substitusi harus mempertahankan tanda dan struktur operasi. Model aljabar menerjemahkan hubungan konteks ke ekspresi.

## Cara Cepat CADAS — strukturkan sebelum sederhanakan
Tandai kurung → terapkan distributif → kelompokkan suku sejenis → substitusi untuk mengecek ekuivalensi pada nilai uji. Batas: satu nilai uji tidak membuktikan ekuivalensi untuk semua nilai; bukti utama berasal dari sifat operasi. Status CANDIDATE_REQUIRES_ACADEMIC_VALIDATION.

## Contoh
3x+2x−4=5x−4. 2(3a−4)=6a−8. −2(x−5)=−2x+10. Jika x=−2, x²+3x=4−6=−2.

## Bank soal kandidat
| ID | Soal | Kunci | Validator |
|---|---|---|---|
| Q001 | 3x+2x−4x | x | 3+2−4 |
| Q002 | 5a−2a+7 | 3a+7 | Gabung a |
| Q003 | 2(3x−4) | 6x−8 | Distributif |
| Q004 | −3(2y+1) | −6y−3 | Tanda ke semua suku |
| Q005 | 5x−2(x−3) | 3x+6 | Buka kurung |
| Q006 | 4(a+2)−3a | a+8 | Distributif |
| Q007 | 2x+3y−x+5y | x+8y | Variabel terpisah |
| Q008 | (x+2)+(3x−5) | 4x−3 | Gabung suku |
| Q009 | (4m−3)−(m+2) | 3m−5 | Kurangi semua suku |
| Q010 | Nilai 2x²−3x saat x=−2 | 14 | 8+6 |
| Q011 | Nilai 3(a−2) saat a=5 | 9 | 3×3 |
| Q012 | Luas persegi panjang sisi x+2 dan 3 | 3x+6 | p×l |
| Q013 | Keliling persegi sisi a+1 | 4a+4 | 4×sisi |
| Q014 | 2(2x+1)+3x | 7x+2 | Distributif |
| Q015 | 7p−(2p−4) | 5p+4 | Tanda minus |
| Q016 | Apakah 2(x+3)=2x+3 ekuivalen? | Tidak | Distributif seharusnya +6 |
| Q017 | Apakah 3(x+2)=3x+6 ekuivalen? | Ya | Distributif |
| Q018 | Nilai x²−4 saat x=3 | 5 | 9−4 |
| Q019 | Model "5 lebih dari dua kali n" | 2n+5 | Bahasa ke ekspresi |
| Q020 | Model biaya Rp10.000 tetap + Rp3.000 per tiket t | 10.000+3.000t | Tetap + variabel |

## Miskonsepsi
| Error | Hint | Feedback |
|---|---|---|
| Distributif hanya ke suku pertama | Lingkari semua suku kurung | Faktor luar mengalikan semuanya |
| Minus kurung tidak mengubah tanda | Tulis −1(…) | Semua tanda dalam kurung berubah |
| Suku tak sejenis digabung | Pisahkan variabel | x dan y tidak sejenis |
| Substitusi negatif tanpa kurung | Ganti dengan (−2) | Pangkat berlaku pada seluruh nilai |
| Menganggap satu nilai uji bukti penuh | Gunakan sifat aljabar | Uji nilai hanya pemeriksaan awal |

## Peta sesi
| Sesi | Fokus | Bukti |
|---|---|---|
| M02-C1-O1 | Explain struktur suku dan distributif | Ekspansi |
| M02-C1-O2 | Ekuivalensi, substitusi dan model konteks | Penyederhanaan |
| M02-C1-O3 | Soal transfer dan verifikasi | Alasan/cek |
| M02-C1-MANUAL | Klinik tanda dan pemodelan | Observasi |

## QA
Periksa tanda minus, substitusi negatif, ekspresi ekuivalen dan model konteks. Semua item/metode kandidat sampai review.
