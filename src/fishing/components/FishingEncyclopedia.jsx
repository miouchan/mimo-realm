import { motion } from 'framer-motion';
import { FISH } from '../engine/fishData';
import { useState } from 'react';

export default function FishingEncyclopedia({ state, onClose }) {
  const [filter, setFilter] = useState('all');
  const discovered = state.encyclopedia || {};

  const filteredFish = filter === 'all'
    ? FISH
    : FISH.filter(f => {
      if (filter === 'discovered') return !!discovered[f.id];
      if (filter === 'undiscovered') return !discovered[f.id];
      return f.rarity.id === filter;
    });

  const totalSpecies = FISH.length;
  const discoveredCount = Object.keys(discovered).length;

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
        className="w-full max-w-2xl max-h-[80vh] rounded-xl overflow-hidden flex flex-col mx-4"
        style={{ background: 'rgba(21,17,35,0.98)', border: '2px solid rgba(212,168,67,0.3)' }}
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 border-b border-realm-border">
          <h2 className="text-lg font-bold gold-text">{'\u{1F4D6}'} Fish Encyclopedia ({discoveredCount}/{totalSpecies})</h2>
          <button onClick={onClose} className="text-realm-text-dim hover:text-white text-xl">&times;</button>
        </div>

        {/* Filters */}
        <div className="flex gap-1 p-3 border-b border-realm-border flex-wrap">
          {['all', 'discovered', 'undiscovered', 'common', 'uncommon', 'rare', 'epic', 'legendary'].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-2 py-1 rounded text-xs font-bold transition-colors ${
                filter === f ? 'bg-realm-gold/20 text-realm-gold border border-realm-gold/40' : 'text-realm-text-dim hover:text-realm-text border border-transparent'
              }`}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {filteredFish.map(fish => {
              const entry = discovered[fish.id];
              const isDiscovered = !!entry;
              return (
                <div key={fish.id} className="p-3 rounded-lg"
                  style={{
                    background: isDiscovered ? 'rgba(21,17,35,0.5)' : 'rgba(10,10,20,0.5)',
                    border: `1px solid ${isDiscovered ? fish.rarity.color + '33' : 'rgba(255,255,255,0.03)'}`,
                    opacity: isDiscovered ? 1 : 0.5,
                  }}>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-lg">{isDiscovered ? fish.emoji : '\u{2753}'}</span>
                    <span className="text-sm font-bold" style={{ color: isDiscovered ? fish.rarity.color : '#555' }}>
                      {isDiscovered ? fish.name : '???'}
                    </span>
                    <span className="text-xs" style={{ color: fish.rarity.color }}>
                      {'*'.repeat(fish.rarity.stars)}
                    </span>
                  </div>
                  {isDiscovered ? (
                    <div className="text-xs text-realm-text-dim space-y-0.5">
                      <div>{fish.description}</div>
                      <div>Caught: {entry.count}x | Best: {entry.bestSize}cm / {entry.bestWeight}kg</div>
                      <div>Habitat: {fish.locations.join(', ')} | Preferred: {fish.preferredBait.join(', ')}</div>
                    </div>
                  ) : (
                    <div className="text-xs text-realm-text-dim">
                      {fish.locations.join(', ')} — {fish.rarity.label}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
