import { useEffect, useRef, useState } from 'react';
import { exercises, fields } from '../data/osnCurriculum';
import OsnLearningPath from '../components/OsnLearningPath';
import { checkMathAnswer } from '../utils/mathAnswer';
import lessons from '../data/osnLessons';
import OsnSimulation from '../components/OsnSimulation';
import OsnResources from '../components/OsnResources';
import './osn.css';

const archive = 'https://drive.google.com/drive/folders/1G5540uE1KtXsbGyOE3wtnCvYwKQpkGtM';
const modes = [
  ['materi', 'Peta belajar'], ['latihan', 'Latihan'], ['jurnal', 'Jurnal'], ['simulasi', 'Simulasi'], ['sumber', 'Sumber'],
];

function readLog() {
  try {
    return JSON.parse(localStorage.getItem('beltim-mat-v1')) || {};
  } catch {
    return {};
  }
}

function needsReview(record) {
  return record?.review ?? Boolean(record?.errors && !record.done);
}

function ModuloExplorer() {
  const [exponent, setExponent] = useState(4);
  const remainder = 2 ** exponent % 7;

  return (
    <div className="osn-explorer">
      <div className="osn-explorer-heading">
        <h2>Jelajahi pola modulo</h2>
        <span>mod 7</span>
      </div>
      <div className="osn-modulo" aria-hidden="true">
        {Array.from({ length: 7 }, (_, value) => {
          const angle = value * Math.PI * 2 / 7;
          return (
            <span key={value} className={value === remainder ? 'osn-mod-active' : undefined}
              style={{ left: `${50 + 38 * Math.sin(angle)}%`, top: `${50 - 38 * Math.cos(angle)}%` }}>
              {value}
            </span>
          );
        })}
        <div className="osn-mod-center">2<sup>{exponent}</sup><small>sisa {remainder}</small></div>
      </div>
      <label htmlFor="osn-exponent">Pangkat <strong>{exponent}</strong></label>
      <input id="osn-exponent" type="range" min="0" max="18" value={exponent}
        onChange={(event) => setExponent(Number(event.target.value))} />
      <p aria-live="polite">2<sup>{exponent}</sup> ≡ <strong>{remainder}</strong> (mod 7)</p>
    </div>
  );
}

function PracticeQuestion({ item, onResult, onNext }) {
  const [answer, setAnswer] = useState('');
  const [revealedHints, setRevealedHints] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [hadError, setHadError] = useState(false);

  function check(event) {
    event.preventDefault();
    if (!answer.trim()) return;
    const correct = checkMathAnswer(answer, item.answer);
    if (correct === null) {
      setFeedback('invalid');
      return;
    }
    const needsHelp = revealedHints > 0 || hadError;
    if (!correct) setHadError(true);
    setFeedback(correct ? 'correct' : 'wrong');
    onResult(correct, needsHelp);
  }

  return (
    <article className="osn-question">
      <p className="osn-eyebrow">{item.unit ? `MAT ${String(item.unit).padStart(2, '0')} · ${item.level === 'dasar' ? 'Pemanasan' : 'Lanjutan'}` : 'Latihan lanjutan'}</p>
      <h3>{item.title}</h3>
      <p className="osn-prompt">{item.prompt}</p>
      <p className="osn-credit">{item.origin ?? 'Soal latihan GrammarQuest'}</p>
      {item.hints.slice(0, revealedHints).map((hint, index) =>
        <p key={hint} className="osn-hint"><strong>Petunjuk {index + 1}</strong> {hint}</p>)}
      {feedback !== 'correct' && (
        <form onSubmit={check} className="osn-answer-form">
          <label htmlFor="osn-answer">Jawaban angka</label>
          <div>
            <input id="osn-answer" type="text" autoComplete="off" placeholder="Contoh: 3/4" required value={answer}
              onChange={(event) => setAnswer(event.target.value)} />
            <button className="garuda-primary" type="submit">Periksa</button>
          </div>
          <button className="osn-text-button" type="button" disabled={revealedHints === item.hints.length}
            onClick={() => setRevealedHints((previous) => previous + 1)}>
            Buka petunjuk ({revealedHints}/{item.hints.length})
          </button>
        </form>
      )}
      {feedback && <div className="osn-feedback" role="status">
        {feedback === 'correct' ? 'Jawaban benar.' : feedback === 'invalid' ? 'Masukkan bilangan bulat, desimal, atau pecahan.' : 'Belum tepat. Coba lagi atau buka petunjuk.'}
      </div>}
      {(feedback === 'correct' || (feedback === 'wrong' && revealedHints === item.hints.length)) &&
        <details className="osn-solution" open={feedback === 'correct'}>
          <summary>Pembahasan</summary><p>{item.solution}</p>
        </details>}
      {feedback === 'correct' && onNext &&
        <button type="button" className="garuda-primary" onClick={onNext}>Soal berikutnya →</button>}
    </article>
  );
}

