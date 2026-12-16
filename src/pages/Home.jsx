import { Link } from 'react-router-dom';
import LessonMap from '../components/LessonMap';
import StudyOrnament from '../components/StudyOrnament';
import GarudaCollage from '../components/GarudaCollage';
import { getAllUnits, getUnitById } from '../data';
import useGameStore from '../store/useGameStore';

export default function Home() {
  const { xp, gems, streak, hearts, maxHearts, currentUnitId, completedUnits, getLevel } = useGameStore();
  const units = getAllUnits();
  const currentUnit = getUnitById(currentUnitId) || units[0];

  return (
    <main className="garuda-home garuda-english">
      <section className="garuda-hero">
        <div className="garuda-shell garuda-hero-layout">
          <div className="garuda-intro">
            <p className="garuda-kicker">Bahasa Inggris</p>
            <h1>Ruang belajar<br />bahasa Inggris<span>.</span></h1>
            <p>Lanjutkan dari unit terakhirmu. Baca contoh, pahami polanya, lalu uji dengan latihan singkat.</p>
            <div className="garuda-actions">
              <Link className="garuda-primary" to={`/lesson/${currentUnit.id}`} state={{ from: '/' }}>Lanjut belajar <span aria-hidden="true">→</span></Link>
              <Link className="garuda-secondary" to="/lessons" state={{ from: '/' }}>Lihat semua unit</Link>
            </div>
            <div className="garuda-current">Unit {currentUnit.id} <span aria-hidden="true">·</span> {currentUnit.title}</div>
          </div>
          <GarudaCollage />
        </div>
      </section>
      <div className="garuda-shell">
        <dl className="garuda-stats garuda-reveal" aria-label="Progres belajar">
          <div><dt>Unit selesai</dt><dd>{completedUnits.length}<small> / {units.length}</small></dd></div>
          <div><dt>Level {getLevel()}</dt><dd>{xp}<small> XP</small></dd></div>
          <div><dt>Streak</dt><dd>{streak}<small> hari</small></dd></div>
          <div><dt>Nyawa</dt><dd>{hearts}<small> / {maxHearts}</small></dd></div>
          <div><dt>Gems</dt><dd>{gems}</dd></div>
        </dl>
      </div>
      <section className="garuda-path">
        <div className="garuda-shell garuda-path-content">
          <div className="garuda-section-rule"><StudyOrnament /></div>
          <div className="garuda-path-heading garuda-reveal">
            <h2>Peta belajar</h2>
            <p>Pilih unit untuk melihat materi dan latihan.</p>
          </div>
          <LessonMap />
        </div>
      </section>
    </main>
  );
}
