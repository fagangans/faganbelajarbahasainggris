import { workedExample } from '../data/exams/examples.js';
import { useRef, useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import useGameStore from '../store/useGameStore';
import guide from '../data/exams/sourceGuide.js';
import { curriculum, evaluationSet, exercise, originalFeedback, programs, skills, stages } from '../data/exams/curriculum.js';
import { listeningScripts } from '../data/exams/ieltsExpansion.js';
import { readingVariant, satVariant } from '../data/exams/expansion.js';
import { addAttempt, answerCorrect, getReview, mastery, progressKey, readProgress, reviewAttempt, saveProgress } from '../data/exams/progress.js';
import './exam.css';

const loadFeedback = async (id) => originalFeedback(id) ?? (await import('../data/exams/sourceFeedback.js')).default[id];
const objectiveStages = new Set([2,3,4]);
const rubricLabels = ['Menjawab tugas secara utuh', 'Mengurutkan gagasan dengan jelas', 'Memberi contoh atau detail relevan', 'Memperbaiki kesalahan bahasa sasaran'];
const dateLabel = (value) => new Intl.DateTimeFormat('id-ID', { dateStyle:'medium' }).format(value);
const listeningAudio = (id) => `${import.meta.env.BASE_URL}garuda/listening/${id}.mp3`;

function ItemStimulus({ item, week }) {
  const passageKey = item.id.slice(0,2);
  const rawPassage = item.passage ?? guide.passages[passageKey];
  const passage = week === 1 && passageKey === 'RA' ? rawPassage.slice(0,1) : rawPassage;
  const map = /^LX2-|^L(?:09|1[0-2])$/.test(item.id);
  return <>
    {passage && <div className="exam-stimulus" lang="en">{passage.map((part) => <p key={part}>{part}</p>)}</div>}
    {item.table && <div className="exam-table"><table lang="en">
      <thead><tr>{item.table[0].map((value) => <th key={value} scope="col">{value}</th>)}</tr></thead>
      <tbody>{item.table.slice(1).map(([label,...values]) => <tr key={label}><th scope="row">{label}</th>
        {values.map((value, index) => <td key={index}>{value}</td>)}</tr>)}</tbody>
    </table></div>}
    {map && <figure className="exam-plan" lang="en">
      <figcaption>North ↑</figcaption><div>C · Back left</div><div>D · Back right</div>
      <div>Central gallery</div><div>A · Left of reception</div><div>B · Right of reception</div>
      <div>Entrance · South</div>
    </figure>}
  </>;
}

function Timer({ seconds }) {
  const [end, setEnd] = useState(null);
  const [remaining, setRemaining] = useState(seconds);
  useEffect(() => {
    if (!end) return;
    const id = window.setInterval(() => setRemaining(Math.max(0, Math.ceil((end-Date.now())/1000))), 250);
    return () => window.clearInterval(id);
  }, [end]);
  return <div className="exam-timer">
    <span>Waktu latihan <strong>{Math.floor(remaining/60)}:{String(remaining%60).padStart(2,'0')}</strong></span>
    {!end && <button type="button" onClick={() => setEnd(Date.now()+seconds*1000)}>Mulai timer</button>}
    {end && !remaining && <span role="status">Waktu habis. Kamu masih bisa menyimpan jawaban.</span>}
  </div>;
}

function Listening({ audio, week }) {
  const [failed, setFailed] = useState(false);
  return <div className="exam-listening">
    <p>Pratinjau {week <= 2 ? '45' : '30'} detik, lalu dengarkan sekali. Audio latihan menggunakan suara sintetis.</p>
    <audio controls aria-label="Audio latihan Listening" preload="metadata" src={listeningAudio(audio)}
      onError={() => setFailed(true)} onCanPlay={() => setFailed(false)} />
    {failed && <p role="alert">Audio gagal dimuat. Gunakan naskah di Analisis kesalahan dengan bantuan pembaca.</p>}
  </div>;
}

function Question({ item, week, mode, prior, onRecord, onNext, onRevise, revision, suppliedFeedback, review = false }) {
  const [draft, setDraft] = useState(prior?.answer ?? '');
  const [reason, setReason] = useState(prior?.reason ?? '');
  const [unsure, setUnsure] = useState(prior?.unsure ?? false);
  const [feedback, setFeedback] = useState(null);
  const [status, setStatus] = useState(prior ?? null);
  const [revised, setRevised] = useState(revision?.after ?? '');
  const [criteria, setCriteria] = useState(revision?.criteria ?? []);
  const [notice, setNotice] = useState('');
  const [moment] = useState(() => Date.now());
  const submitting = useRef(false);
  const open = item.type === 'open';
  const finished = useRef(null);

  useEffect(() => {
    if (!prior) return;
    let active = true;
    (suppliedFeedback ? Promise.resolve(suppliedFeedback) : loadFeedback(item.id))
      .then((result) => { if (active) setFeedback(result); })
      .catch(() => { if (active) setNotice('Pembahasan belum dapat dimuat. Muat ulang halaman untuk mencoba lagi.'); });
    return () => { active = false; };
  }, [item.id, prior, suppliedFeedback]);

  async function submit(event) {
    event.preventDefault();
    if (submitting.current || status || !draft.trim()) return;
    submitting.current = true;
    try {
      const source = suppliedFeedback ?? await loadFeedback(item.id);
      if (!source) throw new Error('Missing feedback');
      const result = { item:item.id, skill:item.skill, answer:draft.trim(), reason:reason.trim(), at:Date.now(),
        duration:Math.max(0, Math.round((Date.now()-moment)/1000)), unsure,
        correct:open ? null : answerCorrect(item,source.answers,draft), kind:open ? 'open' : mode };
      setFeedback(source);
      setStatus(result);
      onRecord(result);
      setNotice('');
      requestAnimationFrame(() => finished.current?.focus());
    } catch {
      setNotice('Jawaban belum tersimpan. Coba kirim lagi saat pembahasan dapat dimuat.');
    } finally {
      submitting.current = false;
    }
  }

  return <div className="exam-question">
    <ItemStimulus item={item} week={week} />
    <p className="exam-prompt" lang="en">{item.question}</p>
    {item.limit && <p> {item.limit === 'word-number' ? 'Maksimal satu kata dan/atau satu angka.' : `Maksimal ${item.limit} kata atau angka.`}</p>}
    {!status && <form onSubmit={submit}>
      {item.options ? <fieldset className="exam-options">
        <legend>Pilih jawaban</legend>
        {Object.entries(item.options).map(([key,text]) => <label key={key} lang="en">
          <input type="radio" name="exam-choice" value={key} checked={draft === key} onChange={() => setDraft(key)} required />
          <span><strong>{key === text ? '' : `${key}. `}</strong>{text}</span>
        </label>)}
      </fieldset> : <label className="exam-field">{open ? 'Draf pertama' : 'Jawaban'}
        {open ? <textarea rows={6} value={draft} onChange={(event) => setDraft(event.target.value)} required /> :
          <input value={draft} onChange={(event) => setDraft(event.target.value)} required />}
      </label>}
      {!open && <><label className="exam-field">{review ? 'Jelaskan alasan jawabanmu' : 'Bukti atau inti 5–8 kata Inggris'}
        <input value={reason} onChange={(event) => setReason(event.target.value)} required={review} />
      </label><label className="exam-guess"><input type="checkbox" checked={unsure} onChange={(event) => setUnsure(event.target.checked)} /> ? Saya masih ragu</label></>}
      <button type="submit" className="garuda-primary">{open ? 'Simpan draf pertama' : 'Periksa jawaban'}</button>
    </form>}
    {notice && <p role="alert">{notice}</p>}
    {status && <div className="exam-feedback" tabIndex={-1} ref={finished} role="status">
      <h3>{open ? 'Draf pertama' : status.correct ? 'Jawaban benar' : 'Periksa kembali'}</h3>
      <p>{status.answer}{status.unsure ? ' · Ragu' : ''}</p>
      {!open && feedback && <p>Jawaban yang diterima <strong>{feedback.answers.join(' / ')}</strong></p>}
      {feedback?.why && <p>{feedback.why}</p>}
      {open && feedback && <>
        <details><summary>{feedback.excerpt ? 'Cuplikan model' : 'Model respons'}</summary>
          {feedback.model.map((paragraph) => <p key={paragraph} lang="en">{paragraph}</p>)}</details>
        <form onSubmit={(event) => { event.preventDefault(); if (!revised.trim() || revised.trim() === status.answer.trim()) {
          setNotice('Tulis revisi yang berbeda dari draf pertama.'); return;
        } onRevise({ before:status.answer, after:revised.trim(), criteria, at:Date.now() }); setNotice('Revisi tersimpan.'); }}>
          <label className="exam-field">Respons sesudah revisi<textarea rows={5} value={revised} onChange={(event) => setRevised(event.target.value)} required /></label>
          <fieldset className="exam-rubric"><legend>Rubrik penilaian mandiri</legend>
            {rubricLabels.map((label, index) => <label key={label}><input type="checkbox" checked={criteria.includes(index)}
              onChange={(event) => setCriteria(event.target.checked ? [...criteria,index] : criteria.filter((value) => value !== index))} /> {label}</label>)}
          </fieldset>
          {item.skill.startsWith('IS') && <p>Gunakan rekaman pribadi untuk menilai pelafalan. Penilaian pelafalan tanpa rekaman tidak tersedia.</p>}
          <button className="exam-secondary" type="submit">Simpan revisi</button>
        </form>
      </>}
      {onNext && <button type="button" className="exam-secondary" onClick={onNext}>Lanjut →</button>}
    </div>}
  </div>;
}

function Concept({ session, example }) {
  const first = session.topics[0];
  const skill = skills[first];
  const examples = {
    verbal:['Most students improved, although a few needed more time.', 'Temukan subjek dan verba: “students improved”. Tandai pembatas “most” dan “a few”.', 'Many improved; some needed more time.'],
    math:['A bike rental costs C(h) = 15 + 4h dollars. What is the initial charge?', 'Tetapkan h = 0, lalu substitusikan ke C(h).', 'C(0) = 15 + 4 × 0 = 15 dollars.'],
    mixed:['Visitors stayed longer after the renovation.', 'Tandai “after” sebagai urutan waktu. Cari kelompok pembanding sebelum menyimpulkan sebab.', 'Visitors stayed longer after the renovation.'],
    reading:['The room opened in May, but attendance rose only after July.', 'Tandai bulan pembukaan dan waktu kenaikan. Cek kembali kata “only”.', 'Attendance began rising after July.'],
    listening:['I asked for Tuesday, but Thursday is confirmed.', 'Prediksi kata hari, dengarkan penanda koreksi “but”, lalu catat pilihan akhir.', 'Thursday'],
    writing:['Monday: 140 visitors in May and 190 in August.', 'Tentukan satuan dan periode. Kurangi 140 dari 190 dan bedakan perubahan dengan nilai akhir.', 'Monday attendance rose by 50 visitors to 190.'],
    speaking:['What kind of break helps you concentrate?', 'Jawab langsung, tambahkan alasan, lalu beri detail yang bisa dibayangkan.', 'A short walk helps me reset. Five minutes away from my desk makes it easier to focus.'],
  };
  if (example) {
    const [prompt, step, result] = workedExample(session) ?? examples[session.mode];
    return <div className="exam-example">
      <p lang="en">{prompt}</p><ol><li>{step}</li><li lang="en">{result}</li></ol>
    </div>;
  }
  return <>
    {skill && <p>{skill.concept}</p>}
    <p><strong>Target sesi.</strong> {session.goal}</p>
    <details><summary>Strategi keterampilan lain dalam sesi ini</summary>
      {[...new Set(session.topics)].slice(1).map((topic) => skills[topic] && <p key={topic}><strong>{skills[topic].title}.</strong> {skills[topic].concept}</p>)}
    </details>
  </>;
}

function Review({ program, mode, progress, update }) {
  const entries = Object.values(progress.reviews).filter((entry) => !entry.mastered).map((entry) => getReview(entry))
    .filter((entry) => program === 'sat' || entry.session.endsWith(mode))
    .sort((a,b) => a.due-b.due);
  const available = entries.find((item) => item.ready);
  const [attempted, setAttempted] = useState(null);
  const [pendingReason, setPendingReason] = useState(null);
  const selected = attempted ?? available;
  const reviewVersion = selected && [...selected.item].reduce((hash, char) => (hash * 31 + char.charCodeAt(0)) % 997, 0)*10+selected.version;
  const audio=selected?.skill.startsWith('IL') ? 'LX'+selected.skill.at(-1) : null;
  const audioId=audio && audio+'-'+((selected.version-1+Number(selected.item.split('-').at(-1).slice(-1)))%4+1);
  const selectedVariant = audioId ? {...exercise(audioId),...originalFeedback(audioId)} : selected && (program === 'sat' ? satVariant(selected.skill,reviewVersion) : readingVariant(reviewVersion,selected.skill));
  return <>
    <p>Uji ulang pada hari ke-1, 3, 7, dan 14. Siklus dimulai kembali saat jawaban meleset.</p>
    {entries.length > 0 && <ul>{entries.map((entry) => <li key={entry.item}>
      {entry.item} · {entry.ready ? 'Jatuh tempo' : dateLabel(entry.due)} · Tenggat pertama {dateLabel(getReview({...entry, started:entry.originalStarted, step:0}).due)}

    </li>)}</ul>}
    {audio && <Listening audio={audio} week={8} key={audioId} />}
    {selectedVariant ? <Question key={selectedVariant.id} item={selectedVariant} suppliedFeedback={selectedVariant} mode="review" review
      onRecord={(result) => {
        setAttempted(selected);
        if (result.correct && !result.unsure) setPendingReason(result);
        else update((state) => reviewAttempt(state, selected.item, false, '',result.at));
      }} /> : !entries.length && <p>Belum ada kesalahan atau tebakan yang perlu diulang.</p>}
    {attempted && !pendingReason && <button type="button" className="exam-secondary" onClick={()=>setAttempted(null)}>Lihat jadwal berikutnya</button>}
    {pendingReason && <div className="exam-actions">
      <p>Apakah alasan yang kamu tulis sesuai dengan pembahasan?</p>
      {[true,false].map((matches) => <button key={String(matches)} type="button" className="exam-secondary" onClick={() => {
        update((state) => reviewAttempt(state, attempted.item, true, matches ? pendingReason.reason : '',pendingReason.at));
        setPendingReason(null);setAttempted(null);
      }}>{matches ? 'Alasan sesuai' : 'Alasan perlu dilatih'}</button>)}
    </div>}
  </>;
}

function ExamProgram({ program, user }) {
  const [params] = useSearchParams();
  const key = progressKey(program,user);
  const [progress, setProgress] = useState(() => readProgress(localStorage,key));
  const [storageWarning, setStorageWarning] = useState(false);
  const weeks = curriculum[program];
  const active = evaluationSet(weeks.flatMap((week) => week.sessions).find((session) => session.id === params.get('sesi')), progress);
  const stage = active ? progress.cursor[active.id]?.stage ?? 0 : 0;
  const itemIndex = active ? progress.cursor[active.id]?.item ?? 0 : 0;
  const section = useRef(null);
  const currentProgress = useRef(progress);
  const completed = Object.keys(progress.completed).length;
  const count = weeks.flatMap((week) => week.sessions).length;

  function update(action) {
    const persisted = readProgress(localStorage,key);
    const state = currentProgress.current;
    const current = Object.fromEntries(Object.keys(state).map((part) => [part,{ ...state[part], ...persisted[part] }]));
    const next = action(current);
    currentProgress.current = next;
    setProgress(next);
    setStorageWarning(!saveProgress(localStorage,key,next));
  }

  function move(stageNumber,item = Math.min(Math.max(stageNumber-2,0), Math.max(active.exercises.length-1,0))) {
    update((state) => ({ ...state, cursor:{ ...state.cursor, [active.id]:{ stage:stageNumber, item, evaluation:active.evaluation } } }));
    requestAnimationFrame(() => section.current?.focus());
  }

  const items = active?.exercises ?? [];
  const adapted=active?.evaluation?.length ? active.original[itemIndex] : null;
  const currentItem = adapted ? {id:adapted.id,question:adapted.question,skill:adapted.skill,options:adapted.options,original:true} : exercise(items[itemIndex]);
  const firstAttempt = currentItem && active ? progress.attempts[`${active.id}:${currentItem.id}`] : undefined;
  const revisionKey = currentItem && active ? `${active.id}:${currentItem.id}` : '';
  const matching = active ? Object.values(progress.attempts).filter((attempt) => attempt.session === active.id) : [];
  const showOpenResult = active && (active.mode === 'writing' || active.mode === 'speaking');
  const title = programs[program];

  return <main className={`exam-area exam-${program}`}>
    <header className="exam-header">
      <div>
        <p className="exam-kicker">GrammarQuest Garuda</p>
        <h1>{title}</h1>
        <p>{program === 'sat' ? 'Reading and Writing · Math' : 'Reading · Listening · Writing · Speaking'}</p>
      </div>
      <div className="exam-progress">
        <label htmlFor="exam-progress">{completed} dari {count} sesi ditandai selesai</label>
        <progress id="exam-progress" value={completed} max={count} />
      </div>
    </header>
    {storageWarning && <p role="alert">Penyimpanan browser tidak tersedia. Perubahan tersimpan selama halaman ini tetap terbuka.</p>}
    {!active ? <>
      <h2 className="exam-map-heading">Peta belajar delapan minggu</h2>
      <div className="exam-map">{weeks.map((week) => <article className="exam-week" key={week.week}>
        <div><p className="exam-kicker">Minggu {week.week}</p><h3>{week.title}</h3></div>
        <ul>{week.sessions.map((session) => <li key={session.id}>
          <Link to={`?sesi=${session.id}`}><span>{session.day} · {session.title}</span>
            <small>{progress.completed[session.id] ? 'Selesai ✓' : progress.cursor[session.id] ? 'Lanjutkan →' : 'Buka →'}</small></Link>
        </li>)}</ul>
      </article>)}</div>
      <details className="exam-guide"><summary>Kartu kosakata dan latihan tata bahasa</summary>
        {guide.pages[42].lines.map((line,index) => line.startsWith('#') ?
          <h3 key={index}>{line.slice(1)}</h3> :
          line.startsWith('@') ? <details key={index}><summary>{line.slice(1).split('→')[0].trim()}</summary><p>{line.slice(1)}</p></details> : <p key={index}>{line}</p>)}
      </details>
      <details className="exam-guide"><summary>Sumber belajar</summary>
        {guide.pages[44].lines.filter((line) => line.startsWith('$')).filter((line) =>
          program === 'sat' ? /collegeboard/.test(line) : !/collegeboard/.test(line)).map((line) => {
          const [label, href] = line.slice(1).split('|');
          return <p key={href}><a href={href} target="_blank" rel="noreferrer">{label}</a></p>;
        })}
      </details>
    </> : <div className="exam-workspace">
      <aside className="exam-session-nav">
        <Link to={`/${program}`}>← Peta belajar</Link>
        <h2>{active.day} · {active.title}</h2>
        <p>Minggu {active.week} · {active.time} · 45 menit</p>
        <p>{active.allocation}</p>
        {active.requires.length > 0 && <p>Prasyarat yang disarankan <Link to={`?sesi=${active.requires[0]}`}>Sesi sejenis minggu lalu</Link></p>}
        <ol>{stages.map((name,index) => <li key={name}>
          <button type="button" aria-current={index === stage ? 'step' : undefined} onClick={() => move(index)}>{name}</button>
        </li>)}</ol>
      </aside>
      <section className="exam-session-panel" ref={section} tabIndex={-1}>
        <p className="exam-kicker">Minggu {active.week} / {active.title}</p>
        <h2>{stages[stage]}</h2>
        {stage <= 1 && <Concept session={active} example={stage === 1} />}
        {stage === 4 && <Timer key={active.id} seconds={active.timedSeconds} />}
        {objectiveStages.has(stage) && active.audio && <Listening key={active.audio} audio={active.audio} week={active.week} />}
        {objectiveStages.has(stage) && currentItem && <>
          <p className="exam-kicker">Soal {itemIndex+1} dari {items.length} · {currentItem.original ? 'Latihan orisinal' : 'Bank awal'}</p>
          {stage === 2 && <details><summary>Petunjuk</summary><p>{skills[currentItem.skill]?.concept ?? active.goal}</p></details>}
          <Question key={`${active.id}-${currentItem.id}`} item={currentItem} suppliedFeedback={adapted} week={active.week} prior={firstAttempt}
            mode={stage === 4 ? 'timed' : stage === 2 ? 'guided' : 'independent'}
            revision={progress.revisions[revisionKey]}
            onRecord={(result) => update((state) => addAttempt(state,{...result, session:active.id}))}
            onRevise={(value) => update((state) => ({ ...state,revisions:{ ...state.revisions,[revisionKey]:value } }))}
            onNext={() => stage === 2 ? move(3, Math.min(itemIndex+1,items.length-1)) :
              stage === 3 ? move(4) : itemIndex < items.length-1 ? move(stage,itemIndex+1) : move(stage+1)} />
        </>}
        {stage === 5 && <>
          <p>Catat jawaban awal, bukti yang terlewat, dan satu perubahan untuk percobaan berikutnya.</p>
          {matching.length === 0 && <p>Jawab satu soal terlebih dahulu untuk membuka ulasan sesi ini.</p>}
          {matching.length > 0 && <ul>{matching.map((attempt) =>
            <li key={attempt.item}>{attempt.item} · {attempt.answer} · {attempt.duration} detik
              {attempt.unsure && ' · ?'}{attempt.correct === false && ' · perlu diulang'}{attempt.reason && ` · ${attempt.reason}`}</li>)}</ul>}
          {matching.length > 0 && active.audio && <details>
            <summary>Naskah pembaca dan audio ulasan</summary>
            {(guide.scripts[active.audio] ?? listeningScripts[active.audio]).map((line,index) => <p key={index} lang="en">{line.replace(/^@/,'')}</p>)}
            <Listening audio={active.audio} week={active.week} />
          </details>}
        </>}
        {stage === 6 && <Review key={active.id} program={program} mode={active.mode} progress={progress} update={update} />}
        {stage === 7 && <>
          {showOpenResult ? <p>{new Set(Object.entries(progress.revisions).filter(([entry, value]) =>
            entry.startsWith(`${program}-`) && entry.includes(`-${active.mode}:`) && value.criteria.length === rubricLabels.length)
            .map(([entry]) => entry.split(':').at(-1))).size >= 2
            ? 'Dua respons berbeda telah direvisi dengan rubrik penilaian mandiri.' : 'Belum cukup bukti. Revisi dua respons berbeda dengan rubrik.'}</p> :
            <ul>{[...new Set(active.topics)].map((skill) => {
              const result = mastery(progress,skill);
              return <li key={skill}>{skills[skill]?.title ?? skill} · {result.passed >= 2 ? 'Target tercapai' :
                result.sets >= 2 ? 'Target 4/5 belum tercapai pada dua sesi' : 'Belum cukup bukti'}</li>;
            })}</ul>}
          <p>{matching.filter((attempt) => attempt.correct).length} benar dari {matching.filter((attempt) => attempt.kind !== 'open').length} jawaban objektif di sesi ini.</p>
          <button type="button" className="garuda-primary" disabled={Boolean(progress.completed[active.id])} onClick={() =>
            update((state) => ({ ...state, completed:{ ...state.completed,[active.id]:Date.now() } }))}>
            {progress.completed[active.id] ? 'Sesi ditandai selesai' : 'Tandai sesi selesai'}
          </button>
          <Link className="exam-secondary" to={`/${program}`}>Kembali ke peta</Link>
        </>}
        {stage < 7 && <div className="exam-actions">
          {stage > 0 && <button className="exam-secondary" type="button" onClick={() => move(stage-1)}>← Sebelumnya</button>}
          <button className="exam-secondary" type="button" onClick={() => move(stage+1)}>Tahap berikutnya →</button>
        </div>}
      </section>
    </div>}
  </main>;
}

export default function Exam({ program = 'sat' }) {
  const user = useGameStore((state) => state._userId);
  return <ExamProgram key={progressKey(program,user)} program={program} user={user} />;
}
