import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { osnLevels, readLevelProgress, writeLevelProgress, getLevelStatus,
  levelForSession, startLevel, nextTurn, scoreLabel, submitLevelAnswer, recordQuestionResult } from '../utils/osnLevels';
import { checkMathAnswer } from '../utils/mathAnswer';
import lessons from '../data/osnLessons';
import useGameStore from '../store/useGameStore';
import { exercises, fields } from '../data/osnCurriculum';
import { scratchpadKey } from '../utils/osnWorkspaceKeys';
import { ExerciseWorkspace } from '../components/OsnExerciseWorkspace';
import OsnScratchpad from '../components/OsnScratchpad';
import OsnMathFormula from '../components/OsnMathFormula';
import OsnLearningTools from '../components/OsnLearningTools';
import OsnStudy from '../components/OsnStudy';
import './osn.css';

function Preparation({ level, progress }) {
  const navigate = useNavigate();
  const [timer, setTimer] = useState(false);
  const [hours, setHours] = useState('0');
  const [minutes, setMinutes] = useState('15');
  const [seconds, setSeconds] = useState('0');
  const [module, setModule] = useState(level.units[0]);
  const result = progress.results[level.id];
  const session = progress.sessions[level.id];
  const hasResume = Boolean(nextTurn(level, session));
  const duration = 3600 * Number(hours) + 60 * Number(minutes) + Number(seconds);

  function enter(event) {
    event.preventDefault();
    if (timer && duration < 1) return;
    const state = readLevelProgress();
    const next = startLevel(state, level.id, { restart: Boolean(result), durationSeconds: timer ? duration : null });
    writeLevelProgress(next);
    navigate(`/osn/level/${level.id}/exercise`);
  }

  return (
    <main className="garuda-shell osn-level-prep">
      <Link to="/osn" className="osn-inline-link">← Peta belajar</Link>
      <p className="osn-eyebrow">Level {level.number} · {level.questions.length} soal</p>
      <h1>{level.title}</h1>
      {!!result && <p>Hasil terakhir: {result.score}/{result.total} benar</p>}
      {level.units.length > 1 && <label className="osn-module-select">Submateri
        <select value={module} onChange={(event) => setModule(Number(event.target.value))}>
          {level.units.map((id) => <option key={id} value={id}>MAT {id} · {lessons[id - 1][0]}</option>)}
        </select>
      </label>}
      <OsnStudy key={module} module={module} showHeading={level.title !== lessons[module - 1][0]}>
        {level.references.length > 0 && <section className="osn-study-archives" aria-labelledby="osn-prep-archives">
          <h2 id="osn-prep-archives">Soal arsip berpandu</h2>
          <ul className="osn-level-archives">
            {level.references.map((reference) => (
              <li key={reference.id}>
                <a className="osn-inline-link" href={reference.sourceUrl} target="_blank" rel="noreferrer">
                  {reference.competition} · {reference.paper}{reference.edition ? ` ${reference.edition}` : ''} · No. {reference.item} ↗
                </a>
                <p>{reference.title} · {reference.publisher}</p>
                <details className="osn-solution"><summary>Petunjuk arsip</summary><p>{reference.guidance}</p><p>Latihan terkait: {reference.subtopic}.</p></details>
              </li>
            ))}
          </ul>
        </section>}
      </OsnStudy>
      {hasResume ? <Link className="garuda-primary" to={`/osn/level/${level.id}/exercise`}>Lanjutkan latihan →</Link> :
        <form className="osn-question osn-timer-form" onSubmit={enter}>
          <h2>Persiapan latihan</h2>
          <p>Kerjakan 8 soal. Soal yang salah atau kamu tandai “Belum tahu” bisa dicoba sekali lagi di akhir. Setiap soal yang benar bernilai satu poin, termasuk saat mengulang.</p>
          <label><input type="checkbox" checked={timer} onChange={(event) => setTimer(event.target.checked)} /> Atur timer</label>
          {timer && <div className="osn-timer-fields">
            {[['Jam', hours, setHours, 23], ['Menit', minutes, setMinutes, 59], ['Detik', seconds, setSeconds, 59]].map(([label, value, setValue, max]) =>
              <label key={label}>{label}<input type="number" min="0" max={max} required value={value}
                onChange={(event) => setValue(event.target.value)} /></label>)}
          </div>}
          <button type="submit" className="garuda-primary" disabled={timer && duration < 1}>{result ? 'Ulangi latihan' : 'Mulai latihan'} →</button>
        </form>}
    </main>
  );
}

