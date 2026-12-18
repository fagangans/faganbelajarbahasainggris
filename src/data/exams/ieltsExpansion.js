const source = {
  LX1: {
    script: ['I first asked for Tuesday, but the hall is occupied then. We have confirmed the booking for Thursday at six fifteen. Please bring twelve name cards, although only ten visitors have confirmed. The coordinator will lend us a microphone. We need to bring our own laptops. After the session, collect your bags from the reception desk.'],
    entries: [
      ['Which day is the booking?', 'Thursday', 'Tuesday adalah usulan awal; pemesanan dikonfirmasi untuk Kamis.'],
      ['What time does it start?', ['6:15','18:15'], 'Waktu yang disebutkan adalah six fifteen.'],
      ['How many name cards should the group bring?', ['12','twelve'], 'Dua belas kartu diperlukan meskipun baru sepuluh pengunjung mengonfirmasi.'],
      ['What will the coordinator lend the group?', 'microphone', 'Koordinator meminjamkan mikrofon; peserta membawa laptop sendiri.'],
    ],
  },
  LX2: {
    script: ['You are at the south entrance of the research centre. Walk straight to reception. The first door on your left leads to the archive. The lift is directly opposite, on your right. Continue past reception and take the corridor at the rear. The seminar room is at the far left, and the staff kitchen is at the far right.'],
    entries: [
      ['Where is the archive?', 'A', 'Pintu pertama di kiri resepsionis.'],
      ['Where is the lift?', 'B', 'Lift tepat di seberang arsip, di sebelah kanan.'],
      ['Where is the seminar room?', 'C', 'Ruang seminar berada di ujung kiri bagian belakang.'],
      ['Where is the staff kitchen?', 'D', 'Dapur berada di ujung kanan bagian belakang.'],
    ],
  },
  LX3: {
    script: ['I considered measuring the number of customers, but we can already get that figure from the manager. Let us measure how long each customer waits instead. Nia will prepare the spreadsheet, but Arif will test it on Monday. They initially planned to review it separately. The tutor asked both students to check the first five entries together.'],
    entries: [
      ['What will the students measure? Complete the phrase: customer ____ times.', 'waiting', 'Mereka memilih mengukur berapa lama pelanggan menunggu.'],
      ['Who will prepare the spreadsheet?', 'Nia', 'Nia menyiapkan lembar kerja.'],
      ['Who will test the spreadsheet?', 'Arif', 'Arif menguji pada Senin.'],
      ['How many entries will the students check together?', ['5','five'], 'Tutor meminta pemeriksaan bersama atas lima entri pertama.'],
    ],
  },
  LX4: {
    script: ['The team first separated the dry seeds from the leaves with a sieve. They put the seeds in paper envelopes and recorded where each sample had been collected. Then they stored the samples in a cabinet with controlled temperature. Before spring planting, a volunteer tested a small group of seeds for germination.'],
    entries: [
      ['The team used a ____ to separate seeds from leaves.', 'sieve', 'Alat penyaring yang disebut pertama adalah sieve.'],
      ['The seeds were put in paper ____.', 'envelopes', 'Bentuk jamak disebut dalam rekaman.'],
      ['The samples were stored in a ____.', 'cabinet', 'Tempat penyimpanan berupa kabinet dengan suhu terkendali.'],
      ['A volunteer tested the seeds for ____.', 'germination', 'Tujuan uji adalah melihat perkecambahan.'],
    ],
  },
};

const open = {
  WX5: ['IW1', 'The two charts show average weekday use of a school library and a study room before and after new opening hours. Summarise the main features and make relevant comparisons. Write at least 150 words.',
    'Overall, afternoon use rose in both rooms after the opening hours changed, whereas morning use was largely stable. The largest gain was in the library, which recorded 20 more afternoon visitors.', 
    [['Location','Morning before → after','Afternoon before → after'],['Library','35 → 36','50 → 70'],['Study room','20 → 22','30 → 45']]],
  WX6: ['IW2', 'Many students find it difficult to concentrate in shared study spaces. What causes this problem, and what can schools do to solve it? Write at least 250 words.',
    'Shared rooms often serve conflicting purposes. Reserving a quiet zone gives students a practical alternative, while a separate group area allows discussion to continue. Rules should be displayed at each entrance.'],
  WX7: ['IW1', 'The table shows how many residents borrowed tools in two months. Summarise the main features and make relevant comparisons. Write at least 150 words.',
    'Overall, borrowing expanded in July, with the largest rise among gardening tools. The number of woodworking loans changed comparatively little.',
    [['Item group','June','July'],['Gardening','35','55'],['Woodworking','30','34'],['Painting','20','29']]],
  WX8: ['IW2', 'Some schools require students to complete a group project. Do the benefits of this requirement outweigh the drawbacks? Give reasons and relevant examples. Write at least 250 words.',
    'Group projects can teach students to coordinate work, but one grade can conceal unequal effort. In my view, the benefits outweigh the drawbacks if teachers assess both the shared product and each student’s contribution.'],
  SX5: ['IS3', 'How does learning from a mentor differ from learning with classmates? Give a specific example.',
    'A mentor can diagnose a mistake quickly, while classmates may offer several ways to approach it. For example, my teacher identified a keyboard error, but a classmate showed me a shorter practice routine.'],
  SX6: ['IS3', 'How would students learn practical skills if their schools had limited equipment?',
    'Schools could organise rotating practice groups. Students could prepare by watching a demonstration and then use their short equipment slot for one measurable task. This works best when each group gets direct feedback.'],
  SX7: ['IS2', 'Describe a time when you learned something by correcting a mistake. Say what happened, how you noticed the problem, and what you changed.',
    'I once sorted dates as plain text in a spreadsheet. When April came before January, I checked the format, converted the entries to dates, and tested the order with three new entries.'],
  SX8: ['IS1', 'What skill do you practise regularly? Has your way of practising it changed?',
    'I practise sketching several times a week. I used to draw only finished pictures, but now I spend ten minutes on one shape before attempting a full scene.'],
};

const planChoices = { A:'Left of reception', B:'Right of reception', C:'Back left', D:'Back right' };

export const listeningScripts = Object.fromEntries(Object.entries(source).map(([id, value]) => [id,value.script]));
const listeningItems = Object.entries(source).flatMap(([section, value]) =>
  value.entries.map(([question, answer, why], index) => {
    const id = `${section}-${index+1}`;
    const skill = `IL${section.at(-1)}`;
    const options = section === 'LX2' ? planChoices : undefined;
    return [id, { question:{ id, question, skill, original:true, ...(options ? { options } : { limit:'word-number' }) },
      feedback:{ answers:Array.isArray(answer) ? answer : [answer], why } }];
  }));
const openItems = Object.entries(open).map(([id, [skill, question, model, table]]) => [id, {
  question:{ id, skill, question, ...(table ? { table } : {}), type:'open', original:true },
  feedback:{ model:[model], excerpt:true, why:'Bandingkan struktur model, lalu tambahkan bukti dan detail dari respons sendiri.' },
}]);
export const expansion = Object.fromEntries([...listeningItems,...openItems]);
