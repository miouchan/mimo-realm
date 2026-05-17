import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { TrendingUp, DollarSign, BarChart3, Coins, ExternalLink } from 'lucide-react';
import { TOKENOMICS } from '../data/modules';

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-card rounded-lg px-3 py-2 border border-net-border">
      <p className="text-sm font-mono text-net-text">{payload[0].name}</p>
      <p className="text-xs font-mono text-net-cyan">{payload[0].value}%</p>
    </div>
  );
}

export default function TokenomicsPage() {
  return (
    <div className="min-h-screen pt-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-heading text-3xl font-bold mb-2">
            <span className="cyan-text">Tokenomics</span>
          </h1>
          <p className="text-net-text-dim text-sm mb-8">
            Token distribution, economics, and governance overview.
          </p>

          {/* Key Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {[
              { label: 'Price', value: TOKENOMICS.price, icon: <DollarSign size={14} />, change: '+5.2%' },
              { label: 'Market Cap', value: TOKENOMICS.marketCap, icon: <BarChart3 size={14} />, change: '+3.1%' },
              { label: 'Volume (24h)', value: TOKENOMICS.volume24h, icon: <TrendingUp size={14} />, change: '+12.8%' },
              { label: 'Circulating', value: TOKENOMICS.circulatingSupply, icon: <Coins size={14} />, change: '' },
            ].map((metric) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card rounded-xl p-5"
              >
                <div className="flex items-center gap-2 text-net-text-dim mb-3">
                  {metric.icon}
                  <span className="text-xs font-mono uppercase">{metric.label}</span>
                </div>
                <div className="stat-value text-xl mb-1">{metric.value}</div>
                {metric.change && (
                  <span className="text-xs font-mono text-net-green">{metric.change}</span>
                )}
              </motion.div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-10">
            {/* Distribution Chart */}
            <div className="glass-card rounded-xl p-6">
              <h2 className="font-heading font-semibold mb-6">Token Distribution</h2>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={TOKENOMICS.distribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {TOKENOMICS.distribution.map((entry, i) => (
                        <Cell key={i} fill={entry.color} stroke="transparent" />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-3 mt-4">
                {TOKENOMICS.distribution.map((item) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-xs text-net-text-dim font-mono">{item.name}</span>
                    <span className="text-xs text-net-text font-mono ml-auto">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Token Details */}
            <div className="glass-card rounded-xl p-6">
              <h2 className="font-heading font-semibold mb-6">Token Details</h2>
              <div className="space-y-4">
                {[
                  { label: 'Token Name', value: 'MiMo Realm Token (MRT)' },
                  { label: 'Network', value: 'Solana (SPL)' },
                  { label: 'Total Supply', value: TOKENOMICS.totalSupply },
                  { label: 'Circulating Supply', value: TOKENOMICS.circulatingSupply },
                  { label: 'Initial Price', value: '$0.10' },
                  { label: 'Launch Date', value: 'Q2 2026' },
                ].map((detail) => (
                  <div key={detail.label} className="flex items-center justify-between py-2 border-b border-net-border last:border-0">
                    <span className="text-xs font-mono text-net-text-dim uppercase">{detail.label}</span>
                    <span className="text-sm font-mono text-net-text">{detail.value}</span>
                  </div>
                ))}
              </div>

              {/* Vesting Schedule */}
              <h3 className="font-heading font-semibold mt-8 mb-4 text-sm">Vesting Schedule</h3>
              <div className="space-y-3">
                {[
                  { name: 'Team', cliff: '12 months', vesting: '36 months linear', pct: 20 },
                  { name: 'Early Backers', cliff: '6 months', vesting: '24 months linear', pct: 15 },
                  { name: 'Ecosystem', cliff: 'None', vesting: 'Continuous release', pct: 40 },
                ].map((item) => (
                  <div key={item.name} className="bg-net-surface rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-mono text-net-text">{item.name}</span>
                      <span className="text-xs font-mono text-net-cyan">{item.pct}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-net-bg rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${item.pct}%` }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="h-full bg-net-cyan rounded-full"
                      />
                    </div>
                    <div className="flex gap-4 mt-1.5">
                      <span className="text-[10px] text-net-text-dim font-mono">Cliff: {item.cliff}</span>
                      <span className="text-[10px] text-net-text-dim font-mono">Vesting: {item.vesting}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* MiMo Orbit 100T Banner */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card-glow rounded-2xl p-8 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
            <div className="relative z-10">
              <h2 className="font-heading text-xl font-bold mb-3">
                <span className="cyan-text">100T Token</span> Creator Incentive
              </h2>
              <p className="text-net-text-dim text-sm max-w-lg mx-auto mb-5">
                MiMo Realm is participating in the Xiaomi MiMo Orbit program.
                100 trillion tokens distributed to AI builders and creators over 30 days.
              </p>
              <a
                href="https://100t.xiaomimimo.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary px-5 py-2.5 rounded-lg inline-flex items-center gap-2 text-sm"
              >
                Learn More <ExternalLink size={12} />
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
