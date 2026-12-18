import { useState } from 'react';
import { Link } from 'react-router-dom';
import lessons from '../data/osnLessons';

import OsnBasicCalculator from './OsnBasicCalculator';
import { bookmarkKey } from '../utils/osnWorkspaceKeys';

export default function OsnLearningTools({ account, item, levelId, answer, setAnswer, inputRef }) {
  const [tool, setTool] = useState(null);
  const [error, setError] = useState(false);
  const key = bookmarkKey(account);
  const [marked, setMarked] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key) ?? '{}')[item.id] === true; }
    catch { return false; }
  });

  function bookmark() {
    try {
      const saved = JSON.parse(localStorage.getItem(key) ?? '{}') ?? {};
      if (marked) delete saved[item.id];
      else saved[item.id] = true;
      localStorage.setItem(key, JSON.stringify(saved));
      setMarked(!marked);
      setError(false);
    } catch { setError(true); }
  }

  function insert(symbol) {
    const input = inputRef.current;
    const start = input?.selectionStart ?? answer.length;
    const end = input?.selectionEnd ?? start;
    setAnswer(answer.slice(0, start) + symbol + answer.slice(end));
    requestAnimationFrame(() => {
      inputRef.current?.focus();
      inputRef.current?.setSelectionRange(start + symbol.length, start + symbol.length);
    });
  }

  return <div className="osn-learning-tools">
    <div className="osn-learning-tools-row">
      <button type="button" className="osn-text-button" aria-expanded={tool === 'formula'}
        onClick={() => setTool(tool === 'formula' ? null : 'formula')}>Rumus & konsep</button>
      <button type="button" className="osn-text-button" aria-expanded={tool === 'keyboard'}
        onClick={() => setTool(tool === 'keyboard' ? null : 'keyboard')}>Papan angka</button>
      <button type="button" className="osn-text-button" aria-expanded={tool === 'calculator'}
        onClick={() => setTool(tool === 'calculator' ? null : 'calculator')}>Kalkulator</button>
      <button type="button" className="osn-text-button" aria-pressed={marked} onClick={bookmark}>{marked ? 'Ditandai' : 'Tandai'}</button>
    </div>
    {error && <p role="status">Tanda soal gagal disimpan.</p>}
    {tool === 'formula' && <aside className="osn-hint">
      <strong>{lessons[item.unit - 1][0]}</strong>
      <p>{lessons[item.unit - 1][1]}</p>
      <Link className="osn-inline-link" to={`/osn/level/${levelId}`} target="_blank" rel="noopener">Buka materi di tab baru ↗</Link>
    </aside>}
    {tool === 'calculator' && <OsnBasicCalculator />}
    {tool === 'keyboard' && <div className="osn-numeric-keypad" aria-label="Papan angka">
      {['7', '8', '9', '/', '4', '5', '6', '−', '1', '2', '3', ',', '0'].map(symbol =>
        <button key={symbol} type="button" onClick={() => insert(symbol)}>{symbol}</button>)}
    </div>}
  </div>;
}
