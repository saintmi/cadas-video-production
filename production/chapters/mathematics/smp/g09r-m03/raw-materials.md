# RAW MATERIALS — G09R-M03
**Judul:** Relasi, fungsi, pola, barisan dan deret. **Status:** CONTENT DRAFT untuk review akademik; belum approved/released. **Alokasi:** 2 siklus, 6 online + 2 manual.

## Tujuan dan batas
Menganalisis domain/range dan representasi fungsi linear/nonlinear; menggeneralisasi pola; menentukan suku barisan dan jumlah deret berhingga sederhana. Prasyarat: koordinat, aljabar dan pola. Fokus deret aritmetika/struktur pola yang ditentukan mapping; tidak mencakup kalkulus atau deret tak hingga.

## Konsep inti
Fungsi memasangkan tiap input dengan tepat satu output. Fungsi dapat direpresentasikan dengan diagram, tabel, pasangan berurutan dan grafik. Fungsi linear y=mx+c memiliki laju perubahan tetap; non-linear tidak. Barisan adalah urutan suku; pola aritmetika memiliki beda tetap d dan U_n=a+(n−1)d. Deret adalah jumlah suku; jumlah n suku aritmetika S_n=n/2(a+U_n). Selalu tetapkan indeks suku pertama.

## Cara Cepat CADAS — tabel beda, rumus suku, lalu jumlah
Tulis beberapa suku → hitung beda → tentukan rumus U_n → uji n=1 dan n=2 → gunakan S_n hanya saat diminta jumlah. Batas: beda tetap hanya untuk barisan aritmetika; rumus tidak boleh digunakan pada pola lain tanpa pembuktian. Status CANDIDATE_REQUIRES_ACADEMIC_VALIDATION.

## Contoh
Barisan 3,7,11,15: a=3,d=4; U_n=4n−1; U_10=39. S_10=10/2(3+39)=210.

## Bank soal kandidat
| ID | Soal | Kunci | Validator |
|---|---|---|---|
| Q001 | Domain {(1,2),(2,4),(3,6)} | {1,2,3} | Input |
| Q002 | Range pasangan Q001 | {2,4,6} | Output |
| Q003 | {(1,2),(1,3)} fungsi? | Tidak | Satu input dua output |
| Q004 | y=3x+2; x=4 | 14 | Substitusi |
| Q005 | Gradien dari (1,3),(3,7) | 2 | Δy/Δx |
| Q006 | y=x² linear? | Tidak | Grafik non-linear |
| Q007 | Barisan 5,8,11; beda | 3 | Selisih |
| Q008 | Barisan 5,8,11; suku ke-10 | 32 | 5+9×3 |
| Q009 | U_n untuk 2,5,8,... | 3n−1 | Uji n=1,2 |
| Q010 | Barisan 3,7,11,...; U_10 | 39 | 3+9×4 |
| Q011 | Suku pertama 4, beda 2; U_8 | 18 | 4+7×2 |
| Q012 | Jumlah 5 suku pertama 2,4,6,8,10 | 30 | Jumlah |
| Q013 | S_10 barisan a=3,d=4 | 210 | n/2(2a+9d) |
| Q014 | Deret 1+2+...+10 | 55 | n(n+1)/2 |
| Q015 | Jika d=0, barisan | Konstan | Semua suku sama |
| Q016 | Beda 4, suku pertama 6; U_5 | 22 | 6+4×4 |
| Q017 | Apakah deret 2,4,6,8 sama dengan barisan? | Tidak | Deret adalah jumlah suku |
| Q018 | Jika domain {0,1,2}, y=2x+1; range | {1,3,5} | Evaluasi |
| Q019 | S_4 untuk 3,6,9,12 | 30 | Jumlah |
| Q020 | Mengapa indeks n harus jelas? | Menentukan suku yang dihitung | Definisi U_n |

## Miskonsepsi
| Error | Hint | Feedback |
|---|---|---|
| Barisan dan deret tertukar | Apakah urutan atau jumlah? | Barisan urutan, deret penjumlahan |
| Rumus aritmetika untuk beda tidak tetap | Hitung beberapa beda | Rumus hanya saat beda tetap |
| U_n salah indeks | Uji n=1 | Rumus harus menghasilkan suku pertama |
| S_n dianggap suku ke-n | Bedakan simbol | S_n adalah jumlah n suku |
| Domain/range tertukar | Input lalu output | Domain input; range output |

## Peta sesi
| Sesi | Fokus | Bukti |
|---|---|---|
| M03-C1-O1 | Explain fungsi, domain/range dan representasi | Tabel/grafik |
| M03-C1-O2 | Pola dan generalisasi suku | Rumus U_n |
| M03-C1-O3 | Barisan dan deret aritmetika berhingga | U_n/S_n |
| M03-C1-MANUAL | Klinik pola dan fungsi | Observasi |
| M03-C2-O1 | Explain laju perubahan dan fungsi linear/nonlinear | Grafik |
| M03-C2-O2 | Suku ke-n dan jumlah suku | Perhitungan |
| M03-C2-O3 | Transfer dan konteks | Model |
| M03-C2-MANUAL | Klinik transisi | Lembar kerja |

## QA
Periksa beda tetap, indeks, rumus U_n/S_n, domain/range dan representasi fungsi.
