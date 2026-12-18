import katex from 'katex';
import { bounds, smooth } from '../utils/inkRaster';
import { geometry, recognize, recentLine } from '../utils/smartInk';
import { memo, useEffect, useId, useRef, useState } from 'react';
import { curvePath, hitStroke, loadDrawing, saveDrawing, shapeBounds } from '../utils/osnScratchpad';
import './osnScratchpad.css';

const WIDTH = 800;
const HEIGHT = 500;
const INITIAL_VIEW = { x: 0, y: 0, zoom: 1 };
const TOOLS = [
  ['pen', 'Pena', '✎'], ['select','Pilih objek','↖'], ['eraser', 'Penghapus', '⌫'], ['line', 'Garis', '╱'],
  ['rectangle', 'Persegi panjang', '□'], ['ellipse', 'Elips', '○'], ['pan', 'Geser tampilan', '✥'],
];
const COLORS = [
  ['#19293a', 'Hitam'], ['#1763b0', 'Biru'], ['#a92438', 'Merah'], ['#117557', 'Hijau'], ['#7543a5', 'Ungu'],
];

const Stroke = memo(function Stroke({ stroke }) {
  if (stroke.tool === 'math') {
    const {x,y,h,w} = bounds(stroke.points);
    const fraction=stroke.text.match(/^\(([-+0-9.]+)\)\/\(([-+0-9.]+)\)$/);
    const latex = fraction ? '\\frac{'+fraction[1]+'}{'+fraction[2]+'}' : stroke.text.replaceAll('×', '\\times ').replaceAll('÷', '\\div ');
    const html = katex.renderToString(latex, { trust:false, throwOnError:false, maxExpand:100, maxSize:5 });
    return <foreignObject x={x} y={y-4} width={w+6} height={h+12} style={{overflow:'visible'}}>
      <div className="ink-expression" style={{color:stroke.color, fontSize:fraction?Math.min(h*.39,w*.6):Math.min(h*.88, (w+5)/Math.max(1,stroke.text.length*.79))}}
        dangerouslySetInnerHTML={{__html:html}} />
    </foreignObject>;
  }
  const props = { fill: 'none', stroke: stroke.color, strokeWidth: stroke.width, strokeLinecap: 'round', strokeLinejoin: 'round' };
  const first = stroke.points[0];
  const last = stroke.points.at(-1);
  if (stroke.tool === 'line') return <path {...props} d={curvePath([first,last])} />;
  if (stroke.tool === 'polygon') return <polyline {...props} points={stroke.points.map(({ x, y }) => `${x},${y}`).join(' ')} />;
  if (stroke.tool === 'rectangle') return <rect {...props} {...shapeBounds(stroke.points)} />;
  if (stroke.tool === 'ellipse') {
    const { x, y, width, height } = shapeBounds(stroke.points);
    return <ellipse {...props} cx={x + width / 2} cy={y + height / 2} rx={width / 2} ry={height / 2} />;
  }
  return <path {...props} d={curvePath(stroke.natural ? smooth(stroke.points) : stroke.points)} />;
})

