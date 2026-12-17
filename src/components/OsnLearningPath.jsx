import { useRef, useState } from 'react';
import lessons from '../data/osnLessons';
import { proofs } from '../data/osnProofs';
import OsnProofOrder from './OsnProofOrder';
import { UnitResources } from './OsnResources';
import StudyOrnament from './StudyOrnament';

export default function OsnLearningPath({ units, sections, current, log, archive, onPractice, onSimulate }) {
  const [selectedId, setSelectedId] = useState(current.id);
  const [phase, setPhase] = useState('konsep');
  const dialog = useRef(null);
  const selected = units.find((unit) => unit.id === selectedId) ?? current;
  const [title, concept, example] = lessons[selected.module - 1];
  const proof = proofs[selected.module];

  function openUnit(unit) {
    setSelectedId(unit.id);
    setPhase('konsep');
    dialog.current?.showModal();
  }

  return (
    <section className="osn-path" aria-labelledby="osn-path-title">
      <header className="osn-path-heading garuda-reveal">
        <div><h2 id="osn-path-title">Peta belajar</h2><p>Pilih unit untuk membaca konsep dan mencoba soal.</p></div>
        <a className="osn-inline-link" href={archive} target="_blank" rel="noreferrer">Buka arsip modul ↗</a>
      </header>
      <div className="osn-path-ornament"><StudyOrnament math /></div>
      <div className="osn-path-sections">
        {sections.map((section, sectionIndex) => {
          const sectionUnits = units.filter((unit) => unit.field === section.id);
          const sectionDone = sectionUnits.filter((unit) => log[unit.id]?.done).length;
          return (
            <section className="osn-path-section" key={section.id} aria-labelledby={`section-${section.id}`}>
              <header className="osn-path-band garuda-reveal">
                <span aria-hidden="true" className="osn-path-symbol">{section.symbol}</span>
                <div><p className="osn-path-module">{section.modules}</p><h3 id={`section-${section.id}`}>{section.title}</h3></div>
                <span className="osn-path-count">{sectionDone}/{sectionUnits.length} unit</span>
              </header>
              <ol className="osn-path-nodes">
                {sectionUnits.map((unit, index) => {
                  const done = Boolean(log[unit.id]?.done);
                  const isCurrent = unit.id === current.id;
                  return (
                    <li key={unit.id} className="osn-path-step" style={{ '--node-offset': `${[-56, 0, 56, 0][index % 4]}px` }}>
                      <button type="button" className={`osn-path-node ${done ? 'is-complete' : ''}`}
                        onClick={() => openUnit(unit)} aria-current={isCurrent ? 'step' : undefined}
                        aria-label={`MAT ${unit.module}: ${lessons[unit.module - 1][0]}${done ? ', selesai' : ''}`}>
                        <span className="osn-path-index" aria-hidden="true">{done ? '✓' : String(unit.module).padStart(2, '0')}</span>
                        <span>{lessons[unit.module - 1][0]}</span>
                      </button>
                    </li>
                  );
                })}
              </ol>
              <span aria-hidden="true" className="osn-path-margin garuda-reveal">{sectionIndex % 2 === 0 ? '∑' : '≡'}</span>
            </section>
          );
        })}
      </div>
      <dialog ref={dialog} className="osn-unit-dialog" aria-labelledby="osn-unit-title">
        <div className="osn-unit-top">
          <p className="osn-eyebrow">MAT {String(selected.module).padStart(2, '0')}</p>
          <form method="dialog"><button type="submit" aria-label="Tutup materi">×</button></form>
        </div>
        <h2 id="osn-unit-title">{title}</h2>
        <nav className="garuda-english-phases" aria-label="Bagian materi matematika">
          <button type="button" aria-pressed={phase === 'konsep'} onClick={() => setPhase('konsep')}>Konsep</button>
          <button type="button" aria-pressed={phase === 'contoh'} onClick={() => setPhase('contoh')}>Contoh</button>
          {proof && <button type="button" aria-pressed={phase === 'bukti'} onClick={() => setPhase('bukti')}>Susun alasan</button>}
        </nav>
        {phase === 'konsep' && <p>{concept}</p>}
        {phase === 'contoh' && <div className="osn-unit-example"><strong>Contoh singkat</strong><p>{example}</p></div>}
        {phase === 'contoh' && <UnitResources module={selected.module} />}
        {phase === 'bukti' && proof && <OsnProofOrder key={selected.id} proof={proof} />}
        <div className="osn-unit-actions">
          <button type="button" className="garuda-primary" onClick={() => {
            dialog.current?.close();
            onPractice(selected.field, selected.id);
          }}>Coba soal unit →</button>
          {selected.module === 20 && <button type="button" className="osn-text-button" onClick={() => {
            dialog.current?.close();
            onSimulate();
          }}>Buka simulasi mini</button>}
          <a className="osn-inline-link" href={archive} target="_blank" rel="noreferrer">Arsip materi ↗</a>
        </div>
      </dialog>
    </section>
  );
}
