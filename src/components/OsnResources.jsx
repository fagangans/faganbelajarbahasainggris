import { useState } from 'react';
import library from '../data/osnResources.json';
import reviews from '../data/osnVideoReview.json';
import lessons from '../data/osnLessons';
import { reading } from '../data/osnReading';

const evaluated = new Map(reviews.map((item) => [item.id, item]));
const formatter = new Intl.NumberFormat('id-ID');
const dateFormatter = new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium', timeZone: 'Asia/Jakarta' });

function includesModule(item, module) {
  if (!module) return true;
  return item.modules.includes(module) || Boolean(evaluated.get(item.id)?.modules.includes(module));
}

function recommendation(item, module) {
  const review = evaluated.get(item.id);
  return review?.recommended && (!module || review.modules.includes(module)) ? review : null;
}

function EvidenceLink({ review }) {
  const [label, url] = review.evidence.split(' · ');
  return (
    <p className="osn-credit">
      Dasar penilaian: {url
        ? <a className="osn-inline-link" href={url} target="_blank" rel="noreferrer">{label} ↗</a>
        : label}
    </p>
  );
}

function ReadingLink({ source }) {
  return (
    <div className="osn-unit-example">
      <strong>Bacaan pendamping</strong>
      <p><a className="osn-inline-link" href={source.url} target="_blank" rel="noreferrer">{source.title} ↗</a></p>
      <p>{source.focus}</p>
    </div>
  );
}

export function UnitResources({ module }) {
  const recommended = library.videos.filter((item) => recommendation(item, module))
    .sort((a, b) => (b.views ?? -1) - (a.views ?? -1));
  const written = reading[module];
  if (!recommended.length && !written) return null;
  return <>
    {written && <ReadingLink source={written} />}
    {!!recommended.length && <div className="osn-unit-example">
      <strong>Video terkait</strong>
      <ul>
        {recommended.map((item) => (
          <li key={item.id}>
            <a className="osn-inline-link" href={item.url} target="_blank" rel="noreferrer">{item.title} ↗</a>
            <p>{recommendation(item, module).summary}</p>
            <EvidenceLink review={recommendation(item, module)} />
          </li>
        ))}
      </ul>
    </div>}
  </>;
}

export default function OsnResources() {
  const [filter, setFilter] = useState(0);
  const [recommendedOnly, setRecommendedOnly] = useState(false);
  const resources = library.videos.filter((item) =>
    includesModule(item, filter) && (!recommendedOnly || recommendation(item, filter)));
  const recommendedCount = resources.filter((item) => recommendation(item, filter)).length;
  const sorted = [...resources].sort((a, b) =>
    Number(Boolean(recommendation(b, filter))) - Number(Boolean(recommendation(a, filter))) ||
    (b.views ?? -1) - (a.views ?? -1));
  return (
    <section aria-labelledby="osn-resources-title">
      <div className="osn-panel-heading">
        <div><h2 id="osn-resources-title">Sumber belajar</h2><p>Arsip kompetisi, video penjelasan, dan rujukan untuk memperdalam topik.</p></div>
      </div>
      <h3 className="osn-reference-heading">Arsip soal dan penyelenggara</h3>
      <div className="osn-resource-list">
        {library.sources.map((item) => (
          <article key={item.id}>
            <p className="osn-eyebrow">{item.competition} · {item.official ? 'Sumber resmi' : 'Pihak ketiga'}</p>
            <a className="osn-inline-link" href={item.url} target="_blank" rel="noreferrer">{item.title} ↗</a>
            <p>{item.publisher} · {item.kind}</p>
          </article>
        ))}
      </div>
      <h3 className="osn-reference-heading">Contoh soal dari arsip</h3>
      <div className="osn-resource-list">
        {library.problems.map((item) => <article key={item.id}>
          <p className="osn-eyebrow">{item.competition}</p>
          <a className="osn-inline-link" href={item.sourceUrl} target="_blank" rel="noreferrer">{item.paper}{item.edition ? ` ${item.edition}` : ''} · No. {item.item} ↗</a>
          <p>{item.guidance}</p>
        </article>)}
      </div>
      <h3 className="osn-reference-heading">Video per submateri</h3>
      <div className="osn-filters">
        <label>Submateri <select value={filter} onChange={(event) => setFilter(Number(event.target.value))}>
          <option value={0}>Semua submateri</option>
          {lessons.map(([title], index) => <option key={title} value={index + 1}>MAT {index + 1} · {title}</option>)}
        </select></label>
        <label className="osn-video-check"><input type="checkbox" checked={recommendedOnly}
          onChange={(event) => setRecommendedOnly(event.target.checked)} /> Hanya rekomendasi</label>
      </div>
      {reading[filter] && <ReadingLink source={reading[filter]} />}
      <p className="osn-video-count" role="status">{sorted.length} video · {recommendedCount} direkomendasikan</p>
      <div className="osn-resource-list">
        {sorted.map((item) => {
          const review = evaluated.get(item.id);
          const recommended = recommendation(item, filter);
          return (
            <article key={item.id}>
              <p className="osn-eyebrow">{recommended ? 'Direkomendasikan' : 'Kandidat · belum direkomendasikan untuk pilihan ini'}</p>
              <a className="osn-inline-link" href={item.url} target="_blank" rel="noreferrer">{item.title} ↗</a>
              <p>{item.channel} · {item.level} · {item.views == null ? 'Tayangan belum terverifikasi' : `${formatter.format(item.views)} tayangan${item.checkedAt ? ` · snapshot ${dateFormatter.format(new Date(item.checkedAt))}` : ''}`}</p>
              {item.viewsSourceUrl && <a className="osn-inline-link" href={item.viewsSourceUrl} target="_blank" rel="noreferrer">Indeks angka tayangan ↗</a>}
              <p>{review?.summary ?? item.description}</p>
              {review?.evidence && <EvidenceLink review={review} />}
            </article>
          );
        })}
      </div>
      {!sorted.length && <p className="osn-empty">Belum ada video untuk pilihan ini. Coba ubah filter.</p>}
    </section>
  );
}
