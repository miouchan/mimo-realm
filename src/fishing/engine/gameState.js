// Game state management for the fishing game

export const GAME_PHASES = {
  MENU: 'menu',
  FISHING: 'fishing',
  CASTING: 'casting',
  WAITING: 'waiting',
  BITE: 'bite',
  REELING: 'reeling',
  CAUGHT: 'caught',
  LOST: 'lost',
  SHOP: 'shop',
  INVENTORY: 'inventory',
  ENCYCLOPEDIA: 'encyclopedia',
  ACHIEVEMENTS: 'achievements',
  MAP: 'map',
  SETTINGS: 'settings',
};

export const WEATHER_TYPES = ['sunny', 'cloudy', 'rainy', 'stormy'];

export function createInitialState() {
  return {
    // Player info
    level: 1,
    xp: 0,
    xpToNext: 100,
    gold: 200,

    // Equipment
    currentRod: 'bamboo_rod',
    currentBait: 'worm',
    currentAccessory: null,
    ownedRods: ['bamboo_rod'],
    ownedAccessories: [],
    baitInventory: { worm: 50, cricket: 10 },

    // Fish collection
    caughtFish: [], // Array of fish instances (kept fish)
    encyclopedia: {}, // { fishId: { count, bestSize, bestWeight, firstCaught } }

    // Current fishing state
    location: 'lake',
    phase: GAME_PHASES.MENU,
    castPower: 0,
    castDirection: 1, // 1=increasing, -1=decreasing
    bobberX: 0,
    bobberY: 0,
    waitTimer: 0,
    biteFish: null,
    reelTension: 50, // 0-100, keep in green zone
    reelProgress: 0, // 0-100, fill to catch
    reelDirection: 0,

    // Time & weather
    timeOfDay: 0.4, // 0-1 (0=midnight, 0.5=noon)
    weather: 'sunny',
    dayCount: 1,

    // Stats for achievements
    totalCaught: 0,
    totalLost: 0,
    totalGoldEarned: 0,
    rarityCaught: { common: 0, uncommon: 0, rare: 0, epic: 0, legendary: 0 },
    nightCatches: 0,
    stormCatches: 0,
    biggestFishSize: 0,
    heaviestFishWeight: 0,
    speciesDiscovered: 0,
    locationsVisited: 1,
    perfectReels: 0,
    bestStreak: 0,
    currentStreak: 0,
    visitedLocations: ['lake'],

    // Achievements
    unlockedAchievements: [],

    // UI state
    showNotification: null,
    notificationQueue: [],
    showModal: null, // 'shop', 'inventory', 'encyclopedia', 'achievements', 'map', 'settings', 'mimo'

    // MiMo integration
    mimoApiKey: '',
    mimoEnabled: false,
    mimoMessages: [],

    // Animation frame
    frame: 0,
  };
}

export function xpForLevel(level) {
  return Math.floor(100 * Math.pow(1.3, level - 1));
}

export function addXp(state, amount) {
  let { xp, level, xpToNext } = state;
  xp += amount;
  const levelUps = [];
  while (xp >= xpToNext) {
    xp -= xpToNext;
    level += 1;
    xpToNext = xpForLevel(level);
    levelUps.push(level);
  }
  return { xp, level, xpToNext, levelUps };
}

export function canAfford(state, price) {
  return state.gold >= price;
}

export function getBaitCount(state, baitId) {
  return state.baitInventory[baitId] || 0;
}

export function useBait(state, baitId) {
  const count = getBaitCount(state, baitId);
  if (count <= 0) return state.baitInventory;
  return { ...state.baitInventory, [baitId]: count - 1 };
}

export function addBait(state, baitId, amount) {
  const count = getBaitCount(state, baitId);
  return { ...state.baitInventory, [baitId]: count + amount };
}

export function saveGame(state) {
  try {
    const saveData = { ...state, phase: GAME_PHASES.MENU, showModal: null, showNotification: null, notificationQueue: [] };
    localStorage.setItem('fishing_game_save', JSON.stringify(saveData));
  } catch {
    // storage full or unavailable
  }
}

export function loadGame() {
  try {
    const data = localStorage.getItem('fishing_game_save');
    if (data) {
      const parsed = JSON.parse(data);
      return { ...createInitialState(), ...parsed, phase: GAME_PHASES.MENU, frame: 0 };
    }
  } catch {
    // corrupt save
  }
  return null;
}

export function deleteSave() {
  localStorage.removeItem('fishing_game_save');
}
