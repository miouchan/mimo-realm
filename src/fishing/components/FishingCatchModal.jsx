import { motion } from 'framer-motion';
import { GAME_PHASES } from '../engine/gameState';

export default function FishingCatchModal({ phase, fish, onKeepFishing, onSellFish }) {
  const isCaught = phase === GAME_PHASES.CAUGHT;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[70] flex items-center justify-center"
      style={{ background: 'rgba(0,0,0,0.6)' }}
    >
      <motion.div
        initial={{ scale: 0.5, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.5, y: 50 }}
        className="p-6 rounded-xl text-center max-w-sm w-full mx-4"
        style={{
          background: isCaught
            ? 'linear-gradient(135deg, rgba(21,17,35,0.98), rgba(30,24,53,0.98))'
            : 'linear-gradient(135deg, rgba(40,15,15,0.98), rgba(30,10,10,0.98))',
          border: `2px solid ${isCaught ? 'rgba(212,168,67,0.5)' : 'rgba(200,50,50,0.5)'}`,
          boxShadow: isCaught ? '0 0 40px rgba(212,168,67,0.2)' : '0 0 40px rgba(200,50,50,0.2)',
        }}
      >
        {isCaught ? (
          <>
            <div className="text-4xl mb-2">{'\u{1F3A3}'}</div>
            <h2 className="text-xl font-bold gold-text mb-2">Fish Caught!</h2>
            {fish && (
              <div className="space-y-2 mb-4">
                <div className="text-2xl">{fish.emoji}</div>
                <div className="text-lg font-bold" style={{ color: fish.rarity?.color || '#fff' }}>
                  {fish.name}
                </div>
                <div className="flex justify-center gap-1">
                  {Array.from({ length: fish.rarity?.stars || 1 }).map((_, i) => (
                    <span key={i} style={{ color: fish.rarity?.color }}>{'\u2B50'}</span>
                  ))}
                </div>
                <div className="text-sm text-realm-text-dim">{fish.description}</div>
                <div className="grid grid-cols-3 gap-2 text-xs">
                  <div className="parchment rounded-lg p-2">
                    <div className="text-realm-text-dim">Size</div>
                    <div className="font-bold text-realm-text">{fish.instanceSize}cm</div>
                  </div>
                  <div className="parchment rounded-lg p-2">
                    <div className="text-realm-text-dim">Weight</div>
                    <div className="font-bold text-realm-text">{fish.instanceWeight}kg</div>
                  </div>
                  <div className="parchment rounded-lg p-2">
                    <div className="text-realm-text-dim">Value</div>
                    <div className="font-bold text-realm-gold">{'\u{1F4B0}'}{fish.instancePrice}</div>
                  </div>
                </div>
              </div>
            )}
            <div className="flex gap-2">
              <button onClick={onKeepFishing}
                className="flex-1 py-2 px-4 rounded-lg text-sm font-bold transition-colors"
                style={{ background: 'rgba(212,168,67,0.2)', border: '1px solid rgba(212,168,67,0.4)', color: '#d4a843' }}>
                {'\u{1F392}'} Keep
              </button>
              <button onClick={onSellFish}
                className="flex-1 py-2 px-4 rounded-lg text-sm font-bold transition-colors"
                style={{ background: 'rgba(5,150,105,0.2)', border: '1px solid rgba(5,150,105,0.4)', color: '#40c040' }}>
                {'\u{1F4B0}'} Sell ({fish?.instancePrice}g)
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="text-4xl mb-2">{'\u{1F4A8}'}</div>
            <h2 className="text-xl font-bold text-red-400 mb-2">Fish Got Away!</h2>
            {fish && (
              <div className="mb-4">
                <div className="text-lg" style={{ color: fish.rarity?.color }}>{fish.emoji} {fish.name}</div>
                <div className="text-sm text-realm-text-dim mt-1">Better luck next time...</div>
              </div>
            )}
            <button onClick={onKeepFishing}
              className="w-full py-2 px-4 rounded-lg text-sm font-bold transition-colors"
              style={{ background: 'rgba(212,168,67,0.2)', border: '1px solid rgba(212,168,67,0.4)', color: '#d4a843' }}>
              {'\u{1F3A3}'} Try Again
            </button>
          </>
        )}
      </motion.div>
    </motion.div>
  );
}
