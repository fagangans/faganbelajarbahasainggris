import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useEffect, useState, lazy, Suspense } from 'react';
import Home from './pages/Home';
import Lesson from './pages/Lesson';
import Exercise from './pages/Exercise';
import Profile from './pages/Profile';
import Leaderboard from './pages/Leaderboard';
import Lessons from './pages/Lessons';
import Auth from './pages/Auth';
import Shop from './pages/Shop';
import GarudaNavigation from './components/GarudaNavigation';
import './garuda.css';
import useGameStore from './store/useGameStore';
import { AuthProvider, useAuth } from './hooks/useAuth';
import { loadCloudProgress, mergeProgress } from './lib/syncProgress';
import { getXpTheme } from './lib/xpTheme';

const Exam = lazy(() => import("./pages/Exam"));
const Osn = lazy(() => import('./pages/Osn'));
const OsnLevel = lazy(() => import('./pages/OsnLevel'));

function AppContent() {
  const location = useLocation();
  const { darkMode, xp } = useGameStore();
  const [workspaceExpanded, setWorkspaceExpanded] = useState(true);

  const hideNav = location.pathname.startsWith('/exercise') || location.pathname.startsWith('/lesson/') ||
    /^\/osn\/level\/[^/]+\/(exercise|result)$/.test(location.pathname);
  const xpTheme = getXpTheme(xp);

  return (
    <div className={`${darkMode ? 'dark' : ''} ${xpTheme.className}`}>
      {/* Prestige background layer */}
      <div className="xp-bg" aria-hidden="true">
        <div className="xp-shimmer" />
      </div>
      <div className={`xp-content-layer garuda-site bg-gray-50/80 dark:bg-gray-950/85 min-h-screen ${hideNav ? '' : `garuda-workspace ${workspaceExpanded ? '' : 'garuda-workspace-full'}`}`}>
        {!hideNav && <GarudaNavigation expanded={workspaceExpanded} onExpandedChange={setWorkspaceExpanded} />}
        <div className="garuda-main-column">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Navigate to="/english" replace />} />
            <Route path="/english" element={<Home />} />
            {["sat","ielts"].map(program => <Route key={program} path={`/${program}`} element={<Suspense fallback={<p role="status">Memuat materi…</p>}><Exam key={program} program={program} /></Suspense>} />)}
            <Route path="/osn" element={<Suspense fallback={<p className="p-8" role="status">Memuat Matematika OSN…</p>}><Osn /></Suspense>} />
            <Route path="/osn/level/:levelId" element={<Suspense fallback={<p className="p-8" role="status">Memuat materi…</p>}><OsnLevel /></Suspense>} />
            <Route path="/osn/level/:levelId/exercise" element={<Suspense fallback={<p className="p-8" role="status">Memuat latihan…</p>}><OsnLevel screen="exercise" /></Suspense>} />
            <Route path="/osn/level/:levelId/result" element={<Suspense fallback={<p className="p-8" role="status">Memuat hasil…</p>}><OsnLevel screen="result" /></Suspense>} />
            <Route path="/lessons" element={<Lessons />} />
            <Route path="/lesson/:id" element={<Lesson />} />
            <Route path="/exercise/:id/:mode" element={<Exercise />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function LoadProgress({ userId }) {
  const [status, setStatus] = useState('loading');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const store = useGameStore.getState();
    if (store._userId !== userId) store.clearLocalSession();
    const controller = new AbortController();

    loadCloudProgress(userId, controller.signal).then((cloud) => {
      if (controller.signal.aborted) return;
      const local = useGameStore.getState();
      local.hydrate(mergeProgress(local, cloud));
      local.setUserId(userId);
      local.init();
      setStatus('ready');
    }).catch(() => {
      if (!controller.signal.aborted) setStatus('error');
    });

    return () => controller.abort();
  }, [userId, attempt]);

  if (status === 'ready') return <AppContent />;
  if (status === 'error') return (
    <main className="p-8 text-center" role="alert">
      <p>Progres akun belum bisa dimuat.</p>
      <button className="mt-3 underline" onClick={() => {
        setStatus('loading');
        setAttempt((value) => value + 1);
      }}>Coba lagi</button>
    </main>
  );
  return <p className="p-8 text-center" role="status">Memuat progres…</p>;
}

function SessionGate() {
  const { user, loading, recovering } = useAuth();
  if (loading) return <p className="p-8 text-center" role="status">Memeriksa sesi…</p>;
  if (!user || recovering) return <Auth />;
  return <LoadProgress key={user.id} userId={user.id} />;
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <SessionGate />
      </AuthProvider>
    </BrowserRouter>
  );
}
