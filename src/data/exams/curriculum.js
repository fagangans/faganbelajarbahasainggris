import bank from './sourceBank.js';
import guide from './sourceGuide.js';
import { expansion } from './ieltsExpansion.js';
import { readingVariant, satVariant } from './expansion.js';

export const stages = [
  'Konsep', 'Contoh bertahap', 'Latihan terbimbing', 'Latihan mandiri',
  'Latihan berwaktu', 'Analisis kesalahan', 'Pengulangan berjarak', 'Evaluasi penguasaan',
];
export const programs = { sat: 'Digital SAT', ielts: 'IELTS Academic' };
const weekTitles = [
  'Makna dan detail', 'Ketepatan struktur', 'Bukti dan urutan', 'Interpretasi',
  'Bandingkan sumber', 'Uji batas klaim', 'Latihan campuran', 'Evaluasi',
];

const SAT = [
  [['R04','R01'], ['M01','M02','M03'], [7,8,1,2], [21,22,23]],
  [['R09','R10'], ['M04','M05'], [17,18,19,20], [24,25]],
  [['R02','R08'], ['M06','M07'], [3,4,15,16], [26,27]],
  [['R03','R05'], ['M08','M09','M10'], [5,6,9,10], [28,29,30,31]],
  [['R06','R07'], ['M11','M12','M13'], [11,12,13,14], [32,33,34]],
  [['R02','R03'], ['M14','M15','M16'], [], [35,36,37]],
  [Array.from({ length: 10 }, (_, i) => `R${String(i+1).padStart(2,'0')}`), ['M17','M18','M19'], [], [38,39,40]],
  [['R01','R03','R09'], ['M01','M08','M17'], [], []],
];
const schedule = {
  verbal: ['Senin', '19.00 WIB', 'Reading and Writing', '3:00 Persiapan · 10:00 Contoh terbimbing · 14:13 Latihan · 17:47 Koreksi', 853, 12],
  math: ['Rabu', '19.00 WIB', 'Math', '3:00 Persiapan · 8:00 Konsep · 15:55 Latihan · 18:05 Koreksi', 955, 10],
  mixed: ['Jumat', '19.00 WIB', 'Latihan campuran', '3:00 Persiapan · 5:00 Konsep · 7:07 Verbal · 9:33 Math · 20:20 Ulasan', 1000, 12],
  reading: ['Selasa', '07.00 WIB', 'Reading', '5:00 Teknik · 20:00 Membaca · 15:00 Koreksi · 5:00 Kosakata', 1200, 7],
  listening: ['Kamis', '07.00 WIB', 'Listening', '5:00 Prediksi · 20:00 Pratinjau dan dengar sekali · 15:00 Koreksi · 5:00 Dikte', 1200, 8],
  writing: ['Sabtu', '07.00 WIB', 'Writing', '20:00 Menulis · 25:00 Ulasan', 1200, 1],
  speaking: ['Minggu', '07.00 WIB', 'Speaking', '3:00 Persiapan · 13:00 Latihan · 10:00 Tinjau · 9:00 Model · 10:00 Ulang', 780, 1],
};
const readNotes = [
  'Tentukan subjek, verba, dan satu detail pada paragraf A.',
  'Cari bukti yang mendukung atau menyangkal klaim di teks R-A.',
  'Temukan gagasan tiap paragraf R-B sebelum mencocokkan judul.',
  'Cocokkan heading dan batasi inferensi pada bukti yang tersedia.',
  'Cocokkan ciri dengan orang atau objek yang disebutkan.',
  'Periksa pandangan penulis sebelum memilih Yes, No atau Not Given.',
  'Pindah antarjenis soal tanpa kehilangan lokasi bukti.',
  'Kerjakan teks baru dan ulangi jenis dengan hasil paling rendah.',
];
const listenNotes = [
  'Prediksi jenis data formulir dan tunggu koreksi terakhir.',
  'Mulai dari pintu masuk, lalu lacak posisi tiap ruangan.',
  'Pisahkan usulan, penolakan, dan keputusan dalam diskusi.',
  'Dengarkan kata benda yang melengkapi urutan proses.',
  'Tandai tanggung jawab dalam diskusi akademik.',
  'Ikuti urutan peta atau proses dari titik awal.',
  'Kerjakan beberapa jenis soal dari satu rekaman.',
  'Uji jenis Listening yang masih membutuhkan latihan.',
];
const writingNotes = [
  'Deskripsikan dua angka pada tabel dan tulis satu perbandingan.',
  'Tulis laporan Task 1 lengkap dengan overview dan dua kelompok detail.',
  'Buat kerangka kedua pandangan dan tulis satu paragraf Task 2.',
  'Tulis esai Task 2 lengkap dengan posisi dan contoh.',
  'Pilih pola utama dari dua visual yang sebanding.',
  'Susun solusi dan cek hubungan solusi dengan masalah.',
  'Latih perpindahan antara deskripsi data dan argumen.',
  'Revisi dua respons berbeda dengan rubrik.',
];
const speakNotes = [
  'Jawab pertanyaan personal dengan satu alasan atau contoh.',
  'Susun jawaban satu hingga dua menit dari catatan singkat.',
  'Berikan pendapat, alasan, contoh, dan batasnya.',
  'Latih ketiga bagian Speaking dalam satu sesi.',
  'Bandingkan dua kondisi sebelum menyimpulkan.',
  'Gunakan contoh hipotetis dengan kondisi yang jelas.',
  'Pilih struktur jawaban berdasarkan jenis pertanyaan.',
  'Revisi dua jawaban berbeda dengan rubrik.',
];
const writingIds = ['W1','W1','W2','W2','WX5','WX6','WX7','WX8'];
const speakingIds = [['S1'],['S2'],['S3'],['S1','S2','S3'],['SX5'],['SX6'],['SX7'],['SX8']];
const listeningIds = [
  [1,8],[9,16],[17,20],[21,24],
];
const range = (length, func) => Array.from({ length }, (_, index) => func(index));
const satId = (i) => `SAT-${String(i).padStart(3,'0')}`;
const idOf = (program, week, day) => `${program}-${week}-${day}`;

