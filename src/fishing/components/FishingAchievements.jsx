import { motion } from 'framer-motion';
import { ACHIEVEMENTS } from '../engine/achievementData';

export default function FishingAchievements({ state, onClose }) {
  const unlocked = state.unlockedAchievements || [];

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
          <h2 className="text-lg font-bold gold-text">
            {'\u{1F3C6}'} Achievements ({unlocked.length}/{ACHIEVEMENTS.length})
          </h2>
          <button onClick={onClose} className="text-realm-text-dim hover:text-white text-xl">&times;</button>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {ACHIEVEMENTS.map(ach => {
            const isUnlocked = unlocked.includes(ach.id);
            return (
              <div key={ach.id} className="flex items-center gap-3 p-3 rounded-lg"
                style={{
                  background: isUnlocked ? 'rgba(212,168,67,0.08)' : 'rgba(10,10,20,0.5)',
                  border: `1px solid ${isUnlocked ? 'rgba(212,168,67,0.2)' : 'rgba(255,255,255,0.03)'}`,
                  opacity: isUnlocked ? 1 : 0.5,
                }}>
                <div className="text-2xl">{isUnlocked ? ach.emoji : '\u{1F512}'}</div>
                <div>
                  <div className="text-sm font-bold" style={{ color: isUnlocked ? '#d4a843' : '#555' }}>
                    {ach.name}
                  </div>
                  <div className="text-xs text-realm-text-dim">{ach.description}</div>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
}
