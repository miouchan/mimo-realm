import { useState } from 'react';
import ParticleBackground from './components/ParticleBackground';
import LandingPage from './pages/LandingPage';
import CharacterCreation from './pages/CharacterCreation';
import GamePage from './pages/GamePage';
import GameOverPage from './pages/GameOverPage';
import FishingApp from './fishing/FishingApp';
import { createCharacter } from './utils/gameEngine';

const SCREENS = {
  LANDING: 'landing',
  CREATE: 'create',
  GAME: 'game',
  GAME_OVER: 'gameover',
  FISHING: 'fishing',
};

export default function App() {
  const [screen, setScreen] = useState(SCREENS.LANDING);
  const [character, setCharacter] = useState(null);

  const handleStartGame = () => setScreen(SCREENS.CREATE);

  const handleCharacterCreated = (name, race, charClass) => {
    const newChar = createCharacter(name, race, charClass);
    setCharacter(newChar);
    setScreen(SCREENS.GAME);
  };

  const handleUpdateCharacter = (updated) => setCharacter(updated);

  const handleGameOver = (finalChar) => {
    setCharacter(finalChar);
    setScreen(SCREENS.GAME_OVER);
  };

  const handleRestart = () => {
    setCharacter(null);
    setScreen(SCREENS.CREATE);
  };

  const handleHome = () => {
    setCharacter(null);
    setScreen(SCREENS.LANDING);
  };

  const handleFishing = () => setScreen(SCREENS.FISHING);

  return (
    <div className="relative min-h-screen">
      <ParticleBackground />
      <div className="relative z-10">
        {screen === SCREENS.LANDING && (
          <LandingPage onStartGame={handleStartGame} onFishing={handleFishing} />
        )}
        {screen === SCREENS.CREATE && (
          <CharacterCreation onComplete={handleCharacterCreated} />
        )}
        {screen === SCREENS.GAME && character && (
          <GamePage
            character={character}
            onUpdateCharacter={handleUpdateCharacter}
            onGameOver={handleGameOver}
          />
        )}
        {screen === SCREENS.GAME_OVER && character && (
          <GameOverPage
            character={character}
            onRestart={handleRestart}
            onHome={handleHome}
          />
        )}
        {screen === SCREENS.FISHING && (
          <FishingApp onBack={handleHome} />
        )}
      </div>
    </div>
  );
}
