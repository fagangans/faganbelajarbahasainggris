# Riset SAT–IELTS dan batas bukti

## Sumber primer yang berhasil dibaca

- [Pejuang OSN](https://pejuangosn.com/): halaman depan menyebut panduan belajar interaktif enam milestone, rekomendasi bahan dan rekaman, latihan serta pembahasan. Ini bukti teks halaman pemasaran, bukan pengujian visual produk setelah masuk.
- [College Board Bluebook](https://bluebook.collegeboard.org/students): membedakan latihan, alat ujian, kesiapan perangkat dan aksesibilitas. Aplikasi ini mengadministrasikan SAT; tautan ini tidak membuktikan kesetaraan produk lokal dengan ujian resmi.
- [IELTS Academic](https://ielts.org/take-a-test/test-types/ielts-academic-test) dan [British Council](https://takeielts.britishcouncil.org/prepare/ielts-free-practice-mock-tests): bedakan Academic/General dan empat keterampilan Listening, Reading, Writing, Speaking; British Council menyediakan materi praktik.
- [Khan Academy Digital SAT](https://www.khanacademy.org/digital-sat): halaman merespons client challenge; isi dan pengalaman belajar belum terverifikasi.

## Kesesuaian dengan aplikasi lokal

Audit terdahulu pada `audit/english-learning-audit.md` melaporkan 145 unit dan 1.450 soal English; OSN menyediakan soal, coretan dan tampilan responsif. Gunakan pola progres, soal, umpan balik, dan panel adaptif yang sudah ada bila cocok. Rekomendasi desain: urutkan materi per keterampilan dan beri label jenis tes; nyatakan secara jujur batas cakupan dan jangan mengklaim penilaian atau simulasi resmi tanpa pembuktian.

## Keterbatasan

Tidak ada bukti visual atau timestamp YouTube yang diverifikasi di sesi ini. Skill video memerlukan file video yang dapat diakses, bukan URL YouTube sebagai path; tidak ada klaim adegan atau timestamp yang dibuat. Pemeriksaan sumber di atas hanya mengambil teks halaman publik; interaksi dan tampilan produk eksternal belum diuji.

## QA independen sementara

Chromium via Python Playwright, build demo di `http://127.0.0.1:4180/garuda-preview/`: tes English menyelesaikan 10 soal, mencapai hasil dan masuk Challenge. Pada viewport 1440×900 dan 390×844, elips yang digambar mouse menjadi objek elips, dapat dipilih dan diduplikasi; tidak terdeteksi overflow horizontal. Ekspresi tulisan tangan mouse `1+2=` menggunakan enam goresan tetap mentah tanpa kandidat atau hasil setelah dua detik pada kedua ukuran. Ini satu sampel reproduksi, bukan pengukuran akurasi menyeluruh. Sentuhan/stylus fisik, aksesibilitas lengkap, dan SAT/IELTS belum diverifikasi.

Uji ulang sesudah perbaikan: goresan yang sama memunculkan kandidat `1+2=` dan `9+2=` pada kedua ukuran. Memilih kandidat benar, memilih objek, mengubah menjadi `1+2=3`, dan menerapkan hasil berhasil. Elips, pemilihan, duplikasi, serta overflow diuji terpisah dan lulus. Ini bukan uji akurasi pengenalan secara menyeluruh.

Build demo terbaru diuji ulang pada 1440×900, 1024×768, 768×1024, dan 390×844: rute SAT dan IELTS terbuka; masing-masing sesi pertama latihan terbimbing menerima jawaban, menampilkan umpan balik, dan mempertahankannya setelah reload. Tidak ditemukan overflow horizontal atau page error pada alur tersebut. Bug 404 audio demo diperbaiki: L1 dimuat dengan durasi 105,7 detik pada keempat ukuran; uji play Chromium memajukan waktu 1,55 detik tanpa error. Suara tidak didengar atau divalidasi isinya. Smart Ink terbaru mengubah sampel `1+2=` otomatis pada 1440 dan 390; elips, seleksi, duplikasi tetap lulus. Belum menguji seluruh sesi, akses keyboard lengkap, perangkat fisik, atau isi audio.
