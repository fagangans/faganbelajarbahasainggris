# Smart Ink V2 — kriteria dan bukti

Status per bagian. Kriteria asli di bawah setiap ID.

## SI-01 ROLE AND MAIN OBJECTIVE — PARTIAL

Bukti dan batas uji di SMART-INK-CHECKPOINT.md, kelompok SI terkait.

0 · docs, Git, audit baseline

Bertindaklah sebagai Senior Software Engineer, Machine
Learning Engineer, Computer Vision Engineer, Mathematics
Education Specialist, UI/UX Designer, dan Quality Assurance
Engineer.

Model utama yang diminta adalah GPT-6.3 Astra.

Gunakan reasoning effort MEDIUM sepanjang pengerjaan.
Jangan meningkatkan effort atau menggunakan model yang
lebih mahal tanpa persetujuan pengguna.

Tugas utama adalah menyempurnakan papan coretan digital
pada halaman pengerjaan Matematika OSN GrammarQuest Garuda.

Pengguna merupakan siswa SMA yang sering mengerjakan
matematika menggunakan laptop, mouse, dan touchpad.

Permasalahan utama adalah tulisan tangan menggunakan
mouse cenderung berantakan, angka sulit dibaca, garis
tidak lurus, dan bentuk geometris tidak presisi.

Bangun sistem Smart Ink yang dapat mengenali,
memperhalus, merapikan, dan mengubah coretan matematika
menjadi tulisan yang mudah dibaca.

Pengguna harus tetap memiliki kendali penuh atas
tulisan asli dan hasil konversinya.

Kerjakan secara end-to-end dalam satu sesi jika
kapasitas runtime memungkinkan.

Prioritas utama:
1. Kebenaran isi matematika.
2. Perlindungan coretan dan progres pengguna.
3. Akurasi pengenalan.
4. Kenyamanan menulis menggunakan mouse.
5. Performa.
6. Kualitas desain.
7. Efisiensi penggunaan kredit AI.
8. Biaya operasional yang rendah.

## SI-02 PROJECT CONTEXT — VERIFIED

Bukti dan batas uji di SMART-INK-CHECKPOINT.md, kelompok SI terkait.

0 · docs, Git, audit baseline

Repository:
github.com/fagangans/faganbelajarbahasainggris

Branch terakhir yang diketahui:
preview/grammarquest-osn-20261217

Commit terakhir yang diketahui:
ec35db086ce300fde741849f97ed7d83ce13a151

Production:
https://faganbelajarbahasainggris-x41s.vercel.app/

Vercel project:
faganbelajarbahasainggris-x41s

Vercel project ID:
prj_ZINBJUCVAFIv0hov6pxWL3lEVgvZ

Workspace sebelumnya:
/workspace/work/x41

Demo sebelumnya:
/workspace/work/garuda-demo

Periksa terlebih dahulu apakah terdapat commit atau
deployment yang lebih baru.

Gunakan checkout terbaru yang benar.

Pertahankan perubahan pengguna yang belum di-commit.

Baca:

- AGENTS.md
- package.json
- package-lock.json
- docs/OSN-UPGRADE-CHECKLIST.md
- docs/OSN-UPGRADE-CHECKPOINT.md

Periksa khususnya:

- src/components/OsnScratchpad.jsx
- src/components/osnScratchpad.css
- src/utils/osnScratchpad.js
- src/utils/osnWorkspaceKeys.js
- src/components/OsnExerciseWorkspace.jsx
- src/components/osnExerciseWorkspace.css
- src/components/OsnLearningTools.jsx
- src/components/OsnMathFormula.jsx
- src/pages/OsnLevel.jsx
- src/pages/Osn.jsx
- src/utils/osnLevels.js
- src/utils/mathAnswer.js
- audit/osn-scratchpad.test.mjs
- audit/osn-workbench.py
- audit/osn-retry.mjs
- audit/osn-sequence.mjs

Sesuaikan apabila struktur repository telah berubah.

Teknologi terakhir yang diketahui:

- React 19
- Vite 8
- Tailwind CSS 4
- Zustand
- Framer Motion
- KaTeX
- IndexedDB
- SVG
- Supabase
- Vercel

Gunakan implementasi yang sudah tersedia sebagai fondasi.

## SI-03 CURRENT IMPLEMENTATION AND KNOWN LIMITATIONS — PARTIAL

Bukti dan batas uji di SMART-INK-CHECKPOINT.md, kelompok SI terkait.

0 · docs, Git, audit baseline

Versi sebelumnya sudah mempunyai:

- Papan coretan SVG.
- Penyimpanan lokal IndexedDB.
- Pengelompokan berdasarkan akun dan soal.
- Pena.
- Penghapus.
- Pilihan warna.
- Pilihan ketebalan.
- Undo dan redo.
- Zoom dan pan.
- Pilihan jenis kertas.
- Pengenalan garis lurus terbatas.
- Pengenalan segitiga terbatas.
- Pengenalan persegi panjang terbatas.
- Pemulihan goresan asli.
- Review coretan pada halaman evaluasi.

Keterbatasan yang telah ditemukan:

1. Fungsi snapStroke() hanya menangani bentuk
   geometris tertentu.

2. Belum terdapat pengenalan angka tulisan tangan.

3. Belum terdapat pengenalan ekspresi matematika.

4. Lingkaran yang digambar manual belum otomatis
   menjadi lingkaran yang rapi.

5. Tulisan 1+2= masih terlihat seperti coretan
   mouse yang tidak sejajar.

6. Toolbar memakai terlalu banyak ruang vertikal.

7. Belum tersedia pengelompokan beberapa stroke
   menjadi satu simbol atau ekspresi.

8. Belum ada mekanisme confidence untuk membedakan
   hasil yang layak dikonversi secara otomatis.

