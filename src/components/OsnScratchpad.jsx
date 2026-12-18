import { useEffect, useId, useRef, useState } from 'react';
import { curvePath, hitStroke, loadDrawing, saveDrawing, shapeBounds, snapStroke } from '../utils/osnScratchpad';
import './osnScratchpad.css';

const WIDTH = 800;
const HEIGHT = 500;
const INITIAL_VIEW = { x: 0, y: 0, zoom: 1 };
const TOOLS = [
  ['pen', 'Pena', '✎'], ['eraser', 'Penghapus', '⌫'], ['line', 'Garis', '╱'],
  ['rectangle', 'Persegi panjang', '□'], ['ellipse', 'Elips', '○'], ['pan', 'Geser tampilan', '✥'],
];
const COLORS = [
  ['#19293a', 'Hitam'], ['#1763b0', 'Biru'], ['#a92438', 'Merah'], ['#117557', 'Hijau'], ['#7543a5', 'Ungu'],
];

function Stroke({ stroke }) {
  const props = { fill: 'none', stroke: stroke.color, strokeWidth: stroke.width, strokeLinecap: 'round', strokeLinejoin: 'round' };
  const first = stroke.points[0];
  const last = stroke.points.at(-1);
  if (stroke.tool === 'line') return <line {...props} x1={first.x} y1={first.y} x2={last.x} y2={last.y} />;
  if (stroke.tool === 'polygon') return <polyline {...props} points={stroke.points.map(({ x, y }) => `${x},${y}`).join(' ')} />;
  if (stroke.tool === 'rectangle') return <rect {...props} {...shapeBounds(stroke.points)} />;
  if (stroke.tool === 'ellipse') {
    const { x, y, width, height } = shapeBounds(stroke.points);
    return <ellipse {...props} cx={x + width / 2} cy={y + height / 2} rx={width / 2} ry={height / 2} />;
  }
  return <path {...props} d={curvePath(stroke.points)} />;
}

function canvasPoint(event, matrix) {
  const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix);
  return { x: Math.round(point.x * 10) / 10, y: Math.round(point.y * 10) / 10 };
}

