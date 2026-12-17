import warmups from './osnTopics';

import ranksA from './osnRanksA.json';
import ranksB from './osnRanksB.json';

const ranks = { ...ranksA, ...ranksB };
export const difficultyLabels = ['Fondasi', 'Aplikasi', 'Penalaran', 'Strategi olimpiade', 'Tantangan'];

export const fields = [
  { id: 'bilangan', title: 'Teori bilangan', symbol: '≡', modules: 'MAT 01–04' },
  { id: 'aljabar', title: 'Aljabar', symbol: 'x²', modules: 'MAT 05–09' },
  { id: 'geometri', title: 'Geometri', symbol: '△', modules: 'MAT 10–14' },
  { id: 'kombinatorika', title: 'Kombinatorika', symbol: '∑', modules: 'MAT 15–18' },
];

const warmupFields = [...Array(4).fill('bilangan'), ...Array(5).fill('aljabar'),
  ...Array(5).fill('geometri'), ...Array(4).fill('kombinatorika'), 'campuran', 'campuran'];

const bankFiles = import.meta.glob('./osnBank/*.js', { eager: true, import: 'default' });
const expandedBank = Object.entries(bankFiles).flatMap(([file, rows]) => {
  const field = file.split('/').at(-1).replace('.js', '');
  return rows.map(([module, title, prompt, hint1, hint2, answer, solution], index) => ({
    id: `bank-${field}-${index + 1}`, field, unit: module,
    title, prompt, hints: [hint1, hint2], answer, solution,
    origin: 'Soal orisinal untuk GrammarQuest',
  }));
});

export const exercises = [
  ...warmups.map(([title, prompt, hint1, hint2, answer, solution], index) => ({
    id: String(index), title, prompt, hints: [hint1, hint2], answer, solution,
    field: warmupFields[index], module: index + 1, unit: index + 1,
  })),
  ...[
    ['bilangan', 'Kelipatan dan kuadrat', 'Berapa banyak bilangan positif n ≤ 500 yang merupakan kelipatan 18 sekaligus kuadrat sempurna?', 'Jika n = k², periksa pangkat faktor prima 18.', 'k harus kelipatan 6. Batasnya k² ≤ 500.', 3, 'k ≤ 22 dan k kelipatan 6, yaitu 6, 12, dan 18.'],
    ['bilangan', 'Periode gabungan', 'Berapa sisa pembagian 3¹⁰⁰ + 4¹⁰⁰ oleh 7?', 'Cari hubungan antara 3 dan 4 modulo 7.', '4 ≡ −3, dan 3⁶ ≡ 1. Kurangi eksponen 100 modulo 6.', 1, 'Kedua pangkatnya sama modulo 7. 100 ≡ 4 (mod 6) dan 3⁴ ≡ 4. Jumlah sisanya 8 ≡ 1.'],
    ['aljabar', 'Pangkat akar', 'Jika a dan b adalah akar x² − 4x + 1 = 0, berapa a⁴ + b⁴?', 'Cari a² + b² terlebih dahulu.', 'a² + b² = 14 dan a²b² = 1.', 194, 'a⁴ + b⁴ = (a² + b²)² − 2a²b² = 196 − 2.'],
    ['aljabar', 'Maksimum ekspresi', 'Jika x ≥ 0, y ≥ 0 dan x + 2y = 16, berapa maksimum xy?', 'Buat dua faktor dengan jumlah tetap.', 'Ambil u = x dan v = 2y. Maksimum uv terjadi saat u = v.', 32, 'x = 8 dan 2y = 8 memberi y = 4. Jadi maksimum xy = 32.'],
    ['geometri', 'Skala luas', 'Segitiga ABC berluas 96. D dan E masing-masing di AB dan AC dengan AD/AB = AE/AC = 3/4. Berapa luas trapesium DBCE?', 'Segitiga kecil dan besar sebangun.', 'Luas kecil mengikuti kuadrat rasio panjang.', 42, 'Luas ADE = 96 × 9/16 = 54. Luas DBCE = 96 − 54 = 42.'],
    ['geometri', 'Garis singgung', 'P berada di luar lingkaran. PT menyinggung lingkaran dan panjangnya 12. Garis dari P memotong lingkaran di A lalu B. Jika PA = 8, berapa panjang AB?', 'Terapkan kuasa titik dari P.', 'PA × PB = PT². Ingat bahwa AB = PB − PA.', 10, 'PB = 144/8 = 18, sehingga AB = 18 − 8 = 10.'],
    ['kombinatorika', 'Tim dengan syarat', 'Dari 5 putri dan 4 putra dipilih 4 siswa. Berapa tim yang memuat minimal 2 putri?', 'Pisahkan kasus 2, 3, dan 4 putri.', 'Hitung C(5,k) × C(4,4 − k) untuk setiap kasus.', 105, 'Jumlahnya 10 × 6 + 10 × 4 + 5 × 1 = 105.'],
    ['kombinatorika', 'Digit tanpa pengulangan', 'Berapa bilangan positif tiga digit genap yang dapat dibentuk dari 0, 1, 2, 3, 4 tanpa digit berulang?', 'Pisahkan satuan 0 dan satuan 2 atau 4.', 'Jika satuan 0, ratusan punya 4 pilihan. Jika satuan 2 atau 4, ratusan punya 3 pilihan.', 30, 'Kasus satuan 0 memberi 4 × 3 = 12. Dua satuan lain memberi 2 × 3 × 3 = 18.'],
  ].map(([field, title, prompt, hint1, hint2, answer, solution], index) => ({
    id: `b${index + 1}`, field, title, prompt, hints: [hint1, hint2], answer, solution,
  })),
  ...expandedBank,
].map(question => {
  const difficulty = ranks[question.id];
  return { ...question, difficulty, level: difficultyLabels[difficulty - 1] };
});

export const simulation = [
  { prompt: 'Berapa sisa pembagian 5¹⁰³ oleh 13?', answer: 8, solution: '5² ≡ −1 (mod 13), maka 5⁴ ≡ 1. Eksponen 103 ≡ 3 (mod 4), dan 5³ ≡ −5 ≡ 8.' },
  { prompt: 'Jika x + 1/x = 5, berapa x³ + 1/x³?', answer: 110, solution: 'Kubus jumlahnya 125. Dua suku silang berjumlah 3(x + 1/x) = 15, sehingga hasilnya 110.' },
  { prompt: 'Segitiga sama kaki bersisi 13, 13, dan 10. Berapa luasnya?', answer: 60, solution: 'Tinggi membagi alas menjadi dua bagian sepanjang 5. Tingginya √(13² − 5²) = 12, jadi luasnya 60.' },
  { prompt: 'Berapa cara memilih tiga bilangan dari {1, 2, …, 9} tanpa memilih dua bilangan berurutan?', answer: 35, solution: 'Untuk a < b < c dengan selisih minimal 2, pilih a, b − 1, dan c − 2 dari 1 sampai 7. Jadi C(7,3) = 35.' },
];