9. Belum tersedia pengujian akurasi pengenalan
   tulisan yang representatif.

Verifikasi semua informasi tersebut terhadap kode
terbaru sebelum melakukan perubahan.

## SI-04 MANDATORY INSTRUCTION VERIFICATION — VERIFIED

Bukti dan batas uji di SMART-INK-CHECKPOINT.md, kelompok SI terkait.

0 · docs, Git, audit baseline

Sebelum mulai coding:

1. Baca seluruh master prompt ini.
2. Tinjau kembali seluruh persyaratan.
3. Buat checklist bernomor untuk seluruh fitur.
4. Setiap fitur harus memiliki ID yang stabil.
5. Buat kolom status, file implementasi, metode
   pengujian, hasil pengujian dan kekurangan.
6. Simpan checklist di:

   docs/SMART-INK-CHECKLIST.md

7. Simpan checkpoint di:

   docs/SMART-INK-CHECKPOINT.md

8. Gunakan checklist sepanjang pengerjaan.
9. Perbarui status setelah setiap tahap penting.
10. Sebelum selesai, cocokkan kembali hasil akhir
    dengan seluruh master prompt.

Status yang diizinkan:

- TODO
- IN_PROGRESS
- IMPLEMENTED
- VERIFIED
- PARTIAL
- BLOCKED

Status VERIFIED hanya diberikan ketika fitur sudah
berfungsi melalui jalur penggunaan sebenarnya dan
memiliki bukti pengujian.

Pembuatan tombol tanpa fungsi belum memenuhi
persyaratan implementasi.

## SI-05 AGENT AND COST MANAGEMENT — VERIFIED

Bukti dan batas uji di SMART-INK-CHECKPOINT.md, kelompok SI terkait.

0 · docs, Git, audit baseline

Gunakan maksimal tiga agen aktif termasuk koordinator.

AGENT 1 — ASTRA MEDIUM

Bertanggung jawab atas:

- Arsitektur Smart Ink.
- Penelitian model pengenalan.
- Pengelompokan stroke.
- Pengenalan simbol.
- Pengenalan ekspresi matematika.
- Confidence handling.
- Integrasi utama.
- Pemeriksaan akhir.

AGENT 2 — SOL MEDIUM, jika diperlukan

Bertanggung jawab atas:

- Smart Geometry.
- Optimasi kurva.
- Transformasi koordinat.
- Toolbar dan komponen pendukung.
- Pengujian algoritma lokal.

AGENT 3 — TERRA MEDIUM, jika diperlukan

Bertanggung jawab atas:

- Browser testing.
- Desktop dan mobile.
- Regresi latihan.
- Pengujian penyimpanan.
- Pengujian visual.
- Dokumentasi temuan.

Jika model yang diminta tidak tersedia, gunakan
konfigurasi yang tersedia dan laporkan secara jujur.

Aturan efisiensi:

- Hindari beberapa agen membaca ulang seluruh repo.
- Bagikan ringkasan teknis yang relevan.
- Tetapkan kepemilikan file.
- Hindari edit bersamaan pada file yang sama.
- Gunakan agen hanya saat terdapat pekerjaan paralel.
- Gunakan pengujian otomatis untuk kasus berulang.
- Hindari refactor di luar ruang lingkup.
- Hindari instalasi library yang fungsinya tumpang tindih.
- Gunakan checkpoint untuk melanjutkan pekerjaan.
- Jangan membuat laporan panjang berulang kali.

## SI-06 DEVELOPMENT SKILLS — PARTIAL

Bukti dan batas uji di SMART-INK-CHECKPOINT.md, kelompok SI terkait.

0 · docs, Git, audit baseline

Periksa skill yang sudah tersedia di lingkungan Codex.

Gunakan sesuai kebutuhan:

- frontend-engineering
- editorial-web-design
- browser-qa
- design-research
- vercel:react-best-practices
- vercel:deployments-cicd

Referensi skill GitHub tambahan:

https://github.com/vercel-labs/agent-skills/tree/main/skills/react-best-practices

https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines

https://github.com/openai/skills/tree/main/skills/.curated/playwright

https://github.com/obra/superpowers/tree/main/skills/systematic-debugging

https://github.com/anthropics/skills/tree/main/skills/webapp-testing

Periksa sumber, versi dan instruksi skill sebelum
memutuskan untuk memasangnya.

Gunakan skill yang tersedia apabila sudah memenuhi
kebutuhan.

Jangan menginstal skill tambahan yang tidak relevan.

## SI-07 BASELINE AUDIT — PARTIAL

Bukti dan batas uji di SMART-INK-CHECKPOINT.md, kelompok SI terkait.

0 · docs, Git, audit baseline

Sebelum melakukan perubahan:

- Periksa git status.
- Identifikasi commit terakhir.
- Periksa deployment produksi.
- Jalankan lint dan build.
- Jalankan pengujian scratchpad yang tersedia.
- Jalankan pengujian urutan soal dan retry.
- Buka halaman latihan menggunakan data demo.
- Coba tulis menggunakan mouse.
- Gambar angka 1+2=.
- Gambar lingkaran, segitiga dan persegi.
- Periksa perilaku undo, redo dan autosave.
- Dokumentasikan kekurangan yang ditemukan.

Gunakan screenshot pengguna sebagai referensi utama
apabila tersedia.

Simpan kondisi awal untuk keperluan regresi.

## SI-08 SMART INK ARCHITECTURE — IMPLEMENTED

Bukti dan batas uji di SMART-INK-CHECKPOINT.md, kelompok SI terkait.

1–7 · smartInk.js, osnScratchpad.js, tes algoritme dan browser

