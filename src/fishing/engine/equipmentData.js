// Equipment definitions: rods, baits, accessories

export const RODS = [
  {
    id: 'bamboo_rod', name: 'Bamboo Rod', emoji: '\u{1F38D}',
    quality: 1, castPower: 1, reelSpeed: 1, tensionControl: 1,
    price: 0, // starter
    description: 'A simple bamboo fishing rod. Gets the job done.',
  },
  {
    id: 'wooden_rod', name: 'Wooden Rod', emoji: '\u{1FAB5}',
    quality: 2, castPower: 1.2, reelSpeed: 1.1, tensionControl: 1.2,
    price: 200,
    description: 'A sturdy wooden rod. Slightly better control.',
  },
  {
    id: 'carbon_rod', name: 'Carbon Fiber Rod', emoji: '\u{1F3A3}',
    quality: 3, castPower: 1.5, reelSpeed: 1.3, tensionControl: 1.5,
    price: 800,
    description: 'Modern carbon fiber. Great balance of power and control.',
  },
  {
    id: 'titanium_rod', name: 'Titanium Rod', emoji: '\u{2699}',
    quality: 4, castPower: 1.8, reelSpeed: 1.5, tensionControl: 1.8,
    price: 2500,
    description: 'Titanium alloy rod. Handles the biggest fish.',
  },
  {
    id: 'mythril_rod', name: 'Mythril Rod', emoji: '\u{1F52E}',
    quality: 5, castPower: 2.0, reelSpeed: 1.7, tensionControl: 2.0,
    price: 6000,
    description: 'Forged from mythril ore. Unmatched flexibility.',
  },
  {
    id: 'golden_rod', name: 'Golden Rod', emoji: '\u{1F451}',
    quality: 6, castPower: 2.5, reelSpeed: 2.0, tensionControl: 2.5,
    price: 15000,
    description: 'The ultimate fishing rod. Legends are made with this.',
  },
];

export const BAITS = [
  {
    id: 'worm', name: 'Earthworm', emoji: '\u{1FAB1}',
    effectiveness: 1, price: 5, stock: 99,
    description: 'A classic. Attracts common freshwater fish.',
  },
  {
    id: 'cricket', name: 'Cricket', emoji: '\u{1F997}',
    effectiveness: 1.2, price: 10, stock: 50,
    description: 'Lively bait that catches surface feeders.',
  },
  {
    id: 'minnow', name: 'Minnow', emoji: '\u{1F41F}',
    effectiveness: 1.5, price: 20, stock: 30,
    description: 'Small fish bait. Attracts predators.',
  },
  {
    id: 'shrimp', name: 'Shrimp', emoji: '\u{1F990}',
    effectiveness: 1.8, price: 35, stock: 20,
    description: 'Fresh shrimp. Great for ocean and river fish.',
  },
  {
    id: 'special_lure', name: 'Special Lure', emoji: '\u{1FA9D}',
    effectiveness: 2.2, price: 80, stock: 10,
    description: 'Handcrafted lure. Attracts rare fish.',
  },
  {
    id: 'golden_bait', name: 'Golden Bait', emoji: '\u{2B50}',
    effectiveness: 3.0, price: 200, stock: 5,
    description: 'Gold-infused bait. Epic fish cannot resist.',
  },
  {
    id: 'magic_bait', name: 'Magic Bait', emoji: '\u{1F52E}',
    effectiveness: 4.0, price: 500, stock: 3,
    description: 'Enchanted bait for legendary creatures.',
  },
];

export const ACCESSORIES = [
  {
    id: 'basic_float', name: 'Basic Float', emoji: '\u{1F534}',
    effect: 'bite_speed', value: 1.2,
    price: 100,
    description: 'Slightly increases bite detection speed.',
  },
  {
    id: 'lead_weight', name: 'Lead Weight', emoji: '\u{26AB}',
    effect: 'cast_distance', value: 1.3,
    price: 150,
    description: 'Cast further into the water.',
  },
  {
    id: 'sharp_hook', name: 'Sharp Hook', emoji: '\u{1FA9D}',
    effect: 'catch_rate', value: 1.25,
    price: 250,
    description: 'Better hook means fewer escapes.',
  },
  {
    id: 'lucky_charm', name: 'Lucky Charm', emoji: '\u{1F340}',
    effect: 'rare_chance', value: 1.5,
    price: 500,
    description: 'Increases chance of rare fish appearing.',
  },
  {
    id: 'fish_finder', name: 'Fish Finder', emoji: '\u{1F4E1}',
    effect: 'bite_speed', value: 1.8,
    price: 1000,
    description: 'Electronic sonar. Fish bite much faster.',
  },
  {
    id: 'masters_reel', name: "Master's Reel", emoji: '\u{1F3AF}',
    effect: 'tension_control', value: 1.5,
    price: 2000,
    description: 'Premium reel for perfect tension management.',
  },
];

export function getRodById(id) {
  return RODS.find(r => r.id === id);
}

export function getBaitById(id) {
  return BAITS.find(b => b.id === id);
}

export function getAccessoryById(id) {
  return ACCESSORIES.find(a => a.id === id);
}
