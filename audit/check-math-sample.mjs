import assert from 'node:assert/strict';
import { checkMathAnswer } from '../src/utils/mathAnswer.js';
import algebra from '../src/data/osnBank/aljabar.js';
import numbers from '../src/data/osnBank/bilangan.js';
import geometry from '../src/data/osnBank/geometri.js';

function verify(bank, title, computed) {
  const record = bank.find((entry) => entry[1] === title);
  assert.ok(record, title);
  assert.ok(Math.abs(record[5] - computed) < 1e-9, `${title}: ${record[5]} ≠ ${computed}`);
  console.log(`${title}: ${computed}`);
}

const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
const range = (from, through) => Array.from({ length: through - from + 1 }, (_, index) => from + index);
verify(numbers, 'Dua syarat pangkat sempurna', range(1, 98000).find((n) => Number.isInteger(Math.sqrt(45 * n)) &&
  Math.round(Math.cbrt(28 * n)) ** 3 === 28 * n));
verify(numbers, 'Batas pada persamaan kuadrat modular', range(1, 99).filter((x) => x * x % 100 === 25).length);
verify(numbers, 'Satu pola pada dua basis', range(6, 36).find((x) => parseInt('125', x) === 53));
verify(numbers, 'Pecahan dengan penyebut tepat', range(1, 36).filter((x) => {
  const n = 36 / gcd(x, 36);
  return n > 1 && Number.isInteger(Math.sqrt(n));
}).length);
let residue = 1;
let sum = 0;
for (let exponent = 1; exponent <= 2026; exponent++) {
  residue = residue * 11 % 25;
  sum = (sum + residue) % 25;
}
verify(numbers, 'Penjumlahan pangkat modulo 25', sum);
verify(numbers, 'Tiga blok yang dapat dipertukarkan', 352714 % 99);
verify(algebra, 'Dua persegi panjang', range(1, 45).flatMap((x) =>
  range(1, 45).filter((y) => x * y + 2 * x + 3 * y === 45)).length);
verify(algebra, 'Membagi akar dengan selisih', 7/6 - 1/6);
verify(algebra, 'Titik tetap iterasi', ((x) => ((x + 3) / (x - 1) + 3) / ((x + 3) / (x - 1) - 1))(7));
verify(algebra, 'Tiga suku dengan dua selisih', range(1, 9).find((d) => (9 - d) * (9 + d) === 65));
verify(algebra, 'Dua konstruksi kuadrat', Math.min(...[Math.sqrt(5), -Math.sqrt(5), 0].map((x) => x ** 4 - 10 * x ** 2 + 29)));
verify(algebra, 'Kendala berbeda dari kuadrat', Math.min(...range(0, 800).map((x) => (x / 100) ** 2 + (8 - x / 100) ** 2)));
verify(geometry, 'Ordinat setelah dua rotasi', -(7 - 1 + 2));
verify(geometry, 'Kaki proyeksi pada vektor', Math.hypot(6, 8));
verify(geometry, 'Panjang dari transformasi linear', 12 ** 2 + 6 ** 2);
verify(geometry, 'Sudut diagonal pada balok', 12 / Math.hypot(3, 4));

assert.equal(checkMathAnswer('46/27', 46 / 27), true);
assert.equal(checkMathAnswer('2,4', 2.4), true);
assert.equal(checkMathAnswer('−8', -8), true);
assert.equal(checkMathAnswer('0', 0), true);
assert.equal(checkMathAnswer(' ', 0), null);
assert.equal(checkMathAnswer('1/0', 0), null);
assert.equal(checkMathAnswer('2 + 2', 4), null);
console.log('16 checks for stored answers and 7 parser cases passed.');
