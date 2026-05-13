import { motion } from 'framer-motion';
import { RotateCcw, Home, Skull, Trophy, Swords, MapPin, Clock } from 'lucide-react';

export default function GameOverPage({ character, onRestart, onHome }) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center max-w-md"
      >
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl mb-4"
        >
          <Skull className="w-20 h-20 mx-auto text-realm-crimson" />
        </motion.div>

        <h1 className="text-4xl font-bold text-realm-crimson font-[Cinzel] mb-2">Fallen</h1>
        <p className="text-realm-text-dim mb-8">
          {character.name} has met their end in the realm...
        </p>

        {/* Stats Summary */}
        <div className="parchment-glow rounded-2xl p-6 mb-8 text-left">
          <h3 className="text-sm font-semibold text-realm-gold mb-4 text-center font-[Cinzel]">Adventure Summary</h3>
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-realm-text-dim"><Trophy className="w-4 h-4 text-realm-gold" /> Level Reached</span>
              <span className="text-realm-text font-semibold">{character.level}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-realm-text-dim"><Swords className="w-4 h-4 text-realm-gold" /> Turns Survived</span>
              <span className="text-realm-text font-semibold">{character.turn}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-realm-text-dim"><MapPin className="w-4 h-4 text-realm-gold" /> Last Location</span>
              <span className="text-realm-text font-semibold">{character.location}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-realm-text-dim"><Clock className="w-4 h-4 text-realm-gold" /> Gold Earned</span>
              <span className="text-realm-text font-semibold">{character.gold}</span>
            </div>
            {character.achievements.length > 0 && (
              <div>
                <span className="text-realm-text-dim text-xs">Achievements:</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {character.achievements.map((a, i) => (
                    <span key={i} className="stat-badge text-realm-gold">🏆 {a}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-3">
          <button
            onClick={onRestart}
            className="px-8 py-3 bg-gradient-to-r from-realm-gold-dark to-realm-gold text-realm-dark font-semibold rounded-xl hover:opacity-90 transition-all font-[Cinzel] flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" /> New Adventure
          </button>
          <button
            onClick={onHome}
            className="px-8 py-3 parchment rounded-xl text-realm-text-dim hover:text-realm-text transition-all flex items-center justify-center gap-2"
          >
            <Home className="w-4 h-4" /> Return Home
          </button>
        </div>
      </motion.div>
    </div>
  );
}