Rancang pemrosesan tulisan menggunakan beberapa
tahapan yang terpisah:

Pointer input
→ Raw stroke capture
→ Coordinate normalization
→ Noise reduction
→ Stroke smoothing
→ Stroke grouping
→ Symbol classification
→ Expression recognition
→ Confidence evaluation
→ Layout normalization
→ Mathematical rendering
→ Original stroke preservation
→ Autosave

Sesuaikan arsitektur dengan kode yang tersedia.

Setiap tahap harus dapat diuji secara independen.

Pisahkan:

1. Natural handwriting.
2. Mathematical handwriting recognition.
3. Geometrical shape recognition.
4. Text recognition.
5. Rendering.
6. Persistence.

Pastikan kegagalan pengenalan tidak menyebabkan
papan coretan berhenti berfungsi.

## SI-09 NATURAL INK ENGINE — PARTIAL

Bukti dan batas uji di SMART-INK-CHECKPOINT.md, kelompok SI terkait.

1–7 · smartInk.js, osnScratchpad.js, tes algoritme dan browser

Tingkatkan kualitas tulisan tangan melalui:

- Jitter reduction.
- Adaptive smoothing.
- Point interpolation.
- Stroke stabilization.
- Consistent stroke width.
- Rounded line caps.
- Rounded joins.
- Curve fitting.
- Optional pressure simulation.
- Pengurangan titik yang berlebihan.

Evaluasi teknologi:

https://github.com/steveruizok/perfect-freehand

Algoritma lain yang dapat dipertimbangkan:

- One Euro Filter.
- Quadratic Bézier curves.
- Catmull–Rom splines.
- Ramer–Douglas–Peucker.
- Moving average filtering.

Pilih kombinasi yang paling ringan dan sesuai.

Pertahankan detail penting tulisan seperti:

- Titik desimal.
- Tanda minus pendek.
- Pangkat.
- Garis pecahan.
- Tanda akar.
- Sudut pada angka 4 dan 7.

Jangan melakukan smoothing berlebihan hingga
mengubah bentuk simbol.

Simpan data mentah dan hasil perapian secara terpisah.

## SI-10 SMART STROKE GROUPING — PARTIAL

Bukti dan batas uji di SMART-INK-CHECKPOINT.md, kelompok SI terkait.

1–7 · smartInk.js, osnScratchpad.js, tes algoritme dan browser

Kemampuan utama yang wajib dibangun adalah mengenali
beberapa goresan yang membentuk satu ekspresi.

Contoh:

Pengguna menggambar angka 1.
Kemudian menggambar dua goresan untuk tanda +.
Kemudian menggambar angka 2.
Kemudian menggambar dua garis untuk tanda =.

Sistem harus dapat mengenali seluruhnya sebagai:

1 + 2 =

Gunakan informasi:

- Timestamp.
- Jarak horizontal.
- Jarak vertikal.
- Bounding box.
- Stroke intersection.
- Relative stroke size.
- Baseline.
- Spatial proximity.
- Writing direction.
- Struktur dua dimensi ekspresi.

Gunakan debounce awal sekitar 1.200 milidetik
setelah aktivitas menulis terakhir.

Setiap stroke baru yang relevan harus memperbarui
proses pengelompokan.

Jangan hanya mengandalkan waktu karena pengguna dapat
berhenti sejenak ketika sedang berpikir.

Bedakan:

- Dua goresan yang membentuk simbol +.
- Dua garis yang membentuk =.
- Beberapa angka yang membentuk bilangan 123.
- Angka 2 sebagai pangkat.
- Angka 2 sebagai digit biasa.
- Garis pecahan.
- Garis minus.
- Dua ekspresi pada baris berbeda.
- Coretan geometri dan tulisan matematika.

Jika pengguna menulis kembali di dekat ekspresi
yang sudah dirapikan, dukung pengeditan atau
pengelompokan ulang tanpa kehilangan data asli.

## SI-11 HANDWRITING RECOGNITION RESEARCH — PARTIAL

Bukti dan batas uji di SMART-INK-CHECKPOINT.md, kelompok SI terkait.

1–7 · smartInk.js, osnScratchpad.js, tes algoritme dan browser

Lakukan penelitian teknis terhadap model pengenalan
tulisan tangan yang dapat dijalankan secara lokal.

Prioritaskan:

- Gratis untuk penggunaan operasional.
- Lisensi yang jelas.
- Kompatibel dengan aplikasi web.
- Dukungan CPU/WASM.
- Ukuran model yang wajar.
- Tidak memerlukan server inference berbayar.
- Dapat dijalankan pada laptop siswa.
- Mendukung tulisan angka dan operator matematika.
- Memiliki sumber dan dokumentasi tepercaya.

Evaluasi kandidat teknologi:

https://github.com/microsoft/onnxruntime

https://github.com/tensorflow/tfjs

https://github.com/huggingface/transformers.js

https://github.com/KaTeX/KaTeX

https://github.com/arnog/mathlive

Cari dan evaluasi model handwriting recognition,
online mathematical expression recognition, dan
model yang menggunakan data stroke jika tersedia.

Pelajari kemungkinan penggunaan dataset berikut:

- MNIST
- EMNIST
- CROHME
- MathWriting

Periksa lisensi dataset, bobot model, dan source code
secara terpisah sebelum penggunaan.

Buat tabel evaluasi kandidat dengan:

- Nama model.
- URL sumber.
- Lisensi.
- Ukuran unduhan.
- Jenis input.
- Dukungan simbol.
- Dukungan ekspresi.
- Runtime.
- Kebutuhan memori.
- Kelebihan.
- Keterbatasan.
- Hasil benchmark aktual apabila diuji.

ONNX Runtime dan TensorFlow.js merupakan runtime.
Pastikan tersedia bobot model yang benar-benar
dapat digunakan untuk pengenalan.

