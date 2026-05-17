import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, GitBranch, Users, Shield, Activity, Code, ExternalLink, ArrowUpRight } from 'lucide-react';
import { MODULES, CATEGORIES } from '../data/modules';

function ModuleCard({ module }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="module-card rounded-xl p-5"
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-heading font-semibold text-base mb-1">{module.name}</h3>
          <div className="flex items-center gap-2">
            <span className={`badge ${module.status === 'active' ? 'badge-active' : 'badge-pending'}`}>
              {module.status}
            </span>
            <span className="badge badge-module">{module.category}</span>
          </div>
        </div>
        <span className="text-xs text-net-text-dim font-mono">{module.version}</span>
      </div>

      <p className="text-sm text-net-text-dim leading-relaxed mb-4">{module.description}</p>

      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="text-center">
          <div className="stat-value text-sm">{module.developers}</div>
          <div className="text-[10px] text-net-text-dim font-mono uppercase">Devs</div>
        </div>
        <div className="text-center">
          <div className="stat-value text-sm">{module.validators}</div>
          <div className="text-[10px] text-net-text-dim font-mono uppercase">Validators</div>
        </div>
        <div className="text-center">
          <div className="stat-value text-sm">{module.transactions.toLocaleString()}</div>
          <div className="text-[10px] text-net-text-dim font-mono uppercase">Txns</div>
        </div>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-net-border">
        <div className="flex items-center gap-3 text-xs text-net-text-dim">
          <span className="flex items-center gap-1"><Code size={10} /> {module.language}</span>
          <span>TVL {module.tvl}</span>
          {module.apy !== '—' && <span className="text-net-green">APY {module.apy}</span>}
        </div>
        <span className="text-[10px] text-net-text-dim font-mono">{module.lastUpdate}</span>
      </div>
    </motion.div>
  );
}

export default function ModulesPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const filtered = MODULES.filter((m) => {
    const matchesSearch = m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === 'All' || m.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen pt-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="font-heading text-3xl font-bold mb-2">
            Module <span className="cyan-text">Listings</span>
          </h1>
          <p className="text-net-text-dim text-sm mb-8">
            Discover the modules that power the metaprotocol. Browse real-time data and analytics.
          </p>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-net-text-dim" />
              <input
                type="text"
                placeholder="Search modules..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-net-surface border border-net-border rounded-lg pl-9 pr-4 py-2.5 text-sm text-net-text placeholder-net-text-dim font-mono"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-2 rounded-lg text-xs font-mono uppercase tracking-wider transition-all ${
                    category === cat
                      ? 'bg-net-cyan/15 text-net-cyan border border-net-cyan/30'
                      : 'bg-net-surface text-net-text-dim border border-net-border hover:border-net-cyan/20 hover:text-net-cyan'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Module summary */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center gap-2 text-sm text-net-text-dim">
              <Activity size={14} className="text-net-cyan" />
              <span className="font-mono">{filtered.length} modules</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-net-text-dim">
              <Users size={14} className="text-net-green" />
              <span className="font-mono">{filtered.reduce((acc, m) => acc + m.developers, 0)} developers</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-net-text-dim">
              <Shield size={14} className="text-net-purple" />
              <span className="font-mono">{filtered.reduce((acc, m) => acc + m.validators, 0)} validators</span>
            </div>
          </div>

          {/* Module grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((module) => (
              <ModuleCard key={module.id} module={module} />
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20 text-net-text-dim">
              <p className="font-mono text-sm">No modules found matching your criteria.</p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
