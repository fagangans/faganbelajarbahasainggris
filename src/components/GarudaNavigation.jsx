import { useRef } from 'react';
import { NavLink } from 'react-router-dom';
import GarudaBrand from './GarudaBrand';

const links = [
  { path: '/english', label: 'Bahasa Inggris' },
  { path: '/lessons', label: 'Unit belajar' },
  { path: '/osn', label: 'Matematika OSN' },
  { path: '/sat', label: 'Digital SAT' },
  { path: '/ielts', label: 'IELTS Academic' },
  { path: '/shop', label: 'Toko' },
  { path: '/leaderboard', label: 'Peringkat' },
  { path: '/profile', label: 'Profil' },
];

function NavigationLinks({ onNavigate }) {
  return (
    <nav className="garuda-navigation-links" aria-label="Navigasi utama">
      {links.map(({ path, label }) => (
        <NavLink key={path} to={path} end onClick={onNavigate}>{label}</NavLink>
      ))}
    </nav>
  );
}

export default function GarudaNavigation({ expanded, onExpandedChange }) {
  const drawerRef = useRef(null);
  const closeDrawer = () => drawerRef.current?.close();

  return (
    <>
      <aside id="garuda-desktop-sidebar" className="garuda-sidebar" hidden={!expanded}>
        <button type="button" className="garuda-panel-toggle" aria-expanded="true"
          aria-controls="garuda-desktop-sidebar" onClick={() => onExpandedChange(false)}>← Tutup panel</button>
        <NavLink to="/english" aria-label="Beranda GrammarQuest"><GarudaBrand /></NavLink>
        <NavigationLinks />
      </aside>
      {!expanded && <header className="garuda-expanded-bar">
        <button type="button" className="garuda-panel-toggle" aria-expanded="false"
          aria-controls="garuda-desktop-sidebar" onClick={() => onExpandedChange(true)}>☰ Buka panel</button>
        <NavLink to="/english" aria-label="Beranda GrammarQuest"><GarudaBrand /></NavLink>
      </header>}
      <header className="garuda-mobile-bar">
        <button type="button" aria-label="Buka menu" aria-haspopup="dialog"
          onClick={() => drawerRef.current?.showModal()}>
          <span aria-hidden="true">☰</span>
        </button>
        <NavLink to="/english" aria-label="Beranda GrammarQuest"><GarudaBrand /></NavLink>
      </header>
      <dialog ref={drawerRef} className="garuda-drawer" aria-label="Menu GrammarQuest">
        <div className="garuda-drawer-heading">
          <GarudaBrand />
          <button type="button" aria-label="Tutup menu" onClick={closeDrawer}>×</button>
        </div>
        <NavigationLinks onNavigate={closeDrawer} />
      </dialog>
    </>
  );
}
