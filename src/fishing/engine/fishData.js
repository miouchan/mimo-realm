// Complete fish species database for the pixel fishing game
// Each fish has: id, name, emoji, rarity, locations, minSize, maxSize,
// minWeight, maxWeight, basePrice, difficulty, preferredBait, timeOfDay, weather, colors

export const RARITY = {
  COMMON: { id: 'common', label: 'Common', color: '#a0a0a0', stars: 1 },
  UNCOMMON: { id: 'uncommon', label: 'Uncommon', color: '#40c040', stars: 2 },
  RARE: { id: 'rare', label: 'Rare', color: '#4080ff', stars: 3 },
  EPIC: { id: 'epic', label: 'Epic', color: '#a040e0', stars: 4 },
  LEGENDARY: { id: 'legendary', label: 'Legendary', color: '#ff8800', stars: 5 },
};

export const FISH = [
  // === LAKE FISH ===
  {
    id: 'bluegill', name: 'Bluegill', emoji: '\u{1F41F}',
    rarity: RARITY.COMMON, locations: ['lake'],
    minSize: 10, maxSize: 25, minWeight: 0.2, maxWeight: 1.5,
    basePrice: 15, difficulty: 1,
    preferredBait: ['worm', 'cricket'], timeOfDay: 'any', weather: 'any',
    description: 'A small but feisty freshwater fish. Perfect for beginners.',
    colors: { body: '#3060a0', belly: '#80b0e0', fin: '#2050a0' },
  },
  {
    id: 'perch', name: 'Yellow Perch', emoji: '\u{1F41F}',
    rarity: RARITY.COMMON, locations: ['lake', 'river'],
    minSize: 15, maxSize: 35, minWeight: 0.3, maxWeight: 2,
    basePrice: 20, difficulty: 1,
    preferredBait: ['worm', 'minnow'], timeOfDay: 'any', weather: 'any',
    description: 'A striped yellow perch. Common in calm waters.',
    colors: { body: '#d0a030', belly: '#e8d070', fin: '#b08020' },
  },
  {
    id: 'catfish', name: 'Catfish', emoji: '\u{1F408}',
    rarity: RARITY.UNCOMMON, locations: ['lake'],
    minSize: 30, maxSize: 80, minWeight: 2, maxWeight: 15,
    basePrice: 45, difficulty: 3,
    preferredBait: ['worm', 'shrimp'], timeOfDay: 'night', weather: 'any',
    description: 'A whiskered bottom-dweller. Comes out at night.',
    colors: { body: '#5a5a6a', belly: '#8a8a9a', fin: '#4a4a5a' },
  },
  {
    id: 'bass', name: 'Largemouth Bass', emoji: '\u{1F41F}',
    rarity: RARITY.UNCOMMON, locations: ['lake'],
    minSize: 25, maxSize: 55, minWeight: 1, maxWeight: 8,
    basePrice: 55, difficulty: 3,
    preferredBait: ['cricket', 'special_lure'], timeOfDay: 'day', weather: 'any',
    description: 'The king of freshwater sport fishing.',
    colors: { body: '#3a6a30', belly: '#90c080', fin: '#2a5a20' },
  },
  {
    id: 'carp', name: 'Golden Carp', emoji: '\u{1F420}',
    rarity: RARITY.RARE, locations: ['lake'],
    minSize: 40, maxSize: 90, minWeight: 3, maxWeight: 20,
    basePrice: 120, difficulty: 4,
    preferredBait: ['special_lure', 'golden_bait'], timeOfDay: 'day', weather: 'sunny',
    description: 'A beautiful golden-scaled carp. Said to bring luck.',
    colors: { body: '#d4a843', belly: '#f0d078', fin: '#b08820' },
  },
  {
    id: 'pike', name: 'Northern Pike', emoji: '\u{1F40A}',
    rarity: RARITY.RARE, locations: ['lake'],
    minSize: 50, maxSize: 120, minWeight: 5, maxWeight: 25,
    basePrice: 150, difficulty: 5,
    preferredBait: ['minnow', 'special_lure'], timeOfDay: 'any', weather: 'cloudy',
    description: 'A fearsome predator of the lake. Watch your line!',
    colors: { body: '#4a7040', belly: '#90b080', fin: '#3a5a30' },
  },
  {
    id: 'lake_spirit', name: 'Spirit of the Lake', emoji: '\u{1F30A}',
    rarity: RARITY.LEGENDARY, locations: ['lake'],
    minSize: 80, maxSize: 150, minWeight: 10, maxWeight: 50,
    basePrice: 800, difficulty: 8,
    preferredBait: ['magic_bait'], timeOfDay: 'night', weather: 'rainy',
    description: 'A mythical translucent fish. Few have ever seen it.',
    colors: { body: '#7090c0', belly: '#a0c0e8', fin: '#5070a0' },
  },

  // === RIVER FISH ===
  {
    id: 'trout', name: 'Rainbow Trout', emoji: '\u{1F41F}',
    rarity: RARITY.COMMON, locations: ['river'],
    minSize: 20, maxSize: 45, minWeight: 0.5, maxWeight: 4,
    basePrice: 25, difficulty: 2,
    preferredBait: ['worm', 'cricket'], timeOfDay: 'day', weather: 'any',
    description: 'A colorful trout with a distinctive rainbow stripe.',
    colors: { body: '#60a060', belly: '#d0a0a0', fin: '#508050' },
  },
  {
    id: 'salmon', name: 'River Salmon', emoji: '\u{1F41F}',
    rarity: RARITY.UNCOMMON, locations: ['river'],
    minSize: 40, maxSize: 80, minWeight: 3, maxWeight: 15,
    basePrice: 65, difficulty: 4,
    preferredBait: ['minnow', 'shrimp'], timeOfDay: 'any', weather: 'any',
    description: 'A powerful salmon fighting its way upstream.',
    colors: { body: '#c06050', belly: '#e0a090', fin: '#a04030' },
  },
  {
    id: 'sturgeon', name: 'Sturgeon', emoji: '\u{1F40B}',
    rarity: RARITY.RARE, locations: ['river'],
    minSize: 80, maxSize: 200, minWeight: 10, maxWeight: 50,
    basePrice: 200, difficulty: 6,
    preferredBait: ['shrimp', 'special_lure'], timeOfDay: 'any', weather: 'rainy',
    description: 'An ancient giant fish. Living fossil of the river.',
    colors: { body: '#6a6a70', belly: '#9a9aa0', fin: '#5a5a60' },
  },
  {
    id: 'electric_eel', name: 'Electric Eel', emoji: '\u{26A1}',
    rarity: RARITY.EPIC, locations: ['river'],
    minSize: 60, maxSize: 180, minWeight: 5, maxWeight: 30,
    basePrice: 350, difficulty: 7,
    preferredBait: ['minnow', 'golden_bait'], timeOfDay: 'night', weather: 'stormy',
    description: 'A shocking encounter! Generates its own electricity.',
    colors: { body: '#3a5a80', belly: '#60a0d0', fin: '#2a4a70' },
  },
  {
    id: 'river_dragon', name: 'River Dragon Fish', emoji: '\u{1F432}',
    rarity: RARITY.LEGENDARY, locations: ['river'],
    minSize: 100, maxSize: 250, minWeight: 20, maxWeight: 80,
    basePrice: 1000, difficulty: 9,
    preferredBait: ['magic_bait', 'golden_bait'], timeOfDay: 'night', weather: 'stormy',
    description: 'A legendary serpentine fish with dragon-like scales.',
    colors: { body: '#40a060', belly: '#80d0a0', fin: '#20803a' },
  },

  // === OCEAN FISH ===
  {
    id: 'sardine', name: 'Sardine', emoji: '\u{1F41F}',
    rarity: RARITY.COMMON, locations: ['ocean'],
    minSize: 12, maxSize: 25, minWeight: 0.1, maxWeight: 0.5,
    basePrice: 10, difficulty: 1,
    preferredBait: ['worm', 'shrimp'], timeOfDay: 'any', weather: 'any',
    description: 'A tiny silver fish. They swim in large schools.',
    colors: { body: '#8090a0', belly: '#c0d0e0', fin: '#6070a0' },
  },
  {
    id: 'sea_bass', name: 'Sea Bass', emoji: '\u{1F41F}',
    rarity: RARITY.COMMON, locations: ['ocean'],
    minSize: 25, maxSize: 60, minWeight: 1, maxWeight: 6,
    basePrice: 30, difficulty: 2,
    preferredBait: ['shrimp', 'minnow'], timeOfDay: 'any', weather: 'any',
    description: 'A reliable ocean catch. Found near rocky areas.',
    colors: { body: '#5a6a7a', belly: '#a0b0c0', fin: '#4a5a6a' },
  },
  {
    id: 'tuna', name: 'Yellowfin Tuna', emoji: '\u{1F41F}',
    rarity: RARITY.UNCOMMON, locations: ['ocean'],
    minSize: 50, maxSize: 150, minWeight: 5, maxWeight: 60,
    basePrice: 80, difficulty: 5,
    preferredBait: ['minnow', 'special_lure'], timeOfDay: 'day', weather: 'sunny',
    description: 'A fast and powerful ocean predator.',
    colors: { body: '#2a4a6a', belly: '#c0c0d0', fin: '#d0c050' },
  },
  {
    id: 'swordfish', name: 'Swordfish', emoji: '\u{1F4A8}',
    rarity: RARITY.RARE, locations: ['ocean'],
    minSize: 100, maxSize: 300, minWeight: 30, maxWeight: 150,
    basePrice: 280, difficulty: 7,
    preferredBait: ['special_lure', 'golden_bait'], timeOfDay: 'day', weather: 'any',
    description: 'A majestic fish with a sword-like bill.',
    colors: { body: '#3a4a6a', belly: '#8090b0', fin: '#2a3a5a' },
  },
  {
    id: 'octopus', name: 'Giant Octopus', emoji: '\u{1F419}',
    rarity: RARITY.EPIC, locations: ['ocean'],
    minSize: 50, maxSize: 200, minWeight: 10, maxWeight: 40,
    basePrice: 400, difficulty: 7,
    preferredBait: ['shrimp', 'golden_bait'], timeOfDay: 'night', weather: 'any',
    description: 'A clever creature with eight grabbing arms.',
    colors: { body: '#a04060', belly: '#d080a0', fin: '#803050' },
  },
  {
    id: 'whale_shark', name: 'Whale Shark', emoji: '\u{1F40B}',
    rarity: RARITY.LEGENDARY, locations: ['ocean'],
    minSize: 300, maxSize: 800, minWeight: 100, maxWeight: 500,
    basePrice: 1500, difficulty: 10,
    preferredBait: ['magic_bait'], timeOfDay: 'day', weather: 'sunny',
    description: 'The gentle giant of the sea. A once-in-a-lifetime catch.',
    colors: { body: '#4a5a7a', belly: '#d0d0e0', fin: '#3a4a6a' },
  },

  // === ENCHANTED POND FISH ===
  {
    id: 'fairy_fish', name: 'Fairy Fish', emoji: '\u{2728}',
    rarity: RARITY.UNCOMMON, locations: ['enchanted'],
    minSize: 10, maxSize: 30, minWeight: 0.1, maxWeight: 1,
    basePrice: 80, difficulty: 3,
    preferredBait: ['magic_bait', 'golden_bait'], timeOfDay: 'night', weather: 'any',
    description: 'A tiny glowing fish that leaves sparkle trails.',
    colors: { body: '#80c0ff', belly: '#c0e0ff', fin: '#60a0ff' },
  },
  {
    id: 'moonfish', name: 'Moonfish', emoji: '\u{1F319}',
    rarity: RARITY.RARE, locations: ['enchanted'],
    minSize: 20, maxSize: 50, minWeight: 0.5, maxWeight: 3,
    basePrice: 180, difficulty: 5,
    preferredBait: ['magic_bait'], timeOfDay: 'night', weather: 'clear',
    description: 'Glows like the moon. Only appears under moonlight.',
    colors: { body: '#e0e0f0', belly: '#f0f0ff', fin: '#c0c0e0' },
  },
  {
    id: 'crystal_fish', name: 'Crystal Fish', emoji: '\u{1F48E}',
    rarity: RARITY.EPIC, locations: ['enchanted'],
    minSize: 15, maxSize: 40, minWeight: 0.3, maxWeight: 2,
    basePrice: 500, difficulty: 7,
    preferredBait: ['magic_bait'], timeOfDay: 'any', weather: 'any',
    description: 'Transparent body reveals its crystalline skeleton.',
    colors: { body: '#c0e0ff', belly: '#e0f0ff', fin: '#a0c0ff' },
  },
  {
    id: 'phoenix_fish', name: 'Phoenix Fish', emoji: '\u{1F525}',
    rarity: RARITY.LEGENDARY, locations: ['enchanted'],
    minSize: 40, maxSize: 100, minWeight: 2, maxWeight: 15,
    basePrice: 1200, difficulty: 9,
    preferredBait: ['magic_bait'], timeOfDay: 'any', weather: 'any',
    description: 'A fiery fish reborn from magical flames.',
    colors: { body: '#e06020', belly: '#f0a060', fin: '#d04010' },
  },

  // === VOLCANIC HOTSPRING FISH ===
  {
    id: 'lava_goby', name: 'Lava Goby', emoji: '\u{1F525}',
    rarity: RARITY.UNCOMMON, locations: ['volcanic'],
    minSize: 8, maxSize: 20, minWeight: 0.1, maxWeight: 0.8,
    basePrice: 60, difficulty: 3,
    preferredBait: ['worm', 'special_lure'], timeOfDay: 'any', weather: 'any',
    description: 'A tiny fish adapted to volcanic heat.',
    colors: { body: '#a04020', belly: '#d07040', fin: '#802010' },
  },
  {
    id: 'magma_crab', name: 'Magma Crab', emoji: '\u{1F980}',
    rarity: RARITY.RARE, locations: ['volcanic'],
    minSize: 15, maxSize: 40, minWeight: 0.5, maxWeight: 5,
    basePrice: 200, difficulty: 5,
    preferredBait: ['special_lure', 'golden_bait'], timeOfDay: 'any', weather: 'any',
    description: 'An armored crustacean forged in volcanic heat.',
    colors: { body: '#c03020', belly: '#e06040', fin: '#a02010' },
  },
  {
    id: 'obsidian_fish', name: 'Obsidian Fish', emoji: '\u{1F5FF}',
    rarity: RARITY.EPIC, locations: ['volcanic'],
    minSize: 30, maxSize: 70, minWeight: 3, maxWeight: 15,
    basePrice: 450, difficulty: 7,
    preferredBait: ['golden_bait'], timeOfDay: 'night', weather: 'any',
    description: 'Scales of volcanic glass. Beautiful but sharp.',
    colors: { body: '#2a2a3a', belly: '#4a4a6a', fin: '#1a1a2a' },
  },
  {
    id: 'fire_leviathan', name: 'Fire Leviathan', emoji: '\u{1F30B}',
    rarity: RARITY.LEGENDARY, locations: ['volcanic'],
    minSize: 200, maxSize: 500, minWeight: 50, maxWeight: 200,
    basePrice: 2000, difficulty: 10,
    preferredBait: ['magic_bait'], timeOfDay: 'night', weather: 'stormy',
    description: 'The supreme ruler of volcanic waters. Pure legend.',
    colors: { body: '#d03020', belly: '#f08040', fin: '#a02010' },
  },
];

