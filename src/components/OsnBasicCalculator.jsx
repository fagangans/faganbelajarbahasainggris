import { useState } from 'react';
import { checkMathAnswer } from '../utils/mathAnswer';

function readNumber(value) {
  if (checkMathAnswer(value, 0) === null) return NaN;
  const [numerator, denominator = '1'] = value.replaceAll(',', '.').replaceAll('−', '-').split('/');
  return Number(numerator) / Number(denominator);
}

const operations = {
  '+': (a, b) => a + b,
  '−': (a, b) => a - b,
  '×': (a, b) => a * b,
  '÷': (a, b) => a / b,
};

export default function OsnBasicCalculator() {
  const [left, setLeft] = useState('');
  const [right, setRight] = useState('');
  const [operation, setOperation] = useState('+');
  const [result, setResult] = useState(null);
  function update(setter, value) { setter(value); setResult(null); }

  return <section className="osn-hint" aria-label="Kalkulator latihan">
    <div className="osn-calculator-inputs">
      <input aria-label="Bilangan pertama" value={left} onChange={event => update(setLeft, event.target.value)} />
      <select aria-label="Operasi" value={operation} onChange={event => update(setOperation, event.target.value)}>
        {Object.keys(operations).map(symbol => <option key={symbol}>{symbol}</option>)}
      </select>
      <input aria-label="Bilangan kedua" value={right} onChange={event => update(setRight, event.target.value)} />
    </div>
    <button className="osn-text-button" type="button" onClick={() =>
      setResult(operations[operation](readNumber(left), readNumber(right)))}>Hitung</button>
    {result !== null && <output>{Number.isFinite(result) ? result.toLocaleString('id-ID', { maximumSignificantDigits: 12 }) : 'Periksa bilangan dan pembagi.'}</output>}
  </section>;
}
