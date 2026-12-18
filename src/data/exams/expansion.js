const settings = [
  ['school library', 'student surveys'], ['city archive', 'visitor interviews'],
  ['science museum', 'observation logs'], ['sports club', 'attendance records'],
  ['community garden', 'weekly diaries'], ['art centre', 'booking reports'],
  ['repair café', 'follow-up calls'], ['language centre', 'course evaluations'],
  ['music school', 'practice journals'], ['bus station', 'passenger counts'],
  ['wildlife centre', 'camera reports'], ['swimming pool', 'entry records'],
];

const verbal = {
  R01: (s, evidence) => [`The ${s} first counted visits. Later, it also used ${evidence} to learn why people returned. Which choice states the main idea?`,
    ['The centre added a way to understand repeat visits.', 'The centre closed after counting visits.', 'Every visitor returned.', 'The centre no longer studies visitors.'],
    'Kalimat pertama menjelaskan ukuran awal, lalu kalimat kedua menambah cara mengetahui alasan orang kembali. Opsi lain menambah klaim yang tidak tersurat.'],
  R02: (s, evidence) => [`A manager at the ${s} claims that reminders reduced missed bookings. Which finding from ${evidence} most directly supports the claim?`,
    ['The share of missed bookings fell after reminders began.', 'More visitors used the busiest room.', 'The manager sent reminders in English.', 'The booking form asks for an email address.'],
    'Bandingkan proporsi yang terlewat sebelum dan sesudah pengingat. Opsi lain tidak mengukur perubahan tersebut.'],
  R03: (s, evidence) => [`The ${s} extended its opening hours. According to ${evidence}, some visitors entered during the extra hour. What can reasonably be inferred?`,
    ['The extra hour was used by at least some visitors.', 'The centre earned more than it spent.', 'Everyone needed the extra hour.', 'No visitors entered before the extra hour.'],
    'Kata “some” mendukung adanya pengguna. Teks tidak membuktikan laba atau kebiasaan semua orang.'],
  R04: (s, evidence) => [`The ${s} planned to discard its old ${evidence}, but a volunteer persuaded the manager to retain them. What does “retain” most nearly mean?`,
    ['Keep', 'Discard', 'Count', 'Create'],
    'Kata “but” menandai kontras. Lawan tindakan membuang di sini adalah menyimpan.'],
  R05: (s, evidence) => [`The ${s} found that visitors wanted clearer signs. For example, ${evidence} showed that people frequently asked how to reach the exit. What is the function of the second sentence?`,
    ['It illustrates the problem with a specific example.', 'It introduces an unrelated venue.', 'It disproves the first sentence.', 'It states that the signs were replaced.'],
    'Frasa “for example” mengantar bukti spesifik berupa pertanyaan pengunjung.'],
  R06: (s, evidence) => [`Text 1: The ${s} should publish ${evidence} to improve transparency. Text 2: Publishing summaries is useful, but names should stay private. How would the second author respond to the first?`,
    ['Agree with sharing findings while adding a privacy condition.', 'Reject sharing any findings in all cases.', 'Argue that names should always be published.', 'Claim the reports do not exist.'],
    'Teks kedua menerima manfaat publikasi, tetapi memberi batas terkait nama.'],
  R07: (s, evidence) => [`Notes: The ${s} opened in 2015. A study used ${evidence}. The study covered October only. Which sentence emphasises the scope of the study period?`,
    [`The study at the ${s} was limited to October.`, `The ${s} opened in 2015.`, `The study made use of ${evidence}.`, 'The study covered several months.'],
    'Tujuan meminta batas periode. Hanya kalimat tentang Oktober yang tepat sekaligus memenuhi tujuan itu.'],
  R08: (s, evidence) => [`The ${s} initially expected the change to save staff time. ____, ${evidence} revealed that more staff needed to answer questions. Which transition best fits?`,
    ['However', 'Therefore', 'Similarly', 'For instance'],
    'Temuan berlawanan dengan harapan. Pilih kontras, bukan akibat, kesamaan atau ilustrasi.'],
  R09: (s, evidence) => [`The ${s} had already closed ____ the team finished reviewing its ${evidence}. Which completion joins two independent clauses correctly?`,
    ['for the day; later,', 'for the day, later,', 'for the day later,', 'for the day later; and,'],
    'Kedua sisi mempunyai subjek dan verba. Titik koma menghubungkan keduanya dan koma memisahkan “later” sebagai pengantar.'],
  R10: (s, evidence) => [`The folder of ${evidence} from the ${s} ____ on the desk now. Which choice conforms to standard written English?`,
    ['is', 'are', 'were', 'have been'],
    'Subjek tunggalnya “folder” dan “now” menempatkan keadaan pada saat sekarang.'],
};