Jangan menganggap model pengenalan digit tunggal
otomatis dapat mengenali ekspresi matematika kompleks.

Jangan menggunakan endpoint tidak resmi yang
bergantung pada layanan pihak ketiga.

Hindari penggunaan API berbayar tanpa persetujuan.

Jika model kompleks belum layak digunakan, tetap
implementasikan pengenalan dasar dengan algoritma
lokal atau model simbol yang dapat diverifikasi.

Gunakan fallback yang transparan untuk kasus yang
belum didukung.

## SI-12 SYMBOL RECOGNITION — PARTIAL

Bukti dan batas uji di SMART-INK-CHECKPOINT.md, kelompok SI terkait.

1–7 · smartInk.js, osnScratchpad.js, tes algoritme dan browser

Implementasikan dukungan secara bertahap.

PRIORITAS A — WAJIB DIUSAHAKAN TERLEBIH DAHULU

Angka:

0 1 2 3 4 5 6 7 8 9

Operator:

+ − × ÷ =

Simbol:

( ) . , /

Ekspresi sederhana:

1+2=
12+34=46
100−25=75
3×4=12
10÷2=5
12345
−12
3/4
0,75

PRIORITAS B — MATEMATIKA MENENGAH

- Huruf x, y, z, a, b, c.
- Pangkat.
- Subscript.
- Variabel.
- Persamaan.
- Pertidaksamaan.
- Pecahan bertingkat.
- Akar kuadrat.
- Persentase.
- Nilai mutlak.

Contoh:

x² + 2x + 1
a² + b² = c²
x ≥ 10
√144
(x+1)/(x−1)

PRIORITAS C — MATEMATIKA OLIMPIADE

- Sigma.
- Pi.
- Faktorial.
- Kongruensi modulo.
- Simbol himpunan.
- Kombinasi.
- Permutasi.
- Pecahan kompleks.
- Persamaan multiline.

Laporkan dukungan aktual untuk setiap kategori.

Jangan memberikan kesan bahwa simbol tertentu telah
didukung apabila belum dapat dikenali dengan benar.

## SI-13 MATHEMATICAL CONTENT PRESERVATION — VERIFIED

Bukti dan batas uji di SMART-INK-CHECKPOINT.md, kelompok SI terkait.

1–7 · smartInk.js, osnScratchpad.js, tes algoritme dan browser

ATURAN PALING PENTING:

Smart Ink hanya merapikan tulisan pengguna.

Jika pengguna menulis:

1 + 2 = 5

Maka hasil konversinya harus tetap:

1 + 2 = 5

Jika pengguna menulis:

1 + 2 =

Maka hasil konversinya harus tetap:

1 + 2 =

Jangan menambahkan jawaban.
Jangan menyelesaikan persamaan secara otomatis.
Jangan mengoreksi hasil perhitungan pengguna.
Jangan menggunakan kunci jawaban soal sebagai
dasar pengenalan tulisan.

Jangan mengubah jawaban pada kolom latihan tanpa
tindakan eksplisit pengguna.

Gunakan KaTeX untuk rendering formula yang sudah
berhasil dikenali.

Batasi perintah LaTeX yang diperbolehkan.
Gunakan trust:false dan validasi input.
Tangani kegagalan parsing secara aman.
Pertahankan teks atau stroke asli jika rendering gagal.

## SI-14 CONFIDENCE AND CORRECTION SYSTEM — PARTIAL

Bukti dan batas uji di SMART-INK-CHECKPOINT.md, kelompok SI terkait.

1–7 · smartInk.js, osnScratchpad.js, tes algoritme dan browser

Pengguna telah memilih sistem otomatis berikut.

Jika pengenalan memiliki keyakinan yang cukup tinggi,
ubah tulisan secara otomatis menjadi rumus rapi.

Jika pengenalan ambigu, munculkan pilihan kecil di
dekat posisi coretan.

Jika pengenalan rendah, pertahankan coretan asli.

Target kebijakan awal:

- ≥95%: konversi otomatis.
- 70–94%: tampilkan kandidat.
- <70%: pertahankan tulisan asli.

Gunakan batas tersebut hanya sebagai target awal.

Kalibrasikan terhadap data pengujian aktual.
Jangan menampilkan persentase buatan atau menganggap
skor heuristik sebagai probabilitas terkalibrasi.

Contoh ambiguitas:

- 0, O, lingkaran.
- 1, l, garis vertikal.
- 2, Z.
- 5, S.
- 6, G.
- 8, B.
- x, ×.
- Minus dan garis pecahan.

Sediakan:

- Pilihan kandidat.
- Pertahankan tulisan asli.
- Edit simbol.
- Urungkan konversi.
- Pulihkan goresan asli.
- Nonaktifkan Smart Ink.

Jangan menampilkan modal besar untuk setiap simbol.

Pastikan konversi otomatis dapat dibatalkan dalam
satu tindakan yang mudah dijangkau.

Hasil inference lama harus dibatalkan atau diabaikan
ketika pengguna mengubah coretan, menghapus objek,
berpindah soal, melakukan undo atau keluar dari sesi.

## SI-15 SMART GEOMETRY — PARTIAL

Bukti dan batas uji di SMART-INK-CHECKPOINT.md, kelompok SI terkait.

1–7 · smartInk.js, osnScratchpad.js, tes algoritme dan browser

Implementasikan pengenalan bentuk otomatis secara lokal.

Prioritas pertama:

- Garis horizontal.
- Garis vertikal.
- Garis diagonal.
- Lingkaran.
- Elips.
- Segitiga.
- Persegi.
- Persegi panjang.
- Panah.

Prioritas selanjutnya:

