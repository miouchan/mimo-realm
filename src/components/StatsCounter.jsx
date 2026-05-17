import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

function AnimatedNumber({ target, duration = 2000 }) {
  const [current, setCurrent] = useState(0);
  const numTarget = typeof target === 'string' ? parseFloat(target.replace(/[^0-9.]/g, '')) : target;

  useEffect(() => {
    const start = Date.now();
    const tick = () => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(Math.floor(numTarget * eased));
      if (progress < 1) requestAnimationFrame(tick);
    };
    tick();
  }, [numTarget, duration]);

  return <span>{current.toLocaleString()}</span>;
}

export default function StatsCounter({ stats }) {
  const items = [
    { label: 'Modules', value: stats.totalModules, suffix: '' },
    { label: 'Validators', value: stats.activeValidators, suffix: '' },
    { label: 'Transactions', value: stats.totalTransactions, suffix: '' },
    { label: 'Developers', value: stats.totalDevelopers, suffix: '' },
    { label: 'TVL', value: stats.tvl, suffix: '' },
    { label: 'Uptime', value: stats.networkUptime, suffix: '' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {items.map((item, i) => (
        <motion.div
          key={item.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="glass-card rounded-lg p-4 text-center"
        >
          <div className="stat-value text-lg mb-1">
            {typeof item.value === 'number' ? (
              <AnimatedNumber target={item.value} />
            ) : (
              item.value
            )}
            {item.suffix}
          </div>
          <div className="text-xs text-net-text-dim font-mono uppercase tracking-wider">
            {item.label}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
