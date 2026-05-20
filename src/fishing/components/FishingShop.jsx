import { motion } from 'framer-motion';
import { RODS, BAITS, ACCESSORIES } from '../engine/equipmentData';
import { getBaitCount } from '../engine/gameState';
import { useState } from 'react';

const TABS = ['Rods', 'Bait', 'Accessories'];

export default function FishingShop({ state, onBuy, onClose }) {
  const [tab, setTab] = useState(0);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] flex items-center justify-center"
      style={{ background: 'rgba(0,0,0,0.5)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="w-full max-w-lg max-h-[80vh] rounded-xl overflow-hidden flex flex-col mx-4"
        style={{ background: 'rgba(21,17,35,0.98)', border: '2px solid rgba(212,168,67,0.3)' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-realm-border">
          <h2 className="text-lg font-bold gold-text">{'\u{1F6D2}'} Fishing Shop</h2>
          <div className="flex items-center gap-3">
            <span className="text-sm text-realm-gold font-bold">{'\u{1F4B0}'} {state.gold.toLocaleString()}</span>
            <button onClick={onClose} className="text-realm-text-dim hover:text-white text-xl">&times;</button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-realm-border">
          {TABS.map((t, i) => (
            <button key={t} onClick={() => setTab(i)}
              className={`flex-1 py-2 text-sm font-bold transition-colors ${
                tab === i ? 'text-realm-gold border-b-2 border-realm-gold' : 'text-realm-text-dim hover:text-realm-text'
              }`}>
              {t}
            </button>
          ))}
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {tab === 0 && RODS.map(rod => {
            const owned = state.ownedRods.includes(rod.id);
            const equipped = state.currentRod === rod.id;
            const canBuy = !owned && state.gold >= rod.price;
            return (
              <ShopItem key={rod.id}
                emoji={rod.emoji} name={rod.name} desc={rod.description}
                price={rod.price} owned={owned} equipped={equipped}
                stats={`Power: ${rod.castPower}x | Speed: ${rod.reelSpeed}x | Control: ${rod.tensionControl}x`}
                canBuy={canBuy}
                onBuy={() => onBuy('rod', rod.id, rod.price)}
              />
            );
          })}
          {tab === 1 && BAITS.map(bait => {
            const count = getBaitCount(state, bait.id);
            return (
              <ShopItem key={bait.id}
                emoji={bait.emoji} name={bait.name} desc={bait.description}
                price={bait.price} owned={false} equipped={false}
                stats={`Effectiveness: ${bait.effectiveness}x | Stock: +${bait.stock} | You have: ${count}`}
                canBuy={state.gold >= bait.price}
                onBuy={() => onBuy('bait', bait.id, bait.price)}
                label="Buy"
              />
            );
          })}
          {tab === 2 && ACCESSORIES.map(acc => {
            const owned = state.ownedAccessories.includes(acc.id);
            const equipped = state.currentAccessory === acc.id;
            return (
              <ShopItem key={acc.id}
                emoji={acc.emoji} name={acc.name} desc={acc.description}
                price={acc.price} owned={owned} equipped={equipped}
                stats={`${acc.effect}: ${acc.value}x`}
                canBuy={!owned && state.gold >= acc.price}
                onBuy={() => onBuy('accessory', acc.id, acc.price)}
              />
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
}

function ShopItem({ emoji, name, desc, price, owned, equipped, stats, canBuy, onBuy, label }) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-lg" style={{
      background: equipped ? 'rgba(212,168,67,0.1)' : 'rgba(21,17,35,0.5)',
      border: `1px solid ${equipped ? 'rgba(212,168,67,0.3)' : 'rgba(255,255,255,0.05)'}`,
    }}>
      <div className="text-2xl">{emoji}</div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold text-realm-text">{name}</span>
          {equipped && <span className="text-xs text-realm-gold">[Equipped]</span>}
          {owned && !equipped && <span className="text-xs text-green-400">[Owned]</span>}
        </div>
        <div className="text-xs text-realm-text-dim truncate">{desc}</div>
        <div className="text-xs text-realm-text-dim mt-0.5">{stats}</div>
      </div>
      {!owned ? (
        <button onClick={onBuy} disabled={!canBuy}
          className={`px-3 py-1.5 rounded text-xs font-bold whitespace-nowrap transition-colors ${
            canBuy ? 'bg-realm-gold/20 border border-realm-gold/40 text-realm-gold hover:bg-realm-gold/30' : 'bg-gray-800 border border-gray-700 text-gray-500 cursor-not-allowed'
          }`}>
          {label || `${'\u{1F4B0}'}${price}`}
        </button>
      ) : null}
    </div>
  );
}
