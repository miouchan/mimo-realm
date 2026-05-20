import { useState, useCallback, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import FishingCanvas from './components/FishingCanvas';
import FishingHUD from './components/FishingHUD';
import FishingShop from './components/FishingShop';
import FishingInventory from './components/FishingInventory';
import FishingEncyclopedia from './components/FishingEncyclopedia';
import FishingAchievements from './components/FishingAchievements';
import FishingMap from './components/FishingMap';
import FishingCatchModal from './components/FishingCatchModal';
import FishingMenu from './components/FishingMenu';
import MiMoCompanion from './components/MiMoCompanion';
import FishingSettings from './components/FishingSettings';
import ReelMiniGame from './components/ReelMiniGame';
import {
  createInitialState, GAME_PHASES, saveGame, loadGame, deleteSave,
  addXp, getBaitCount, WEATHER_TYPES,
} from './engine/gameState';
import { getAvailableFish, rollForFish, generateFishInstance } from './engine/fishData';
import { getRodById, getBaitById } from './engine/equipmentData';
import { checkAchievements } from './engine/achievementData';
import { getLocationById } from './engine/locationData';

export default function FishingApp({ onBack }) {
  const [state, setState] = useState(() => loadGame() || createInitialState());
  const waitTimerRef = useRef(null);

  // Auto-save every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => saveGame(state), 30000);
    return () => clearInterval(interval);
  }, [state]);

  // Time progression
  useEffect(() => {
    if (state.phase === GAME_PHASES.MENU) return;
    const interval = setInterval(() => {
      setState(prev => {
        let newTime = prev.timeOfDay + 0.0005;
        let newDay = prev.dayCount;
        let newWeather = prev.weather;
        if (newTime >= 1) {
          newTime = 0;
          newDay += 1;
          // Random weather change each day
          newWeather = WEATHER_TYPES[Math.floor(Math.random() * WEATHER_TYPES.length)];
        }
        return { ...prev, timeOfDay: newTime, dayCount: newDay, weather: newWeather };
      });
    }, 200);
    return () => clearInterval(interval);
  }, [state.phase]);

  const notify = useCallback((message, type = 'info') => {
    setState(prev => ({
      ...prev,
      notificationQueue: [...prev.notificationQueue, { message, type, id: Date.now() }],
    }));
  }, []);

  // Process notification queue
  useEffect(() => {
    if (state.showNotification || state.notificationQueue.length === 0) return;
    const [next, ...rest] = state.notificationQueue;
    const timer = setTimeout(() => {
      setState(prev => ({ ...prev, showNotification: next, notificationQueue: rest }));
    }, 0);
    const hideTimer = setTimeout(() => {
      setState(prev => ({ ...prev, showNotification: null }));
    }, 2500);
    return () => { clearTimeout(timer); clearTimeout(hideTimer); };
  }, [state.showNotification, state.notificationQueue]);

  const startFishing = useCallback(() => {
    setState(prev => ({ ...prev, phase: GAME_PHASES.FISHING }));
  }, []);

  const startCast = useCallback(() => {
    const baitCount = getBaitCount(state, state.currentBait);
    if (baitCount <= 0) {
      notify('No bait left! Buy more at the shop.', 'warning');
      return;
    }
    setState(prev => ({
      ...prev,
      phase: GAME_PHASES.CASTING,
      castPower: 0,
      castDirection: 1,
    }));
  }, [state, notify]);

  const releaseCast = useCallback(() => {
    setState(prev => {
      const rod = getRodById(prev.currentRod);
      const power = prev.castPower / 100;
      const maxDist = 300 * (rod?.castPower || 1);
      const dist = 100 + power * maxDist;
      const count = getBaitCount(prev, prev.currentBait);
      const newBaitInv = count > 0 ? { ...prev.baitInventory, [prev.currentBait]: count - 1 } : prev.baitInventory;
      return {
        ...prev,
        phase: GAME_PHASES.WAITING,
        bobberX: dist,
        bobberY: 0,
        waitTimer: 0,
        baitInventory: newBaitInv,
      };
    });
    // Start wait timer for fish bite
    const waitTime = 2000 + Math.random() * 5000;
    const rod = getRodById(state.currentRod);
    const accessoryBonus = 1;
    const adjustedWait = waitTime / (rod?.castPower || 1) / accessoryBonus;

    waitTimerRef.current = setTimeout(() => {
      // Determine what fish bites
      const available = getAvailableFish(state.location, state.timeOfDay, state.weather, state.currentBait);
      const fish = rollForFish(available, state.currentBait, getRodById(state.currentRod)?.quality || 1);
      if (fish) {
        const instance = generateFishInstance(fish);
        setState(prev => ({
          ...prev,
          phase: GAME_PHASES.BITE,
          biteFish: instance,
        }));
        // Auto-escape if player doesn't react in 3 seconds
        setTimeout(() => {
          setState(prev => {
            if (prev.phase === GAME_PHASES.BITE) {
              return { ...prev, phase: GAME_PHASES.LOST, biteFish: prev.biteFish };
            }
            return prev;
          });
        }, 3000);
      } else {
        notify('Nothing is biting here...', 'info');
        setState(prev => ({ ...prev, phase: GAME_PHASES.FISHING }));
      }
    }, adjustedWait);
  }, [state, notify]);

  const hookFish = useCallback(() => {
    setState(prev => ({
      ...prev,
      phase: GAME_PHASES.REELING,
      reelTension: 50,
      reelProgress: 0,
    }));
  }, []);

  const onReelComplete = useCallback((success, accuracy) => {
    setState(prev => {
      if (!prev.biteFish) return { ...prev, phase: GAME_PHASES.FISHING };
      if (success) {
        const fish = prev.biteFish;
        const xpGain = 10 + fish.rarity.stars * 15;
        const { xp, level, xpToNext, levelUps } = addXp(prev, xpGain);
        const isNight = prev.timeOfDay < 0.25 || prev.timeOfDay > 0.75;
        const newEncyclopedia = { ...prev.encyclopedia };
        const isNewSpecies = !newEncyclopedia[fish.id];
        if (!newEncyclopedia[fish.id]) {
          newEncyclopedia[fish.id] = { count: 0, bestSize: 0, bestWeight: 0, firstCaught: Date.now() };
        }
        newEncyclopedia[fish.id].count += 1;
        newEncyclopedia[fish.id].bestSize = Math.max(newEncyclopedia[fish.id].bestSize, fish.instanceSize);
        newEncyclopedia[fish.id].bestWeight = Math.max(newEncyclopedia[fish.id].bestWeight, fish.instanceWeight);

        const newStreak = prev.currentStreak + 1;
        const stats = {
          ...prev,
          totalCaught: prev.totalCaught + 1,
          rarityCaught: {
            ...prev.rarityCaught,
            [fish.rarity.id]: (prev.rarityCaught[fish.rarity.id] || 0) + 1,
          },
          nightCatches: prev.nightCatches + (isNight ? 1 : 0),
          stormCatches: prev.stormCatches + (prev.weather === 'stormy' ? 1 : 0),
          biggestFishSize: Math.max(prev.biggestFishSize, fish.instanceSize),
          heaviestFishWeight: Math.max(prev.heaviestFishWeight, fish.instanceWeight),
          speciesDiscovered: Object.keys(newEncyclopedia).length,
          perfectReels: prev.perfectReels + (accuracy >= 95 ? 1 : 0),
          bestStreak: Math.max(prev.bestStreak, newStreak),
          currentStreak: newStreak,
          level,
        };
        const newAchievements = checkAchievements(stats, prev.unlockedAchievements);

        return {
          ...prev,
          phase: GAME_PHASES.CAUGHT,
          xp, level, xpToNext,
          totalCaught: prev.totalCaught + 1,
          rarityCaught: stats.rarityCaught,
          nightCatches: stats.nightCatches,
          stormCatches: stats.stormCatches,
          biggestFishSize: stats.biggestFishSize,
          heaviestFishWeight: stats.heaviestFishWeight,
          speciesDiscovered: stats.speciesDiscovered,
          perfectReels: stats.perfectReels,
          bestStreak: stats.bestStreak,
          currentStreak: newStreak,
          encyclopedia: newEncyclopedia,
          caughtFish: [...prev.caughtFish, fish],
          unlockedAchievements: [
            ...prev.unlockedAchievements,
            ...newAchievements.map(a => a.id),
          ],
          notificationQueue: [
            ...prev.notificationQueue,
            ...levelUps.map(l => ({ message: `Level Up! Level ${l}!`, type: 'levelup', id: Date.now() + l })),
            ...newAchievements.map(a => ({ message: `Achievement: ${a.name}!`, type: 'achievement', id: Date.now() + Math.random() })),
            ...(isNewSpecies ? [{ message: `New species discovered: ${fish.name}!`, type: 'discovery', id: Date.now() + 999 }] : []),
          ],
        };
      }
      return {
        ...prev,
        phase: GAME_PHASES.LOST,
        totalLost: prev.totalLost + 1,
        currentStreak: 0,
      };
    });
  }, []);

  const sellFish = useCallback((fishIndex) => {
    setState(prev => {
      const fish = prev.caughtFish[fishIndex];
      if (!fish) return prev;
      const price = fish.instancePrice;
      const newFish = prev.caughtFish.filter((_, i) => i !== fishIndex);
      return {
        ...prev,
        gold: prev.gold + price,
        totalGoldEarned: prev.totalGoldEarned + price,
        caughtFish: newFish,
      };
    });
  }, []);

  const sellAllFish = useCallback(() => {
    setState(prev => {
      const totalPrice = prev.caughtFish.reduce((sum, f) => sum + f.instancePrice, 0);
      return {
        ...prev,
        gold: prev.gold + totalPrice,
        totalGoldEarned: prev.totalGoldEarned + totalPrice,
        caughtFish: [],
      };
    });
  }, []);

  const keepFishing = useCallback(() => {
    setState(prev => ({ ...prev, phase: GAME_PHASES.FISHING, biteFish: null }));
  }, []);

  const buyItem = useCallback((type, itemId, price) => {
    setState(prev => {
      if (prev.gold < price) return prev;
      const updates = { gold: prev.gold - price };
      if (type === 'rod') {
        updates.ownedRods = [...prev.ownedRods, itemId];
        updates.currentRod = itemId;
      } else if (type === 'bait') {
        const baitDef = getBaitById(itemId);
        const amount = baitDef?.stock || 10;
        updates.baitInventory = { ...prev.baitInventory, [itemId]: (prev.baitInventory[itemId] || 0) + amount };
      } else if (type === 'accessory') {
        updates.ownedAccessories = [...prev.ownedAccessories, itemId];
        updates.currentAccessory = itemId;
      }
      return { ...prev, ...updates };
    });
    notify('Purchase successful!', 'success');
  }, [notify]);

  const changeLocation = useCallback((locId) => {
    setState(prev => {
      const newVisited = prev.visitedLocations.includes(locId)
        ? prev.visitedLocations
        : [...prev.visitedLocations, locId];
      return {
        ...prev,
        location: locId,
        visitedLocations: newVisited,
        locationsVisited: newVisited.length,
        phase: GAME_PHASES.FISHING,
        showModal: null,
      };
    });
  }, []);

  const setModal = useCallback((modal) => {
    setState(prev => ({ ...prev, showModal: prev.showModal === modal ? null : modal }));
  }, []);

  const setBait = useCallback((baitId) => {
    setState(prev => ({ ...prev, currentBait: baitId }));
  }, []);

  const setRod = useCallback((rodId) => {
    setState(prev => ({ ...prev, currentRod: rodId }));
  }, []);

  const setMiMoKey = useCallback((key) => {
    setState(prev => ({ ...prev, mimoApiKey: key, mimoEnabled: !!key }));
  }, []);

  const handleNewGame = useCallback(() => {
    deleteSave();
    setState(createInitialState());
  }, []);

  // Clean up timer on unmount
  useEffect(() => {
    return () => {
      if (waitTimerRef.current) clearTimeout(waitTimerRef.current);
    };
  }, []);

  // Cancel wait on phase change
  useEffect(() => {
    if (state.phase !== GAME_PHASES.WAITING && waitTimerRef.current) {
      clearTimeout(waitTimerRef.current);
      waitTimerRef.current = null;
    }
  }, [state.phase]);

  const location = getLocationById(state.location);

  return (
    <div className="relative w-full h-screen overflow-hidden select-none" style={{ imageRendering: 'pixelated' }}>
      {state.phase === GAME_PHASES.MENU ? (
        <FishingMenu
          state={state}
          onStart={startFishing}
          onNewGame={handleNewGame}
          onBack={onBack}
          onSettings={() => setModal('settings')}
        />
      ) : (
        <>
          {/* Main game canvas */}
          <FishingCanvas
            state={state}
            onCast={startCast}
            onReleaseCast={releaseCast}
            onHook={hookFish}
          />

          {/* HUD overlay */}
          <FishingHUD
            state={state}
            location={location}
            onShop={() => setModal('shop')}
            onInventory={() => setModal('inventory')}
            onEncyclopedia={() => setModal('encyclopedia')}
            onAchievements={() => setModal('achievements')}
            onMap={() => setModal('map')}
            onMenu={() => { saveGame(state); setState(prev => ({ ...prev, phase: GAME_PHASES.MENU })); }}
            onMiMo={() => setModal('mimo')}
            onCast={startCast}
            onBaitChange={setBait}
            onRodChange={setRod}
          />

          {/* Reel mini-game overlay */}
          {state.phase === GAME_PHASES.REELING && state.biteFish && (
            <ReelMiniGame
              fish={state.biteFish}
              rod={getRodById(state.currentRod)}
              onComplete={onReelComplete}
            />
          )}

          {/* Catch/Lost result */}
          <AnimatePresence>
            {(state.phase === GAME_PHASES.CAUGHT || state.phase === GAME_PHASES.LOST) && (
              <FishingCatchModal
                phase={state.phase}
                fish={state.biteFish}
                onKeepFishing={keepFishing}
                onSellFish={() => {
                  if (state.biteFish && state.phase === GAME_PHASES.CAUGHT) {
                    const idx = state.caughtFish.length - 1;
                    sellFish(idx);
                  }
                  keepFishing();
                }}
              />
            )}
          </AnimatePresence>
        </>
      )}

      {/* Modals */}
      <AnimatePresence>
        {state.showModal === 'shop' && (
          <FishingShop state={state} onBuy={buyItem} onClose={() => setModal(null)} />
        )}
        {state.showModal === 'inventory' && (
          <FishingInventory
            state={state}
            onSellFish={sellFish}
            onSellAll={sellAllFish}
            onClose={() => setModal(null)}
          />
        )}
        {state.showModal === 'encyclopedia' && (
          <FishingEncyclopedia state={state} onClose={() => setModal(null)} />
        )}
        {state.showModal === 'achievements' && (
          <FishingAchievements state={state} onClose={() => setModal(null)} />
        )}
        {state.showModal === 'map' && (
          <FishingMap state={state} onChangeLocation={changeLocation} onClose={() => setModal(null)} />
        )}
        {state.showModal === 'settings' && (
          <FishingSettings
            state={state}
            onSetMiMoKey={setMiMoKey}
            onClose={() => setModal(null)}
          />
        )}
        {state.showModal === 'mimo' && (
          <MiMoCompanion state={state} setState={setState} onClose={() => setModal(null)} />
        )}
      </AnimatePresence>

      {/* Notifications */}
      <AnimatePresence>
        {state.showNotification && (
          <motion.div
            initial={{ y: -60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -60, opacity: 0 }}
            className="fixed top-4 left-1/2 -translate-x-1/2 z-[100] px-6 py-3 rounded-lg font-bold text-sm shadow-lg"
            style={{
              background: state.showNotification.type === 'success' ? '#059669'
                : state.showNotification.type === 'warning' ? '#d97706'
                : state.showNotification.type === 'levelup' ? '#7c3aed'
                : state.showNotification.type === 'achievement' ? '#d4a843'
                : state.showNotification.type === 'discovery' ? '#2563eb'
                : '#1e1835',
              border: '2px solid rgba(255,255,255,0.2)',
              color: '#fff',
            }}
          >
            {state.showNotification.message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
