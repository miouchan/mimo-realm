import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wallet, Menu, X, Zap } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'modules', label: 'Modules' },
  { id: 'explorer', label: 'Explorer' },
  { id: 'ai', label: 'AI Assistant' },
  { id: 'tokenomics', label: 'Tokenomics' },
];

export default function Navbar({ currentPage, onNavigate, walletConnected, onConnectWallet }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-net-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14">
          <button onClick={() => onNavigate('home')} className="flex items-center gap-2 group">
            <div className="w-7 h-7 rounded bg-net-cyan/20 border border-net-cyan/30 flex items-center justify-center group-hover:bg-net-cyan/30 transition-all">
              <Zap size={14} className="text-net-cyan" />
            </div>
            <span className="font-heading text-base font-bold tracking-tight text-net-text">
              MiMo<span className="text-net-cyan">Realm</span>
            </span>
          </button>

          <div className="hidden md:flex items-center gap-6">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`nav-link py-4 ${currentPage === item.id ? 'active' : ''}`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onConnectWallet}
              className="btn-primary px-3 py-1.5 rounded-md flex items-center gap-1.5"
            >
              <Wallet size={13} />
              {walletConnected ? '8xK9...mR3v' : 'Connect'}
            </button>
            <button
              className="md:hidden text-net-text-dim hover:text-net-cyan transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden glass-card border-t border-net-border overflow-hidden"
          >
            <div className="px-4 py-3 flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => { onNavigate(item.id); setMobileOpen(false); }}
                  className={`nav-link py-2 text-left ${currentPage === item.id ? 'active' : ''}`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
