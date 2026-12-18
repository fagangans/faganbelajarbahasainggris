// Examples are independent of the graded bank. Explanations are in Indonesian.
const examples = {
 R01:['A town replaced paper tickets with cards. Boarding now takes half as long. What changed?', 'Pisahkan tindakan dari akibatnya. Tindakan berupa penggantian tiket. Akibatnya terlihat pada waktu naik.', 'Cards reduced the time needed for boarding.'],
 R02:['A researcher claims that lamps increase reading time. Which observation supports her claim?', 'Cari ukuran durasi, lalu bandingkan kelompok sejenis pada kondisi berbeda. Jumlah buku saja tidak cukup.', 'With lamps, the same readers averaged 24 minutes instead of 16.'],
 R03:['Only three of ten wells were tested. All three were clean. What can we conclude?', 'Batasi simpulan pada tiga sumur yang diuji. Kondisi tujuh sumur lain masih belum diketahui.', 'The three tested wells were clean.'],
 R04:['The lake was once vast, but today it is tiny. What does “vast” mean?', 'Tandai “but” sebagai petunjuk kontras. Cari lawan dari “tiny” yang tetap menerangkan ukuran danau.', 'Very large.'],
 R05:['A few plants survive intense heat. For example, some grasses regrow after fires. Why mention grasses?', 'Garisbawahi klaim umum. Hubungkan “for example” dengan bentuk dukungan yang menyusul.', 'They illustrate how plants can survive heat.'],
 R06:['A: The library should lend tools. B: Tool loans would help, provided borrowers receive training. How are the views related?', 'Cari gagasan yang disetujui bersama. Periksa syarat setelah “provided”.', 'Both support lending tools. B adds a training requirement.'],
 R07:['Notes: Rainfall in April, 40 mm. Rainfall in May, 60 mm. Compare the months.', 'Tujuannya perbandingan. Kurangi 60 dengan 40 dan sebutkan kedua bulan serta satuan.', 'May received 20 mm more rain than April.'],
 R08:['The path was longer. ____, the hikers arrived early. Choose “However” or “Therefore”.','Perkirakan akibat wajar dari jalur lebih panjang. Kedatangan lebih awal berlawanan dengan dugaan itu.', 'However, the hikers arrived early.'],
 R09:['The gate opened, people rushed in. Repair the sentence.', 'Kedua bagian memiliki subjek dan verba. Koma saja tidak cukup. Tambahkan penghubung atau gunakan titik.', 'The gate opened, and people rushed in.'],
 R10:['The list of prizes ____ long. Is or are?', 'Abaikan keterangan “of prizes” untuk menemukan kepala subjek. “List” tunggal, jadi gunakan “is”.', 'The list of prizes is long.'],
 M01:['If 2(x + 3) = 18, find x.', 'Bagi kedua ruas dengan 2 sehingga x + 3 = 9. Kurangi 3 dan cek dengan substitusi.', 'x = 6. Check: 2(6 + 3) = 18.'],
 M02:['Find the slope between (2, 7) and (5, 1).','Hitung perubahan y dan x dengan urutan titik yang sama. Bagi selisih vertikal dengan horizontal.', '(1 − 7)/(5 − 2) = −2.'],
 M03:['A car park charges C(t) = 6 + 2t. What is the hourly rate?', 'Bandingkan biaya pada jam ke-0 dan ke-1. Selisihnya adalah tarif per jam.', 'C(1) − C(0) = 8 − 6 = 2.'],
 M04:['Given a + b = 11 and a − b = 3, find b.', 'Kurangi persamaan kedua dari yang pertama sehingga a hilang. Dua kali b sama dengan 8.', '2b = 8, so b = 4.'],
 M05:['Solve 7 − 3x < 1.', 'Kurangi 7 dari dua ruas. Saat membagi dengan −3, balik arah tanda.', '−3x < −6, so x > 2.'],
 M06:['Simplify (2x³)².', 'Pangkat luar berlaku untuk 2 dan x³. Kuadratkan 2 dan kalikan eksponen x.', '4x⁶'],
 M07:['Solve |x + 1| = 4.', 'Nilai di dalam tanda mutlak bisa 4 atau −4. Kurangi masing-masing dengan 1.', 'x = 3 or x = −5.'],
 M08:['Where is the minimum of (x + 3)² + 1?', 'Kuadrat paling kecil bernilai 0. Cari x yang membuat x + 3 = 0, lalu hitung y.', 'The minimum occurs at (−3, 1).'],
 M09:['Convert 72 km/h to m/s.', 'Ubah 72 km menjadi 72.000 meter dan satu jam menjadi 3.600 detik. Bagi jarak dengan waktu.', '72,000/3,600 = 20 m/s.'],
 M10:['A price rose 25% to $50. Find the original price.', 'Harga akhir adalah 1,25 kali harga semula. Bagi 50 dengan faktor tersebut.', '$50/1.25 = $40.'],
 M11:['Find the median of 9, 4, 2, 3.', 'Urutkan menjadi 2, 3, 4, 9. Banyak data genap, jadi ambil rerata dua nilai tengah.', '(3 + 4)/2 = 3.5.'],
 M12:['A line predicts 13 sales. Actual sales were 11. Find the residual.', 'Residu adalah pengamatan dikurangi prediksi. Nilai negatif berarti model menaksir terlalu tinggi.', '11 − 13 = −2.'],
 M13:['Of 15 runners, 6 are teens. Two teens won medals. Given a teen, what is the probability of a medal?', 'Batasi ruang sampel pada enam remaja. Dua dari enam mendapat medali.', '2/6 = 1/3.'],
 M14:['A poll reports 62% ± 4 percentage points. Find the interval.', 'Kurangi dan tambahkan empat poin persentase pada 62. Jangan mengalikan angka 62 dengan 4%.', '58% to 66%.'],
 M15:['Students chose whether to attend tutoring. Attendees scored higher. Does this prove causation?', 'Periksa apakah siswa dibagi acak. Pilihan sendiri dapat berkaitan dengan motivasi awal.', 'No. Motivation could explain the difference.'],
 M16:['Find the volume of a cylinder with radius 3 and height 5.', 'Kalikan luas lingkaran alas dengan tinggi. Kuadratkan jari-jari terlebih dahulu.', 'π × 3² × 5 = 45π cubic units.'],
 M17:['A triangle has angles 35° and 65°. Find the third angle.', 'Jumlah sudut dalam segitiga adalah 180°. Kurangi jumlah dua sudut yang diketahui.', '180° − 100° = 80°.'],
 M18:['The opposite side is 5 and the adjacent side is 12. Find tan A.', 'Tangen membandingkan sisi depan dengan sisi samping terhadap sudut A. Sisi miring tidak diperlukan.', 'tan A = 5/12.'],
 M19:['A 60° arc belongs to a circle of radius 9. Find its length.', 'Panjang busur adalah bagian dari keliling. Ambil 60/360 dari 2πr.', '18π/6 = 3π.'],
 IL1:['Did you say fifteen? No, fifty seats.', 'Catat koreksi terakhir. Bedakan akhiran bunyi “teen” dan “ty”.', '50'],
 IL2:['Walk past the shop. The lab is on your right. Where is the lab?', 'Ikuti arah berjalan. Toko adalah patokan yang dilewati sebelum tujuan.', 'On the right, past the shop.'],
 IL3:['Sam: Shall I draw the chart? Lee: I can do that. Sam: Fine, I will write the summary. Who draws the chart?', 'Pisahkan usulan dari keputusan akhir. Sam menyetujui tawaran Lee.', 'Lee'],
 IL4:['The larvae feed on algae before they develop wings. Complete: Their diet consists of ____.', 'Cari padanan “diet” pada “feed on”. Salin kata benda setelahnya.', 'algae'],
 IW1:['Entries rose from 60 to 75 while loans stayed at 40. Summarise the trend.', 'Bandingkan perubahan kedua ukuran. Kenaikan 15 dari 60 setara 25%. Jangan menambah penyebab.', 'Entries rose by a quarter, while loans remained stable.'],
 IW2:['Should cities build more cycle paths? Give one reason.', 'Nyatakan posisi, jelaskan mekanisme dan berikan satu contoh spesifik.', 'I support protected cycle paths because they separate riders from cars. A safe route to school could help pupils cycle independently.'],
}
export function workedExample(session){
 const {mode,week,topics}=session
 if(mode==='speaking' && week>1)return ['Describe a time you learned from a mistake.', 'Urutkan kejadian, akibat dan perbaikan. Untuk diskusi lanjut, jelaskan kapan strategi itu membantu orang lain.', 'I once confused two bus routes. After arriving late, I started checking the final stop before boarding.']
 if(mode==='reading' && week>1)return ['The writer suggests testing a new route. Statement: The route is already open. True, False or Not Given?', 'Usulan pengujian tidak menyebut status pembukaan. Cari bukti yang menyangkal atau mendukung pernyataan.', 'Not Given.']
 return examples[topics[0]]
}