function inside(s,p){
  const b=bounds(s.points);
  return p.x>=b.x&&p.x<=b.r&&p.y>=b.y&&p.y<=b.b;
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
  const [snap, setSnap] = useState(true);
  const [choice, setChoice] = useState(null);
  const [selected, select] = useState(null);
  const object = strokes.find(s=>s.id===selected);
  const frame = useRef(0), hold = useRef(0), pending = useRef(null), space = useRef(false);
  const surface = useRef(null);
  const [wide, setWide] = useState(false);
  const [editing, setEditing] = useState('');
  const [options, setOptions] = useState(false);
  const [view, setView] = useState(INITIAL_VIEW);
  const [loaded, setLoaded] = useState(false);
  const [storageError, setStorageError] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);
  const gesture = useRef(null);
  const [history, setHistory] = useState({ past: [], future: [] });
  const mounted = useRef(true);
  const persisted = useRef(null);

  useEffect(() => {
    mounted.current = true;
    let canceled = false;
    loadDrawing(storageKey).then((saved) => {
      if (!canceled) {persisted.current=saved;setStrokes(saved);}
    }).catch(() => {
      if (!canceled) setStorageError(true);
    }).finally(() => {
      if (!canceled) setLoaded(true);
    });
    return () => { canceled = true; mounted.current = false; clearTimeout(hold.current); cancelAnimationFrame(frame.current); };
  }, [storageKey]);

  function store(next) {
    setChoice(null);
    setStrokes(next);
    if(next.at(-1)?.id!==pending.current)pending.current=null;
    if(!persisted.current)return;
    const expected=persisted.current;
    persisted.current=next;
    saveDrawing(storageKey, next, expected).then(() => {
      if (mounted.current) setStorageError(false);
    }).catch(() => {
      if (mounted.current) {persisted.current=null;setStorageError(true);}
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

  function typeset(result,text) {
    const {raw,box,ids}=result;
    const last=raw.at(-1);
    const math={id:last.id,inkTime:last.inkTime,color:last.color,width:last.width,tool:'math',text,raw,
      points:[{x:box.x,y:box.y},{x:box.r,y:box.b}]};
    commit([...strokes.filter(s=>!ids.includes(s.id)),math]);
  }

  useEffect(()=>{
    if(!snap || readOnly || !pending.current || pending.current!==strokes.at(-1)?.id)return;
    const timer=setTimeout(()=>{
      if(gesture.current)return;
      pending.current=null;
      const raw=recentLine(strokes);
      if(!raw.length)return;
      const result=recognize(raw);
      if(!result)return;
      const data={...result,raw,ids:raw.map(s=>s.id)};
      if(result.auto)typeset(data,result.candidates[0]);
      else setChoice(data);
    },1200);
    return ()=>clearTimeout(timer);
    // Recognition runs only after a committed pen lift. History edits invalidate this timer.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[strokes,snap,readOnly]);

  function change(patch){
    if(!object || readOnly)return;
    commit(strokes.map(s=>s===object?{...s,...patch,inkTime:null}:s));
  }
  function transform(target,dx,dy,factor=1,angle=0){
    const {cx,cy}=bounds(target.points);
    const move=p=>({...p,x:cx+dx+factor*((p.x-cx)*Math.cos(angle)-(p.y-cy)*Math.sin(angle)),
      y:cy+dy+factor*((p.y-cy)*Math.cos(angle)+(p.x-cx)*Math.sin(angle))});
    const map=o=>({...o,points:o.points.map(move),originalPoints:o.originalPoints?.map(move),raw:o.raw?.map(map),inkTime:null});
    return map(target);
  }
  function remove(){
    if(object && !readOnly){commit(strokes.filter(s=>s!==object));select(null);}
  }
  function keyboard(e){
    if(readOnly || e.target.closest('input,select,textarea,button') || gesture.current)return;
    const key=e.key.toLowerCase();
    if(e.ctrlKey||e.metaKey){
      if(key==='0'){e.preventDefault();setView(INITIAL_VIEW);return;}
      if(!['z','y'].includes(key))return;
      e.preventDefault(); if(key==='y'||e.shiftKey)redo();else undo();
    }else if(key===' '){space.current=true;e.preventDefault();}
    else if(key==='delete')remove();
    else if(key==='escape'){select(null);setChoice(null);setOptions(false);setWide(false);}
    else if(['p','v','e'].includes(key))setTool(({p:'pen',v:'select',e:'eraser'})[key]);
  }
  function zoomBy(amount) {
    setView((previous) => {
      const zoom = Math.min(4, Math.max(.25, previous.zoom + amount));
      return { zoom, x: previous.x + WIDTH / 2 * (1 / previous.zoom - 1 / zoom), y: previous.y + HEIGHT / 2 * (1 / previous.zoom - 1 / zoom) };
    });
  }

  function fit(){
    if(!strokes.length){setView(INITIAL_VIEW);return;}
    const b=bounds(strokes.flatMap(s=>s.points));
    const zoom=Math.min(4,WIDTH/(b.w+60),HEIGHT/(b.h+60));
    setView({zoom,x:b.cx-WIDTH/(2*zoom),y:b.cy-HEIGHT/(2*zoom)});
  }
  function eraseAt(active, point) {
    for (const stroke of strokes) {
      if (!active.erased.has(stroke.id) && (hitStroke(stroke, point, 12 / view.zoom) || (stroke.tool==='math' && inside(stroke,point)))) active.erased.add(stroke.id);
    }
  }

  function begin(event) {
    if (!loaded || gesture.current || (event.pointerType === 'mouse' && event.button !== 0)) return;
    if (readOnly && tool !== 'pan') return;
    const matrix = event.currentTarget.getScreenCTM()?.inverse();
    if (!matrix) return;
    event.preventDefault();
    const point = canvasPoint(event, matrix);
    surface.current.focus({preventScroll:true});
    setChoice(null);pending.current=null;
    const active = { pointerId: event.pointerId, tool:space.current?'pan':tool, matrix, origin: point, view, last: point };
    event.currentTarget.setPointerCapture(event.pointerId);
    gesture.current = active;
    if(active.tool==='pan')return;
    if(tool==='select'){
      active.target=strokes.findLast(s=>hitStroke(s,point,10/view.zoom) || (s.tool!=='pen' && inside(s,point)));
      select(active.target?.id);
      setEditing(active.target?.text??'');
      return;
    }
    select(null);
    if (tool === 'eraser') {
      active.erased = new Set();
      eraseAt(active, point);
      setHidden(new Set(active.erased));
      return;
    }
    const id = Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-');
    active.stroke = { id, tool, width, color, natural:snap, source:event.pointerType, created:Date.now(), points: [point] };
    setPreview(active.stroke);
  }

  function extend(active, event) {
    const point = canvasPoint(event, active.matrix);
    const distance = Math.hypot(point.x - active.last.x, point.y - active.last.y);
    if (distance < 0.25) return;
    if(active.tool==='select'){
      if(active.target && distance>.25){
        active.moved=transform(active.target,point.x-active.origin.x,point.y-active.origin.y);
        setHidden(new Set([active.target.id]));setPreview(active.moved);
      }
    } else if (active.tool === 'pan') {
      setView({ ...active.view, x: active.view.x + active.origin.x - point.x, y: active.view.y + active.origin.y - point.y });
    } else if (active.tool === 'eraser') {
      const steps = Math.ceil(distance / (8 / view.zoom));
      for (let index = 1; index <= steps; index += 1) {
        const ratio = index / steps;
        eraseAt(active, { x: active.last.x + (point.x - active.last.x) * ratio, y: active.last.y + (point.y - active.last.y) * ratio });
      }
      setHidden(new Set(active.erased));
    } else {
      if(active.tool==='pen'){
        active.samples??=[active.origin];
        active.samples.push(point);
      }else active.samples=[active.origin,point];
      cancelAnimationFrame(frame.current);
      frame.current=requestAnimationFrame(()=>{
        active.stroke={...active.stroke,points:active.samples.slice()};
        setPreview(active.stroke);
      });
      clearTimeout(hold.current);
      if(snap&&active.tool==='pen')hold.current=setTimeout(()=>{
        if(gesture.current===active)setPreview(geometry(active.stroke));
      },500);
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
    cancelAnimationFrame(frame.current);clearTimeout(hold.current);
    gesture.current = null;
    setPreview(null);
    setHidden(null);
    if (canceled) return;
    if(active.moved)commit(strokes.map(s=>s.id===active.target.id?active.moved:s));
    if (active.erased?.size) commit(strokes.filter(({ id }) => !active.erased.has(id)));
    if(active.samples)active.stroke={...active.stroke,points:active.samples};
    if (active.stroke && (active.tool === 'pen' || active.stroke.points.length > 1)) {
      if(snap && active.tool==='pen'){
        active.stroke.inkTime=Date.now();pending.current=active.stroke.id;
      }
      const stroke = snap && active.tool==='pen' ? geometry(active.stroke) : active.stroke;
      const original = stroke === active.stroke || stroke.tool === 'line' ? null : [...strokes, active.stroke];
      commit([...strokes, stroke], original);
    }
  }

  const lastSnapped = object ?? strokes.findLast(s=>s.originalPoints || s.raw);
  const box=object && bounds(object.points);

  function restoreOriginal() {
    pending.current=null;
    if(lastSnapped.raw){
      commit(strokes.flatMap(s=>s===lastSnapped?s.raw.map(o=>({id:o.id,points:o.points,color:o.color,width:o.width,tool:'pen'})):s));
      select(null);return;
    }
    const { originalPoints, ...stroke } = lastSnapped;
    const original = { ...stroke, tool: 'pen', points: originalPoints };
    commit(strokes.map((current) => current.id === original.id ? original : current));
  }

  return (
    <section className="osn-scratchpad" data-wide={wide} aria-labelledby={headingId}
      onKeyDown={keyboard} onKeyUp={()=>{space.current=false}} onBlur={()=>{space.current=false}}>
      <div className="ink-heading">
      <h2 id={headingId}>Coretan</h2>
      {!readOnly && <label><input type="checkbox" checked={snap} onChange={e=>{setSnap(e.target.checked);setChoice(null);pending.current=null}} /> Smart Ink</label>}
      <button type="button" onClick={()=>setWide(!wide)}>{wide?'Kembali ke soal':'Perluas'}</button></div>
      <div className="osn-scratch-controls">
        <div role="group" aria-label="Alat gambar" className="osn-scratch-buttons">
          {TOOLS.filter(([id]) => !readOnly || id === 'pan').map(([id, label, icon]) => (
            <button key={id} type="button" title={label} aria-label={label} aria-pressed={tool === id}
              onClick={() => setTool(id)}><span aria-hidden="true">{icon}</span></button>
          ))}
        </div>
        <button type="button" aria-expanded={options} onClick={()=>setOptions(!options)}><span className="osn-scratch-color" style={{background:color}}/> Gaya</button>
        {options && <div className="ink-style">
        {!readOnly && <div role="group" aria-label="Warna pena" className="osn-scratch-buttons">
          {COLORS.map(([value, label]) => <button type="button" key={value} title={label} aria-label={label}
            aria-pressed={color === value} onClick={() => {setColor(value);change({color:value})}}><span className="osn-scratch-color" style={{ background: value }} /></button>)}
        </div>}
        {!readOnly && <label>Ketebalan
          <select value={width} onChange={(event) => {setWidth(Number(event.target.value));change({width:Number(event.target.value)})}}>
            <option value={2}>Tipis</option><option value={4}>Sedang</option><option value={8}>Tebal</option>
          </select>
        </label>}
        <label>Kertas
          <select value={paper} onChange={(event) => setPaper(event.target.value)}>
            <option value="plain">Polos</option><option value="grid">Kotak</option><option value="lined">Garis</option><option value="dots">Titik</option>
          </select>
        </label>
        </div>}
      </div>
      {object && !readOnly && <div className="ink-style">
        <button onClick={()=>change(transform(object,0,0,1.15))}>Perbesar</button>
        <button onClick={()=>change(transform(object,0,0,.87))}>Perkecil</button>
        {object.tool!=='math' && <button onClick={()=>change(transform(object,0,0,1,Math.PI/2))}>Putar 90°</button>}
        <button onClick={()=>{
          const copy=transform(object,24,24);
          copy.id=crypto.randomUUID();if(copy.raw)copy.raw=copy.raw.map(o=>({...o,id:crypto.randomUUID()}));
          commit([...strokes,copy]);select(copy.id);
        }}>Duplikat</button>
        <button onClick={remove}>Hapus objek</button>
        {object.tool==='math' && <><input aria-label="Edit rumus" maxLength={80} value={editing} onChange={e=>setEditing(e.target.value)}/>
        <button disabled={!editing.trim() || /[\\<>]/.test(editing)} onClick={()=>change({text:editing})}>Terapkan</button></>}
      </div>}
      <div className="ink-paper">
      <svg ref={surface} tabIndex={0} onWheel={e=>{
        if(!e.altKey)return;
        const q=canvasPoint(e,e.currentTarget.getScreenCTM().inverse());
        const zoom=Math.min(4,Math.max(.25,view.zoom-Math.sign(e.deltaY)*.25));
        setView({zoom,x:q.x-(q.x-view.x)*view.zoom/zoom,y:q.y-(q.y-view.y)*view.zoom/zoom});
      }} className="osn-scratch-surface" data-tool={tool} viewBox={`${view.x} ${view.y} ${WIDTH / view.zoom} ${HEIGHT / view.zoom}`}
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
        {box && !preview && <rect x={box.x-6} y={box.y-6} width={box.w+12} height={box.h+12} fill="none" stroke="#932940" strokeDasharray="5 4"/>}
      </svg>
      {choice && <div className="ink-choice" style={{left:Math.min(55,Math.max(0,100*(choice.box.x-view.x)*view.zoom/WIDTH))+'%',top:Math.min(72,Math.max(0,100*(choice.box.b-view.y)*view.zoom/HEIGHT))+'%'}}>
        {choice.candidates.map(text=><button key={text} onClick={()=>typeset(choice,text)}>{text}</button>)}
        <button onClick={()=>setChoice(null)}>Biarkan</button>
      </div>}
      </div>
      <div className="osn-scratch-controls osn-scratch-actions">
        {!readOnly && <div role="group" aria-label="Riwayat coretan" className="osn-scratch-buttons">
          <button type="button" onClick={undo} disabled={!history.past.length}>Urungkan</button>
          <button type="button" onClick={redo} disabled={!history.future.length}>Ulangi</button>
          {(lastSnapped?.raw || lastSnapped?.originalPoints) && <button type="button" onClick={restoreOriginal}>Pulihkan goresan asli</button>}
          <button type="button" onClick={() => setConfirmClear(true)} disabled={!strokes.length}>Hapus semua</button>
        </div>}
        <div role="group" aria-label="Pembesaran" className="osn-scratch-buttons">
          <button type="button" onClick={fit}>Pas</button>
          <button type="button" onClick={() => zoomBy(-0.25)} disabled={view.zoom <= .25} aria-label="Perkecil tampilan">−</button>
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
      {storageError && <p role="status">Coretan belum tersimpan. Penyimpanan tidak tersedia atau berubah di tab lain. Salin pekerjaan sebelum keluar.</p>}
    </section>
  );
}

export default function OsnScratchpad({ storageKey, readOnly = false }) {
  return <Sketchbook key={storageKey} storageKey={storageKey} readOnly={readOnly} />;
}
