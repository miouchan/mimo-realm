import { motion } from 'framer-motion';
import { ArrowRight, Cpu, Shield, Layers, Sparkles, ExternalLink } from 'lucide-react';
import StatsCounter from '../components/StatsCounter';
import { STATS } from '../data/modules';

export default function HomePage({ onNavigate }) {
  return (
    <div className="min-h-screen pt-14">
      {/* Hero */}
      <section className="relative px-4 sm:px-6 py-20 md:py-32 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 badge-module rounded-full px-4 py-1.5 mb-6">
            <Sparkles size={12} />
            <span className="font-mono text-xs">Powered by Xiaomi MiMo V2.5 Pro</span>
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl md:text-7xl font-bold mb-6 leading-tight">
            The AI-Powered
            <br />
            <span className="cyan-text">Metaprotocol</span>
          </h1>

          <p className="text-net-text-dim text-base sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
            A programmable layer for non-fungible systems built on Solana.
            Explore, build, and interact with dynamic on-chain assets
            powered by artificial intelligence.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('modules')}
              className="btn-primary px-6 py-3 rounded-lg flex items-center justify-center gap-2"
            >
              Explore Modules <ArrowRight size={16} />
            </button>
            <button
              onClick={() => onNavigate('ai')}
              className="px-6 py-3 rounded-lg border border-net-border text-net-text-dim hover:text-net-cyan hover:border-net-cyan/30 transition-all font-mono text-sm"
            >
              Try AI Assistant
            </button>
          </div>
        </motion.div>

        {/* Grid decoration */}
        <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
      </section>

      {/* Stats */}
      <section className="px-4 sm:px-6 pb-16 max-w-7xl mx-auto">
        <StatsCounter stats={STATS} />
      </section>

      {/* Features */}
      <section className="px-4 sm:px-6 pb-20 max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-heading text-2xl font-bold text-center mb-12"
        >
          Why <span className="cyan-text">MiMo Realm</span>?
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: <Layers size={24} />,
              title: 'Composable Modules',
              desc: 'Independent modules that create, validate, and evolve programmable non-fungible assets.',
            },
            {
              icon: <Cpu size={24} />,
              title: 'AI-Native',
              desc: 'Xiaomi MiMo V2.5 Pro integration for smart analytics, oracles, and automated insights.',
            },
            {
              icon: <Shield size={24} />,
              title: 'Solana-Powered',
              desc: 'High throughput, low fees, and seamless composability via the Metaplex standard.',
            },
            {
              icon: <Sparkles size={24} />,
              title: 'Dynamic Assets',
              desc: 'NFTs that evolve based on on-chain events, user interactions, and external data.',
            },
          ].map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card rounded-xl p-6 group hover:border-net-cyan/20 transition-all"
            >
              <div className="text-net-cyan mb-4 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="font-heading font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-net-text-dim leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* MiMo Orbit Banner */}
      <section className="px-4 sm:px-6 pb-20 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass-card-glow rounded-2xl p-8 md:p-12 text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
          <div className="relative z-10">
            <h2 className="font-heading text-2xl md:text-3xl font-bold mb-4">
              Built for <span className="cyan-text">Xiaomi MiMo Orbit</span>
            </h2>
            <p className="text-net-text-dim max-w-xl mx-auto mb-6">
              This project is part of the MiMo Orbit 100T Token Creator Incentive Program.
              100 trillion tokens distributed to AI builders worldwide.
            </p>
            <a
              href="https://100t.xiaomimimo.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary px-6 py-3 rounded-lg inline-flex items-center gap-2"
            >
              Join the Program <ExternalLink size={14} />
            </a>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-net-border py-8 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-xs text-net-text-dim font-mono">
            MiMo Realm — AI Metaprotocol Platform
          </div>
          <div className="flex items-center gap-6 text-xs text-net-text-dim font-mono">
            <a href="https://100t.xiaomimimo.com/" target="_blank" rel="noopener noreferrer" className="hover:text-net-cyan transition-colors">100T Program</a>
            <a href="https://platform.xiaomimimo.com/" target="_blank" rel="noopener noreferrer" className="hover:text-net-cyan transition-colors">MiMo API</a>
            <a href="https://mimo.xiaomi.com/" target="_blank" rel="noopener noreferrer" className="hover:text-net-cyan transition-colors">MiMo Home</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
