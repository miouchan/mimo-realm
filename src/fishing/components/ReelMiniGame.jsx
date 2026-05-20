import { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';

const GREEN_MIN = 35;
const GREEN_MAX = 65;

export default function ReelMiniGame({ fish, rod, onComplete }) {
  const [tension, setTension] = useState(50);
  const [progress, setProgress] = useState(0);
  const [fishPos, setFishPos] = useState(50);
  const [isReeling, setIsReeling] = useState(false);
  const [timeLeft, setTimeLeft] = useState(100);
  const frameRef = useRef(0);
  const tensionHistory = useRef([]);

  const difficulty = fish.difficulty || 3;
  const rodBonus = rod?.tensionControl || 1;

  // Fish AI movement
  useEffect(() => {
    const interval = setInterval(() => {
      frameRef.current += 1;
      const f = frameRef.current;

      setFishPos(prev => {
        const fishSpeed = difficulty * 1.5;
        const move = Math.sin(f * 0.08) * fishSpeed
          + Math.sin(f * 0.15) * (fishSpeed * 0.5)
          + (Math.random() - 0.5) * fishSpeed * 0.8;
        return Math.max(5, Math.min(95, prev + move));
      });

      setTension(prev => {
        let t = prev;
        // Tension drifts toward fish position
        const diff = fishPos - t;
        t += diff * 0.03;
        // Reeling increases tension
        if (isReeling) t += 1.5 / rodBonus;
        else t -= 0.8;
        // Fish difficulty adds random spikes
        if (Math.random() < 0.05 * difficulty) {
          t += (Math.random() - 0.5) * difficulty * 3;
        }
        return Math.max(0, Math.min(100, t));
      });

      // Progress increases when tension is in green zone
      setTension(prev => {
        const inGreen = prev >= GREEN_MIN && prev <= GREEN_MAX;
        if (inGreen) {
          setProgress(p => {
            const newP = Math.min(100, p + (0.5 + 0.3 / difficulty) * rodBonus);
            if (newP >= 100) {
              // Calculate accuracy
              const avg = tensionHistory.current.length > 0
                ? tensionHistory.current.filter(t => t >= GREEN_MIN && t <= GREEN_MAX).length / tensionHistory.current.length * 100
                : 50;
              setTimeout(() => onComplete(true, avg), 100);
            }
            return newP;
          });
        } else {
          setProgress(p => Math.max(0, p - 0.2 * difficulty));
        }
        tensionHistory.current.push(prev);
        return prev;
      });

      // Time decreases
      setTimeLeft(prev => {
        const newTime = prev - 0.3;
        if (newTime <= 0) {
          setTimeout(() => onComplete(false, 0), 100);
          return 0;
        }
        return newTime;
      });
    }, 50);

    return () => clearInterval(interval);
  }, [difficulty, rodBonus, fishPos, isReeling, onComplete]);

  const handleMouseDown = useCallback(() => setIsReeling(true), []);
  const handleMouseUp = useCallback(() => setIsReeling(false), []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.code === 'Space') {
        e.preventDefault();
        setIsReeling(e.type === 'keydown');
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('keyup', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('keyup', onKey);
    };
  }, []);

  const tensionInGreen = tension >= GREEN_MIN && tension <= GREEN_MAX;
  const tensionColor = tension < 20 || tension > 80 ? '#e04040'
    : tensionInGreen ? '#40c040' : '#e8c830';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-[80] flex items-center justify-center"
      style={{ background: 'rgba(0,0,0,0.7)' }}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onTouchStart={handleMouseDown}
      onTouchEnd={handleMouseUp}
    >
      <div className="relative p-6 rounded-xl text-center max-w-md w-full mx-4"
        style={{ background: 'rgba(21,17,35,0.95)', border: '2px solid rgba(212,168,67,0.3)' }}>
        {/* Fish name */}
        <div className="text-lg font-bold mb-1" style={{ color: fish.rarity?.color || '#fff' }}>
          {fish.emoji} {fish.name}
        </div>
        <div className="text-xs text-realm-text-dim mb-4">
          {fish.instanceSize}cm / {fish.instanceWeight}kg — Difficulty: {'*'.repeat(fish.difficulty)}
        </div>

        {/* Tension meter */}
        <div className="relative w-full h-8 rounded-lg overflow-hidden mb-3"
          style={{ background: '#1a1a2a', border: '1px solid #333' }}>
          {/* Green zone */}
          <div className="absolute h-full"
            style={{ left: `${GREEN_MIN}%`, width: `${GREEN_MAX - GREEN_MIN}%`, background: 'rgba(64,192,64,0.15)' }} />
          {/* Green zone borders */}
          <div className="absolute h-full w-0.5 bg-green-500/50" style={{ left: `${GREEN_MIN}%` }} />
          <div className="absolute h-full w-0.5 bg-green-500/50" style={{ left: `${GREEN_MAX}%` }} />
          {/* Tension indicator */}
          <motion.div
            className="absolute top-0 h-full w-2 rounded"
            style={{ left: `${Math.max(0, Math.min(98, tension))}%`, background: tensionColor }}
            animate={{ left: `${Math.max(0, Math.min(98, tension))}%` }}
            transition={{ duration: 0.05 }}
          />
          {/* Fish position */}
          <div className="absolute top-1 text-sm"
            style={{ left: `${Math.max(2, Math.min(95, fishPos))}%`, transform: 'translateX(-50%)' }}>
            {'\u{1F41F}'}
          </div>
          <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white/60">
            {tensionInGreen ? 'GOOD!' : tension < GREEN_MIN ? 'Reel more!' : 'Too much tension!'}
          </div>
        </div>

        {/* Progress bar */}
        <div className="w-full h-4 rounded-lg overflow-hidden mb-2"
          style={{ background: '#1a1a2a', border: '1px solid #333' }}>
          <motion.div
            className="h-full rounded-lg"
            style={{ width: `${progress}%`, background: 'linear-gradient(90deg, #d4a843, #f0d078)' }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.1 }}
          />
        </div>
        <div className="text-xs text-realm-text-dim mb-2">
          Catch progress: {Math.round(progress)}%
        </div>

        {/* Timer */}
        <div className="w-full h-2 rounded-lg overflow-hidden mb-3"
          style={{ background: '#1a1a2a' }}>
          <div className="h-full rounded-lg transition-all"
            style={{ width: `${timeLeft}%`, background: timeLeft < 30 ? '#e04040' : '#3a8fd4' }} />
        </div>

        {/* Instructions */}
        <div className="text-xs text-realm-text-dim">
          {'\u{1F3AE}'} Hold click / Space to reel — Keep tension in the green zone!
        </div>
      </div>
    </motion.div>
  );
}