function Timer({ expiresAt }) {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    if (!expiresAt || expiresAt <= Date.now()) return;
    const ticker = setInterval(() => {
      const tick = Date.now();
      setNow(tick);
      if (tick >= expiresAt) clearInterval(ticker);
    }, 250);
    return () => clearInterval(ticker);
  }, [expiresAt]);
  if (!expiresAt) return null;
  const seconds = Math.max(0, Math.ceil((expiresAt - now) / 1000));
  return seconds ? <span role="timer" className="osn-clock" aria-label="Waktu tersisa">
    {[Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60].map((part) => String(part).padStart(2, '0')).join(':')}
  </span> : <p className="osn-clock" role="status">Waktu habis. Kamu bisa lanjut mengerjakan.</p>;
}

function Question({ item, saved, onCheck, onNext, nextLabel, first, level, account }) {
  const [answer, setAnswer] = useState('');
  const limit = first ? item.hints.length : item.hints.length - 1;
  const [hints, setHints] = useState(first ? Math.min(limit, first.hintsUsed + 1) : 0);
  const deferred = saved && !saved.correct && !first;
  const [invalid, setInvalid] = useState(false);
  const continueButton = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => { if (saved) continueButton.current?.focus(); }, [saved]);

  function check(event) {
    event.preventDefault();
    if (saved || !answer.trim()) return;
    const correct = checkMathAnswer(answer, item.answer);
    if (correct === null) {
      setInvalid(true);
      return;
    }
    onCheck({ answer, correct, hintsUsed: hints });
  }

  return (
    <article className="osn-question osn-level-question">
      <p className="osn-eyebrow">{fields.find(field => field.id === item.field)?.title ?? 'Campuran'} / Level {level.number} / {lessons[item.unit - 1][0]}</p>
      <h2>{item.title}</h2>
      {first && <p>Kesempatan terakhir · {first.skipped ? 'Tadi kamu memilih “Belum tahu”.' : `Jawaban sebelumnya ${first.answer} belum tepat.`}</p>}
      <p className="osn-credit">{item.level} · {item.origin ?? 'Soal latihan GrammarQuest'}</p>
      <OsnMathFormula prompt={item.prompt} />
      {item.hints.slice(0, saved?.hintsUsed ?? hints).map((hint, index) =>
        <p className="osn-hint" key={index}><strong>Petunjuk {index + 1}</strong> {hint}</p>)}
      {saved ? <>
        <p role="status" className={`osn-feedback ${saved.correct ? 'osn-correct' : 'osn-incorrect'}`}>
          {saved.correct ? 'Jawaban benar. +1 poin' : deferred
            ? (saved.skipped ? 'Soal ditunda.' : 'Belum tepat.') + ' Coba lagi di putaran kedua.'
            : (saved.skipped ? 'Belum terjawab.' : 'Belum tepat.') + ' 0 poin. Soal masuk jurnal.'}
        </p>
        {!deferred && <div className="osn-unit-example"><strong>Pembahasan</strong>
          <p>Jawabanmu: {saved.skipped ? 'Belum tahu' : saved.answer} · Jawaban benar: {item.answer}</p>
          <p>{item.solution}</p>
        </div>}
        <button ref={continueButton} className="garuda-primary" type="button" onClick={onNext}>
          {nextLabel} →
        </button>
      </> : <form className="osn-answer-form" onSubmit={check}>
        <label htmlFor="osn-level-answer">Jawaban angka</label>
        <input ref={inputRef} id="osn-level-answer" type="text" autoComplete="off" required placeholder="Contoh: 3/4"
          value={answer} aria-invalid={invalid} onChange={(event) => { setAnswer(event.target.value); setInvalid(false); }} />
        {invalid && <p role="alert">Masukkan bilangan bulat, desimal, atau pecahan.</p>}
        <button className="osn-text-button" type="button" disabled={hints >= limit}
          onClick={() => setHints((count) => count + 1)}>Buka petunjuk ({hints}/{limit})</button>
        <OsnLearningTools account={account} item={item} levelId={level.id} answer={answer}
          setAnswer={value => { setAnswer(value); setInvalid(false); }} inputRef={inputRef} />
        <div>
          <button type="submit" className="garuda-primary" disabled={!answer.trim()}>Periksa</button>
          <button type="button" className="osn-text-button"
            onClick={() => onCheck({ answer: '', correct: false, skipped: true, hintsUsed: hints })}>Belum tahu</button>
        </div>
        <small>{first ? '“Belum tahu” membuka pembahasan dan memberi 0 poin.' : '“Belum tahu” menunda soal ini ke putaran kedua.'}</small>
      </form>}
    </article>
  );
}