- Poligon.
- Sumbu koordinat.
- Garis sejajar.
- Garis tegak lurus.
- Busur.
- Sudut.

Evaluasi algoritma:

- Least-squares line fitting.
- Circle fitting.
- Ellipse fitting.
- Circularity.
- Convex hull.
- Curvature analysis.
- Polygon simplification.
- Corner detection.
- Angle tolerance.
- Bounding box analysis.

Untuk lingkaran:

- Periksa tingkat penutupan goresan.
- Hitung titik pusat.
- Hitung radius.
- Ukur variasi jarak terhadap pusat.
- Bandingkan kandidat lingkaran dan elips.
- Pilih bentuk hanya jika bukti mencukupi.
- Pertahankan posisi dan ukuran yang mendekati
  gambar asli pengguna.

Perhatikan perbedaan antara simbol angka 0 dan
objek lingkaran geometri.

Gunakan konteks tulisan, ukuran, posisi dan mode alat.

Sediakan Draw and Hold.

Jika pengguna menggambar bentuk lalu menahan mouse
sekitar 500 milidetik tanpa pergerakan berarti,
tampilkan pratinjau bentuk yang dirapikan.

Jika pengguna melanjutkan gerakan, batalkan pratinjau
dan lanjutkan goresan asli.

Sediakan undo untuk setiap konversi bentuk.

## SI-16 EDITABLE OBJECTS — PARTIAL

Bukti dan batas uji di SMART-INK-CHECKPOINT.md, kelompok SI terkait.

8–10 · OsnScratchpad.jsx, CSS, uji browser dan IDB

Setiap hasil pengenalan harus menjadi objek yang
dapat dikelola.

Sediakan kemampuan:

- Select.
- Move.
- Resize.
- Delete.
- Duplicate.
- Rotate untuk bentuk yang relevan.
- Edit warna.
- Edit ketebalan.
- Edit teks atau rumus.
- Kembali ke tulisan asli.

Evaluasi penggunaan bounding box dan control handles.

Gunakan ID unik dan stabil.

Pertahankan riwayat transformasi agar undo dan redo
tetap benar setelah objek dipindahkan.

Pastikan objek tidak bergeser ketika ukuran layar,
zoom, layout atau fullscreen berubah.

## SI-17 SMART ALIGNMENT — PARTIAL

Bukti dan batas uji di SMART-INK-CHECKPOINT.md, kelompok SI terkait.

8–10 · OsnScratchpad.jsx, CSS, uji browser dan IDB

Rapikan tulisan matematika menggunakan:

- Baseline alignment.
- Konsistensi ukuran angka.
- Jarak antaroperator.
- Jarak antarvariabel.
- Jarak antarbaris.
- Penjajaran tanda sama dengan.
- Struktur pangkat dan subscript.

Pertahankan struktur matematika dua dimensi.

Jangan meratakan pangkat menjadi digit biasa.
Jangan menggabungkan pembilang dan penyebut.
Jangan menimpa objek lain pada kanvas.

Jika normalisasi akan menyebabkan objek bertabrakan,
tawarkan pratinjau atau biarkan pengguna mengaturnya.

## SI-18 TOOLBAR REDESIGN — IMPLEMENTED

Bukti dan batas uji di SMART-INK-CHECKPOINT.md, kelompok SI terkait.

8–10 · OsnScratchpad.jsx, CSS, uji browser dan IDB

Gunakan screenshot GrammarQuest yang diberikan
pengguna sebagai dasar evaluasi.

Masalah toolbar sekarang adalah terlalu banyak tombol
besar dan ruang vertikal yang terbuang.

Rancang toolbar yang ringkas, elegan dan mudah dipakai.

Pertahankan identitas:

- Newsreader.
- IBM Plex Sans.
- Warna krem–marun.
- Logo asli Garuda.
- Gaya editorial.
- Ikon garis profesional.

Warna:

Primary #822D38
Dark maroon #591F29
Paper #F8F4EC
Surface #FFFDF8
Ink #292522
Muted #756B63
Success #397154

Gunakan pengelompokan alat:

GRUP 1 — WRITING

- Pena.
- Penghapus.
- Seleksi.
- Warna.
- Ketebalan.

GRUP 2 — INTELLIGENCE

- Natural Ink.
- Smart Ink.
- Smart Geometry.
- Pengaturan pengenalan.

GRUP 3 — NAVIGATION

- Undo.
- Redo.
- Zoom.
- Pan.
- Fullscreen.

GRUP 4 — MORE

- Jenis kertas.
- Hapus semua.
- Pengaturan tambahan.

Gunakan popover atau dropdown kecil untuk pilihan
yang jarang digunakan.

Warna pena ditampilkan sebagai indikator warna aktif.

Ketebalan menggunakan slider atau pilihan ringkas.

Tampilkan tooltip dan aria-label pada ikon.

Target tinggi area toolbar desktop sekitar 56–88px
apabila ruang mencukupi.

Pertahankan area sentuh yang nyaman.

Prioritaskan ruang untuk menulis dan berhitung.

## SI-19 CANVAS AND WORKSPACE EXPERIENCE — PARTIAL

Bukti dan batas uji di SMART-INK-CHECKPOINT.md, kelompok SI terkait.

8–10 · OsnScratchpad.jsx, CSS, uji browser dan IDB

Pertahankan mode:

- Standard 55:45.
- Writing 35:65.
- Focus Mode.
- Fullscreen.

Tambahkan apabila belum tersedia:

- Fullscreen khusus papan coretan.
- Kanvas yang dapat diperluas.
- Pan menggunakan space + drag.
- Zoom terpusat pada posisi cursor.
- Reset zoom.
- Fit to content.
- Pemindahan objek.
- Dukungan stylus.
- Dukungan touchpad.
- Dukungan sentuhan.

