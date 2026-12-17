# GrammarQuest Garuda · Hasil audit pratinjau

## Putaran 1 · Isi dan matematika

- 500 soal baru dalam bank jawaban angka, dibagi rata antara teori bilangan, aljabar, geometri, dan kombinatorika. Setiap entri memuat unit MAT 01–18, judul, pertanyaan, dua petunjuk, jawaban hingga, dan pembahasan. Penambahan ini memberi 528 soal latihan di web. Empat soal simulasi tersendiri dan empat aktivitas susun alasan tidak masuk hitungan 528.
- `node audit/check-content.mjs` membaca bank dan memeriksa semua baris, rentang modul, serta duplikasi teks pertanyaan yang dinormalisasi. Pemeriksaan tambahan menghapus angka dari pertanyaan untuk mencari pola salinan mekanis. Satu pasangan yang perlu diperiksa adalah akar kuadrat modulo 105 dan akar kubik modulo 91. Pasangan itu dipertahankan karena polinom kongruensi, klasifikasi akar lokal, dan bilangan prima komponennya berlainan. Pemeriksaan ini tidak menjamin semua soal berbeda pada tingkat ide.
- Penulis mengerjakan dan meninjau bank masing-masing. Untuk teori bilangan, 119 jawaban dicek dengan enumerasi atau rumus terpisah dan enam diperiksa dengan argumen konstruktif. Audit silang memeriksa 18 soal geometri dan kombinatorika. Pemeriksaan koordinator menambah 16 perhitungan dari tiga bidang, ditambah tujuh kasus pengurai jawaban. Sampel lintas pemeriksa tidak sama dengan review independen untuk 500 soal satu per satu.
- Satu soal subset-sum hasil audit silang diganti dengan versi prinsip sarang merpati yang terbukti. Judul soal segi enam dan informasi berlebih pada soal rotasi diperbaiki. Untuk rasio seperti 46/27, latihan kini menerima masukan pecahan langsung. Tautan soal kompetisi disimpan sebagai referensi arsip, terpisah dari bank orisinal.
- Peta web mengikuti 20 materi Drive. Sumber luar membedakan rujukan komunitas OSN, contoh resmi SEAMO, dan simulasi resmi AMO SIMCC. Teks atau gambar arsip yang izin publikasi ulangnya belum jelas tersedia melalui tautan asal.

## Putaran 2 · Kode dan pengalaman

- Lint dan build produksi lokal lulus. Rute OSN memakai pemuatan terpisah agar bank matematika tidak menambah berkas awal English. Vite masih memberi peringatan ukuran berkas awal English.
- Chromium 1.440 px dan 390 px menguji aneka fase English, penutupan panel desktop, pembukaan dan penutupan drawer HP, 20 unit OSN, penyusunan alasan, jawaban pecahan, petunjuk, jurnal, simulasi, dan katalog sumber. Pengujian tambahan menyelesaikan satu sesi English dengan 1/10, memperoleh 10 XP dan 2 gem, kehilangan 9 nyawa, dan mempertahankan akses hanya ke unit pertama. Jalur hasil Practice ke Challenge juga lulus.
- Tautan preview desktop memakai data demo. Pengujian tidak memasukkan akun atau mengubah database produksi. Penyimpanan progres OSN saat ini lokal di peramban. Login Supabase dan konflik lintas perangkat belum diuji dengan akun sungguhan untuk revisi ini.
- Produksi x41s masih versi sebelumnya. Pratinjau lokal bisa diakses di Cloud Desktop dan tetap bergantung pada lingkungan cloud yang sedang aktif.

## Riset eksternal

Katalog memuat 13 sumber, 11 nomor soal dengan analisis keterampilan, dan 22 video yang mencakup MAT 01–18 sebagai kandidat. Semua video memiliki cuplikan angka tayangan dari indeks pihak ketiga dengan tanggal pemeriksaan. Angka ini membantu mengurutkan kandidat yang sebanding dan tidak membuktikan peringkat seluruh YouTube.

Astra menilai 24 kandidat, termasuk 20 yang ada dalam katalog. Ada 10 rekomendasi di katalog. Dasar penilaian meliputi empat transkrip resmi, lima deskripsi penerbit, dan satu cuplikan transkrip beserta ringkasan pihak ketiga. MAT 01, 06, 09, dan 10 masih memerlukan rekomendasi dengan bukti isi yang memadai. Playback YouTube langsung tidak tersedia selama audit. Lihat `video-review.md` dan `research-osn.md` untuk detail.

## Pembaruan setelah checkpoint pagi

Checkpoint awal 83e1223 dipertahankan. Penilaian lanjutan menutup empat celah rekomendasi video pada MAT 01, 06, 09, dan 10. Katalog kini memuat 24 video, termasuk 15 pendamping yang mencakup MAT 01–18. Bukti tambahan berasal dari deskripsi dan penanda bab penerbit, dengan batasan yang dicatat di audit video. Tanggal tayangan merupakan waktu snapshot indeks. Bank soal dan audit English awal tidak diulang.

Halaman Sumber sekarang memisahkan kandidat dan rekomendasi per modul, mencantumkan bukti yang dapat dibuka, dan menunjukkan bacaan pendamping untuk empat unit yang ditinjau. Pemeriksaan perubahan menggunakan validasi cakupan modul dan uji browser untuk filter serta panel materi.