export const skills = Object.fromEntries([
  ...guide.skills.map(([id, title, concept]) => [id, { title, concept }]),
  ...[11,12].flatMap((page) => guide.pages[page].lines.flatMap((line, index, lines) => {
    const match = line.match(/^@(I[RLWS]\d)\s+\|\s+(.*)/);
    return match ? [[match[1], { title: match[2], concept: lines[index+1] }]] : [];
  })),
]);

function generateSatSession(week, mode, topics, start, subject) {
  const [, , title, , , count] = schedule[mode];
  const plannedCount = week === 1 && mode !== 'mixed' ? start.length : count;
  const versions = range(Math.max(0, plannedCount - start.length + (week === 1 ? 0 : 2)), (index) =>
    satVariant(topics[index % topics.length], 1 + (week-1)*100 + subject*30 + index));
  return {
    mode, topics, title, exercises: [...start.map(satId), ...versions.map((item) => item.id)],
    original: versions,
    goal: mode === 'math' ? 'Tunjukkan langkah dan periksa kembali satuan atau substitusi.' :
      'Tulis inti dalam 5–8 kata Inggris dan tunjukkan bukti yang mendukung jawaban.',
  };
}

function createWeeks(program) {
  const modes = program === 'sat' ? ['verbal','math','mixed'] : ['reading','listening','writing','speaking'];
  return weekTitles.map((title, index) => {
    const week = index + 1;
    const rows = program === 'sat' ? [
      generateSatSession(week, 'verbal', SAT[index][0], SAT[index][2], 0),
      generateSatSession(week, 'math', SAT[index][1], SAT[index][3], 1),
      generateSatSession(week, 'mixed', range(12, (i) => {
        const set = SAT[index][i<6 ? 0 : 1];
        return set[(i % 6) % set.length];
      }), [], 2),
    ] : ieltsWeek(week);
    return {
      week, title,
      sessions: rows.map((row, i) => {
        const mode = modes[i];
        const [day, time, name, minutes, seconds] = schedule[mode];
        const task2 = mode === 'writing' && [3,4,6,8].includes(week);
        return {
          id: idOf(program, week, mode), week, day, time, title: name, duration: 45,
          allocation: task2 ? '40:00 Menulis · 5:00 Koreksi' : minutes,
          timedSeconds: task2 ? 2400 : seconds,
          requires: index ? [idOf(program, index, mode)] : [],
          ...row,
        };
      }),
    };
  });
}