Sediakan jenis kertas:

- Polos.
- Kotak-kotak.
- Bergaris.
- Titik-titik.

Kanvas harus mempertahankan koordinat dunia yang
konsisten dan tidak bergantung pada ukuran layar.

Untuk infinite canvas, gunakan viewport dan
transformasi koordinat yang efisien.

Hindari membuat elemen grafis besar yang menghabiskan
memori tanpa kebutuhan.

Mobile:

- Papan coretan dapat dibuka secara khusus.
- Toolbar responsif.
- Tidak ada horizontal overflow.
- Pengguna dapat kembali ke soal dengan mudah.
- Coretan tetap tersimpan saat berganti tampilan.

## SI-20 KEYBOARD SHORTCUTS — IMPLEMENTED

Bukti dan batas uji di SMART-INK-CHECKPOINT.md, kelompok SI terkait.

8–10 · OsnScratchpad.jsx, CSS, uji browser dan IDB

Tambahkan keyboard shortcut sesuai kebutuhan:

Ctrl/Cmd + Z        Undo
Ctrl/Cmd + Shift + Z Redo
Ctrl/Cmd + Y        Redo
P                   Pen
E                   Eraser
V                   Selection
Space + Drag        Pan
Delete              Hapus objek terpilih
Escape              Batalkan alat atau seleksi aktif
Ctrl/Cmd + 0        Reset zoom kanvas jika sesuai

Aktifkan shortcut ketika fokus berada di area kanvas.

Jangan mengganggu pengetikan pada kolom jawaban,
kalkulator, input matematika, atau kontrol browser.

## SI-21 PERFORMANCE OPTIMIZATION — PARTIAL

Bukti dan batas uji di SMART-INK-CHECKPOINT.md, kelompok SI terkait.

8–10 · OsnScratchpad.jsx, CSS, uji browser dan IDB

Prioritaskan performa pada laptop siswa dengan
spesifikasi rendah hingga menengah.

Evaluasi penggunaan:

- requestAnimationFrame.
- Web Worker.
- WebAssembly.
- Lazy loading.
- Dynamic import.
- Model caching.
- IndexedDB.
- Pointer event coalescing.
- Spatial indexing jika diperlukan.

Target performa awal:

- Interaksi menggambar mendekati 60 FPS pada perangkat
  yang mendukung.
- Respons visual goresan secepat mungkin.
- Tidak ada pembekuan UI saat inference.
- Model pengenalan dimuat hanya ketika diperlukan.
- Coretan dasar langsung tersedia tanpa menunggu model.

Jangan melakukan render ulang seluruh halaman untuk
setiap titik pointer.

Hindari menjalankan inference pada setiap pixel
pergerakan mouse.

Gunakan pembatalan pekerjaan lama dan pembatasan
jumlah inference bersamaan.

Periksa memory leak, timer, event listener,
object URL dan Worker yang masih aktif.

Catat performa yang benar-benar terukur.

Jangan membuat laporan FPS atau latency palsu.

============================================================
## SI-22 Storage, privacy and recovery — PARTIAL

Bukti dan batas uji di SMART-INK-CHECKPOINT.md, kelompok SI terkait.
10 · osnScratchpad.js, IndexedDB reload and collision tests
============================================================

Pertahankan kompatibilitas IndexedDB yang sudah ada.

Setiap coretan harus terikat pada:

- Account ID.
- Level ID.
- Question ID.
- Session ID.
- Attempt apabila diperlukan.
- Object ID.
- Schema version.

Simpan apabila relevan:

- Raw stroke points.
- Smoothed points.
- Recognized symbol.
- Expression structure.
- Mathematical LaTeX.
- Confidence.
- Transformation.
- Warna.
- Ketebalan.
- Original data.
- Timestamp.

Gunakan migrasi data yang aman.

Jangan menghapus database lama untuk menyelesaikan
masalah kompatibilitas.

Tangani:

- Refresh.
- Pergantian akun.
- Perpindahan soal.
- Pengulangan soal.
- Storage quota penuh.
- Offline.
- IndexedDB failure.
- Browser tertutup.
- Dua tab aktif.
- Race condition.
- Data lama atau rusak.

Jangan mengirim tulisan tangan pengguna ke layanan
eksternal tanpa persetujuan.

Jangan menambahkan API key ke frontend.

Jangan mengubah skema Supabase tanpa kebutuhan nyata.

## SI-23 EXISTING FEATURES TO PROTECT — PARTIAL

Bukti dan batas uji di SMART-INK-CHECKPOINT.md, kelompok SI terkait.

11–12 · audit, regresi, laporan dan preview

Pertahankan seluruh fitur yang sudah bekerja:

- Login.
- Autentikasi Supabase.
- English 145 unit.
- English 1.450 soal.
- Listening.
- Study cards.
- XP dan progres English.
- 528 soal Matematika OSN.
- 66 level.
- Delapan soal setiap level.
- Sistem penguncian level.
- Lima tingkat kesulitan.
- Petunjuk bertahap.
- Tombol Belum Tahu.
- Dua putaran latihan.
- Nilai penuh untuk percobaan kedua yang benar.
- Nilai persentase pada peta.
- Timer opsional.
- Jurnal.
- Bookmark.
- Kalkulator.
- Keyboard angka.
- Materi video, teks dan contoh.
- Simulasi.
- Referensi kompetisi.
- Review coretan.

Jangan mengubah ID soal atau menghilangkan progres
siswa yang sudah tersimpan.

Hindari perubahan perilaku English yang tidak diminta.

## SI-24 MANDATORY TESTING — SMART INK — PARTIAL

Bukti dan batas uji di SMART-INK-CHECKPOINT.md, kelompok SI terkait.

