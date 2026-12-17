import { motion } from 'framer-motion';
import { getSectionProgress } from '../utils/progress';
import { sectionPhotos } from '../data/englishSectionPhotos';
import useGameStore from '../store/useGameStore';

export default function SectionBanner({ section, isLocked }) {
  const { completedUnits } = useGameStore();
  const progress = getSectionProgress(section.id, completedUnits);
  const photo = sectionPhotos[section.id];

  return (
    <div
      className={`garuda-reveal relative overflow-hidden rounded-3xl p-5 mx-4 my-6 shadow-lg select-none
        ${isLocked ? 'opacity-50 grayscale' : ''}
      `}
    >
      {/* Background gradient */}
      <div className={`absolute inset-0 bg-gradient-to-r ${section.bg} opacity-${isLocked ? '30' : '100'} rounded-3xl`} />

      {/* Shine effect */}
      {!isLocked && (
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent rounded-3xl" />
      )}

      <div className="relative flex items-center gap-3">
        {photo && (
          <span className="garuda-section-photo" aria-hidden="true">
            <img src={`${import.meta.env.BASE_URL}garuda/english-sections/${photo.file}`} alt=""
              width="50" height="50" loading="lazy" decoding="async"
              style={{ objectPosition: photo.position }} />
          </span>
        )}
        <div className="flex-1">
          <div className="text-xs font-bold text-white/70 uppercase tracking-widest">
            Section {section.id}
          </div>
          <div className="text-xl font-extrabold text-white">{section.title}</div>
          <div className="text-sm text-white/80">{section.units.length} units</div>
        </div>
        {isLocked ? (
          <div className="text-3xl">🔒</div>
        ) : (
          <div className="text-right">
            <div className="text-2xl font-extrabold text-white">{progress}%</div>
            <div className="text-xs text-white/70">complete</div>
          </div>
        )}
      </div>

      {/* Progress bar */}
      {!isLocked && (
        <div className="relative mt-3 h-2 bg-white/20 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-white/70 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
          />
        </div>
      )}
    </div>
  );
}
