import { motion, useReducedMotion } from 'framer-motion';
import { getSectionProgress } from '../utils/progress';
import { sectionPhotos } from '../data/englishSectionPhotos';
import useGameStore from '../store/useGameStore';

export default function SectionBanner({ section, isLocked }) {
  const { completedUnits } = useGameStore();
  const progress = getSectionProgress(section.id, completedUnits);
  const photo = sectionPhotos[section.id];

  return (
    <SectionBannerCard title={section.title} label={`Section ${section.id}`} count={`${section.units.length} units`}
      background={section.bg} progress={progress} isLocked={isLocked} progressLabel="complete"
      photo={photo && `${import.meta.env.BASE_URL}garuda/english-sections/${photo.file}`}
      position={photo?.position} />
  );
}

export function SectionBannerCard({ title, titleId, label, count, background, progress,
  isLocked = false, progressLabel, photo, position, className = '' }) {
  const reducedMotion = useReducedMotion();
  const Title = titleId ? 'h3' : 'div';

  return (
    <div className={`garuda-reveal relative overflow-hidden rounded-3xl p-5 shadow-lg select-none
      ${isLocked ? 'opacity-50 grayscale' : ''} ${className || 'mx-4 my-6'}`}>
      <div className={`absolute inset-0 rounded-3xl ${background ? `bg-gradient-to-r ${background}` : 'garuda-section-maroon'}
        ${isLocked ? 'opacity-30' : ''}`} aria-hidden="true" />
      {!isLocked && (
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent rounded-3xl" aria-hidden="true" />
      )}

      <div className="relative flex items-center gap-3">
        {photo && (
          <span className="garuda-section-photo" aria-hidden="true">
            <img src={photo} alt="" width="50" height="50" loading="lazy" decoding="async"
              style={{ objectPosition: position }} />
          </span>
        )}
        <div className="min-w-0 flex-1">
          <div className="text-xs font-bold text-white/70 uppercase tracking-widest">{label}</div>
          <Title id={titleId} className="text-xl font-extrabold text-white">{title}</Title>
          <div className="text-sm text-white/80">{count}</div>
        </div>
        {isLocked ? (
          <div className="text-3xl">🔒</div>
        ) : (
          <div className="shrink-0 text-right">
            <div className="text-2xl font-extrabold text-white">{progress}%</div>
            <div className="text-xs text-white/70">{progressLabel}</div>
          </div>
        )}
      </div>

      {!isLocked && (
        <div className="relative mt-3 h-2 bg-white/20 rounded-full overflow-hidden" aria-hidden="true">
          <motion.div className="h-full bg-white/70 rounded-full"
            initial={reducedMotion ? false : { width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={reducedMotion ? { duration: 0 } : { duration: 0.8, ease: 'easeOut', delay: 0.2 }} />
        </div>
      )}
    </div>
  );
}