11–12 · audit, regresi, laporan dan preview

Buat pengujian otomatis untuk:

A. Stroke processing

- Garis pendek.
- Garis panjang.
- Titik.
- Gerakan lambat.
- Gerakan cepat.
- Jitter tinggi.
- Stroke terputus.
- Stroke bertumpuk.

B. Mathematics recognition

- Digit 0 sampai 9.
- Angka multidigit.
- 1+2=
- 1+2=3
- 1+2=5
- 12+34=46
- 100−25
- −12
- 3/4
- 0,75
- x²
- x + y
- √144
- 2³
- Pecahan bertingkat.

C. Geometry

- Lingkaran rapi.
- Lingkaran berantakan.
- Lingkaran hampir tertutup.
- Elips.
- Segitiga.
- Persegi.
- Persegi panjang.
- Garis diagonal.
- Panah.
- Bentuk yang ambigu.

D. Ambiguity

- 0 dan O.
- 1 dan garis.
- 2 dan Z.
- 5 dan S.
- x dan ×.
- Minus dan garis pecahan.
- Lingkaran dan angka nol.

E. Interaction

- Menulis lalu undo.
- Menulis lalu redo.
- Menulis lalu menghapus.
- Konversi kemudian undo.
- Memulihkan tulisan asli.
- Berpindah soal saat inference berlangsung.
- Refresh setelah menggambar.
- Zoom kemudian menggambar.
- Fullscreen kemudian menggambar.
- Resize layout kemudian menggambar.

Untuk pengujian pengenalan:

Pisahkan data pengembangan dan evaluasi.

Gunakan data tulisan nyata yang memiliki izin sesuai
apabila tersedia.

Bedakan hasil pengujian sintetis, contoh yang dibuat
sendiri dan dataset tulisan tangan independen.

Laporkan:

- Jumlah sampel.
- Akurasi per simbol.
- Akurasi ekspresi utuh.
- Kesalahan klasifikasi.
- False positive pada bentuk.
- Rasio ekspresi yang perlu konfirmasi.
- Waktu inference.
- Penggunaan memori jika dapat diukur.

Jangan mengklaim pengenalan tulisan telah akurat
untuk semua pengguna hanya berdasarkan contoh sintetis.

## SI-25 BROWSER AND REGRESSION TESTING — PARTIAL

Bukti dan batas uji di SMART-INK-CHECKPOINT.md, kelompok SI terkait.

11–12 · audit, regresi, laporan dan preview

Uji dengan data demo.

Resolusi:

- 1920 × 1080
- 1440 × 900
- 1366 × 768
- 1024 × 768
- 768 × 1024
- 390 × 844
- 360 × 800

Periksa:

- Navigasi.
- Sidebar.
- Toolbar.
- Pergantian mode.
- Input keyboard.
- Pointer.
- Touch simulation.
- Fullscreen.
- Penyimpanan.
- Gambar.
- Undo.
- Redo.
- Zoom.
- Pan.
- Perpindahan soal.
- Feedback.
- Penilaian.
- Jurnal.
- Review coretan.
- Regresi English.
- Console error.
- Network failure.
- Overflow.
- Fokus keyboard.
- Reduced motion.

Jalankan pengujian yang tersedia:

npm run lint
npm run build
git diff --check
node --test audit/osn-scratchpad.test.mjs
node audit/osn-retry.mjs
node audit/osn-sequence.mjs
node audit/check-content.mjs

Periksa dan jalankan audit/osn-workbench.py sesuai
konfigurasi demo yang benar.

Tambahkan tes baru untuk Smart Ink dan Smart Geometry.

Perbaiki setiap kegagalan yang ditemukan.
Jalankan ulang tes yang terdampak.

Jangan menghapus assertion atau melemahkan pengujian
hanya agar pengujian terlihat lulus.

## SI-26 IMPLEMENTATION PHASES — PARTIAL

Bukti dan batas uji di SMART-INK-CHECKPOINT.md, kelompok SI terkait.

11–12 · audit, regresi, laporan dan preview

Kerjakan dengan urutan:

TAHAP 0
Audit kondisi awal dan checklist.

TAHAP 1
Perbaikan arsitektur stroke dan koordinat.

TAHAP 2
Natural Ink dan smoothing.

TAHAP 3
Smart Geometry, circle fitting dan Draw and Hold.

TAHAP 4
Pengelompokan stroke dan pengenalan simbol dasar.

TAHAP 5
Riset, integrasi dan evaluasi model tulisan tangan.

TAHAP 6
Konversi ekspresi serta rendering KaTeX.

TAHAP 7
Confidence, kandidat, koreksi dan pemulihan.

TAHAP 8
Seleksi, pengeditan dan transformasi objek.

TAHAP 9
Toolbar, fullscreen dan pengalaman mobile.

TAHAP 10
Autosave, kompatibilitas dan optimasi performa.

TAHAP 11
Pengujian integrasi dan regresi.

TAHAP 12
Dua audit akhir dan deployment sesuai izin.

Setiap tahap harus:

- Memiliki tujuan yang jelas.
- Memiliki kriteria penerimaan.
- Menggunakan implementasi yang relevan.
- Menjalankan pengujian terarah.
- Memperbaiki temuan.
- Meninjau perubahan.
- Menyimpan checkpoint.

Lanjutkan secara mandiri dari satu tahap ke tahap
berikutnya tanpa meminta konfirmasi rutin.

## SI-27 FAILURE HANDLING — VERIFIED

Bukti dan batas uji di SMART-INK-CHECKPOINT.md, kelompok SI terkait.

11–12 · audit, regresi, laporan dan preview

Jika suatu metode gagal:

