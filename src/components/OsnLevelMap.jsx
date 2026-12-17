import { LessonCircle } from './LessonNode';
import { SectionBannerCard } from './SectionBanner';
import { osnLevels, getLevelStatus, scoreLabel } from '../utils/osnLevels';
import { fields } from '../data/osnCurriculum';
import { Link, useNavigate } from 'react-router-dom';

// Pexels photographs: calculator 4386373, chalkboard 6238297, building 323780,
// chess 277124, and study notes 3729557.
const photoDirectory = `${import.meta.env.BASE_URL}garuda/osn-sections`;
const offsets = [-60, 0, 60, 0];
const sections = [...fields, { id: 'campuran', title: 'Strategi dan simulasi', symbol: '✦' }];

export default function OsnLevelMap({ progress, current }) {
  const navigate = useNavigate();
  return (
    <section className="osn-path osn-level-map" aria-labelledby="osn-level-title">
      <header className="osn-path-heading garuda-reveal">
        <div><h2 id="osn-level-title">Peta belajar</h2><p>{osnLevels.length} level · 8 soal per level</p></div>
        <div>
          <Link className="osn-inline-link" to={`/osn/level/${current.id}`}>Ke level {current.number} →</Link>
          <p><a className="osn-inline-link" href="https://drive.google.com/drive/folders/1G5540uE1KtXsbGyOE3wtnCvYwKQpkGtM"
            target="_blank" rel="noreferrer">Arsip modul ↗</a></p>
        </div>
      </header>
      {sections.map((section, index) => {
        const levels = osnLevels.filter((level) => level.questions[0].field === section.id);
        if (!levels.length) return null;
        const photoName = { bilangan: 'bilangan-kalkulator', campuran: 'catatan' }[section.id] ?? section.id;
        const photo = `${photoDirectory}/${photoName}.webp`;
        const complete = levels.filter((level) => getLevelStatus(level, progress) === 'completed').length;
        return (
          <section key={section.id} className="osn-path-section" aria-labelledby={`osn-level-${section.id}`}>
            <div className="osn-progress-banner">
              <SectionBannerCard title={section.title} titleId={`osn-level-${section.id}`}
                label={`Bidang ${index + 1}`} count={`${levels.length} level`}
                progress={Math.round(100 * complete / levels.length)} progressLabel="selesai" photo={photo} />
            </div>
            <ol className="osn-level-nodes">
              {levels.map((level, index) => {
                const result = progress.results[level.id];
                const status = getLevelStatus(level, progress);
                const x = offsets[index % offsets.length];
                const nextX = offsets[(index + 1) % offsets.length];
                const showCollage = index === 1 || (levels.length >= 8 && index === Math.floor(levels.length / 2));
                return (
                  <li key={level.id} className="osn-level-node" style={{ '--osn-level-offset': `${x}px` }}>
                    {index < levels.length - 1 && <svg className="osn-level-line" aria-hidden="true" width="160" height="116" viewBox="0 0 160 116">
                      <path d={`M 80 0 Q ${80 + (nextX - x) * 0.4} 60 ${80 + nextX - x} 116`}
                        className={status === 'completed' ? 'osn-level-line-completed' : undefined} />
                    </svg>}
                    {showCollage && (
                      <div className={`garuda-map-collage osn-level-collage ${x > 0 || (x === 0 && index > 1) ? 'is-left' : 'is-right'}`} aria-hidden="true">
                        <div className="garuda-map-collage-photos">
                          <img src={photo} alt="" width="136" height="96"
                            loading="lazy" decoding="async" />
                          <img src={`${photoDirectory}/catatan.webp`} alt="" width="85" height="64"
                            loading="lazy" decoding="async" />
                        </div>
                      </div>
                    )}
                    <div className="osn-level-button garuda-reveal">
                      <LessonCircle math score={result && scoreLabel(result)} unit={{ id: level.number, title: level.title, category: `Level ${level.number}` }}
                        isUnlocked={status !== 'locked'} isCompleted={status === 'completed'}
                        isCurrent={current.id === level.id}
                        onClick={() => navigate(`/osn/level/${level.id}`)} />
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>
        );
      })}
    </section>
  );
}
