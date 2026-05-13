import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Swords, Shield, Brain, Sparkles } from 'lucide-react';
import { RACES, CLASSES, BASE_STATS } from '../utils/gameEngine';

const STAT_ICONS = {
  strength: Swords,
  dexterity: Shield,
  intelligence: Brain,
  charisma: Sparkles,
};

const STAT_COLORS = {
  strength: 'text-red-400',
  dexterity: 'text-green-400',
  intelligence: 'text-blue-400',
  charisma: 'text-purple-400',
};

export default function CharacterCreation({ onComplete }) {
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [race, setRace] = useState(null);
  const [charClass, setCharClass] = useState(null);

  const previewStats = () => {
    const stats = { ...BASE_STATS };
    if (race) {
      const raceData = RACES.find(r => r.id === race);
      Object.entries(raceData.bonus).forEach(([k, v]) => { stats[k] += v; });
    }
    if (charClass) {
      const classData = CLASSES.find(c => c.id === charClass);
      stats[classData.primary] += 3;
    }
    return stats;
  };

  const canProceed = () => {
    if (step === 0) return name.trim().length >= 2;
    if (step === 1) return race !== null;
    if (step === 2) return charClass !== null;
    return false;
  };

  const handleNext = () => {
    if (step < 2) {
      setStep(step + 1);
    } else {
      onComplete(name.trim(), race, charClass);
    }
  };

  const stats = previewStats();

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-2xl"
      >
        {/* Title */}
        <div className="text-center mb-8">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl font-bold gold-text font-[Cinzel] mb-2"
          >
            Create Your Hero
          </motion.h1>
          <p className="text-realm-text-dim text-sm">创建你的英雄 — Shape your destiny</p>

          {/* Progress */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {['Name', 'Race', 'Class'].map((label, i) => (
              <div key={label} className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                  i <= step ? 'bg-realm-gold text-realm-dark' : 'bg-realm-surface-light text-realm-text-dim'
                }`}>
                  {i + 1}
                </div>
                <span className={`text-xs hidden sm:inline ${i <= step ? 'text-realm-gold' : 'text-realm-text-dim'}`}>
                  {label}
                </span>
                {i < 2 && <ChevronRight className="w-4 h-4 text-realm-text-dim" />}
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div
              key="name"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="parchment-glow rounded-2xl p-8 text-center"
            >
              <h2 className="text-xl font-semibold text-realm-gold font-[Cinzel] mb-2">What is your name, adventurer?</h2>
              <p className="text-sm text-realm-text-dim mb-6">Choose a name that echoes through the ages</p>
              <input
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Enter your hero's name..."
                maxLength={20}
                className="w-full max-w-sm mx-auto bg-black/30 border border-realm-gold/20 rounded-xl px-4 py-3 text-center text-lg text-realm-text placeholder-realm-text-dim focus:border-realm-gold/50 transition-colors"
                autoFocus
                onKeyDown={e => e.key === 'Enter' && canProceed() && handleNext()}
              />
            </motion.div>
          )}

          {step === 1 && (
            <motion.div
              key="race"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="parchment-glow rounded-2xl p-8"
            >
              <h2 className="text-xl font-semibold text-realm-gold font-[Cinzel] mb-2 text-center">Choose Your Race</h2>
              <p className="text-sm text-realm-text-dim mb-6 text-center">Each race grants unique bonuses</p>
              <div className="grid sm:grid-cols-2 gap-3">
                {RACES.map(r => (
                  <button
                    key={r.id}
                    onClick={() => setRace(r.id)}
                    className={`text-left p-4 rounded-xl transition-all ${
                      race === r.id
                        ? 'bg-realm-gold/10 border border-realm-gold/40 gold-glow'
                        : 'bg-black/20 border border-realm-border hover:border-realm-gold/30'
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl">{r.emoji}</span>
                      <div>
                        <span className="font-semibold text-realm-text">{r.name}</span>
                        <span className="text-xs text-realm-text-dim ml-2">{r.nameZh}</span>
                      </div>
                    </div>
                    <p className="text-xs text-realm-text-dim">{r.desc}</p>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="class"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="parchment-glow rounded-2xl p-8"
            >
              <h2 className="text-xl font-semibold text-realm-gold font-[Cinzel] mb-2 text-center">Choose Your Class</h2>
              <p className="text-sm text-realm-text-dim mb-6 text-center">Your path defines your destiny</p>
              <div className="grid sm:grid-cols-2 gap-3">
                {CLASSES.map(c => (
                  <button
                    key={c.id}
                    onClick={() => setCharClass(c.id)}
                    className={`text-left p-4 rounded-xl transition-all ${
                      charClass === c.id
                        ? 'bg-realm-gold/10 border border-realm-gold/40 gold-glow'
                        : 'bg-black/20 border border-realm-border hover:border-realm-gold/30'
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl">{c.emoji}</span>
                      <div>
                        <span className="font-semibold text-realm-text">{c.name}</span>
                        <span className="text-xs text-realm-text-dim ml-2">{c.nameZh}</span>
                      </div>
                    </div>
                    <p className="text-xs text-realm-text-dim">{c.desc}</p>
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Stats Preview */}
        {(race || charClass) && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 parchment rounded-xl p-4"
          >
            <h4 className="text-xs font-semibold text-realm-gold mb-2 text-center">Stats Preview</h4>
            <div className="flex justify-center gap-4">
              {Object.entries(stats).map(([key, val]) => {
                const Icon = STAT_ICONS[key];
                const base = BASE_STATS[key];
                const bonus = val - base;
                return (
                  <div key={key} className="text-center">
                    <Icon className={`w-4 h-4 mx-auto mb-1 ${STAT_COLORS[key]}`} />
                    <div className="text-sm font-bold text-realm-text">{val}</div>
                    {bonus > 0 && <div className="text-[10px] text-realm-gold">+{bonus}</div>}
                    <div className="text-[10px] text-realm-text-dim uppercase">{key.slice(0, 3)}</div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Next Button */}
        <motion.div className="mt-6 text-center">
          <button
            onClick={handleNext}
            disabled={!canProceed()}
            className="px-8 py-3 bg-gradient-to-r from-realm-gold-dark to-realm-gold text-realm-dark font-semibold rounded-xl disabled:opacity-30 disabled:cursor-not-allowed hover:opacity-90 transition-all font-[Cinzel]"
          >
            {step === 2 ? '⚔️ Begin Adventure' : 'Continue →'}
          </button>

          {step > 0 && (
            <button
              onClick={() => setStep(step - 1)}
              className="block mx-auto mt-3 text-sm text-realm-text-dim hover:text-realm-gold transition-colors"
            >
              ← Go Back
            </button>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
}
