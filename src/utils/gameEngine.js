export const RACES = [
  { id: 'human', name: 'Human', nameZh: '人类', emoji: '🧑', desc: 'Versatile and adaptive. Bonus to Charisma.', bonus: { charisma: 2 } },
  { id: 'elf', name: 'Elf', nameZh: '精灵', emoji: '🧝', desc: 'Ancient and wise. Bonus to Intelligence.', bonus: { intelligence: 2 } },
  { id: 'dwarf', name: 'Dwarf', nameZh: '矮人', emoji: '⛏️', desc: 'Tough and resilient. Bonus to Strength.', bonus: { strength: 2 } },
  { id: 'halfling', name: 'Halfling', nameZh: '半身人', emoji: '🍀', desc: 'Quick and lucky. Bonus to Dexterity.', bonus: { dexterity: 2 } },
];

export const CLASSES = [
  { id: 'warrior', name: 'Warrior', nameZh: '战士', emoji: '⚔️', desc: 'Master of melee combat and heavy armor.', primary: 'strength' },
  { id: 'mage', name: 'Mage', nameZh: '法师', emoji: '🔮', desc: 'Wielder of arcane magic and ancient spells.', primary: 'intelligence' },
  { id: 'rogue', name: 'Rogue', nameZh: '盗贼', emoji: '🗡️', desc: 'Expert in stealth, traps, and subterfuge.', primary: 'dexterity' },
  { id: 'healer', name: 'Healer', nameZh: '治愈者', emoji: '✨', desc: 'Channel divine power to mend wounds.', primary: 'charisma' },
];

export const BASE_STATS = { strength: 8, dexterity: 8, intelligence: 8, charisma: 8 };

export function createCharacter(name, race, charClass) {
  const raceData = RACES.find(r => r.id === race);
  const classData = CLASSES.find(c => c.id === charClass);
  const stats = { ...BASE_STATS };

  if (raceData?.bonus) {
    Object.entries(raceData.bonus).forEach(([k, v]) => { stats[k] += v; });
  }
  if (classData?.primary) {
    stats[classData.primary] += 3;
  }

  const maxHP = 80 + stats.strength * 5;
  const maxMP = 40 + stats.intelligence * 5;

  return {
    name,
    race,
    class: charClass,
    level: 1,
    xp: 0,
    xpToLevel: 100,
    hp: maxHP,
    maxHP,
    mp: maxMP,
    maxMP,
    gold: 20,
    stats,
    inventory: [
      { id: 'potion_hp', name: 'Health Potion', emoji: '🧪', type: 'consumable', effect: 'Restores 30 HP', qty: 2 },
      { id: 'potion_mp', name: 'Mana Potion', emoji: '💧', type: 'consumable', effect: 'Restores 20 MP', qty: 1 },
    ],
    equipment: {
      weapon: classData?.id === 'warrior' ? '🗡️ Iron Sword' : classData?.id === 'mage' ? '🪄 Oak Staff' : classData?.id === 'rogue' ? '🔪 Twin Daggers' : '📿 Holy Symbol',
      armor: classData?.id === 'warrior' ? '🛡️ Chain Mail' : '👘 Traveler\'s Robe',
    },
    quests: [],
    achievements: [],
    location: 'Village of Moonhaven',
    turn: 0,
  };
}

export function gainXP(character, amount) {
  const updated = { ...character, xp: character.xp + amount };
  if (updated.xp >= updated.xpToLevel) {
    updated.level += 1;
    updated.xp -= updated.xpToLevel;
    updated.xpToLevel = Math.floor(updated.xpToLevel * 1.5);
    updated.maxHP += 10;
    updated.hp = updated.maxHP;
    updated.maxMP += 5;
    updated.mp = updated.maxMP;
    Object.keys(updated.stats).forEach(k => { updated.stats[k] += 1; });
    return { character: updated, leveledUp: true };
  }
  return { character: updated, leveledUp: false };
}

export function useItem(character, itemId) {
  const updated = { ...character, inventory: [...character.inventory] };
  const itemIdx = updated.inventory.findIndex(i => i.id === itemId);
  if (itemIdx === -1) return { character: updated, message: 'Item not found.' };

  const item = updated.inventory[itemIdx];
  let message = '';

  if (itemId === 'potion_hp') {
    const heal = Math.min(30, updated.maxHP - updated.hp);
    updated.hp += heal;
    message = `Used Health Potion. Restored ${heal} HP.`;
  } else if (itemId === 'potion_mp') {
    const restore = Math.min(20, updated.maxMP - updated.mp);
    updated.mp += restore;
    message = `Used Mana Potion. Restored ${restore} MP.`;
  } else {
    message = `Used ${item.name}.`;
  }

  if (item.qty > 1) {
    updated.inventory[itemIdx] = { ...item, qty: item.qty - 1 };
  } else {
    updated.inventory.splice(itemIdx, 1);
  }

  return { character: updated, message };
}

