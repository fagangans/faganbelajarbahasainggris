import { useState } from 'react';

const controls = {
  1: ['Pola ganjil–genap', 'Suku terakhir', 1, 18, 6],
  3: ['Sisa pembagian', 'Bilangan yang dibagi 7', -14, 21, 10],
  7: ['Grafik fungsi kuadrat', 'Koefisien a pada y = ax²', -3, 3, 1],
  11: ['Segitiga sebangun', 'Faktor skala', 1, 4, 2],
  16: ['Diagram pohon', 'Pilihan untuk langkah kedua', 1, 4, 2],
  17: ['Peluang dadu', 'Batas hasil yang dihitung berhasil', 1, 6, 3],
};

function Graph({ value }) {
  const points = Array.from({ length: 41 }, (_, index) => {
    const x = (index - 20) / 10;
    return `${140 + 45 * x},${65 - 4 * value * x ** 2}`;
  }).join(' ');
  return <svg viewBox="0 0 280 130" role="img" aria-label={`Grafik y = ${value} kali x kuadrat`}>
    <path d="M24 65H256 M140 8V122" stroke="#74645e" fill="none" />
    <polyline points={points} stroke="#822d38" fill="none" strokeWidth="2.5" />
    <text x="261" y="69">x</text><text x="147" y="13">y</text>
  </svg>;
}

function Tree({ value }) {
  return <svg viewBox="0 0 300 150" role="img" aria-label={`Dua pilihan pertama, masing-masing dengan ${value} cabang lanjutan`}>
    {[38, 112].map((y, branch) => <g key={y}>
      <path d={`M24 75 L112 ${y}`} stroke="#822d38" />
      <text x="119" y={y + 4}>{branch === 0 ? 'A' : 'B'}</text>
      {Array.from({ length: value }, (_, index) => {
        const end = 12 + branch * 74 + index * 17;
        return <g key={index}><path d={`M138 ${y} L240 ${end}`} stroke="#822d38" />
          <text x="249" y={end + 4}>{index + 1}</text></g>;
      })}
    </g>)}
    <circle cx="24" cy="75" r="4" fill="#292522" />
  </svg>;
}

function Triangle({ value }) {
  return <svg viewBox="0 0 300 145" role="img" aria-label={`Dua segitiga siku-siku dengan faktor skala ${value}`}>
    <path d="M15 126 v-25 l36 25 Z" fill="none" stroke="#74645e" strokeWidth="2" />
    <path d={`M95 126 v${-25 * value} l${36 * value} ${25 * value} Z`} fill="none" stroke="#822d38" strokeWidth="2" />
    <text x="23" y="142">3</text><text x={94 + 16 * value} y="142">{3 * value}</text>
  </svg>;
}

export default function OsnConceptLab({ module }) {
  const [simulation, setSimulation] = useState(null);
  const config = controls[module];
  const [value, setValue] = useState(() => config?.[4] ?? 1);
  if (!config) return null;
  const [title, label, min, max] = config;
  const total = value * (value + 1) / 2;
  const remainder = ((value % 7) + 7) % 7;
  const descriptions = {
    1: `Jumlah 1 sampai ${value} adalah ${total}, yaitu ${total % 2 ? 'ganjil' : 'genap'}.`,
    3: `${value} = 7 × ${(value - remainder) / 7} + ${remainder}, dengan sisa ${remainder}.`,
    7: `y = ${value}x². Untuk x = 2, y = ${4 * value}.`,
    11: `Jika alas awal 3, alas baru ${3 * value}. Luasnya menjadi ${value ** 2} kali luas awal.`,
    16: `Ada 2 × ${value} = ${2 * value} jalur lengkap.`,
    17: `Pada dadu adil ada ${value} hasil yang memenuhi dari 6 hasil. Peluangnya ${value}/6.`,
  };
  return <section className="osn-concept-lab">
    <h3>{title}</h3>
    <div className="osn-lab-slider"><label htmlFor="osn-concept-slider">{label}</label><output>{value}</output>
      <input id="osn-concept-slider" type="range" min={min} max={max} value={value} onChange={event => { setValue(Number(event.target.value)); setSimulation(null); }} />
    </div>
    {module === 7 && <Graph value={value} />}
    {module === 11 && <Triangle value={value} />}
    {module === 16 && <Tree value={value} />}
    {[1, 3, 17].includes(module) && <div aria-hidden="true" className="osn-lab-tiles">
      {Array.from({ length: module === 1 ? value : module === 3 ? 7 : 6 }, (_, i) =>
        <span key={i} data-highlight={module === 1 ? i % 2 === 0 : module === 3 ? i === remainder : i < value}>
          {module === 3 ? i : i + 1}
        </span>)}
    </div>}
    <p role="status">{descriptions[module]}</p>
    {module === 17 && <>
      <button type="button" className="osn-text-button" onClick={() => {
        let hits = 0;
        for (let i = 0; i < 60; i++) if (Math.floor(Math.random() * 6) + 1 <= value) hits++;
        setSimulation(hits);
      }}>Simulasikan 60 lemparan</button>
      {simulation !== null && <p role="status">{simulation}/60 berhasil dalam simulasi ini.</p>}
    </>}
  </section>;
}
