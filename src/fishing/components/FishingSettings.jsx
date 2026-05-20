import { useState } from 'react';
import { motion } from 'framer-motion';

export default function FishingSettings({ state, onSetMiMoKey, onClose }) {
  const [apiKey, setApiKey] = useState(state.mimoApiKey || '');

  const handleSave = () => {
    onSetMiMoKey(apiKey.trim());
  };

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
        className="w-full max-w-md rounded-xl overflow-hidden mx-4"
        style={{ background: 'rgba(21,17,35,0.98)', border: '2px solid rgba(212,168,67,0.3)' }}
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 border-b border-realm-border">
          <h2 className="text-lg font-bold gold-text">{'\u{2699}\u{FE0F}'} Settings</h2>
          <button onClick={onClose} className="text-realm-text-dim hover:text-white text-xl">&times;</button>
        </div>

        <div className="p-4 space-y-4">
          {/* MiMo API Integration */}
          <div>
            <h3 className="text-sm font-bold text-realm-text mb-2">
              {'\u{1F916}'} MiMo AI Companion (Optional)
            </h3>
            <p className="text-xs text-realm-text-dim mb-3">
              Connect your Xiaomi MiMo API key to enable an AI fishing companion that gives tips,
              tells stories, and makes your fishing experience more fun!
            </p>
            <p className="text-xs text-realm-text-dim mb-3">
              Get free tokens:{' '}
              <a href="https://100t.xiaomimimo.com/" target="_blank" rel="noopener noreferrer"
                className="text-realm-gold hover:underline">
                100t.xiaomimimo.com
              </a>
              {' | '}
              <a href="https://platform.xiaomimimo.com" target="_blank" rel="noopener noreferrer"
                className="text-realm-gold hover:underline">
                Get API Key
              </a>
            </p>
            <div className="flex gap-2">
              <input
                type="password"
                value={apiKey}
                onChange={e => setApiKey(e.target.value)}
                placeholder="Enter MiMo API key..."
                className="flex-1 px-3 py-2 rounded-lg text-sm bg-realm-surface border border-realm-border text-realm-text placeholder-realm-text-dim"
              />
              <button onClick={handleSave}
                className="px-4 py-2 rounded-lg text-sm font-bold bg-realm-gold/20 border border-realm-gold/40 text-realm-gold hover:bg-realm-gold/30 transition-colors">
                Save
              </button>
            </div>
            {state.mimoEnabled && (
              <p className="text-xs text-green-400 mt-2">{'\u{2705}'} MiMo AI companion is active!</p>
            )}
          </div>

          {/* Game info */}
          <div className="parchment rounded-lg p-3">
            <h3 className="text-sm font-bold text-realm-text mb-2">{'\u{1F4CA}'} Game Stats</h3>
            <div className="grid grid-cols-2 gap-2 text-xs text-realm-text-dim">
              <div>Level: <span className="text-realm-gold">{state.level}</span></div>
              <div>Gold: <span className="text-realm-gold">{state.gold.toLocaleString()}</span></div>
              <div>Fish Caught: <span className="text-realm-gold">{state.totalCaught}</span></div>
              <div>Fish Lost: <span className="text-realm-gold">{state.totalLost}</span></div>
              <div>Species: <span className="text-realm-gold">{state.speciesDiscovered}</span></div>
              <div>Best Streak: <span className="text-realm-gold">{state.bestStreak}</span></div>
              <div>Total Earned: <span className="text-realm-gold">{'\u{1F4B0}'}{state.totalGoldEarned.toLocaleString()}</span></div>
              <div>Day: <span className="text-realm-gold">{state.dayCount}</span></div>
            </div>
          </div>

          {/* Credits */}
          <div className="text-center text-xs text-realm-text-dim pt-2 border-t border-realm-border">
            <p>Pixel Fisher — Part of MiMo Realm {'\u{1F3AE}'}</p>
            <p className="mt-1">
              Built for the{' '}
              <a href="https://100t.xiaomimimo.com/" target="_blank" rel="noopener noreferrer"
                className="text-realm-gold hover:underline">
                Xiaomi MiMo Orbit 100T Program
              </a>
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
