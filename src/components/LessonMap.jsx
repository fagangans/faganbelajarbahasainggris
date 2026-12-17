import { useCallback, memo } from 'react';
import { useNavigate } from 'react-router-dom';
import LessonNode from './LessonNode';
import SectionBanner from './SectionBanner';
import { SECTION_DEFS } from '../utils/progress';
import useGameStore from '../store/useGameStore';
import { getAllUnits } from '../data/index';

const ZIGZAG = ['left', 'center', 'right', 'center'];

function getZigzagX(index, containerWidth = 340) {
  const pos = ZIGZAG[index % ZIGZAG.length];
  if (pos === 'left') return containerWidth * 0.18;
  if (pos === 'right') return containerWidth * 0.62;
  return containerWidth * 0.4;
}

const VERTICAL_SPACING = 140;
const MAP_PHOTOS = ['notebook-photo.webp', 'handwriting-photo.webp'].map(
  (photo) => `${import.meta.env.BASE_URL}garuda/${photo}`,
);

const ConnectorLine = memo(({ from, to, color = '#e5e7eb', animated }) => {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const mx = from.x + dx * 0.4;
  const my = from.y + dy * 0.5;
  const d = `M ${from.x + 36} ${from.y + 36} Q ${mx + 36} ${my} ${to.x + 36} ${to.y + 36}`;

  return (
    <svg
      className="absolute top-0 left-0 pointer-events-none"
      style={{ overflow: 'visible', zIndex: 0 }}
      width="100%"
      height="100%"
    >
      <path
        d={d}
        fill="none"
        stroke={animated ? color : '#e5e7eb'}
        strokeWidth={animated ? 3 : 2}
        strokeDasharray={animated ? '8 4' : 'none'}
        opacity={animated ? 0.7 : 0.4}
      />
    </svg>
  );
});

export default function LessonMap() {
  const navigate = useNavigate();
  const { completedUnits, unlockedUnits } = useGameStore();
  const allUnits = getAllUnits();

  const handleNodeClick = useCallback((unit) => {
    navigate(`/lesson/${unit.id}`);
  }, [navigate]);

  const containerWidth = 340;

  const sectionMap = new Map(SECTION_DEFS.flatMap(
    (section) => section.units.map((unitId) => [unitId, section])
  ));
  const sectionStarts = SECTION_DEFS.map((section) => section.units[0]);
  const nodePositions = allUnits.map((unit, index) => {
    const section = sectionMap.get(unit.id);
    const startsSection = section && section.units[0] === unit.id;
    const bannersBefore = sectionStarts.filter((firstUnit) => firstUnit <= unit.id).length;
    const y = index * VERTICAL_SPACING + bannersBefore * 148;
    return { unit, section, startsSection, x: getZigzagX(index, containerWidth), y };
  });
  const totalHeight = (nodePositions.at(-1)?.y ?? 0) + VERTICAL_SPACING;


  return (
    <div
      className="garuda-map relative w-full pb-24"
      style={{ maxWidth: containerWidth + 80, margin: '0 auto' }}
    >
      <div className="relative" style={{ height: totalHeight, width: '100%' }}>
        {/* Connector lines */}
        {nodePositions.map((pos, i) => {
          if (i === 0) return null;
          const prev = nodePositions[i - 1];
          const prevCompleted = completedUnits.includes(prev.unit.id);
          return (
            <ConnectorLine
              key={`line-${i}`}
              from={prev}
              to={pos}
              color={prevCompleted ? '#58CC02' : '#3b82f6'}
              animated={prevCompleted}
            />
          );
        })}

        {/* Section banners and nodes */}
        {nodePositions.map((pos, index) => {
          const { section, startsSection } = pos;
          const midway = section?.units.length >= 5 && section.units.at(Math.floor(section.units.length / 2)) === pos.unit.id;
          const collagePosition = startsSection ? nodePositions[index + 1] ?? pos : pos;

          return (
            <div key={pos.unit.id}>
              {startsSection && (
                <div className="garuda-map-margins" style={{ top: pos.y - 60 }} aria-hidden="true">
                  <span>{section.id % 2 === 0 ? 'Aa' : '“'}</span>
                  <span>{section.id % 2 === 0 ? '”' : 'Aa'}</span>
                </div>
              )}
              {(startsSection || midway) && (
                <div className={`garuda-map-collage ${collagePosition.x > 160 ? 'is-left' : 'is-right'}`}
                  style={{ top: collagePosition.y + 14 }} aria-hidden="true">
                  <div className="garuda-map-collage-photos">
                    {/* Handwriting photograph: https://www.pexels.com/photo/261763/ */}
                    <img src={MAP_PHOTOS[(section.id + Number(midway) - 1) % 2]}
                      alt="" width="136" height="96" loading="lazy" decoding="async" />
                    <img src={MAP_PHOTOS[(section.id + Number(midway)) % 2]}
                      alt="" width="85" height="64" loading="lazy" decoding="async" />
                  </div>
                </div>
              )}
              {startsSection && (
                <div
                  className="absolute w-full"
                  style={{ top: pos.y - 148, left: 0, zIndex: 2 }}
                >
                  <SectionBanner
                    section={section}
                    isLocked={!unlockedUnits.some(id => section.units.includes(id))}
                  />
                </div>
              )}

              <div
                className="absolute"
                style={{
                  left: pos.x,
                  top: pos.y,
                  zIndex: 3,
                }}
              >
                <LessonNode
                  unit={pos.unit}
                  onClick={handleNodeClick}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
