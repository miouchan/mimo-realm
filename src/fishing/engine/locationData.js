// Fishing location definitions

export const LOCATIONS = [
  {
    id: 'lake',
    name: 'Peaceful Lake',
    emoji: '\u{1F3DE}',
    description: 'A calm lake surrounded by lush trees. Perfect for beginners.',
    unlockLevel: 1,
    difficulty: 1,
    waterColor: '#1a4a6a',
    ambience: 'Birds chirping, gentle breeze rustling through the leaves.',
  },
  {
    id: 'river',
    name: 'Mountain River',
    emoji: '\u{1F3D4}',
    description: 'A rushing mountain river with strong currents. Trout country!',
    unlockLevel: 5,
    difficulty: 2,
    waterColor: '#1a5a5a',
    ambience: 'Rushing water over rocks, distant eagle cries.',
  },
  {
    id: 'ocean',
    name: 'Deep Ocean',
    emoji: '\u{1F30A}',
    description: 'The vast open sea. Big fish, big rewards, big challenges.',
    unlockLevel: 10,
    difficulty: 3,
    waterColor: '#0a2a4a',
    ambience: 'Crashing waves, seagulls overhead, salty wind.',
  },
  {
    id: 'enchanted',
    name: 'Enchanted Pond',
    emoji: '\u{2728}',
    description: 'A mystical pond glowing with fairy magic. Strange fish dwell here.',
    unlockLevel: 15,
    difficulty: 4,
    waterColor: '#1a2a4a',
    ambience: 'Mysterious whispers, glowing mushrooms, soft magical hum.',
  },
  {
    id: 'volcanic',
    name: 'Volcanic Hotspring',
    emoji: '\u{1F30B}',
    description: 'A bubbling hotspring near an active volcano. Only the bravest fish here.',
    unlockLevel: 20,
    difficulty: 5,
    waterColor: '#2a1a1a',
    ambience: 'Bubbling water, distant rumbling, sulfurous haze.',
  },
];

export function getUnlockedLocations(level) {
  return LOCATIONS.filter(loc => level >= loc.unlockLevel);
}

export function getLocationById(id) {
  return LOCATIONS.find(loc => loc.id === id);
}
