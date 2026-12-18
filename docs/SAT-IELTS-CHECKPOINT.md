# Checkpoint Digital SAT dan IELTS Academic

Baseline `ec35db086ce300fde741849f97ed7d83ce13a151`. Jalur terpisah dari Smart Ink. Sumber PDF dan lampiran internal tersedia di `/workspace/work/sat-source`. Hash SHA-256 lampiran `b6b05fae74e00d2ef9721db21ede751ebeb3935cc326abc3fa71cd5a4f6142af`. Halaman 43 diperiksa dari teks dan render raster. Tabel halaman 27 diperiksa terhadap JSON dan layout PDF.

| ID | Pekerjaan | Uji | Status |
| --- | --- | --- | --- |
| SE-01 | Ekstraksi dan matriks 44 halaman | Hash, matriks, audit ekstraksi | VERIFIED |
| SE-02 | 24 sesi SAT, 32 IELTS, urutan, durasi dan prasyarat | Tes kurikulum | VERIFIED |
| SE-03 | Bank SAT awal, soal IELTS, audio, model dan rubrik | Tes data dan dekode MP3 | IMPLEMENTED |
| SE-04 | Perluasan orisinal dan pengulangan terjadwal | Tes identitas, opsi, limit, perkiraan penguasaan dan siklus | PARTIAL |
| SE-05 | Halaman terpisah, progres, latihan dan koreksi | Tes progres, lint serta build | IMPLEMENTED |
| SE-06 | Pratinjau dan regresi | QA independen di log riset | IN_PROGRESS |

## Cakupan dan batas verifikasi

Bank awal memuat 40 SAT dan 29 keterampilan SAT, 14 Reading, 24 Listening, 2 Writing dan 3 Speaking. Kunci sumber SAT dipisah dari konten pra-jawab. Naskah, model IELTS dan kunci anak soal tetap tersedia saat ulasan. Laporan ekstraksi awal memeriksa nomor, kunci, kode keterampilan dan pembahasan SAT terhadap PDF.

Peta mengacu ke alokasi sumber. Ada 259 variasi SAT terjadwal yang dibuat melalui templat asli, 53 soal Reading orisinal terjadwal, 16 butir Listening tambahan dan 8 tugas Writing/Speaking tambahan. Soal yang berbagi templat dapat memiliki struktur dan kesulitan serupa. Validasi otomatis menguji skema, referensi, opsi dan 18 rumus Matematika pada data contoh. Jumlah ini merupakan persediaan yang dapat digunakan dan belum merupakan hitungan persetujuan akademik independen per butir.

Delapan MP3 lokal dibuat dengan Flite melalui FFmpeg. Durasi terukur L1 105,8 detik, L2 89,5 detik, L3 48,6 detik, L4 41,4 detik, LX1 19,4 detik, LX2 17,5 detik, LX3 19,0 detik, LX4 16,8 detik. Naskah pembaca tersedia di ulasan. Klip latihan menggunakan suara sintetis dengan durasi lebih pendek dari bagian ujian asli.

Varian terjadwal tersedia untuk SAT dan Reading. Listening memakai paket lanjutan yang dipilih dari peta; antrean belum memilih dan menilai varian audio otomatis. Penguasaan berbasis pengulangan memerlukan alasan yang dicocokkan sendiri dengan pembahasan. Minggu 8 masih menggunakan set tetap. Beberapa jenis Reading, Listening dan Writing dijelaskan di peta keterampilan tetapi belum memiliki latihan orisinal yang cukup untuk semua subjenis. Contoh Writing perluasan berbentuk cuplikan. Progres lokal per program dan akun belum disinkronkan antarperangkat. Penilaian mandiri Speaking belum menyediakan perekam dan tidak memberi skor pelafalan.

Jalankan `node --test audit/exam-content.test.mjs`. Desain baru menunggu persetujuan sebelum deployment produksi.

## Persediaan per minggu

| Minggu | SAT awal | SAT orisinal | IELTS awal | IELTS orisinal |
| --- | ---: | ---: | ---: | ---: |
| 1 | 7 | 12 | 10 | 4 |
| 2 | 6 | 34 | 17 | 7 |
| 3 | 6 | 34 | 13 | 7 |
| 4 | 8 | 32 | 8 | 7 |
| 5 | 7 | 33 | 0 | 13 |
| 6 | 3 | 37 | 0 | 13 |
| 7 | 3 | 37 | 0 | 13 |
| 8 | 0 | 40 | 0 | 13 |
