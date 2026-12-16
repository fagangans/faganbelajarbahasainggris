export const proofs = {
  1: {
    statement: 'Buktikan bahwa jumlah dua bilangan ganjil selalu genap.',
    steps: ['Tulis bilangan sebagai 2a + 1 dan 2b + 1.', 'Jumlahkan menjadi 2a + 2b + 2.', 'Faktorkan menjadi 2(a + b + 1).', 'Karena habis dibagi 2, jumlahnya genap.'],
  },
  6: {
    statement: 'Turunkan rumus a² + b² jika jumlah dan hasil kali akar diketahui.',
    steps: ['Tuliskan s = a + b dan p = ab.', 'Kuadratkan s untuk mendapat s² = a² + 2ab + b².', 'Kurangi 2ab di kedua sisi.', 'Substitusikan p sehingga a² + b² = s² − 2p.'],
  },
  12: {
    statement: 'Jelaskan mengapa dua segitiga dengan tinggi sama memiliki rasio luas yang sama dengan rasio alasnya.',
    steps: ['Namai kedua alas b₁ dan b₂, serta tinggi bersama h.', 'Tulis luas masing-masing sebagai b₁h/2 dan b₂h/2.', 'Bagi luas pertama dengan luas kedua.', 'Coret faktor bersama h/2, sehingga tersisa b₁/b₂.'],
  },
  16: {
    statement: 'Hitung banyak cara memilih tim tiga orang dari enam kandidat tanpa membedakan urutan.',
    steps: ['Hampiri dengan menghitung susunan berurutan.', 'Untuk tiga posisi tersedia 6, 5, lalu 4 pilihan.', 'Setiap tim yang sama muncul 3! kali dalam susunan.', 'Bagi 6 × 5 × 4 dengan 3!, sehingga ada 20 tim.'],
  },
};
