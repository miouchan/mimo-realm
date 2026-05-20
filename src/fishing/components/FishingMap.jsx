import { motion } from 'framer-motion';
import { LOCATIONS, getUnlockedLocations } from '../engine/locationData';

export default function FishingMap({ state, onChangeLocation, onClose }) {
  const unlocked = getUnlockedLocations(state.level);
  const unlockedIds = unlocked.map(l => l.id);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] flex items-center justify-center"
      style={{ background: 'rgba(0,0,0,0.5)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="w-full max-w-lg max-h-[80vh] rounded-xl overflow-hidden flex flex-col mx-4"
        style={{ background: 'rgba(21,17,35,0.98)', border: '2px solid rgba(212,168,67,0.3)' }}
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 border-b border-realm-border">
          <h2 className="text-lg font-bold gold-text">{'\u{1F5FA}\u{FE0F}'} Fishing Map</h2>
          <button onClick={onClose} className="text-realm-text-dim hover:text-white text-xl">&times;</button>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {LOCATIONS.map(loc => {
            const isUnlocked = unlockedIds.includes(loc.id);
            const isCurrent = state.location === loc.id;
            return (
              <button key={loc.id}
                onClick={() => isUnlocked && !isCurrent && onChangeLocation(loc.id)}
                disabled={!isUnlocked || isCurrent}
                className="w-full text-left flex items-center gap-3 p-4 rounded-lg transition-all"
                style={{
                  background: isCurrent ? 'rgba(212,168,67,0.15)' : isUnlocked ? 'rgba(21,17,35,0.5)' : 'rgba(10,10,20,0.5)',
                  border: `1px solid ${isCurrent ? 'rgba(212,168,67,0.4)' : isUnlocked ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.02)'}`,
                  opacity: isUnlocked ? 1 : 0.4,
                  cursor: isUnlocked && !isCurrent ? 'pointer' : 'default',
                }}>
                <div className="text-3xl">{loc.emoji}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold" style={{ color: isUnlocked ? '#e8e0d0' : '#555' }}>
                      {loc.name}
                    </span>
                    {isCurrent && <span className="text-xs text-realm-gold">[Current]</span>}
                    {!isUnlocked && <span className="text-xs text-red-400">Lv.{loc.unlockLevel} required</span>}
                  </div>
                  <div className="text-xs text-realm-text-dim mt-0.5">{loc.description}</div>
                  <div className="text-xs text-realm-text-dim mt-0.5">
                    Difficulty: {'*'.repeat(loc.difficulty)} | {loc.ambience}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
}
