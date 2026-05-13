import { motion } from 'framer-motion';
import { Heart, Droplets, Star, Coins, Swords, Shield, Brain, Sparkles, MapPin } from 'lucide-react';
import { RACES, CLASSES } from '../utils/gameEngine';

function StatBar({ icon: Icon, label, current, max, colorClass }) {
  const pct = Math.round((current / max) * 100);
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-xs">
        <span className="flex items-center gap-1 text-realm-text-dim">
          <Icon className="w-3 h-3" /> {label}
        </span>
        <span className="text-realm-text">{current}/{max}</span>
      </div>
      <div className="h-2 bg-black/40 rounded-full overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${colorClass}`}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>
    </div>
  );
}

export default function CharacterSheet({ character, compact = false }) {
  const raceData = RACES.find(r => r.id === character.race);
  const classData = CLASSES.find(c => c.id === character.class);

  if (compact) {
    return (
      <div className="parchment rounded-xl p-3 space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-lg">{raceData?.emoji}</span>
            <div>
              <span className="text-sm font-semibold text-realm-gold">{character.name}</span>
              <span className="text-xs text-realm-text-dim ml-2">Lv.{character.level} {classData?.name}</span>
            </div>
          </div>
          <div className="flex items-center gap-1 text-xs text-realm-gold">
            <Coins className="w-3 h-3" /> {character.gold}
          </div>
        </div>
        <StatBar icon={Heart} label="HP" current={character.hp} max={character.maxHP} colorClass="health-bar" />
        <StatBar icon={Droplets} label="MP" current={character.mp} max={character.maxMP} colorClass="mana-bar" />
        <StatBar icon={Star} label="XP" current={character.xp} max={character.xpToLevel} colorClass="xp-bar" />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="parchment-glow rounded-2xl p-5 space-y-5"
    >
      {/* Header */}
      <div className="text-center">
        <div className="text-4xl mb-2">{raceData?.emoji}</div>
        <h2 className="text-lg font-bold gold-text font-[Cinzel]">{character.name}</h2>
        <p className="text-xs text-realm-text-dim">
          Level {character.level} {raceData?.name} {classData?.name} {classData?.emoji}
        </p>
      </div>

      {/* Bars */}
      <div className="space-y-2">
        <StatBar icon={Heart} label="HP" current={character.hp} max={character.maxHP} colorClass="health-bar" />
        <StatBar icon={Droplets} label="MP" current={character.mp} max={character.maxMP} colorClass="mana-bar" />
        <StatBar icon={Star} label="XP" current={character.xp} max={character.xpToLevel} colorClass="xp-bar" />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-2">
        {[
          { icon: Swords, label: 'STR', value: character.stats.strength, color: 'text-red-400' },
          { icon: Shield, label: 'DEX', value: character.stats.dexterity, color: 'text-green-400' },
          { icon: Brain, label: 'INT', value: character.stats.intelligence, color: 'text-blue-400' },
          { icon: Sparkles, label: 'CHA', value: character.stats.charisma, color: 'text-purple-400' },
        ].map(s => (
          <div key={s.label} className="stat-badge flex items-center gap-2">
            <s.icon className={`w-3 h-3 ${s.color}`} />
            <span className="text-realm-text-dim">{s.label}</span>
            <span className="text-realm-text font-semibold ml-auto">{s.value}</span>
          </div>
        ))}
      </div>

      {/* Gold & Location */}
      <div className="flex items-center justify-between text-xs">
        <span className="flex items-center gap-1 text-realm-gold">
          <Coins className="w-3 h-3" /> {character.gold} Gold
        </span>
        <span className="flex items-center gap-1 text-realm-text-dim">
          <MapPin className="w-3 h-3" /> {character.location}
        </span>
      </div>

      {/* Equipment */}
      <div>
        <h4 className="text-xs font-semibold text-realm-gold mb-2">Equipment</h4>
        <div className="space-y-1 text-xs text-realm-text-dim">
          {Object.entries(character.equipment).map(([slot, item]) => (
            <div key={slot} className="flex justify-between">
              <span className="capitalize">{slot}</span>
              <span className="text-realm-text">{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Inventory */}
      <div>
        <h4 className="text-xs font-semibold text-realm-gold mb-2">
          Inventory ({character.inventory.length})
        </h4>
        {character.inventory.length > 0 ? (
          <div className="space-y-1">
            {character.inventory.map(item => (
              <div key={item.id} className="flex items-center justify-between text-xs">
                <span className="text-realm-text">{item.emoji} {item.name}</span>
                <span className="text-realm-text-dim">x{item.qty}</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-realm-text-dim italic">Empty</p>
        )}
      </div>

      {/* Quests */}
      {character.quests.length > 0 && (
        <div>
          <h4 className="text-xs font-semibold text-realm-gold mb-2">Active Quests</h4>
          {character.quests.map((q, i) => (
            <div key={i} className="text-xs text-realm-text-dim flex items-center gap-1">
              <span className="text-realm-gold">◆</span> {q}
            </div>
          ))}
        </div>
      )}

      {/* Achievements */}
      {character.achievements.length > 0 && (
        <div>
          <h4 className="text-xs font-semibold text-realm-gold mb-2">Achievements</h4>
          {character.achievements.map((a, i) => (
            <div key={i} className="text-xs text-realm-text-dim flex items-center gap-1">
              <span>🏆</span> {a}
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
