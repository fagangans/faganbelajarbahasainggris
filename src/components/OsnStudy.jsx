import { lazy, Suspense, useState } from 'react';
import lessons from '../data/osnLessons';
import examples from '../data/osnWorkedExamples';
import { proofs } from '../data/osnProofs';
import OsnProofOrder from './OsnProofOrder';
import { ModuleReading } from './OsnResources';
import { getModuleVideos } from '../data/osnVideoSelection';

const ConceptLab = lazy(() => import('./OsnConceptLab'));

const sections = [
  { id: 'video', label: 'Video' },
  { id: 'teks', label: 'Teks' },
  { id: 'contoh', label: 'Contoh Soal' },
];

// Prioritize a clip that practices the technique before broader enrichment.
const primary = {
  2: '6Y3jHHE_hbA', 3: 'EK32jo7i5LQ', 8: 'cOTf_YEmSOU',
  10: '8ZECzA4zb8c', 15: 'bOXCLR3Wric', 18: 'wTJI_WuZSwE',
};
const enrichmentModules = new Set([1, 3, 4, 5, 7, 11, 12, 13, 14, 15, 19]);

function VideoStudy({ module, onContinue }) {
  const videos = getModuleVideos(module);
  const [selected, setSelected] = useState(() => videos.find((item) => item.id === primary[module])?.id ?? videos[0]?.id);
  const video = videos.find((item) => item.id === selected);
  if (!video) return (
    <>
      <h3>Video pembahasan</h3>
      <p>Belum ada video yang kami rekomendasikan untuk submateri ini. Materi teks dan contoh soal tersedia.</p>
      <button type="button" className="osn-text-button" onClick={onContinue}>Baca materi →</button>
    </>
  );

  return (
    <>
      {videos.length > 1 && (
        <label className="osn-module-select">Pilih video
          <select value={selected} onChange={(event) => setSelected(event.target.value)}>
            {videos.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}
          </select>
        </label>
      )}
      <h3>{video.title}</h3>
      <p className="osn-credit">{video.channel} · {enrichmentModules.has(module) ? 'Video pengayaan terkait' : 'Video pendamping'}</p>
      <iframe key={video.id} className="osn-study-player" title={`Video YouTube: ${video.title}`}
        src={`https://www.youtube-nocookie.com/embed/${video.id}?playsinline=1&rel=0`}
        loading="lazy" allow="encrypted-media; fullscreen; picture-in-picture"
        referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
      <p>{video.summary}</p>
      <div className="osn-unit-actions">
        <a className="osn-inline-link" href={video.url} target="_blank" rel="noreferrer">Buka di YouTube ↗</a>
        <button type="button" className="osn-text-button" onClick={onContinue}>Lanjut ke teks →</button>
      </div>
    </>
  );
}

function ExampleStudy({ module }) {
  const [title, prompt, steps, takeaway] = examples[module - 1];
  const [visibleSteps, setVisibleSteps] = useState(0);
  return (
    <>
      <h3>{title}</h3>
      <p className="osn-prompt">{prompt}</p>
      <ol className="osn-study-steps" aria-live="polite">
        {steps.slice(0, visibleSteps).map((step) => <li key={step}>{step}</li>)}
      </ol>
      {visibleSteps < steps.length ? (
        <button type="button" className="osn-text-button" onClick={() => setVisibleSteps((count) => count + 1)}>
          {visibleSteps ? 'Buka langkah berikutnya' : 'Buka langkah pertama'}
        </button>
      ) : (
        <div className="osn-unit-example"><strong>Strategi yang bisa dipakai lagi</strong><p>{takeaway}</p></div>
      )}
      {proofs[module] && <OsnProofOrder proof={proofs[module]} />}
    </>
  );
}

export default function OsnStudy({ module, children, showHeading = true }) {
  const [section, setSection] = useState('video');
  const [title, concept, example] = lessons[module - 1];

  return (
    <section className="osn-question osn-study" aria-labelledby={showHeading ? "osn-prep-title" : undefined} aria-label={showHeading ? undefined : "Materi level"}>
      <p className="osn-eyebrow">MAT {String(module).padStart(2, '0')}</p>
      {showHeading && <h2 id="osn-prep-title">{title}</h2>}
      <nav className="garuda-english-phases osn-study-tabs" aria-label="Bagian materi OSN">
        {sections.map(({ id, label }) => (
          <button type="button" key={id} aria-pressed={section === id} aria-controls="osn-study-content"
            onClick={() => setSection(id)}>{label}</button>
        ))}
      </nav>
      <div id="osn-study-content" className="osn-study-content">
        {section === 'video' && <VideoStudy module={module} onContinue={() => setSection('teks')} />}
        {section === 'teks' && <>
          <h3>Konsep utama</h3>
          <p>{concept}</p>
          <div className="osn-unit-example"><strong>Ilustrasi singkat</strong><p>{example}</p></div>
          <Suspense fallback={null}><ConceptLab key={module} module={module} /></Suspense>
          <ModuleReading module={module} />
          <button type="button" className="osn-text-button" onClick={() => setSection('contoh')}>Lanjut ke contoh soal →</button>
        </>}
        {section === 'contoh' && <><ExampleStudy module={module} />{children}</>}
      </div>
    </section>
  );
}
