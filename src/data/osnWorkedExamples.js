// Original worked examples for MAT 01–20. They are separate from scored level questions.
export default [
  ['Bisa jadi nol?', 'Tulis angka 1 sampai 11. Bolehkah kita memilih tanda + atau − di depan setiap angka sehingga jumlahnya nol?', [
    'Mulai dari semua tanda positif. Jumlahnya 11 × 12 / 2 = 66.',
    'Jika angka k diberi tanda minus, jumlah turun 2k. Untuk mencapai nol, angka yang dipilih harus berjumlah 33.',
    'Pilih 6, 7, 9 dan 11. Jumlahnya 33, jadi tanda minus pada empat angka itu menghasilkan nol.',
  ], 'Paritas menentukan apa yang mustahil. Untuk membuktikan bahwa sesuatu mungkin, tunjukkan pilihannya.'],
  ['Pembagi yang juga kuadrat', 'Berapa pembagi positif 360 yang merupakan kuadrat sempurna?', [
    'Faktorkan 360 = 2³ × 3² × 5.',
    'Pangkat setiap prima dalam kuadrat harus genap. Untuk 2 dan 3 ada pilihan pangkat 0 atau 2. Untuk 5 hanya pangkat 0.',
    'Pilihan bebas memberi 2 × 2 × 1 = 4. Pembaginya 1, 4, 9 dan 36.',
  ], 'Tambahkan syarat pada pilihan pangkat sebelum menghitung.'],
  ['Sisa pangkat yang sangat besar', 'Berapa sisa pembagian 3²⁰²⁵ oleh 13?', [
    'Cari pangkat yang bersisa 1. Karena 3³ = 27, maka 3³ ≡ 1 (mod 13).',
    'Eksponen 2025 = 3 × 675, jadi 3²⁰²⁵ = (3³)⁶⁷⁵.',
    'Setiap faktor 3³ dapat diganti dengan 1 modulo 13. Sisanya 1.',
  ], 'Cari periode lewat pangkat kecil sebelum menghitung pangkat besar.'],
  ['Membalik dua digit', 'Jumlah dua digit suatu bilangan adalah 11. Setelah dibalik, nilainya berkurang 27. Berapa bilangan semula?', [
    'Misalkan digit puluhan a dan satuan b. Maka a + b = 11.',
    'Nilai semula 10a + b, nilai balik 10b + a. Selisihnya 9(a − b) = 27, jadi a − b = 3.',
    'Dari kedua persamaan, a = 7 dan b = 4. Cek: 74 − 47 = 27.',
  ], 'Tuliskan nilai tempatnya sebelum membentuk persamaan.'],
  ['Memfaktorkan pangkat empat', 'Tunjukkan bahwa 65 membagi 57⁴ − 8⁴.', [
    'Gunakan selisih dua kuadrat dua kali: 57⁴ − 8⁴ = (57 − 8)(57 + 8)(57² + 8²).',
    'Faktor 57 + 8 bernilai 65. Dua faktor lain bilangan bulat.',
    'Jadi seluruh hasil merupakan kelipatan 65.',
  ], 'Saat diminta membuktikan keterbagian, cari faktor yang diperlukan.'],
  ['Jumlah kubus dua akar', 'Akar persamaan x² − 7x + 10 = 0 adalah a dan b. Hitung a³ + b³ tanpa mencari masing-masing akar.', [
    'Dari Vieta, a + b = 7 dan ab = 10.',
    'Ekspansi (a + b)³ menghasilkan a³ + b³ + 3ab(a + b).',
    'Maka a³ + b³ = 343 − 210 = 133.',
  ], 'Ekspresi yang simetris dalam akar sering bisa ditulis dengan jumlah dan hasil kalinya.'],
  ['Sisa pembagian oleh kuadrat', 'Polinom P(x) memenuhi P(1) = 5 dan P(−1) = 1. Cari sisa P(x) ketika dibagi x² − 1.', [
    'Sisa berderajat kurang dari dua, jadi berbentuk ax + b.',
    'Karena x² − 1 bernilai nol pada ±1, sisanya memenuhi a + b = 5 dan −a + b = 1.',
    'Hasilnya a = 2 dan b = 3. Sisanya 2x + 3.',
  ], 'Evaluasi di akar pembagi untuk menghilangkan hasil bagi.'],
  ['Rekurensi yang bergeser', 'Diketahui a₁ = 4 dan aₙ₊₁ = 3aₙ − 4. Tentukan a₅.', [
    'Cari titik tetap: L = 3L − 4, sehingga L = 2.',
    'Ambil bₙ = aₙ − 2. Maka bₙ₊₁ = 3bₙ dan b₁ = 2.',
    'Maka a₅ = b₅ + 2 = 2 × 3⁴ + 2 = 164.',
  ], 'Mengukur selisih dari titik tetap bisa mengubah rekurensi menjadi barisan geometri.'],
  ['Maksimum dengan bobot berbeda', 'Untuk x, y ≥ 0 dan 2x + y = 18, berapa nilai terbesar xy?', [
    'Ambil u = 2x dan v = y. Maka u + v = 18 dan uv = 2xy.',
    'Karena (u − v)² ≥ 0, maka 4uv ≤ (u + v)² = 324.',
    'Jadi xy ≤ 81/2. Batas tercapai saat u = v = 9, yaitu x = 9/2 dan y = 9.',
  ], 'Setelah mendapat batas, cek bahwa kondisi kesamaan dapat terjadi.'],
  ['Pembagi sudut bertemu', 'Pada segitiga ABC dengan ∠A = 48°, garis bagi sudut di B dan C bertemu di I. Cari ∠BIC.', [
    'Pada segitiga BIC, sudut di B dan C masing-masing setengah sudut ABC dan ACB.',
    'Sudut B dan C pada segitiga ABC berjumlah 180° − 48° = 132°.',
    'Maka ∠BIC = 180° − 132°/2 = 114°.',
  ], 'Perhatikan sudut mana yang ditanyakan sebelum memakai jumlah sudut segitiga.'],
  ['Garis sejajar menyimpan skala', 'D dan E berada pada AB dan AC dengan DE sejajar BC. Jika AD = 6, DB = 4 dan BC = 15, cari panjang DE.', [
    'Sudut-sudut bersesuaian sama karena garis sejajar. Segitiga ADE dan ABC sebangun.',
    'Rasio sisi kecil dan besar adalah AD/AB = 6/10 = 3/5.',
    'Jadi DE = (3/5) × 15 = 9.',
  ], 'Buat pasangan sisi berdasarkan posisi sudut yang sama.'],
  ['Luas daerah yang tersisa', 'Sebuah garis sejajar alas memotong segitiga sehingga panjang sisi segitiga kecil adalah 2/3 dari sisi segitiga besar. Jika luas daerah di luar segitiga kecil 35, berapa luas awal?', [
    'Rasio luas kecil dan luas awal adalah (2/3)² = 4/9.',
    'Daerah luar merupakan 1 − 4/9 = 5/9 dari luas awal.',
    'Jika 5/9 dari luas awal adalah 35, luas awal adalah 63.',
  ], 'Rasio panjang berubah menjadi kuadratnya saat menghitung luas.'],
  ['Panjang tali busur dari titik luar', 'Dari P di luar lingkaran, garis secan memotong A lalu B, dengan PA = 4. Garis singgung PT panjangnya 10. Cari AB.', [
    'Kuasa titik memberi PA × PB = PT².',
    'Masukkan panjangnya: 4 × PB = 100, sehingga PB = 25.',
    'P, A dan B berurutan. Jadi AB = PB − PA = 21.',
  ], 'Gunakan jarak dari titik luar untuk kedua faktor.'],
  ['Titik yang berjarak sama', 'Titik (t, 0) berjarak sama dari A(1, 2) dan B(5, 4). Cari t.', [
    'Samakan kuadrat jarak: (t − 1)² + 4 = (t − 5)² + 16.',
    'Ekspansi memberi t² − 2t + 5 = t² − 10t + 41.',
    'Suku kuadrat habis. Maka 8t = 36 dan t = 9/2.',
  ], 'Bandingkan kuadrat jarak agar tidak perlu menghitung akar.'],
  ['Tiga kelompok kelipatan', 'Berapa bilangan dari 1 sampai 30 yang habis dibagi 2, 3, atau 5?', [
    'Jumlahkan ukuran tiga kelompok: 15 + 10 + 6.',
    'Kurangi irisan pasangan. Kelipatan 6, 10 dan 15 masing-masing berjumlah 5, 3 dan 2.',
    'Tambahkan kembali kelipatan 30 yang terkurangi berlebih. Hasilnya 31 − 10 + 1 = 22.',
  ], 'Pakai KPK untuk menghitung irisan kelompok kelipatan.'],
  ['Kelompok dengan syarat minimal', 'Pilih 3 siswa dari 5 anggota tim A dan 4 anggota tim B. Ada berapa cara jika minimal satu siswa dari B?', [
    'Pemilihan tidak memperhatikan urutan. Tanpa syarat, ada C(9,3) = 84 kelompok.',
    'Komplemennya adalah semua siswa terpilih berasal dari A, sebanyak C(5,3) = 10.',
    'Kurangi komplemen, sehingga ada 84 − 10 = 74 kelompok.',
  ], 'Coba komplemen jika kasus yang dilarang lebih mudah dihitung.'],
  ['Dua dadu dengan hasil bersyarat', 'Dua dadu adil dilempar. Diketahui jumlahnya 8. Berapa peluang hasil dadu pertama lebih besar dari dadu kedua?', [
    'Dengan syarat jumlah 8, hasil berurutan yang mungkin adalah (2,6), (3,5), (4,4), (5,3), dan (6,2).',
    'Kelima pasangan sama peluangnya. Dua pasangan terakhir memenuhi syarat yang diminta.',
    'Peluang bersyaratnya 2/5.',
  ], 'Saat diberi syarat, ubah ruang sampel dan penyebut peluang.'],
  ['Dua bilangan dengan selisih kelipatan 6', 'Mengapa dari 7 bilangan bulat selalu dapat dipilih dua yang selisihnya habis dibagi 6?', [
    'Setiap bilangan masuk salah satu dari enam kelas sisa modulo 6.',
    'Karena ada 7 bilangan dan 6 kelas, dua bilangan pasti punya sisa yang sama.',
    'Selisih dua bilangan dengan sisa sama habis dibagi 6.',
  ], 'Rancang kelompok berdasarkan sifat yang ingin dibuktikan.'],
  ['Ubah persamaan menjadi faktor', 'Cari semua pasangan bilangan bulat positif (x, y) dengan x ≤ y dan xy + x + y = 35.', [
    'Tambahkan 1 pada kedua ruas: (x + 1)(y + 1) = 36.',
    'Karena x ≤ y dan keduanya positif, cari faktor pertama dari 2 sampai √36 = 6.',
    'Faktor pertama 2, 3, 4, 6 memberi pasangan (1,17), (2,11), (3,8), dan (5,5).',
  ], 'Pilih transformasi yang mengubah pencarian menjadi daftar pembagi berhingga.'],
  ['Bedakan salah konsep dan salah hitung', 'Pada simulasi, kamu menghitung 4 + 3 dari total 8 percobaan untuk kejadian A atau B. Keduanya terjadi bersama dalam 2 percobaan. Perbaiki hasilnya.', [
    'Periksa keputusan pertama: 4 + 3 menghitung 2 percobaan yang sama dua kali.',
    'Pakai inklusi–eksklusi, sehingga banyak percobaan = 4 + 3 − 2 = 5.',
    'Untuk percobaan sama peluang, peluang A atau B adalah 5/8. Catat penyebabnya: irisan belum dikurangi.',
  ], 'Jurnal yang berguna mencatat langkah pertama yang keliru dan cara mengeceknya.'],
];
