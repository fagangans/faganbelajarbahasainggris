import { useState } from 'react';

export default function OsnProofOrder({ proof }) {
  const [order, setOrder] = useState([]);
  const [checked, setChecked] = useState(false);
  const complete = order.length === proof.steps.length;
  const correct = complete && order.every((step, index) => step === index);

  return (
    <div className="osn-proof">
      <p>{proof.statement}</p>
      <p className="osn-credit">Pilih langkah menurut urutan alasanmu.</p>
      <div className="osn-proof-options">
        {[2, 0, 3, 1].map((id) => (
          <button key={id} type="button" disabled={order.includes(id)} onClick={() => {
            setOrder((previous) => [...previous, id]);
            setChecked(false);
          }}>{proof.steps[id]}</button>
        ))}
      </div>
      {!!order.length && <ol className="osn-proof-order">{order.map((id) => <li key={id}>{proof.steps[id]}</li>)}</ol>}
      <div className="osn-unit-actions">
        <button type="button" className="garuda-primary" disabled={!complete} onClick={() => setChecked(true)}>Periksa urutan</button>
        <button type="button" className="osn-text-button" onClick={() => { setOrder([]); setChecked(false); }}>Susun ulang</button>
      </div>
      {checked && <p role="status">{correct ? 'Urutan alasan tepat.' : 'Coba cek langkah mana yang memerlukan hasil langkah sebelumnya.'}</p>}
    </div>
  );
}