export function getFishForLocation(locationId) {
  return FISH.filter(f => f.locations.includes(locationId));
}

export function getAvailableFish(locationId, timeOfDay, weather) {
  const locationFish = getFishForLocation(locationId);
  return locationFish.filter(fish => {
    // Time check
    if (fish.timeOfDay !== 'any') {
      const isNight = timeOfDay < 0.25 || timeOfDay > 0.75;
      const isDay = timeOfDay >= 0.3 && timeOfDay <= 0.7;
      if (fish.timeOfDay === 'night' && !isNight) return false;
      if (fish.timeOfDay === 'day' && !isDay) return false;
    }
    // Weather check
    if (fish.weather !== 'any' && fish.weather !== weather) return false;
    return true;
  });
}

export function rollForFish(availableFish, baitId, rodQuality) {
  if (availableFish.length === 0) return null;
  // Weight by rarity (common fish more likely)
  const weights = availableFish.map(fish => {
    let w = 100 / (fish.rarity.stars * fish.rarity.stars);
    // Preferred bait bonus
    if (fish.preferredBait.includes(baitId)) w *= 2.5;
    // Rod quality slightly helps rare catches
    w *= 1 + (rodQuality - 1) * 0.1;
    return w;
  });
  const total = weights.reduce((a, b) => a + b, 0);
  let roll = Math.random() * total;
  for (let i = 0; i < availableFish.length; i++) {
    roll -= weights[i];
    if (roll <= 0) return availableFish[i];
  }
  return availableFish[availableFish.length - 1];
}

export function generateFishInstance(fishDef) {
  const sizeRange = fishDef.maxSize - fishDef.minSize;
  const weightRange = fishDef.maxWeight - fishDef.minWeight;
  const quality = Math.random(); // 0-1, higher = bigger/heavier
  const size = Math.round(fishDef.minSize + sizeRange * quality);
  const weight = Math.round((fishDef.minWeight + weightRange * quality) * 100) / 100;
  const price = Math.round(fishDef.basePrice * (0.8 + quality * 0.8));
  return {
    ...fishDef,
    instanceSize: size,
    instanceWeight: weight,
    instancePrice: price,
    quality,
    caughtAt: Date.now(),
  };
}