function Sketchbook({ storageKey, readOnly }) {
  const headingId = useId();
  const gridId = useId();
  const [strokes, setStrokes] = useState([]);
  const [preview, setPreview] = useState(null);
  const [hidden, setHidden] = useState(null);
  const [tool, setTool] = useState(readOnly ? 'pan' : 'pen');
  const [color, setColor] = useState(COLORS[0][0]);
  const [width, setWidth] = useState(4);
  const [paper, setPaper] = useState('grid');
  const [snap, setSnap] = useState(false);
  const [view, setView] = useState(INITIAL_VIEW);
  const [loaded, setLoaded] = useState(false);
  const [storageError, setStorageError] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);
  const gesture = useRef(null);
  const [history, setHistory] = useState({ past: [], future: [] });
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    let canceled = false;
    loadDrawing(storageKey).then((saved) => {
      if (!canceled) setStrokes(saved);
    }).catch(() => {
      if (!canceled) setStorageError(true);
    }).finally(() => {
      if (!canceled) setLoaded(true);
    });
    return () => { canceled = true; mounted.current = false; };
  }, [storageKey]);

  function store(next) {
    setStrokes(next);
    saveDrawing(storageKey, next).then(() => {
      if (mounted.current) setStorageError(false);
    }).catch(() => {
      if (mounted.current) setStorageError(true);
    });
  }

  function commit(next, intermediate = null) {
    const past = [...history.past, strokes];
    if (intermediate) past.push(intermediate);
    setHistory({ past: past.slice(-30), future: [] });
    store(next);
  }

  function undo() {
    if (gesture.current || !history.past.length) return;
    setHistory({ past: history.past.slice(0, -1), future: [...history.future, strokes] });
    store(history.past.at(-1));
  }

  function redo() {
    if (gesture.current || !history.future.length) return;
    setHistory({ past: [...history.past, strokes], future: history.future.slice(0, -1) });
    store(history.future.at(-1));
  }

  function zoomBy(amount) {
    setView((previous) => {
      const zoom = Math.min(4, Math.max(1, previous.zoom + amount));
      return { zoom, x: previous.x + WIDTH / 2 * (1 / previous.zoom - 1 / zoom), y: previous.y + HEIGHT / 2 * (1 / previous.zoom - 1 / zoom) };
    });
  }

  function eraseAt(active, point) {
    for (const stroke of strokes) {
      if (!active.erased.has(stroke.id) && hitStroke(stroke, point, 12 / view.zoom)) active.erased.add(stroke.id);
    }
  }

  function begin(event) {
    if (!loaded || gesture.current || (event.pointerType === 'mouse' && event.button !== 0)) return;
    if (readOnly && tool !== 'pan') return;
    const matrix = event.currentTarget.getScreenCTM()?.inverse();
    if (!matrix) return;
    event.preventDefault();
    const point = canvasPoint(event, matrix);
    const active = { pointerId: event.pointerId, tool, matrix, origin: point, view, last: point };
    event.currentTarget.setPointerCapture(event.pointerId);
    gesture.current = active;
    if (tool === 'pan') return;
    if (tool === 'eraser') {
      active.erased = new Set();
      eraseAt(active, point);
      setHidden(new Set(active.erased));
      return;
    }
    const id = Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-');
    active.stroke = { id, tool, width, color, points: [point] };
    setPreview(active.stroke);
  }

  function extend(active, event) {
    const point = canvasPoint(event, active.matrix);
    const distance = Math.hypot(point.x - active.last.x, point.y - active.last.y);
    if (distance < 0.25) return;
    if (active.tool === 'pan') {
      setView({ ...active.view, x: active.view.x + active.origin.x - point.x, y: active.view.y + active.origin.y - point.y });
    } else if (active.tool === 'eraser') {
      const steps = Math.ceil(distance / (8 / view.zoom));
      for (let index = 1; index <= steps; index += 1) {
        const ratio = index / steps;
        eraseAt(active, { x: active.last.x + (point.x - active.last.x) * ratio, y: active.last.y + (point.y - active.last.y) * ratio });
      }
      setHidden(new Set(active.erased));
    } else {
      const points = active.tool === 'pen' ? [...active.stroke.points, point] : [active.origin, point];
      active.stroke = { ...active.stroke, points };
      setPreview(active.stroke);
    }
    active.last = point;
  }

  function move(event) {
    const active = gesture.current;
    if (active?.pointerId === event.pointerId) extend(active, event);
  }

  function end(event, canceled = false) {
    const active = gesture.current;
    if (active?.pointerId !== event.pointerId) return;
    if (!canceled) extend(active, event);
    gesture.current = null;
    setPreview(null);
    setHidden(null);
    if (canceled) return;
    if (active.erased?.size) commit(strokes.filter(({ id }) => !active.erased.has(id)));
    if (active.stroke && (active.tool === 'pen' || active.stroke.points.length > 1)) {
      const stroke = snap ? snapStroke(active.stroke) : active.stroke;
      const original = stroke === active.stroke ? null : [...strokes, active.stroke];
      commit([...strokes, stroke], original);
    }
  }

  const lastSnapped = strokes.findLast(({ originalPoints }) => originalPoints);

  function restoreOriginal() {
    const { originalPoints, ...stroke } = lastSnapped;
    const original = { ...stroke, tool: 'pen', points: originalPoints };
    commit(strokes.map((current) => current.id === original.id ? original : current));
  }

  return (
    <section className="osn-scratchpad" aria-labelledby={headingId}>
      <h2 id={headingId}>Coretan</h2>
      <div className="osn-scratch-controls">
        <div role="group" aria-label="Alat gambar" className="osn-scratch-buttons">
          {TOOLS.filter(([id]) => !readOnly || id === 'pan').map(([id, label, icon]) => (
            <button key={id} type="button" title={label} aria-label={label} aria-pressed={tool === id}
              onClick={() => setTool(id)}><span aria-hidden="true">{icon}</span></button>
          ))}
        </div>
        {!readOnly && <div role="group" aria-label="Warna pena" className="osn-scratch-buttons">
          {COLORS.map(([value, label]) => <button type="button" key={value} title={label} aria-label={label}
            aria-pressed={color === value} onClick={() => setColor(value)}><span className="osn-scratch-color" style={{ background: value }} /></button>)}
        </div>}
        {!readOnly && <label>Ketebalan
          <select value={width} onChange={(event) => setWidth(Number(event.target.value))}>
            <option value={2}>Tipis</option><option value={4}>Sedang</option><option value={8}>Tebal</option>
          </select>
        </label>}
        <label>Kertas
          <select value={paper} onChange={(event) => setPaper(event.target.value)}>
            <option value="plain">Polos</option><option value="grid">Kotak</option><option value="lined">Garis</option><option value="dots">Titik</option>
          </select>
        </label>
        {!readOnly && <label className="osn-scratch-snap"><input type="checkbox" checked={snap}
          onChange={(event) => setSnap(event.target.checked)} /> Rapikan bentuk</label>}
      </div>
      <svg className="osn-scratch-surface" data-tool={tool} viewBox={`${view.x} ${view.y} ${WIDTH / view.zoom} ${HEIGHT / view.zoom}`}
        aria-label={readOnly ? 'Coretan tersimpan' : 'Bidang gambar coretan'} role="img"
        onPointerDown={begin} onPointerMove={move} onPointerUp={end} onPointerCancel={(event) => end(event, true)}
        onDragStart={(event) => event.preventDefault()}
        onLostPointerCapture={(event) => end(event, true)}>
        {paper !== 'plain' && <>
          <defs><pattern id={gridId} width="24" height="24" patternUnits="userSpaceOnUse">
            {(paper === 'grid' || paper === 'lined') && <path d={paper === 'grid' ? 'M24 0H0V24' : 'M0 0H24'} fill="none" stroke="#dce7ee" />}
            {paper === 'dots' && <circle r="1" cx="12" cy="12" fill="#9fbbc9" />}
          </pattern></defs>
          <rect x={view.x} y={view.y} width={WIDTH / view.zoom} height={HEIGHT / view.zoom} fill={`url(#${gridId})`} />
        </>}
        {strokes.filter(({ id }) => !hidden?.has(id)).map((stroke) => <Stroke key={stroke.id} stroke={stroke} />)}
        {preview && <Stroke stroke={preview} />}
      </svg>
      <div className="osn-scratch-controls osn-scratch-actions">
        {!readOnly && <div role="group" aria-label="Riwayat coretan" className="osn-scratch-buttons">
          <button type="button" onClick={undo} disabled={!history.past.length}>Urungkan</button>
          <button type="button" onClick={redo} disabled={!history.future.length}>Ulangi</button>
          {lastSnapped && <button type="button" onClick={restoreOriginal}>Pulihkan goresan asli</button>}
          <button type="button" onClick={() => setConfirmClear(true)} disabled={!strokes.length}>Hapus semua</button>
        </div>}
        <div role="group" aria-label="Pembesaran" className="osn-scratch-buttons">
          <button type="button" onClick={() => zoomBy(-0.25)} disabled={view.zoom <= 1} aria-label="Perkecil tampilan">−</button>
          <button type="button" onClick={() => setView(INITIAL_VIEW)} aria-label="Atur ulang tampilan">{Math.round(view.zoom * 100)}%</button>
          <button type="button" onClick={() => zoomBy(0.25)} disabled={view.zoom >= 4} aria-label="Perbesar tampilan">+</button>
        </div>
      </div>
      {confirmClear && <div className="osn-scratch-confirm">
        <p>Hapus semua coretan di halaman ini?</p>
        <div className="osn-scratch-buttons">
          <button type="button" onClick={() => { commit([]); setConfirmClear(false); }}>Hapus coretan</button>
          <button type="button" onClick={() => setConfirmClear(false)}>Batal</button>
        </div>
      </div>}
      {storageError && <p role="status">Penyimpanan coretan di perangkat ini tidak tersedia.</p>}
    </section>
  );
}

export default function OsnScratchpad({ storageKey, readOnly = false }) {
  return <Sketchbook key={storageKey} storageKey={storageKey} readOnly={readOnly} />;
}
