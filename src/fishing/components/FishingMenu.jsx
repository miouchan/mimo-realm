import { motion } from 'framer-motion';

export default function FishingMenu({ state, onStart, onNewGame, onBack, onSettings }) {
  const hasSave = state.totalCaught > 0 || state.level > 1;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4"
      style={{ background: 'linear-gradient(135deg, #0a1628, #0e1a30, #0a1628)' }}>
      {/* Animated water background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <WaterBg />
      </div>

      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="relative z-10 text-center"
      >
        {/* Title */}
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
          className="text-6xl mb-4"
        >
          {'\u{1F3A3}'}
        </motion.div>
        <h1 className="text-4xl md:text-5xl font-bold mb-2"
          style={{
            fontFamily: "'Cinzel', Georgia, serif",
            background: 'linear-gradient(135deg, #4a9ae0, #87ceeb, #4a9ae0)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
          Pixel Fisher
        </h1>
        <p className="text-sm text-realm-text-dim mb-1">
          {'\u{1F41F}'} A Pixel Art Fishing Adventure {'\u{1F41F}'}
        </p>
        <p className="text-xs text-realm-text-dim mb-8">
          Powered by MiMo Realm
        </p>

        {/* Stats (if save exists) */}
        {hasSave && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="parchment rounded-xl p-4 mb-6 max-w-xs mx-auto"
          >
            <div className="text-xs text-realm-text-dim mb-2">Your Progress</div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>
                <div className="text-realm-gold font-bold">Lv.{state.level}</div>
                <div className="text-realm-text-dim">Level</div>
              </div>
              <div>
                <div className="text-realm-gold font-bold">{'\u{1F4B0}'}{state.gold.toLocaleString()}</div>
                <div className="text-realm-text-dim">Gold</div>
              </div>
              <div>
                <div className="text-realm-gold font-bold">{state.totalCaught}</div>
                <div className="text-realm-text-dim">Fish Caught</div>
              </div>
              <div>
                <div className="text-realm-gold font-bold">{state.speciesDiscovered}</div>
                <div className="text-realm-text-dim">Species</div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Buttons */}
        <div className="space-y-3 max-w-xs mx-auto">
          <MenuButton onClick={onStart} primary>
            {hasSave ? '\u{25B6}\u{FE0F} Continue Fishing' : '\u{1F3A3} Start Fishing'}
          </MenuButton>
          {hasSave && (
            <MenuButton onClick={onNewGame}>
              {'\u{1F504}'} New Game
            </MenuButton>
          )}
          <MenuButton onClick={onSettings}>
            {'\u{2699}\u{FE0F}'} Settings & API
          </MenuButton>
          <MenuButton onClick={onBack}>
            {'\u{2190}'} Back to MiMo Realm
          </MenuButton>
        </div>

        {/* Footer */}
        <div className="mt-8 text-xs text-realm-text-dim">
          <p>Part of <a href="https://100t.xiaomimimo.com/" target="_blank" rel="noopener noreferrer" className="text-realm-gold hover:underline">
            Xiaomi MiMo Orbit 100T Program
          </a></p>
        </div>
      </motion.div>
    </div>
  );
}

function MenuButton({ children, onClick, primary }) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="w-full py-3 px-6 rounded-xl text-sm font-bold transition-colors"
      style={{
        background: primary ? 'rgba(74,154,224,0.2)' : 'rgba(21,17,35,0.8)',
        border: `1px solid ${primary ? 'rgba(74,154,224,0.4)' : 'rgba(212,168,67,0.15)'}`,
        color: primary ? '#87ceeb' : '#e8e0d0',
      }}
    >
      {children}
    </motion.button>
  );
}

function WaterBg() {
  return (
    <svg className="absolute bottom-0 left-0 right-0 w-full" style={{ height: '40%' }} preserveAspectRatio="none">
      <defs>
        <linearGradient id="waterGrad" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#1a4a6a" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#0a1628" stopOpacity="0.8" />
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#waterGrad)" />
      {[0, 1, 2, 3].map(i => (
        <motion.path
          key={i}
          d={`M0 ${30 + i * 20} Q250 ${20 + i * 20} 500 ${30 + i * 20} T1000 ${30 + i * 20} V200 H0 Z`}
          fill={`rgba(58,143,212,${0.05 - i * 0.01})`}
          animate={{ d: [
            `M0 ${30 + i * 20} Q250 ${20 + i * 20} 500 ${30 + i * 20} T1000 ${30 + i * 20} V200 H0 Z`,
            `M0 ${35 + i * 20} Q250 ${25 + i * 20} 500 ${35 + i * 20} T1000 ${35 + i * 20} V200 H0 Z`,
            `M0 ${30 + i * 20} Q250 ${20 + i * 20} 500 ${30 + i * 20} T1000 ${30 + i * 20} V200 H0 Z`,
          ]}}
          transition={{ repeat: Infinity, duration: 4 + i, ease: 'easeInOut' }}
        />
      ))}
    </svg>
  );
}
