import { motion } from 'framer-motion';

export default function FishingInventory({ state, onSellFish, onSellAll, onClose }) {
  const totalValue = state.caughtFish.reduce((s, f) => s + f.instancePrice, 0);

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
          <h2 className="text-lg font-bold gold-text">{'\u{1F392}'} Fish Bag ({state.caughtFish.length})</h2>
          <div className="flex items-center gap-3">
            {state.caughtFish.length > 0 && (
              <button onClick={onSellAll}
                className="text-xs px-3 py-1 rounded bg-green-900/40 border border-green-500/30 text-green-400 hover:bg-green-900/60 transition-colors">
                Sell All ({'\u{1F4B0}'}{totalValue})
              </button>
            )}
            <button onClick={onClose} className="text-realm-text-dim hover:text-white text-xl">&times;</button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-3">
          {state.caughtFish.length === 0 ? (
            <div className="text-center py-12 text-realm-text-dim">
              <div className="text-4xl mb-2">{'\u{1F3A3}'}</div>
              <p>No fish in your bag yet. Go catch some!</p>
            </div>
          ) : (
            <div className="space-y-2">
              {state.caughtFish.map((fish, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3 rounded-lg"
                  style={{ background: 'rgba(21,17,35,0.5)', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <div className="text-2xl">{fish.emoji}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold" style={{ color: fish.rarity?.color }}>{fish.name}</span>
                      <span className="text-xs text-realm-text-dim">
                        {'*'.repeat(fish.rarity?.stars || 1)}
                      </span>
                    </div>
                    <div className="text-xs text-realm-text-dim">
                      {fish.instanceSize}cm | {fish.instanceWeight}kg
                    </div>
                  </div>
                  <button onClick={() => onSellFish(idx)}
                    className="px-3 py-1.5 rounded text-xs font-bold bg-green-900/40 border border-green-500/30 text-green-400 hover:bg-green-900/60 transition-colors whitespace-nowrap">
                    {'\u{1F4B0}'}{fish.instancePrice}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
