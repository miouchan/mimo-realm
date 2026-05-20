import { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Settings, Scroll, Swords, Eye, Mic, Brain, ExternalLink, Key, Save, Check } from 'lucide-react';

export default function LandingPage({ onStartGame, onSettings, onFishing }) {
  const [showSettings, setShowSettings] = useState(false);
  const [apiKey, setApiKey] = useState(localStorage.getItem('mimo_api_key') || '');
  const [saved, setSaved] = useState(false);

  const hasKey = !!localStorage.getItem('mimo_api_key');

  const handleSave = () => {
    if (apiKey.trim()) {
      localStorage.setItem('mimo_api_key', apiKey.trim());
    } else {
      localStorage.removeItem('mimo_api_key');
    }
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      {/* Decorative orb */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(212,168,67,0.08) 0%, rgba(124,58,237,0.05) 40%, transparent 70%)',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center relative z-10 max-w-2xl"
      >
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="text-6xl mb-4 animate-float"
        >
          🏰
        </motion.div>

        <h1 className="text-5xl sm:text-7xl font-bold gold-text font-[Cinzel] mb-2 tracking-wide">
          MiMo Realm
        </h1>
        <p className="text-xl sm:text-2xl text-realm-text-dim font-[Cinzel] mb-4">灵境</p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-sm sm:text-base text-realm-text-dim mb-8 leading-relaxed max-w-lg mx-auto"
        >
          An AI-powered text adventure RPG where every choice shapes your destiny.
          Powered by <span className="text-realm-gold">Xiaomi MiMo V2.5 Pro</span> — the realm is alive with infinite possibilities.
        </motion.p>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10"
        >
          {[
            { icon: Brain, label: 'AI Storytelling', desc: 'Dynamic narratives' },
            { icon: Swords, label: 'Combat System', desc: 'Stats-based battles' },
            { icon: Scroll, label: 'Quest Engine', desc: 'Branching quests' },
            { icon: Eye, label: 'Living World', desc: 'Reactive NPCs' },
          ].map((f, i) => (
            <div key={f.label} className="parchment rounded-xl p-3 text-center">
              <f.icon className="w-5 h-5 text-realm-gold mx-auto mb-2" />
              <div className="text-xs font-semibold text-realm-text">{f.label}</div>
              <div className="text-[10px] text-realm-text-dim">{f.desc}</div>
            </div>
          ))}
        </motion.div>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col items-center gap-4"
        >
          <button
            onClick={onStartGame}
            className="px-10 py-4 bg-gradient-to-r from-realm-gold-dark to-realm-gold text-realm-dark font-bold rounded-xl text-lg hover:opacity-90 transition-all gold-glow font-[Cinzel] flex items-center gap-2"
          >
            <Play className="w-5 h-5" /> Begin Adventure
          </button>

          <button
            onClick={onFishing}
            className="px-8 py-3 bg-gradient-to-r from-blue-700 to-cyan-600 text-white font-bold rounded-xl text-base hover:opacity-90 transition-all font-[Cinzel] flex items-center gap-2 shadow-lg"
            style={{ boxShadow: '0 0 20px rgba(74,154,224,0.3)' }}
          >
            🎣 Pixel Fisher
          </button>

          <button
            onClick={() => setShowSettings(!showSettings)}
            className="flex items-center gap-2 text-sm text-realm-text-dim hover:text-realm-gold transition-colors"
          >
            <Settings className="w-4 h-4" />
            {hasKey ? 'API Key Configured' : 'Configure API Key'}
            {hasKey && <div className="w-2 h-2 rounded-full bg-realm-emerald" />}
          </button>
        </motion.div>

        {/* Settings Panel */}
        {showSettings && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 parchment-glow rounded-2xl p-6 text-left max-w-md mx-auto"
          >
            <h3 className="text-sm font-semibold text-realm-gold flex items-center gap-2 mb-3">
              <Key className="w-4 h-4" /> MiMo API Key
            </h3>
            <p className="text-xs text-realm-text-dim mb-3">
              Get your key from{' '}
              <a href="https://platform.xiaomimimo.com" target="_blank" rel="noopener noreferrer" className="text-realm-gold hover:underline inline-flex items-center gap-1">
                platform.xiaomimimo.com <ExternalLink className="w-3 h-3" />
              </a>
              {' '}• Free tokens at{' '}
              <a href="https://100t.xiaomimimo.com" target="_blank" rel="noopener noreferrer" className="text-realm-gold hover:underline">
                100t.xiaomimimo.com
              </a>
            </p>
            <div className="flex gap-2">
              <input
                type="password"
                value={apiKey}
                onChange={e => setApiKey(e.target.value)}
                placeholder="sk-..."
                className="flex-1 bg-black/30 border border-realm-gold/20 rounded-lg px-3 py-2 text-sm text-realm-text placeholder-realm-text-dim"
              />
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-realm-gold/20 text-realm-gold rounded-lg text-sm hover:bg-realm-gold/30 transition-all flex items-center gap-1"
              >
                {saved ? <><Check className="w-3 h-3" /> Saved</> : <><Save className="w-3 h-3" /> Save</>}
              </button>
            </div>
          </motion.div>
        )}

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-12 text-center"
        >
          <p className="text-xs text-realm-text-dim">
            Powered by{' '}
            <a href="https://mimo.xiaomi.com" target="_blank" rel="noopener noreferrer" className="text-realm-gold hover:underline">
              Xiaomi MiMo V2.5 Pro
            </a>
            {' '}•{' '}
            <a href="https://100t.xiaomimimo.com" target="_blank" rel="noopener noreferrer" className="text-realm-gold hover:underline">
              MiMo Orbit 100T Program
            </a>
          </p>
          <p className="text-[10px] text-realm-text-dim mt-1">MiMo Realm 灵境 — Where AI Breathes Life Into Fantasy</p>
        </motion.div>
      </motion.div>
    </div>
  );
}