function Exercise({ level, initialProgress, showResult }) {
  const [progress, setProgress] = useState(initialProgress);
  const account = useGameStore(state => state._userId) ?? "demo";
  const session = progress.sessions[level.id];
  const result = progress.results[level.id];
  const [turn, setTurn] = useState(() => nextTurn(level, session));
  const navigate = useNavigate();
  const questionHeader = useRef(null);
  const item = turn && level.questions[turn.index];
  const entry = item && session.answers[item.id];
  const saved = turn?.retry && !entry?.first ? null : entry;
  const upcoming = nextTurn(level, session);
  const next = osnLevels[level.number];

  function onCheck(answer) {
    const latest = readLevelProgress();
    if (latest.sessions[level.id]?.startedAt !== session.startedAt) {
      navigate(`/osn/level/${level.id}`, { replace: true });
      return;
    }
    const updated = submitLevelAnswer(latest, level.id, item.id, { ...answer, retry: turn.retry });
    if (updated === latest) {
      setProgress(latest);
      setTurn(nextTurn(level, latest.sessions[level.id]));
      return;
    }
    writeLevelProgress(updated);
    recordQuestionResult(item.id, answer.correct, answer.hintsUsed > 0);
    setProgress(updated);
  }

  if ((showResult || !item) && result) return (
    <main className="garuda-shell osn-level-exercise">
      <Link to="/osn" className="osn-inline-link">← Peta belajar</Link>
      <article className="osn-question osn-level-summary">
        <p className="osn-eyebrow">Level {level.number} selesai</p>
        <h1>{scoreLabel(result)}</h1>
        <p>{Object.values(result.answers).filter(a => a.correct && !a.first).length} benar langsung · {Object.values(result.answers).filter(a => a.correct && a.first).length} benar saat mengulang · {result.total - result.score} belum benar</p>
        {session && <ol className="osn-result-list">
          {(session.questionIds ?? Object.keys(result.answers)).filter(id => Object.hasOwn(result.answers, id)).map((id, index) => {
            const question = exercises.find(question => question.id === id);
            const answer = result.answers[id];
            if (!question) return null;
            return <li key={id}><details>
              <summary>Soal {index + 1} · {question.title} · {answer.correct ? (answer.first ? 'Benar saat mengulang' : 'Benar langsung') : 'Belum benar'}</summary>
              <p>{question.solution}</p>
              <details><summary>Lihat coretan</summary><OsnScratchpad readOnly storageKey={scratchpadKey(account, level, session, question)} /></details>
              {answer.first && <details><summary>Coretan putaran kedua</summary><OsnScratchpad readOnly storageKey={scratchpadKey(account, level, session, question, true)} /></details>}
            </details></li>;
          })}
        </ol>}
        <p>{next ? `Level ${next.number} sudah terbuka.` : 'Semua level sudah kamu lewati.'}</p>
        <div className="osn-unit-actions">
          {next && <Link className="garuda-primary" to={`/osn/level/${next.id}`}>Ke level {next.number} →</Link>}
          <Link className="osn-inline-link" to="/osn?mode=jurnal">Buka jurnal</Link>
          <Link className="osn-inline-link" to={`/osn/level/${level.id}`}>Ulangi level</Link>
        </div>
      </article>
    </main>
  );
  if (!session || !item || showResult) return <Navigate to={`/osn/level/${level.id}`} replace />;

  function advance() {
    if (!upcoming) navigate(`/osn/level/${level.id}/result`, { replace: true });
    else {
      setTurn(upcoming);
      questionHeader.current?.focus();
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }

  return (
    <ExerciseWorkspace level={level} session={session} turn={turn} item={item}
      account={account} headingRef={questionHeader} timer={<Timer expiresAt={session.expiresAt} />}>
      <div>
        {turn.retry && <p className="osn-eyebrow">Putaran kedua · Soal nomor {turn.index + 1}</p>}
        <Question key={item.id + turn.retry} item={item} saved={saved} first={turn.retry ? entry.first ?? entry : null}
          account={account} level={level} onCheck={onCheck} onNext={advance}
          nextLabel={!upcoming ? 'Lihat hasil' : !turn.retry && upcoming.retry ? 'Mulai putaran kedua' : 'Lanjut'} />
      </div>
    </ExerciseWorkspace>
  );
}

export default function OsnLevel({ screen = 'preparation' }) {
  const { levelId } = useParams();
  const [progress] = useState(readLevelProgress);
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, [levelId, screen]);
  const level = levelForSession(levelId, progress.sessions[levelId]);

  if (!level || getLevelStatus(level, progress) === 'locked') return <Navigate to="/osn" replace />;
  return screen === 'preparation' ? <Preparation level={level} progress={progress} /> :
    <Exercise level={level} initialProgress={progress} showResult={screen === 'result'} />;
}
