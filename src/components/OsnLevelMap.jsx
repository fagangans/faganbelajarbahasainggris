import { LessonCircle } from './LessonNode';
import { osnLevels, getLevelStatus } from '../utils/osnLevels';
import { fields } from '../data/osnCurriculum';
import { Link, useNavigate } from 'react-router-dom';

const offsets = [-60, 0, 60, 0];
const sections = [...fields, { id: 'campuran', title: 'Strategi dan simulasi', symbol: '✦' }];

export default function OsnLevelMap({ progress, current }) {
  const navigate = useNavigate();
  return (
    <section className="osn-path osn-level-map" aria-labelledby="osn-level-title">
      <header className="osn-path-heading">
        <div><h2 id="osn-level-title">Peta belajar</h2><p>{osnLevels.length} level · 8 soal per level</p></div>
        <div>
          <Link className="osn-inline-link" to={`/osn/level/${current.id}`}>Ke level {current.number} →</Link>
          <p><a className="osn-inline-link" href="https://drive.google.com/drive/folders/1G5540uE1KtXsbGyOE3wtnCvYwKQpkGtM"
            target="_blank" rel="noreferrer">Arsip modul ↗</a></p>
        </div>
      </header>
      {sections.map((section) => {
        const levels = osnLevels.filter((level) => level.questions[0].field === section.id);
        if (!levels.length) return null;
        const complete = levels.filter((level) => getLevelStatus(level, progress) === 'completed').length;
        return (
          <section key={section.id} className="osn-path-section" aria-labelledby={`osn-level-${section.id}`}>
            <header className="osn-path-band">
              <span className="osn-path-symbol" aria-hidden="true">{section.symbol}</span>
              <h3 id={`osn-level-${section.id}`}>{section.title}</h3>
              <span className="osn-path-count">{complete}/{levels.length} level</span>
            </header>
            <ol className="osn-level-nodes">
              {levels.map((level, index) => {
                const status = getLevelStatus(level, progress);
                const x = offsets[index % offsets.length];
                const nextX = offsets[(index + 1) % offsets.length];
                return (
                  <li key={level.id} className="osn-level-node" style={{ '--osn-level-offset': `${x}px` }}>
                    {index < levels.length - 1 && <svg className="osn-level-line" aria-hidden="true" width="160" height="116" viewBox="0 0 160 116">
                      <path d={`M 80 0 Q ${80 + (nextX - x) * 0.4} 60 ${80 + nextX - x} 116`}
                        className={status === 'completed' ? 'osn-level-line-completed' : undefined} />
                    </svg>}
                    <LessonCircle math unit={{ id: level.number, title: level.title, category: `Level ${level.number}` }}
                      isUnlocked={status !== 'locked'} isCompleted={status === 'completed'}
                      isCurrent={current.id === level.id}
                      onClick={() => navigate(`/osn/level/${level.id}`)} />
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