1. Identifikasi akar masalah.
2. Periksa bukti teknis.
3. Evaluasi pendekatan alternatif.
4. Terapkan solusi yang sesuai.
5. Uji ulang.

Jika pengenalan ekspresi kompleks belum dapat
diselesaikan, lanjutkan seluruh fitur lain yang
masih dapat diimplementasikan.

Jangan mengganti fitur pengenalan dengan simulasi
yang memberi kesan seolah-olah AI sudah bekerja.

Jangan membuat hardcoded recognition khusus untuk
contoh 1+2= atau contoh pengujian lainnya.

Jangan menggunakan hasil pengujian yang sudah
diketahui sebagai jawaban model.

Pastikan fitur eksperimental mempunyai fallback.

Jika kredit atau waktu habis, simpan:

- Commit terakhir yang valid.
- Tahap terakhir.
- Checklist terbaru.
- Hasil pengujian.
- Kekurangan.
- Penyebab hambatan.
- Langkah lanjutan yang spesifik.

## SI-28 FINAL AUDIT — TWO INDEPENDENT PASSES — PARTIAL

Bukti dan batas uji di SMART-INK-CHECKPOINT.md, kelompok SI terkait.

11–12 · audit, regresi, laporan dan preview

AUDIT PERTAMA — ALGORITHM AND DATA

Periksa:

- Algoritma pengenalan.
- Integritas stroke.
- Pengenalan angka.
- Operator.
- Ekspresi.
- Lingkaran.
- Geometri.
- Confidence.
- Koreksi.
- Penyimpanan.
- Migrasi.
- Perlindungan data.
- Kebenaran isi matematika.

AUDIT KEDUA — USER EXPERIENCE AND INTEGRATION

Periksa:

- Penggunaan melalui halaman sebenarnya.
- Browser.
- Desktop.
- Mobile.
- Layout.
- Toolbar.
- Aksesibilitas.
- Keyboard.
- Performa.
- Regresi.
- Build.
- Lint.
- Konsistensi visual.
- Kesalahan console.

Jika agen tersedia, bagi pemeriksaan berdasarkan
tanggung jawab agar tidak terjadi pemeriksaan
berulang yang tidak perlu.

Koordinator bertanggung jawab atas keputusan akhir.

## SI-29 DEPLOYMENT — PARTIAL

Bukti dan batas uji di SMART-INK-CHECKPOINT.md, kelompok SI terkait.

11–12 · audit, regresi, laporan dan preview

Proyek produksi yang benar:

faganbelajarbahasainggris-x41s

Untuk perubahan desain:

- Siapkan pratinjau.
- Buka otomatis halaman latihan di Desktop Codex.
- Berikan tautan pratinjau yang jelas.
- Pastikan halaman yang dibuka adalah halaman
  pengerjaan soal yang sudah direvisi.
- Tunggu persetujuan desain sebelum merilis perubahan
  visual ke produksi.

Untuk perubahan fungsi yang sudah diizinkan:

- Deploy setelah pengujian lulus.
- Pastikan tidak membawa perubahan desain yang
  masih menunggu persetujuan.

Jika pengguna memberikan izin eksplisit untuk
langsung deploy seluruh perubahan, lakukan setelah
pengujian akhir lulus.

Verifikasi:

- Project ID.
- Commit SHA.
- Deployment READY.
- Domain produksi.
- Rute OSN.
- Bundle versi terbaru.
- Kemungkinan rollback.

Jangan membuat proyek Vercel baru.

## SI-30 FINAL COMPLETION REPORT — VERIFIED

Bukti dan batas uji di SMART-INK-CHECKPOINT.md, kelompok SI terkait.

11–12 · audit, regresi, laporan dan preview

Sebelum menjawab pengguna, baca kembali checklist
dan cocokkan dengan seluruh master prompt.

Buat laporan ringkas dalam Bahasa Indonesia.

Wajib mencakup:

1. Total persyaratan.
2. Jumlah fitur VERIFIED.
3. Jumlah fitur IMPLEMENTED.
4. Jumlah fitur PARTIAL.
5. Jumlah fitur TODO.
6. Jumlah fitur BLOCKED.
7. Kemampuan pengenalan yang benar-benar tersedia.
8. Akurasi yang benar-benar diukur.
9. Keterbatasan pengenalan.
10. Biaya API tambahan jika ada.
11. Pengujian yang dilakukan.
12. Bug yang ditemukan dan diperbaiki.
13. Commit terakhir.
14. Tautan pratinjau atau produksi.
15. Lokasi checkpoint.

Jangan mengklaim seluruh sistem selesai apabila
masih terdapat fitur yang belum tersedia.

Jangan menyatakan bebas bug secara mutlak.

Berikan informasi berdasarkan bukti aktual.

## SI-31 EXECUTION AUTHORIZATION — VERIFIED

Bukti dan batas uji di SMART-INK-CHECKPOINT.md, kelompok SI terkait.

11–12 · audit, regresi, laporan dan preview

Seluruh instruksi teknis dalam prompt ini merupakan
ruang lingkup pengerjaan yang telah diminta pengguna.

Mulai sekarang lakukan audit, penelitian, coding,
pengujian, perbaikan, integrasi dan persiapan rilis
secara mandiri.

Jangan berhenti setelah membuat rencana atau checklist.

Setelah checklist selesai dibuat, langsung lanjutkan
implementasi teknis sesuai tahapan.

Jangan hanya memberikan rekomendasi atau contoh kode
dalam percakapan.

Terapkan perubahan pada repository yang benar.

Gunakan keputusan teknis terbaik berdasarkan kondisi
kode, hasil penelitian, dan tujuan pengguna.

Gunakan Astra dengan effort MEDIUM.

Optimalkan penggunaan kredit.

Mulai pengerjaan sekarang.
