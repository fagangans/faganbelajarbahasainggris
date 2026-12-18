# Checkpoint pengembangan GrammarQuest Garuda

- Commit aplikasi lokal `28ffe1a`, branch `preview/grammarquest-osn-20261217`. Working tree bersih sebelum dua dokumen perencanaan dibuat.
- Proyek Vercel yang tercatat ialah `faganbelajarbahasainggris-x41s`. Rilis aktif belum diperiksa ulang pada tahap ini.
- Tahap aktif ialah verifikasi instruksi dan kondisi awal. Dua blok verifikasi identik digabung. Matriks menggunakan master prompt lengkap dari riwayat chat. Isi lampiran terpisah belum tersedia sebagai berkas lokal untuk dibandingkan.
- Perubahan tahap ini berupa `docs/OSN-UPGRADE-CHECKLIST.md` dan checkpoint ini. Belum ada perubahan aplikasi, instalasi skill, commit baru atau deploy.

## Bukti kondisi awal

| Pemeriksaan | Hasil |
|---|---|
| `npm run lint` | Lulus. |
| `npm run build` | Lulus. Vite memperingatkan ukuran beberapa bundel melebihi 500 kB setelah minifikasi. Bundel utama sekitar 1.293 kB sebelum gzip dan 353 kB setelah gzip. |
| `node audit/osn-retry.mjs` | Lulus untuk 66 level dan tiga jalur percobaan. |
| `node audit/osn-sequence.mjs` | Lulus untuk 528 soal, 66 level, 20 submateri dan pemetaan tautan arsip. |
| `git diff --check` | Lulus. |

## Status persyaratan

- Selesai 0
- Sebagian 6, yaitu 01, 02, 04, 18, 21 dan 24
- Belum 22
- Terblokir 0

Enam baris sebagian mencakup pekerjaan baseline dan perilaku lama yang lulus tes otomatis. Status selesai baru dipakai sesudah seluruh bukti pada baris yang bersangkutan tersedia.

## Berikutnya

Lengkapi audit kondisi awal melalui browser dengan data demo. Jalankan satu soal English dan satu sesi OSN, cek login atau alur demo, catat versi produksi, lalu gunakan hasilnya untuk memulai perubahan antarmuka dari mockup. Perbarui checklist dan checkpoint berdasarkan hasil aktual.

## Implementasi pertama

- Halaman latihan memakai header dan progres delapan segmen, tata letak Standar/Menulis/Fokus, pembatas keyboard dan pointer, serta panel coretan seluler. Heading materi yang sama ditampilkan sekali.
- Coretan vektor disimpan lokal di IndexedDB dengan kunci akun, level, sesi, dan soal. Fitur yang tersedia mencakup pena, warna, ketebalan, penghapus, undo/redo, zoom, pan, pilihan kertas, bentuk manual, dan tampilan riwayat. Konversi bentuk lokal opsional mendukung garis, segitiga dan persegi panjang serta pemulihan goresan asli. Kode tidak mengirim coretan ke penyedia eksternal.
- Petunjuk, konsep, akses materi, papan angka, kalkulator dan bookmark tersedia pada latihan. KaTeX diuji pada Kuadrat berselang. Materi menyediakan enam eksplorasi interaktif. Jurnal menampilkan soal ditandai, prioritas ulang sederhana dan progres tiap submateri.
- Gunakan tiga agen aktif selama pembagian tugas, termasuk koordinator Sol. Agen coretan dan QA memakai runtime yang tersedia. Model dan effort turunan tidak dikunci. Skill yang diterapkan ialah frontend-engineering, editorial-web-design, browser-qa dan panduan Cloud. KaTeX adalah satu dependensi aplikasi baru.
- Produksi Vercel masih di SHA 28ffe1ac636d1cf293b4fecef35387dcc253d07d, deployment READY dpl_G48H1MAxfeuX58TWBYvr1ABSqU8V. Versi desain dibuka di Cloud Desktop menggunakan data demo. Portal HTTP mensyaratkan autentikasi pemilik.

### Bukti pengujian

- Baseline browser dengan data demo menyelesaikan satu sesi English dan OSN Level 1 dengan dua putaran, hasil 0/8 dan pembukaan Level 2.
- Chromium pratinjau memverifikasi coretan, undo/redo, reload, kalkulator, bookmark, jawaban pecahan, kontrol pembatas keyboard, KaTeX, dan overflow pada tujuh ukuran 360–1920 piksel melalui `audit/osn-workbench.py`. Uji terpisah menyelesaikan Level 1 dengan nilai 87,5% pada 390 dan 1440 piksel.
- Tes `node --test audit/osn-scratchpad.test.mjs` memeriksa kurva, hit-test, bentuk, dan pelestarian goresan. Uji Chromium terpisah mengonfirmasi gambar, hapus, zoom, pemulihan bentuk, isolasi kunci dan input sentuh simulasi di lebar 390 piksel.
- Lint, build, audit retry, urutan, data, dan pemeriksaan diff dijalankan. Build masih memperingatkan ukuran bundel utama.
- Uji produksi dengan kredensial siswa dan perangkat stylus fisik belum dilakukan.

### Status saat ini

- Selesai 10
- Sebagian 16
- Belum 2
- Terblokir 0

Dua persyaratan belum yaitu pengenalan tulisan matematika dan evaluasi akurasi model. Desain masih pada preview. Konten KaTeX tambahan, konflik dua tab, pengeditan objek, pembahasan mendalam, latihan adaptif dan kalibrasi kompetisi masih terbuka. Gunakan matriks untuk melanjutkan per tahap.