export function buildGamePrompt(character, storyHistory, playerAction) {
  const raceData = RACES.find(r => r.id === character.race);
  const classData = CLASSES.find(c => c.id === character.class);

  const systemPrompt = `You are the Game Master of "MiMo Realm", an immersive fantasy text-adventure RPG. You craft rich, atmospheric narratives.

RULES:
- Write vivid, engaging prose (2-3 paragraphs for narration)
- Present exactly 3-4 choices for the player at the end, formatted as a JSON array
- Track consequences of player choices — actions have weight
- Include combat encounters, puzzles, NPC interactions, and moral dilemmas
- Describe environments with sensory details (sights, sounds, smells)
- NPCs should have distinct personalities and motivations
- Sometimes reward the player with items, gold, or XP
- Combat should involve dice-roll-style outcomes based on character stats
- Reference the character's race, class, and abilities naturally in the story

CHARACTER SHEET:
- Name: ${character.name}
- Race: ${raceData?.name} ${raceData?.emoji}
- Class: ${classData?.name} ${classData?.emoji}
- Level: ${character.level}
- HP: ${character.hp}/${character.maxHP} | MP: ${character.mp}/${character.maxMP}
- Stats: STR ${character.stats.strength} | DEX ${character.stats.dexterity} | INT ${character.stats.intelligence} | CHA ${character.stats.charisma}
- Gold: ${character.gold}
- Location: ${character.location}
- Equipment: ${Object.values(character.equipment).join(', ')}
- Inventory: ${character.inventory.map(i => `${i.emoji} ${i.name} x${i.qty}`).join(', ') || 'Empty'}
- Active Quests: ${character.quests.length > 0 ? character.quests.join(', ') : 'None'}

RESPONSE FORMAT (strict JSON):
{
  "narration": "Your narrative text here. Use **bold** for important things and *italic* for thoughts/whispers.",
  "choices": ["Choice 1 description", "Choice 2 description", "Choice 3 description"],
  "effects": {
    "hp_change": 0,
    "mp_change": 0,
    "gold_change": 0,
    "xp_gain": 0,
    "new_item": null,
    "new_quest": null,
    "location": null,
    "achievement": null
  }
}

IMPORTANT: Always return valid JSON. The "effects" field tracks game state changes from the CURRENT action.`;

  const messages = [{ role: 'system', content: systemPrompt }];

  storyHistory.forEach(entry => {
    if (entry.role === 'player') {
      messages.push({ role: 'user', content: entry.content });
    } else {
      messages.push({ role: 'assistant', content: entry.content });
    }
  });

  if (playerAction) {
    messages.push({ role: 'user', content: playerAction });
  } else {
    messages.push({
      role: 'user',
      content: `Begin the adventure! ${character.name} the ${raceData?.name} ${classData?.name} arrives at the ${character.location}. Set the scene and present the first choices.`,
    });
  }

  return messages;
}

export function parseGameResponse(raw) {
  try {
    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      return {
        narration: parsed.narration || 'The adventure continues...',
        choices: parsed.choices || ['Continue exploring', 'Rest for a moment', 'Look around carefully'],
        effects: parsed.effects || {},
      };
    }
  } catch { /* fall through */ }

  return {
    narration: raw.replace(/```json[\s\S]*?```/g, '').trim() || 'The adventure continues...',
    choices: ['Continue exploring', 'Rest for a moment', 'Look around carefully'],
    effects: {},
  };
}

export function applyEffects(character, effects) {
  const updated = { ...character };

  if (effects.hp_change) updated.hp = Math.max(0, Math.min(updated.maxHP, updated.hp + effects.hp_change));
  if (effects.mp_change) updated.mp = Math.max(0, Math.min(updated.maxMP, updated.mp + effects.mp_change));
  if (effects.gold_change) updated.gold = Math.max(0, updated.gold + effects.gold_change);
  if (effects.location) updated.location = effects.location;

  if (effects.new_item) {
    const existing = updated.inventory.find(i => i.name === effects.new_item);
    if (existing) {
      updated.inventory = updated.inventory.map(i =>
        i.name === effects.new_item ? { ...i, qty: i.qty + 1 } : i
      );
    } else {
      updated.inventory = [...updated.inventory, {
        id: effects.new_item.toLowerCase().replace(/\s+/g, '_'),
        name: effects.new_item,
        emoji: '📦',
        type: 'misc',
        effect: 'A mysterious item',
        qty: 1,
      }];
    }
  }

  if (effects.new_quest) {
    updated.quests = [...updated.quests, effects.new_quest];
  }

  if (effects.achievement) {
    updated.achievements = [...updated.achievements, effects.achievement];
  }

  updated.turn += 1;

  let xpResult = { character: updated, leveledUp: false };
  if (effects.xp_gain && effects.xp_gain > 0) {
    xpResult = gainXP(updated, effects.xp_gain);
  }

  return xpResult;
}
