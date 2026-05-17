import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, ArrowUpRight, Clock, Hash, Layers, Zap } from 'lucide-react';
import { RECENT_TRANSACTIONS } from '../data/modules';

export default function ExplorerPage() {
  const [search, setSearch] = useState('');

  const typeColors = {
    Mint: 'text-net-green',
    Transfer: 'text-net-cyan',
    Compose: 'text-net-purple',
    'Oracle Call': 'text-net-orange',
    Inscribe: 'text-net-blue',
    Vote: 'text-net-text-dim',
    Analyze: 'text-net-cyan-light',
    Bridge: 'text-net-orange',
  };

  return (
    <div className="min-h-screen pt-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-heading text-3xl font-bold mb-2">
            <span className="cyan-text">Explorer</span>
          </h1>
          <p className="text-net-text-dim text-sm mb-8">
            Search and browse on-chain assets, transactions, and module activity.
          </p>

          {/* Search */}
          <div className="relative mb-10">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-net-text-dim" />
            <input
              type="text"
              placeholder="Search by transaction hash, address, or asset ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-net-surface border border-net-border rounded-xl pl-11 pr-4 py-4 text-sm text-net-text placeholder-net-text-dim font-mono"
            />
          </div>

          {/* Network overview */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {[
              { label: 'Block Height', value: '284,193,042', icon: <Layers size={14} /> },
              { label: 'Avg Block Time', value: '0.4s', icon: <Clock size={14} /> },
              { label: 'Active Modules', value: '7', icon: <Zap size={14} /> },
              { label: 'TPS', value: '4,231', icon: <Hash size={14} /> },
            ].map((stat) => (
              <div key={stat.label} className="glass-card rounded-lg p-4">
                <div className="flex items-center gap-2 text-net-text-dim mb-2">
                  {stat.icon}
                  <span className="text-xs font-mono uppercase">{stat.label}</span>
                </div>
                <div className="stat-value text-lg">{stat.value}</div>
              </div>
            ))}
          </div>

          {/* Recent Transactions */}
          <div className="glass-card rounded-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-net-border flex items-center justify-between">
              <h2 className="font-heading font-semibold text-sm">Recent Transactions</h2>
              <div className="flex items-center gap-1 text-net-green text-xs font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-net-green animate-pulse" />
                Live
              </div>
            </div>

            <div className="divide-y divide-net-border">
              {RECENT_TRANSACTIONS.map((tx, i) => (
                <motion.div
                  key={tx.hash}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="px-5 py-3 flex items-center justify-between hover:bg-net-surface-hover transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-xs text-net-cyan">{tx.hash}</span>
                    <span className={`badge ${typeColors[tx.type] || 'text-net-text-dim'} bg-transparent border-none`}>
                      {tx.type}
                    </span>
                  </div>
                  <div className="flex items-center gap-6 text-xs">
                    <span className="text-net-text-dim font-mono hidden sm:inline">{tx.module}</span>
                    <span className="text-net-text-dim font-mono w-16 text-right">{tx.amount}</span>
                    <span className="text-net-text-dim font-mono w-16 text-right">{tx.time}</span>
                    <ArrowUpRight size={12} className="text-net-text-dim" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
