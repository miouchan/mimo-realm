import { GAME_PHASES, getBaitCount } from '../engine/gameState';
import { getRodById, BAITS } from '../engine/equipmentData';

const timeLabel = (t) => {
  if (t < 0.2) return '\u{1F319} Night';
  if (t < 0.3) return '\u{1F305} Dawn';
  if (t < 0.6) return '\u{2600}\u{FE0F} Day';
  if (t < 0.75) return '\u{1F307} Sunset';
  return '\u{1F319} Night';
};

const weatherEmoji = { sunny: '\u{2600}\u{FE0F}', cloudy: '\u{2601}\u{FE0F}', rainy: '\u{1F327}\u{FE0F}', stormy: '\u{26C8}\u{FE0F}' };

export default function FishingHUD({
  state, location, onShop, onInventory, onEncyclopedia, onAchievements,
  onMap, onMenu, onMiMo, onBaitChange,
}) {
  if (state.phase === GAME_PHASES.MENU) return null;

  const rod = getRodById(state.currentRod);
  const xpPercent = (state.xp / state.xpToNext) * 100;
  const ownedBaits = BAITS.filter(b => getBaitCount(state, b.id) > 0);

  return (
    <>
      {/* Top bar */}
      <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-3 py-2"
        style={{ background: 'rgba(12,10,21,0.85)', borderBottom: '1px solid rgba(212,168,67,0.2)' }}>
        {/* Left: Player info */}
        <div className="flex items-center gap-3">
          <div className="text-sm font-bold text-realm-gold">Lv.{state.level}</div>
          <div className="w-24 h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.1)' }}>
            <div className="h-full rounded-full xp-bar transition-all" style={{ width: `${xpPercent}%` }} />
          </div>
          <div className="text-sm text-realm-gold font-bold flex items-center gap-1">
            <span>{'\u{1F4B0}'}</span>{state.gold.toLocaleString()}
          </div>
        </div>

        {/* Center: Location & Time */}
        <div className="flex items-center gap-3 text-xs text-realm-text-dim">
          <span>{location?.emoji} {location?.name}</span>
          <span>{timeLabel(state.timeOfDay)}</span>
          <span>{weatherEmoji[state.weather]} {state.weather}</span>
          <span>Day {state.dayCount}</span>
        </div>

        {/* Right: Menu button */}
        <button onClick={onMenu} className="text-xs px-3 py-1 rounded border border-realm-border text-realm-text-dim hover:text-realm-gold hover:border-realm-gold transition-colors">
          Menu
        </button>
      </div>

      {/* Bottom action bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-between px-3 py-2 gap-2"
        style={{ background: 'rgba(12,10,21,0.9)', borderTop: '1px solid rgba(212,168,67,0.2)' }}>
        {/* Bait selector */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-realm-text-dim">Bait:</span>
          <select
            value={state.currentBait}
            onChange={(e) => onBaitChange(e.target.value)}
            className="text-xs px-2 py-1 rounded bg-realm-surface border border-realm-border text-realm-text"
          >
            {ownedBaits.map(b => (
              <option key={b.id} value={b.id}>
                {b.emoji} {b.name} ({getBaitCount(state, b.id)})
              </option>
            ))}
          </select>
          <span className="text-xs text-realm-text-dim">Rod: {rod?.emoji} {rod?.name}</span>
        </div>

        {/* Quick actions */}
        <div className="flex items-center gap-1">
          {[
            { label: '\u{1F6D2} Shop', action: onShop },
            { label: '\u{1F392} Bag', action: onInventory },
            { label: '\u{1F4D6} Fish', action: onEncyclopedia },
            { label: '\u{1F3C6} Feats', action: onAchievements },
            { label: '\u{1F5FA}\u{FE0F} Map', action: onMap },
            ...(state.mimoEnabled ? [{ label: '\u{1F916} AI', action: onMiMo }] : []),
          ].map(({ label, action }) => (
            <button key={label} onClick={action}
              className="text-xs px-2 py-1.5 rounded border border-realm-border text-realm-text-dim hover:text-realm-gold hover:border-realm-gold transition-colors whitespace-nowrap">
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Fishing stats sidebar (compact) */}
      <div className="fixed right-2 top-12 z-40 text-xs space-y-1"
        style={{ background: 'rgba(12,10,21,0.7)', padding: '8px', borderRadius: '8px', border: '1px solid rgba(212,168,67,0.15)' }}>
        <div className="text-realm-text-dim">{'\u{1F41F}'} Caught: {state.totalCaught}</div>
        <div className="text-realm-text-dim">{'\u{1F4BC}'} In Bag: {state.caughtFish.length}</div>
        <div className="text-realm-text-dim">{'\u{1F525}'} Streak: {state.currentStreak}</div>
        <div className="text-realm-text-dim">{'\u{1F4DA}'} Species: {state.speciesDiscovered}</div>
      </div>
    </>
  );
}
