import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import OsnScratchpad from './OsnScratchpad';
import { scratchpadKey } from '../utils/osnWorkspaceKeys';
import './osnExerciseWorkspace.css';

const preferenceKey = 'garuda-osn-workspace';
const layouts = { standard: 55, writing: 35, focus: 100 };

function readLayout() {
  try {
    const value = JSON.parse(localStorage.getItem(preferenceKey));
    if (Object.hasOwn(layouts, value?.mode) && Number.isFinite(value.split))
      return { mode: value.mode, split: Math.min(68, Math.max(32, value.split)) };
  } catch { /* Use the default if storage is unavailable. */ }
  return { mode: 'standard', split: 55 };
}

function segmentStatus(entry, current) {
  if (!entry) return current ? 'Sedang dikerjakan' : 'Belum dikerjakan';
  if (entry.correct) return 'Benar';
  if (entry.first) return 'Kesempatan habis';
  if (entry.skipped) return 'Ditunda';
  return 'Perlu diulang';
}

export function ExerciseWorkspace({ level, session, turn, item, account, timer, headingRef, children }) {
  const [layout, setLayout] = useState(readLayout);
  const [open, setOpen] = useState(false);
  const [screenError, setScreenError] = useState(false);
  const workspace = useRef(null);
  const grid = useRef(null);
  const menu = useRef(null);
  const key = scratchpadKey(account, level, session, item, turn.retry);
  const { mode, split } = layout;

  function updateLayout(value) {
    setLayout(value);
    try { localStorage.setItem(preferenceKey, JSON.stringify(value)); } catch { /* Optional preference. */ }
  }

  function moveDivider(event) {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
    const bounds = grid.current.getBoundingClientRect();
    updateLayout({ mode, split: Math.min(68, Math.max(32, Math.round((event.clientX - bounds.left) / bounds.width * 100))) });
  }

  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await workspace.current.requestFullscreen();
      setScreenError(false);
    } catch { setScreenError(true); }
  }

  return <main ref={workspace} className="osn-workbench">
    <header ref={headingRef} tabIndex={-1} className="osn-workbench-header">
      <div className="osn-workbench-brand">
        <button type="button" className="osn-workbench-icon" aria-label="Buka menu" aria-haspopup="dialog" onClick={() => menu.current.showModal()}>☰</button>
        <img src={`${import.meta.env.BASE_URL}garuda/logo-garuda.png`} alt="" width="38" height="30" />
        <span>GrammarQuest</span>
      </div>
      <div className="osn-workbench-progress">
        <ol aria-label="Status delapan soal">
          {level.questions.map((question, index) => {
            const status = segmentStatus(session.answers[question.id], question.id === item.id);
            return <li key={question.id} data-status={status} aria-current={question.id === item.id ? 'step' : undefined}>
              <span className="sr-only">Soal {index + 1}, {status}</span>
            </li>;
          })}
        </ol>
        <span>{turn.retry ? 'Ulang' : 'Soal'} {turn.position + 1}/{turn.size}</span>
      </div>
      <div className="osn-workbench-actions">
        {timer}
        <button type="button" className="osn-workbench-icon" aria-label="Alihkan layar penuh" onClick={toggleFullscreen}>⛶</button>
        <Link to="/osn" className="osn-inline-link" aria-label="Keluar ke peta belajar">× Keluar</Link>
      </div>
    </header>
    <dialog ref={menu} className="garuda-drawer" aria-label="Navigasi latihan">
      <button type="button" onClick={() => menu.current.close()}>Tutup menu</button>
      <nav className="garuda-navigation-links">
        <Link to="/osn">Peta belajar</Link>
        <Link to={`/osn/level/${level.id}`}>Materi level {level.number}</Link>
        <Link to="/english">Bahasa Inggris</Link>
      </nav>
    </dialog>
    {screenError && <p role="status" className="osn-workbench-notice">Layar penuh tidak tersedia di browser ini.</p>}
    <div className="osn-workbench-controls">
      <label>Tata letak <select value={mode} onChange={event => {
        const mode = event.target.value;
        updateLayout({ mode, split: layouts[mode] });
      }}>
        <option value="standard">Standar</option>
        <option value="writing">Menulis</option>
        <option value="focus">Fokus</option>
      </select></label>
      <button className="osn-mobile-scratch" type="button" aria-expanded={open} aria-controls="osn-workbench-scratch" onClick={() => setOpen(!open)}>{open ? 'Tutup coretan' : 'Buka coretan'}</button>
    </div>
    <div ref={grid} data-mode={mode} className="osn-workbench-grid" style={{ '--question-share': split / 100 }}>
      {children}
      {mode !== 'focus' && <div className="osn-workbench-divider" role="separator" tabIndex={0}
        aria-label="Lebar kolom soal" aria-orientation="vertical" aria-valuenow={split} aria-valuemin={32} aria-valuemax={68}
        onPointerDown={event => event.currentTarget.setPointerCapture(event.pointerId)} onPointerMove={moveDivider}
        onKeyDown={event => {
          if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
          event.preventDefault();
          updateLayout({ mode, split: Math.min(68, Math.max(32, split + (event.key === 'ArrowLeft' ? -2 : 2))) });
        }}>⋮</div>}
      <div id="osn-workbench-scratch" className="osn-workbench-scratch" data-open={open}>
        <OsnScratchpad storageKey={key} key={key} />
      </div>
    </div>
  </main>;
}