const units = exercises.filter((item) => item.module);
const sections = [...fields, { id: 'campuran', title: 'Strategi dan simulasi', symbol: '✦', modules: 'MAT 19–20' }];

export default function Osn() {
  const [log, setLog] = useState(readLog);
  const [mode, setMode] = useState('materi');
  const [field, setField] = useState('semua');
  const [level, setLevel] = useState('semua');
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState('');
  const [moduleFilter, setModuleFilter] = useState('semua');
  const workspace = useRef(null);
  useEffect(() => { localStorage.setItem('beltim-mat-v1', JSON.stringify(log)); }, [log]);

  const unitsDone = units.filter((unit) => log[unit.id]?.done).length;
  const current = units.find((unit) => !log[unit.id]?.done) ?? units.at(-1);
  const completed = exercises.filter((item) => log[item.id]?.done).length;
  const review = exercises.filter((item) => needsReview(log[item.id]));
  const term = search.trim().toLocaleLowerCase('id');
  const filtered = exercises.filter((item) =>
    (field === 'semua' || item.field === field) &&
    (level === 'semua' || item.level === level) &&
    (moduleFilter === 'semua' || item.unit === Number(moduleFilter)) &&
    (!term || `${item.title} ${item.prompt}`.toLocaleLowerCase('id').includes(term)));
  const activeIndex = filtered.findIndex((item) => item.id === selected);
  const active = filtered.find((item) => item.id === selected) ??
    filtered.find((item) => !log[item.id]?.done) ?? filtered[0];
  const position = activeIndex >= 0 ? activeIndex : filtered.findIndex((item) => item.id === active?.id);
  const pageSize = 16;
  const pageStart = Math.floor(Math.max(0, position) / pageSize) * pageSize;
  const next = active && filtered[position + 1];

  function open(nextMode) {
    setMode(nextMode);
    workspace.current?.scrollIntoView({ block: 'start' });
  }

  function openPractice(nextField, nextItem = null) {
    setField(nextField);
    setLevel('semua');
    setSearch('');
    const matchingUnit = exercises.find((item) => item.id === nextItem)?.unit;
    setModuleFilter(matchingUnit ? String(matchingUnit) : 'semua');
    setSelected(nextItem);
    open('latihan');
  }

  function saveResult(correct, needsHelp) {
    setSelected(active.id);
    setLog((previous) => {
      const old = previous[active.id] ?? {};
      return {
        ...previous,
        [active.id]: {
          ...old,
          done: Boolean(old.done || correct),
          review: !correct || needsHelp,
          errors: (old.errors ?? 0) + Number(!correct),
        },
      };
    });
  }

  return (
    <main className="garuda-home osn-studio">
      <section className="osn-hero">
        <div className="garuda-shell osn-hero-layout">
          <div className="osn-hero-copy">
            <p className="osn-eyebrow">Olimpiade Sains Nasional · SMA</p>
            <h1>Matematika<br />OSN<span>.</span></h1>
            <p>Ikuti urutan unit, baca contoh singkat, lalu coba soal untuk menguji pemahamanmu.</p>
            <div className="osn-hero-actions">
              <button type="button" onClick={() => openPractice(current.field, current.id)}>Lanjut latihan <span aria-hidden="true">↘</span></button>
              <button type="button" className="osn-map-link" onClick={() => open('materi')}>Lihat peta belajar</button>
            </div>
            <p className="osn-current-unit">MAT {String(current.module).padStart(2, '0')} · {lessons[current.module - 1][0]}</p>
          </div>
          <ModuloExplorer />
        </div>
      </section>

      <div className="garuda-shell">
        <dl className="osn-overview">
          <div><dt>Unit selesai</dt><dd>{unitsDone}<small> / {units.length}</small></dd></div>
          <div><dt>Soal diselesaikan</dt><dd>{completed}<small> / {exercises.length}</small></dd></div>
          <div><dt>Perlu diulang</dt><dd>{review.length}</dd></div>
        </dl>
        <div ref={workspace} className="osn-workspace">
          <nav className="osn-mode-nav" aria-label="Menu belajar OSN">
            {modes.map(([id, label]) => (
              <button key={id} type="button" aria-pressed={mode === id} onClick={() => setMode(id)}>{label}</button>
            ))}
          </nav>
          {mode === 'materi' && <OsnLearningPath units={units} sections={sections} current={current}
            log={log} archive={archive} onPractice={openPractice} onSimulate={() => open('simulasi')} />}
          {mode === 'latihan' && <section aria-labelledby="practice-title">
            <div className="osn-panel-heading">
              <div><h2 id="practice-title">Latihan soal</h2><p>Kerjakan dulu di kertas. Buka satu petunjuk saat buntu.</p></div>
            </div>
            <div className="osn-filters">
              <label>Bidang <select value={field} onChange={(event) => { setField(event.target.value); setModuleFilter('semua'); setSelected(null); }}>
                <option value="semua">Semua bidang</option>
                {fields.map((entry) => <option key={entry.id} value={entry.id}>{entry.title}</option>)}
                <option value="campuran">Campuran</option>
              </select></label>
              <label>Tingkat <select value={level} onChange={(event) => { setLevel(event.target.value); setSelected(null); }}>
                <option value="semua">Semua tingkat</option>
                <option value="dasar">Pemanasan</option><option value="lanjutan">Lanjutan</option>
              </select></label>
              <label>Unit <select value={moduleFilter} onChange={(event) => { setModuleFilter(event.target.value); setSelected(null); }}>
                <option value="semua">Semua unit</option>
                {units.filter((item) => field === 'semua' || field === item.field).map((item) =>
                  <option key={item.id} value={item.module}>MAT {String(item.module).padStart(2, '0')} · {lessons[item.module - 1][0]}</option>)}
              </select></label>
              <label>Cari soal <input type="search" value={search} placeholder="Cari judul atau kata kunci"
                onChange={(event) => { setSearch(event.target.value); setSelected(null); }} /></label>
            </div>
            {active ? <div className="osn-practice-grid">
              <PracticeQuestion key={active.id} item={active} onResult={saveResult}
                onNext={next ? () => setSelected(next.id) : null} />
              <div className="osn-question-list" aria-label="Daftar soal">
                <div className="osn-list-pager">
                  <button type="button" disabled={pageStart === 0} aria-label="Halaman soal sebelumnya"
                    onClick={() => setSelected(filtered[pageStart - pageSize].id)}>‹</button>
                  <span>{pageStart + 1}–{Math.min(pageStart + pageSize, filtered.length)} dari {filtered.length}</span>
                  <button type="button" disabled={pageStart + pageSize >= filtered.length} aria-label="Halaman soal berikutnya"
                    onClick={() => setSelected(filtered[pageStart + pageSize].id)}>›</button>
                </div>
                {filtered.slice(pageStart, pageStart + pageSize).map((item) => (
                  <button type="button" key={item.id} aria-pressed={item.id === active.id}
                    onClick={() => setSelected(item.id)}>
                    {item.title}<span aria-label={needsReview(log[item.id]) ? 'Perlu diulang' : log[item.id]?.done ? 'Selesai' : undefined}>
                      {needsReview(log[item.id]) ? '↻' : log[item.id]?.done ? '✓' : ''}
                    </span>
                  </button>
                ))}
              </div>
            </div> : <p className="osn-empty">Belum ada soal untuk pilihan ini. Pilih tingkat lain.</p>}
          </section>}
          {mode === 'jurnal' && <section aria-labelledby="journal-title">
            <div className="osn-panel-heading"><div><h2 id="journal-title">Jurnal latihan</h2>
              <p>Soal yang keliru atau diselesaikan dengan petunjuk muncul di sini.</p></div></div>
            {review.length ? <ul className="osn-journal">
              {review.map((item) => <li key={item.id}>
                <div><strong>{item.title}</strong><p>{item.prompt}</p></div>
                <button type="button" className="osn-text-button"
                  onClick={() => openPractice(item.field, item.id)}>Ulangi →</button>
              </li>)}
            </ul> : <p className="osn-empty">Belum ada soal yang perlu diulang.</p>}
          </section>}
          {mode === 'sumber' && <OsnResources />}
          <div hidden={mode !== 'simulasi'}><OsnSimulation /></div>
          <p className="osn-footnote">Soal web adalah latihan tambahan. Progres latihan disimpan di browser ini.</p>
        </div>
      </div>
    </main>
  );
}
