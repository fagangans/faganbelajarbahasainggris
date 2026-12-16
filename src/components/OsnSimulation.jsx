import { useEffect, useState } from 'react';
import { checkMathAnswer } from '../utils/mathAnswer';
import { simulation } from '../data/osnCurriculum';

const duration = 8 * 60;
const matches = (value, expected) => checkMathAnswer(value, expected) === true;

export default function OsnSimulation() {
  const [deadline, setDeadline] = useState(null);
  const [seconds, setSeconds] = useState(duration);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const finished = submitted || (deadline !== null && seconds === 0);

  useEffect(() => {
    if (deadline === null || submitted) return;
    const timer = window.setInterval(() => {
      const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setSeconds(remaining);
      if (remaining === 0) window.clearInterval(timer);
    }, 200);
    return () => window.clearInterval(timer);
  }, [deadline, submitted]);

  function start() {
    setAnswers({});
    setSubmitted(false);
    setSeconds(duration);
    setDeadline(Date.now() + duration * 1000);
  }

  const score = simulation.filter((item, index) => matches(answers[index], item.answer)).length;
  const timeLabel = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;

  return (
    <section className="osn-simulation" aria-labelledby="simulation-title">
      <div className="osn-panel-heading">
        <div>
          <h2 id="simulation-title">Simulasi mini</h2>
          <p>4 soal lintas topik · 8 menit · tanpa petunjuk</p>
        </div>
        {deadline !== null && !finished && <time aria-label="Sisa waktu">{timeLabel}</time>}
      </div>
      {deadline === null ? <button className="garuda-primary" onClick={start}>Mulai simulasi</button> :
        <form onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }}>
          {finished && <p className="osn-result" role="status">{score} dari {simulation.length} benar</p>}
          <ol className="osn-sim-list">
            {simulation.map((item, index) => (
              <li key={item.prompt}>
                <label htmlFor={`osn-sim-${index}`}>{index + 1}. {item.prompt}</label>
                <input id={`osn-sim-${index}`} type="text" autoComplete="off" disabled={finished}
                  value={answers[index] ?? ''} onChange={(event) =>
                    setAnswers((previous) => ({ ...previous, [index]: event.target.value }))} />
                {finished && <p><strong>{matches(answers[index], item.answer) ? 'Benar' : `Jawaban: ${item.answer}`}</strong> · {item.solution}</p>}
              </li>
            ))}
          </ol>
          {finished ? <button type="button" className="garuda-primary" onClick={start}>Ulangi simulasi</button> :
            <button className="garuda-primary" type="submit">Selesaikan simulasi</button>}
        </form>}
    </section>
  );
}
