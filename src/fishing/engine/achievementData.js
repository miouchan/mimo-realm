// Achievement definitions

export const ACHIEVEMENTS = [
  // Fishing milestones
  { id: 'first_catch', name: 'First Catch!', emoji: '\u{1F3A3}', description: 'Catch your first fish.', condition: (s) => s.totalCaught >= 1 },
  { id: 'angler_10', name: 'Novice Angler', emoji: '\u{1F41F}', description: 'Catch 10 fish.', condition: (s) => s.totalCaught >= 10 },
  { id: 'angler_50', name: 'Skilled Angler', emoji: '\u{1F420}', description: 'Catch 50 fish.', condition: (s) => s.totalCaught >= 50 },
  { id: 'angler_100', name: 'Master Angler', emoji: '\u{1F421}', description: 'Catch 100 fish.', condition: (s) => s.totalCaught >= 100 },
  { id: 'angler_500', name: 'Legendary Angler', emoji: '\u{1F451}', description: 'Catch 500 fish.', condition: (s) => s.totalCaught >= 500 },

  // Rarity milestones
  { id: 'first_uncommon', name: 'Getting Better', emoji: '\u{1F49A}', description: 'Catch an Uncommon fish.', condition: (s) => s.rarityCaught.uncommon >= 1 },
  { id: 'first_rare', name: 'Rare Find', emoji: '\u{1F499}', description: 'Catch a Rare fish.', condition: (s) => s.rarityCaught.rare >= 1 },
  { id: 'first_epic', name: 'Epic Discovery', emoji: '\u{1F49C}', description: 'Catch an Epic fish.', condition: (s) => s.rarityCaught.epic >= 1 },
  { id: 'first_legendary', name: 'LEGENDARY!', emoji: '\u{1F31F}', description: 'Catch a Legendary fish.', condition: (s) => s.rarityCaught.legendary >= 1 },

  // Gold milestones
  { id: 'rich_1k', name: 'Getting Rich', emoji: '\u{1F4B0}', description: 'Earn 1,000 gold total.', condition: (s) => s.totalGoldEarned >= 1000 },
  { id: 'rich_10k', name: 'Wealthy Fisher', emoji: '\u{1F4B0}', description: 'Earn 10,000 gold total.', condition: (s) => s.totalGoldEarned >= 10000 },
  { id: 'rich_100k', name: 'Fishing Tycoon', emoji: '\u{1F4B0}', description: 'Earn 100,000 gold total.', condition: (s) => s.totalGoldEarned >= 100000 },

  // Level milestones
  { id: 'level_5', name: 'Growing Up', emoji: '\u{2B50}', description: 'Reach level 5.', condition: (s) => s.level >= 5 },
  { id: 'level_10', name: 'Experienced', emoji: '\u{2B50}', description: 'Reach level 10.', condition: (s) => s.level >= 10 },
  { id: 'level_20', name: 'Veteran', emoji: '\u{2B50}', description: 'Reach level 20.', condition: (s) => s.level >= 20 },
  { id: 'level_30', name: 'Grandmaster', emoji: '\u{1F3C6}', description: 'Reach level 30.', condition: (s) => s.level >= 30 },

  // Special
  { id: 'night_owl', name: 'Night Owl', emoji: '\u{1F989}', description: 'Catch 10 fish at night.', condition: (s) => s.nightCatches >= 10 },
  { id: 'storm_chaser', name: 'Storm Chaser', emoji: '\u{26C8}', description: 'Catch a fish during a storm.', condition: (s) => s.stormCatches >= 1 },
  { id: 'big_one', name: 'The Big One', emoji: '\u{1F40B}', description: 'Catch a fish over 100cm.', condition: (s) => s.biggestFishSize >= 100 },
  { id: 'heavy_one', name: 'Heavy Catch', emoji: '\u{1F4AA}', description: 'Catch a fish over 50kg.', condition: (s) => s.heaviestFishWeight >= 50 },
  { id: 'collector_10', name: 'Collector', emoji: '\u{1F4DA}', description: 'Discover 10 different species.', condition: (s) => s.speciesDiscovered >= 10 },
  { id: 'collector_20', name: 'Ichthyologist', emoji: '\u{1F52C}', description: 'Discover 20 different species.', condition: (s) => s.speciesDiscovered >= 20 },
  { id: 'all_locations', name: 'Globe Trotter', emoji: '\u{1F30D}', description: 'Fish in all 5 locations.', condition: (s) => s.locationsVisited >= 5 },
  { id: 'perfect_reel', name: 'Perfect Reel', emoji: '\u{1F3AF}', description: 'Complete a reel mini-game with 95%+ accuracy.', condition: (s) => s.perfectReels >= 1 },
  { id: 'streak_10', name: 'Hot Streak', emoji: '\u{1F525}', description: 'Catch 10 fish in a row without losing one.', condition: (s) => s.bestStreak >= 10 },
];

export function checkAchievements(stats, unlockedIds) {
  const newAchievements = [];
  for (const ach of ACHIEVEMENTS) {
    if (!unlockedIds.includes(ach.id) && ach.condition(stats)) {
      newAchievements.push(ach);
    }
  }
  return newAchievements;
}