const math = {
  M01: (n) => [`If 3x + 4 = ${3*n+4}, what is x?`,n,n+4,n-4,3*n,`Kurangi 4 pada kedua ruas lalu bagi dengan 3.`],
  M02: (n) => [`What is the slope through (1, 4) and (3, ${4+2*n})?`,n,-n,2*n,n+2,`Selisih y dibagi selisih x menghasilkan ${2*n}/2.`],
  M03: (n) => [`A rental costs C(h) = ${n} + 3h dollars. What is the charge before any hourly costs?`,n,3,n+3,3*n,`Hitung C(0). Koefisien 3 adalah tarif per jam.`],
  M04: (n) => [`If x + y = ${n+3} and x + 2y = ${2*n+3}, what is y?`,n,3,n+3,2*n+3,`Kurangi persamaan kedua dengan persamaan pertama untuk menghilangkan x.`],
  M05: (n) => [`If −2x > −${2*n}, what is the complete solution?`,`x < ${n}`,`x > ${n}`,`x < −${n}`,`x > −${n}`,`Saat membagi dengan −2, balik tanda pertidaksamaan.`],
  M06: (n) => [`For x > 0, simplify √(${n*n}x⁴).`,`${n}x²`,`${n}x⁴`,`${n*n}x²`,`${n}x`,`Akar koefisien kuadrat adalah ${n}; akar x⁴ adalah x².`],
  M07: (n) => [`What is the smaller solution of |x − ${n}| = 3?`,n-3,n+3,n,3-n,`Dua kasus memberi x = ${n} ± 3. Ambil yang lebih kecil.`],
  M08: (n) => [`What is the x-coordinate of the vertex of f(x) = (x − ${n})² + 2?`,n,-n,2,0,`Suku kuadrat minimum saat x − ${n} = 0.`],
  M09: (n) => [`A cart moves ${60*n} metres in one minute. What is its speed in metres per second?`,n,60*n,n+60,2*n,`Satu menit adalah 60 detik. Bagi jarak dengan 60.`],
  M10: (n) => [`A bag originally cost $${10*n}. What is its price after a 20% discount?`,8*n,2*n,12*n,10*n,`Harga akhir 80% dari harga semula.`],
  M11: (n) => [`What is the median of ${n-2}, ${n}, ${n+1}, ${n+3}, and ${n+10}?`,n+1,n,n+3,n+10,`Ada lima data yang sudah diurutkan; ambil nilai ketiga.`],
  M12: (n) => [`A model predicts y = 2x. For x = ${n}, observed y is ${2*n-3}. What is observed minus predicted?`,-3,3,2*n,2*n-3,`Kurangi prediksi ${2*n} dari pengamatan ${2*n-3}.`],
  M13: (n) => [`A group has ${n} beginners and ${n+2} advanced members. Five beginners own a kit. Given that a randomly chosen member is a beginner, what is the probability they own a kit?`,`5/${n}`,`5/${2*n+2}`,`5/${n+2}`,`1/${n}`,`Syarat “beginner” menetapkan penyebut ${n}. Ada lima pemilik kit.`],
  M14: (n) => [`Support is estimated at ${40+n}% with a margin of error of 3 percentage points. What is the upper endpoint?`,43+n,37+n,40+n,46+n,`Tambah tiga poin persentase pada taksiran untuk batas atas.`],
  M15: (n) => [`${n*10} students chose whether to join a club. Members scored higher. Why is this evidence insufficient to establish that the club caused higher scores?`,
    'Students selected their own groups.','No students joined.','The two groups had identical scores.','A random experiment assigned students.',`Pemilihan sendiri membuka kemungkinan faktor lain, misalnya motivasi awal.`],
  M16: (n) => [`The sides of a cube are ${n} cm long. What is its volume in cubic centimetres?`,n**3,n*n,6*n*n,12*n,`Volume kubus adalah sisi pangkat tiga.`],
  M17: (n) => [`Similar triangles have corresponding bases of ${n} and ${2*n}. A side of the smaller triangle is ${n+3}. What is the corresponding side of the larger triangle?`,2*(n+3),n+3,3*(n+3),n+6,`Rasio sisi besar terhadap sisi kecil adalah 2.`],
  M18: (n) => [`A right triangle has hypotenuse ${5*n}. The side opposite an acute angle is ${3*n}. What is the sine of that angle?`,'3/5','4/5','3/4','5/3',`Sinus memakai sisi depan dibagi sisi miring.`],
  M19: (n) => [`A circle has radius ${n} cm. What is the area, in square centimetres, of a 90-degree sector?`,
    `${n*n}π/4`,`${n*n}π/2`,`${n*n}π`,`${n}π/4`,`Sudut 90° adalah seperempat putaran. Ambil seperempat luas lingkaran.`],
};

