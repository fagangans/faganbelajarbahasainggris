# Audit pembelajaran GrammarQuest English

Basis audit adalah branch produksi `claude/wonderful-shannon-q1bzi8`, commit `9b3c36a`, dan checkout perbaikan `fix/x41s-grammarquest` yang menjadi dasar pratinjau. Angka di bawah dihitung dari loader konten dalam checkout. Berkas data English dipertahankan dalam revisi ini.

## Bagaimana isi belajarnya dibangun

- `src/data/units/` berisi 16 berkas tematik yang ditulis sebagai data JavaScript. Tiap unit memuat judul, bidang, aturan, contoh, kesalahan umum, kartu belajar, kalimat dengar, dan soal. `src/data/index.js` menggabungkannya, mengurutkan berdasarkan ID, dan menormalkan format variasi penulisan seperti `front/back`, `prompt`, dan `items`.
- Audit loader menghitung 145 unit, 145 aturan, 426 kartu, 723 kalimat dengar, 189 entri contoh kesalahan, dan 1.450 soal. Jenis soal terdiri dari 437 pilihan ganda, 376 isian, 291 benar/salah, 241 susun kata, dan 105 koreksi pilihan.
- `src/components/LessonMap.jsx` mengubah ID unit dan bagian menjadi jalur zig-zag serta menampilkan bintang berdasarkan store. `src/pages/Lessons.jsx` memberi cara lain untuk meninjau unit. Urutan dimulai dari present and past, berkembang ke perfect, future, modals dan conditionals, lalu konstruksi kalimat dan variasi kosakata. Entri selanjutnya sebagian besar mengikuti ID linear. Pola kurikulumnya efektif sebagai peta kemajuan. Prasyarat eksplisit dan latihan lintas unit menyusul sebagai prioritas kurikulum.
- `src/pages/Lesson.jsx` membagi pengalaman menjadi Study, Listen, Practice, Challenge, dan Review. Kartu memberi aturan dan contoh kecil. Listen memakai sintesis suara browser. Review menampilkan aturan, contoh dan kesalahan umum. Label Challenge pada versi lama memberi kesan bank soal yang lebih sulit, padahal `src/pages/Exercise.jsx` memakai soal unit yang sama dengan batas 30 detik.
- `src/components/ExerciseCard.jsx` menormalkan teks dengan huruf kecil, penghapusan tanda baca, dan spasi. Ini praktis untuk koreksi ringan, tetapi satu jawaban kanonik belum menangkap semua cara berbahasa yang wajar. Opsi dan susunan kata membantu transisi awal. Respons terbuka dan penjelasan alasan akan lebih tepat untuk menguji transfer.
- Di seluruh bank, 440 soal tidak memiliki petunjuk dan 396 tidak memiliki penjelasan. Ada 71 pengulangan teks perintah setelah normalisasi. Angka itu mencakup instruksi umum yang dapat dipakai pada soal berbeda, sehingga bukan jumlah soal duplikat penuh. Versi lama bisa menampilkan tombol petunjuk berbayar walaupun teksnya kosong. Di pratinjau tombol hanya muncul ketika teks tersedia. Umpan balik per soal cepat, tetapi daftar salah di hasil latihan English hanya hidup di sesi tersebut. Pemulihan nyawa mempunyai latihan tambahan tersendiri. Belum ada jadwal pengulangan English yang merekam penguasaan per konsep.
- `src/store/useGameStore.js` menyimpan XP, gem, nyawa, streak, penyelesaian, dan bintang melalui Zustand. Bintang memakai ambang 50%, 70%, dan 90%. Sebelumnya satu penyelesaian dengan nilai nol tetap bisa membuka unit berikutnya. XP dan gem diberikan saat jawaban benar serta dihitung kembali pada akhir unit. Pengulangan versi lama juga dapat menambah XP dari soal yang sama. XP mengukur aktivitas dan hadiah, sedangkan bintang mengukur hasil terbaik satu set. Keduanya masih terbatas sebagai bukti transfer jangka panjang.
- `src/lib/syncProgress.js` memasangkan baris Supabase ke store lokal. Versi perbaikan mengenali pemilik progres dan menunggu data cloud sebelum membuka konten. Kebijakan konflik masih memilih data terutama berdasarkan XP dan menggabungkan avatar. Untuk lintas perangkat, validasi konflik secara nyata dengan dua perangkat masih diperlukan sebelum publikasi.

## Perbaikan yang diterapkan dalam pratinjau

1. English punya rute `/english` dan entri panel kiri. Tautan lama ke root tetap diarahkan ke halaman English. Panel kiri bisa ditutup di desktop dan dibuka sebagai panel geser di HP.
2. Fase unit punya tombol yang dapat dijangkau keyboard. Hasil Practice memberi jalan ke Challenge dan hasil Challenge ke Review. Label Challenge menjelaskan tekanan waktu dengan jujur. Sintesis suara dibersihkan saat ganti kalimat.
3. XP dan gem diberikan sekali pada hasil latihan. Penyelesaian baru dengan nol bintang tidak membuka unit, dan unit terakhir tidak menghasilkan rute yang tidak ada. Riwayat yang sudah tersimpan tidak ditulis ulang. Opsi coba lagi mereset timer dan keadaan jawaban.
4. OSN memakai peta unit, fase konsep dan contoh, petunjuk bertahap, soal numerik, serta latihan menyusun alasan dengan tombol. Jurnal meminta pembuktian penguasaan melalui satu jawaban benar tanpa petunjuk. Simulasi dipisahkan dari latihan biasa. Bank menengah–tinggi dapat difilter per submateri dan dicari berdasarkan kata kunci.

## Rekomendasi berikutnya

- Ajarkan empat langkah yang dapat diulang: kenali struktur soal, pilih ide, buktikan langkah, dan cek batas atau contoh. Nilai alasan dengan rubrik, terutama untuk geometri dan pembuktian terbuka.
- Pakai satu soal transfer dengan struktur baru sebagai syarat penguasaan dan atur pengulangan setelah 1, 3, dan 7 hari. Simpan progres penguasaan terpisah dari XP.
- Tambahkan jawaban alternatif English per soal secara manual ketika variasinya bermakna. Prioritaskan petunjuk dan pembahasan pada kesalahan berulang. Tantangan English layak punya set soal berbeda dari latihan.
- Uji sinkronisasi progres dua akun dan dua perangkat dengan akun uji sebelum menerapkan perubahan ke produksi. Jangan membuka progres demo dari akun sungguhan.