function ieltsWeek(week) {
  const readingSet = week < 3 ? 'RA' : 'RB';
  const readingStart = week === 2 || week === 3 ? range(7, (i) => `${readingSet}0${i+1}`) : [];
  const rVariants = range(week === 1 ? 3 : 7, (i) =>
    readingVariant(week*30 + i, week === 1 ? 'IR1' : ['IR1','IR2','IR3'][i%3]));
  if (week === 1) rVariants.unshift({
    id:'IELTS-X-RA-INTRO', skill:'IR1', original:true, passage:guide.passages.RA.slice(0,1),
    question:'According to paragraph A, what can make a playground stay warm after the air begins to cool?',
    options:{ A:'Dark paving releases stored solar energy slowly.', B:'Young trees release heat at night.', C:'Shaded seating makes the air hotter.' },
    answers:['A'], why:'Paragraf A menghubungkan panas yang tersisa dengan pelepasan energi oleh paving gelap.',
  });
  const section = week <= 4 ? week : [3,2,4,1][week-5];
  const [start, end] = listeningIds[section-1];
  const listeningSet = range(end-start+1, (i) => week <= 4 ? `L${String(start+i).padStart(2,'0')}` : `LX${section}-${i+1}`).filter((id) => week <= 4 || expansion[id]);
  return [
    { mode:'reading', topics:['IR1','IR2','IR3'], exercises:[...readingStart,...rVariants.map((item) => item.id)],
      original:rVariants, goal:readNotes[week-1] },
    { mode:'listening', topics:[`IL${section}`], exercises:listeningSet, audio:`L${week <= 4 ? '' : 'X'}${section}`,
      goal:listenNotes[week-1] },
    { mode:'writing', topics:[bank[writingIds[week-1]]?.skill ?? expansion[writingIds[week-1]].question.skill,'IW3'], exercises:[writingIds[week-1]], goal:writingNotes[week-1] },
    { mode:'speaking', topics:['IS1','IS2','IS3'], exercises:speakingIds[week-1], goal:speakNotes[week-1] },
  ];
}

export const curriculum = { sat:createWeeks('sat'), ielts:createWeeks('ielts') };
export const sessions = Object.values(curriculum).flat(2).flatMap((week) => week.sessions);
const originals = Object.fromEntries(sessions.flatMap((session) => session.original ?? []).map((item) => [item.id,item]));
export function exercise(id) {
  const item = bank[id] ?? expansion[id]?.question ?? originals[id];
  if (!item) return undefined;
  const publicItem = { ...item };
  delete publicItem.answers;
  delete publicItem.why;
  return publicItem;
}
export function originalFeedback(id) {
  const item = originals[id];
  return item ? { answers:item.answers, why:item.why } : expansion[id]?.feedback;
}

// Rank only observed skills. Keep the selected set stable once a learner starts it.
export function evaluationSet(session, progress) {
  if(session?.week!==8 || !session.id.startsWith('sat-'))return session
  const prior=progress.cursor[session.id]?.evaluation
  const stats={}
  for(const a of Object.values(progress.attempts)){
    if(!/^sat-[1-7]-/.test(a.session) || !skills[a.skill])continue
    const row=stats[a.skill]??={right:0,n:0}
    row.n++
    if(a.correct&&!a.unsure)row.right++
  }
  const select=(prefix)=>{
    const eligible=Object.keys(stats).filter(k=>k.startsWith(prefix)&&stats[k].n>=2)
      .sort((a,b)=>stats[a].right/stats[a].n-stats[b].right/stats[b].n || a.localeCompare(b))
    return eligible.length>=3?[eligible[0],eligible[1],eligible.at(-1)]:null
  }
  const verbal=select('R'), math=select('M')
  const mixed=session.mode==='mixed'
  const topics=prior??(mixed?(verbal&&math?[...verbal,...math]:[]):(session.mode==='math'?math:verbal)??[])
  if(!topics.length)return {...session,evaluation:[],goal:session.goal+' Belum cukup bukti untuk memilih tiga topik. Gunakan set dasar ini.'}
  const original=session.exercises.map((_,i)=>{
    const index=i%3+(mixed&&i>=6?3:0)
    return satVariant(topics[index],801+['verbal','math','mixed'].indexOf(session.mode)*30+i)
  })
  return {...session,topics,evaluation:topics,original,exercises:original.map(o=>o.id),
    goal:'Untuk setiap bidang, latih dua topik dengan akurasi terendah dan satu dengan akurasi tertinggi dari minggu 1–7. '+session.goal}
}