export function satVariant(skill, version) {
  const settingsIndex = version % settings.length;
  const cycle = Math.floor(version / settings.length) + 1;
  const verbalContext = settings[settingsIndex].map((text, index) => cycle === 1 ? text : index === 0 ? `${text} in district ${cycle}` : text);
  const [question, right, ...rest] = verbal[skill]
    ? verbal[skill](...verbalContext)
    : math[skill]((skill === 'M14' ? version % 47 : version) + (skill === 'M04' ? 7 : 6));
  const choices = Array.isArray(right) ? right : [right, ...rest.slice(0, 3)];
  const shift = version % choices.length;
  const options = Object.fromEntries(choices.map((_, index) => ['ABCD'[index], String(choices[(index + shift) % choices.length])]));
  return {
    id: `SAT-X-${skill}-${version}`, skill, question, options, original: true,
    answers: ['ABCD'[(choices.length - shift) % choices.length]], why: rest.at(-1),
  };
}

// Independent mini-passages. Each row records the exact evidence for three different tasks.
const readings = [
  ['At dawn, volunteers counted 41 nests on the beach. After sunset they marked turtle tracks without touching the eggs. The coordinator advises leaving all nests in place.', 'Monitoring turtles without disturbance', 'Moving eggs to a hatchery', 'Volunteers should relocate the nests.', 'NO', 'nests',41,'“Leaving all nests in place” berarti membiarkan sarang di tempatnya.'],
  ['The orchard tested 18 strips of wildflowers between rows of trees. Bees visited the planted rows more often. The grower argues that fruit yield needs separate measurement.', 'Bee visits and the limits of the evidence', 'A measured rise in fruit production', 'More evidence is needed about fruit production.', 'YES','strips',18,'Số lượt ong đến không đo trực tiếp sản lượng quả.'],
  ['A local archive digitised 62 maps. Staff retained the originals because watermarks were visible only under angled light. The curator supports keeping paper copies.', 'Why digital copies cannot replace every original','The cost of restoring faded ink','The curator prefers cotton gloves to rubber ones.','NOT GIVEN','maps',62,'Bài nêu lý do giữ bản giấy nhưng không so sánh găng tay.'],
  ['A ferry trial added 12 evening trips. Passenger numbers rose, but fuel use also increased. The author recommends checking emissions before expanding the service.', 'Balancing ferry access and environmental costs','Replacing ferries with buses','The service should expand without further checks.','NO','trips',12,'“Before expanding” menunjukkan pemeriksaan harus mendahului perluasan.'],
  ['During a heatwave, staff measured 27 roofs. Pale tiles stayed cooler at noon, although the difference disappeared at night. The team suggests recording temperatures at several times.', 'Roof colour and time of day','Why night temperatures always differ','Measurements should cover more than one time of day.','YES','roofs',27,'Kontras siang dan malam mendukung beberapa waktu pengukuran.'],
  ['Researchers monitored 35 wells. Rainfall increased in April, but water levels rose only in June. The authors warn against assuming that a response is immediate.', 'A delayed change in groundwater','A permanent loss of rainfall','The deepest well was on a hill.','NOT GIVEN','wells',35,'Kedalaman dan letak sumur tidak dijelaskan.'],
  ['Of 46 pottery fragments, only a few carried paint. Chemical tests linked the clay to a nearby river. The archaeologist advises against using colour alone to trace origin.', 'Tracing pottery through its material','An exhibition of painted bowls','Colour alone is sufficient to identify origin.','NO','fragments',46,'“Against using colour alone” menolak dasar warna saja.'],
  ['The town planted 73 trees beside roads. Some died during the first dry season. The author proposes reporting survival alongside planting totals.', 'Measuring the longer-term success of planting','A ban on roadside planting','Survival should be included in reports.','YES','trees',73,'“Alongside” berarti kedua ukuran tetap dicatat.'],
  ['A choir rehearsed in 14 halls. Singers preferred rooms with a short echo, while listeners liked a longer one. The conductor recommends consulting both groups.', 'Two perspectives on concert acoustics','Training audiences to sing','The conductor favours wooden floors.','NOT GIVEN','halls',14,'Durasi gema dibahas, bahan lantai tidak.'],
  ['Biologists tagged 52 fish. Some tags stopped transmitting when the animals reached deeper water. The report cautions that silence does not prove death.', 'Interpreting missing tracking signals','A confirmed decline in fish survival','All silent tags indicate dead fish.','NO','fish',52,'Sinyal dapat hilang di air dalam.'],
  ['A bakery weighed 25 loaves immediately after baking and again after cooling. All lost moisture. Its manager recommends weighing at a consistent stage.', 'How cooling affects weight comparisons','A change to the flour supplier','Weighing should take place at the same stage.','YES','loaves',25,'Kelembapan berubah saat roti dingin.'],
  ['A language team collected 83 stories. Some narrators wanted their names included and others preferred anonymity. The editor recommends asking each contributor.', 'Respecting different preferences for attribution','Selecting the shortest recordings','The editor grew up in the village.','NOT GIVEN','stories',83,'Asal editor tidak disebut.'],
  ['Engineers compared 16 lamps. The brightest model used twice as much electricity as the most efficient one. They advise evaluating energy use as well as light output.', 'Choosing lamps using two criteria','How to recycle light bulbs','Brightness is the only consideration that matters.','NO','lamps',16,'“As well as” menambahkan ukuran kedua.'],
  ['In a park, 34 benches were moved into shade. More visitors sat down, but nearby paths also became busier. The planner argues that foot traffic may explain part of the increase.', 'An alternative explanation for increased use','The disappearance of walking routes','Changes in passing traffic could affect the findings.','YES','benches',34,'Perubahan arus pejalan kaki dapat memengaruhi penggunaan bangku.'],
  ['A seed bank stored 95 samples at low temperatures. Every spring, staff tested a handful for germination. The director supports regular checks rather than relying on storage dates.', 'Testing whether stored seeds remain viable','Selling seedlings to farmers','The director considers glass containers cheaper than plastic ones.','NOT GIVEN','samples',95,'Biaya wadah tidak dibandingkan.'],
  ['Students built 23 rain gauges. Those beside walls collected less water than those in the open. Their teacher recommends moving gauges away from structures.', 'How location affects rainfall measurements','Designing stronger walls','Gauges should be placed next to buildings.','NO','gauges',23,'“Away from structures” berarti menjauhi bangunan.'],
  ['A clinic translated 38 notices. Readers understood the words but sometimes missed the next step. The writer suggests adding a clear action to each notice.', 'Making translated notices actionable','Reducing the number of languages','Notices should say what readers need to do.','YES','notices',38,'“A clear action” menunjukkan tindakan yang diharapkan.'],
  ['A workshop repaired 67 bicycles. Some remained unused because their owners lacked a safe route. The author recommends checking actual use after repairs.', 'Looking beyond repair totals','Why parts have become cheaper','Most owners worked near the workshop.','NOT GIVEN','bicycles',67,'Tidak ada informasi lokasi kerja pemilik.'],
  ['A team surveyed 28 bridges after a storm. Rust appeared most often below joints, even on structures with fresh paint. The engineer proposes inspecting joints first.', 'Where to look for hidden corrosion','Painting bridges before a storm','Inspectors should prioritise joints.','YES','bridges',28,'“First” menandakan prioritas pemeriksaan.'],
  ['A studio tested 57 photographs under two lights. Colours appeared warmer under the older bulbs. Its director calls for standard lighting during comparisons.', 'Making colour comparisons fair','The age of the photographers','The studio has already bought new lamps.','NOT GIVEN','photographs',57,'Anjuran pencahayaan seragam tidak membuktikan pembelian lampu.'],
  ['A school installed 39 meters to track water consumption. Weekend use revealed a leak near the gym. The caretaker recommends checking outside school hours.', 'Finding waste through unusual timing','Expanding the school gym','Only school hours are worth checking.','NO','meters',39,'Kebocoran terungkap pada akhir pekan.'],
  ['Botanists examined 76 leaves from a single tree. Those near the top were thicker. The authors argue that one tree cannot represent an entire forest.', 'Limits of a sample from one tree','The disappearance of a forest','The findings should apply to every forest.','NO','leaves',76,'Sampel hanya berasal dari satu pohon.'],
  ['Editors compared 32 translations. Readers liked short sentences, yet misunderstood some technical terms. The editor recommends explaining unfamiliar words.', 'Making specialist language easier to understand','How translators set their prices','The editor thinks difficult words need explanations.','YES','translations',32,'“Explaining unfamiliar words” mendukung pernyataan.'],
  ['Volunteers surveyed 54 ponds at midday. A second visit at dusk revealed more frogs. The writer argues that surveys should cover both periods.', 'Choosing times for wildlife surveys','How artificial ponds are built','The volunteers travelled by train.','NOT GIVEN','ponds',54,'Cara perjalanan tidak dibahas.'],
]
export function readingVariant(version, skill){
  const week=Math.floor(version/30), i=version%30
  const index=week===1?i:3+(week-2)*3+Math.floor(i/3)
  const [base,heading,distractor,claim,truth,noun,count,reason]=readings[(index%readings.length+readings.length)%readings.length]
  let options,question,why,answer
  if(skill==='IR1'){
    const choices=[heading,distractor,'A comparison of annual budgets','The origins of a national law']
    const shift=(index+week+4)%4
    options=Object.fromEntries(choices.map((v,j)=>['ABCD'[(j+shift)%4],v]))
    answer='ABCD'[shift]
    question='Which heading best covers this paragraph?'
    why='Judul harus mencakup temuan dan tujuan penulis. Kalimat kuncinya berbunyi “'+base.split('. ').at(-1)+'”'
  }else if(skill==='IR2'){
    options={'YES':'YES','NO':'NO','NOT GIVEN':'NOT GIVEN'}
    question='Does this statement agree with the writer’s view? '+claim
    answer=truth
    why=reason
  }else{
    question='How many '+noun+' are mentioned in the study? Write ONE NUMBER.'
    answer=String(count)
    why='Cari bilangan yang langsung diikuti kata “'+noun+'” pada kalimat pertama.'
  }
  return {id:`IELTS-X-${skill}-${version}`,skill,question,passage:[base],original:true,...(options?{options}:{limit:1}),answers:[answer],why}
}
