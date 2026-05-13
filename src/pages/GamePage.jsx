import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ScrollText, Send, Package, Trophy, Scroll, ChevronRight } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import CharacterSheet from '../components/CharacterSheet';
import { createMiMoClient } from '../utils/api';
import { buildGamePrompt, parseGameResponse, applyEffects, useItem } from '../utils/gameEngine';

export default function GamePage({ character, onUpdateCharacter, onGameOver }) {
  const [storyLog, setStoryLog] = useState([]);
  const [storyHistory, setStoryHistory] = useState([]);
  const [currentNarration, setCurrentNarration] = useState('');
  const [choices, setChoices] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [customAction, setCustomAction] = useState('');
  const [showSidebar, setShowSidebar] = useState(true);
  const [notification, setNotification] = useState(null);
  const [turnCount, setTurnCount] = useState(0);
  const storyEndRef = useRef(null);

  useEffect(() => {
    storyEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [storyLog, currentNarration]);

  useEffect(() => {
    startAdventure();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const showNotif = (msg, type = 'info') => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const processAction = async (action) => {
    if (isLoading) return;

    const apiKey = localStorage.getItem('mimo_api_key');
    if (!apiKey) {
      showNotif('Configure your MiMo API key in Settings first!', 'error');
      return;
    }

    setIsLoading(true);
    setIsStreaming(true);
    setChoices([]);
    setCurrentNarration('');

    if (action) {
      setStoryLog(prev => [...prev, { type: 'action', content: action }]);
      setStoryHistory(prev => [...prev, { role: 'player', content: action }]);
    }

    try {
      const client = createMiMoClient(apiKey);
      const messages = buildGamePrompt(character, storyHistory, action);
      let fullResponse = '';

      for await (const chunk of client.streamChat(messages, 'MiMo-V2.5-Pro', { temperature: 0.85 })) {
        fullResponse += chunk;

        const partial = parseGameResponse(fullResponse);
        setCurrentNarration(partial.narration);
      }

      setIsStreaming(false);
      const result = parseGameResponse(fullResponse);

      setStoryHistory(prev => [...prev, { role: 'assistant', content: fullResponse }]);
      setStoryLog(prev => [...prev, { type: 'narration', content: result.narration }]);
      setCurrentNarration('');
      setChoices(result.choices);

      if (result.effects) {
        const { character: updated, leveledUp } = applyEffects(character, result.effects);
        onUpdateCharacter(updated);

        const notifications = [];
        if (result.effects.xp_gain > 0) notifications.push(`+${result.effects.xp_gain} XP`);
        if (result.effects.gold_change > 0) notifications.push(`+${result.effects.gold_change} Gold`);
        if (result.effects.gold_change < 0) notifications.push(`${result.effects.gold_change} Gold`);
        if (result.effects.hp_change < 0) notifications.push(`${result.effects.hp_change} HP`);
        if (result.effects.hp_change > 0) notifications.push(`+${result.effects.hp_change} HP`);
        if (result.effects.new_item) notifications.push(`Got: ${result.effects.new_item}`);
        if (result.effects.new_quest) notifications.push(`Quest: ${result.effects.new_quest}`);
        if (result.effects.achievement) notifications.push(`Achievement: ${result.effects.achievement}`);
        if (leveledUp) notifications.push(`LEVEL UP! Now Lv.${updated.level}`);

        if (notifications.length > 0) {
          showNotif(notifications.join(' | '), leveledUp ? 'levelup' : 'reward');
        }

        if (updated.hp <= 0) {
          onGameOver(updated);
          return;
        }
      }

      setTurnCount(prev => prev + 1);
    } catch (error) {
      showNotif(`Error: ${error.message}`, 'error');
      setChoices(['Try again', 'Rest and recover', 'Explore surroundings']);
    } finally {
      setIsLoading(false);
      setIsStreaming(false);
    }
  };

  const startAdventure = () => processAction(null);

  const handleChoice = (choice) => processAction(choice);

  const handleCustomAction = () => {
    if (!customAction.trim()) return;
    processAction(customAction.trim());
    setCustomAction('');
  };

  const handleUseItem = (itemId) => {
    const { character: updated, message } = useItem(character, itemId);
    onUpdateCharacter(updated);
    showNotif(message, 'reward');
  };

  return (
    <div className="min-h-screen flex relative">
      <div className="fog-overlay" />

      {/* Notification */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-xl text-sm font-semibold ${
              notification.type === 'levelup' ? 'bg-realm-gold/90 text-realm-dark gold-glow' :
              notification.type === 'reward' ? 'bg-realm-emerald/80 text-white' :
              notification.type === 'error' ? 'bg-realm-crimson/80 text-white' :
              'parchment text-realm-text'
            }`}
          >
            {notification.type === 'levelup' && '⚔️ '}{notification.msg}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sidebar Toggle (Mobile) */}
      <button
        onClick={() => setShowSidebar(!showSidebar)}
        className="fixed top-4 left-4 z-40 lg:hidden parchment rounded-lg p-2"
      >
        <Package className="w-5 h-5 text-realm-gold" />
      </button>

      {/* Sidebar */}
      <AnimatePresence>
        {showSidebar && (
          <motion.aside
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            className="fixed lg:sticky top-0 left-0 h-screen w-72 z-30 overflow-y-auto p-4 bg-realm-dark/95 lg:bg-transparent"
          >
            <CharacterSheet character={character} />

            {/* Use Items */}
            {character.inventory.filter(i => i.type === 'consumable').length > 0 && (
              <div className="mt-4 parchment rounded-xl p-3">
                <h4 className="text-xs font-semibold text-realm-gold mb-2">Quick Use</h4>
                <div className="space-y-1">
                  {character.inventory.filter(i => i.type === 'consumable').map(item => (
                    <button
                      key={item.id}
                      onClick={() => handleUseItem(item.id)}
                      className="w-full text-left text-xs p-2 rounded-lg hover:bg-realm-gold/10 text-realm-text-dim hover:text-realm-text transition-all flex items-center justify-between"
                    >
                      <span>{item.emoji} {item.name}</span>
                      <span className="text-realm-gold">x{item.qty}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Game Stats */}
            <div className="mt-4 parchment rounded-xl p-3 text-xs text-realm-text-dim">
              <div className="flex justify-between mb-1">
                <span>Turn</span><span className="text-realm-text">{turnCount}</span>
              </div>
              <div className="flex justify-between">
                <span>Model</span><span className="text-realm-gold">MiMo V2.5 Pro</span>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Story Area */}
      <main className="flex-1 min-h-screen flex flex-col relative z-10 max-w-4xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <ScrollText className="w-5 h-5 text-realm-gold" />
          <h1 className="text-lg font-bold gold-text font-[Cinzel]">Adventure Log</h1>
          <span className="text-xs text-realm-text-dim ml-auto hidden sm:inline">
            📍 {character.location}
          </span>
        </div>

        {/* Mobile character bar */}
        <div className="lg:hidden mb-4">
          <CharacterSheet character={character} compact />
        </div>

        {/* Story Log */}
        <div className="flex-1 overflow-y-auto space-y-4 mb-4 scroll-smooth">
          {storyLog.map((entry, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {entry.type === 'action' ? (
                <div className="flex items-start gap-2 ml-4">
                  <ChevronRight className="w-4 h-4 text-realm-gold mt-1 flex-shrink-0" />
                  <p className="text-sm text-realm-gold italic">{entry.content}</p>
                </div>
              ) : (
                <div className="parchment rounded-xl p-4 story-text">
                  <ReactMarkdown>{entry.content}</ReactMarkdown>
                </div>
              )}
            </motion.div>
          ))}

          {/* Streaming narration */}
          {isStreaming && currentNarration && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="parchment rounded-xl p-4 story-text"
            >
              <ReactMarkdown>{currentNarration}</ReactMarkdown>
              <span className="typing-cursor" />
            </motion.div>
          )}

          {/* Loading */}
          {isLoading && !currentNarration && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="parchment rounded-xl p-4 text-center"
            >
              <div className="flex items-center justify-center gap-3 text-realm-text-dim text-sm">
                <Scroll className="w-4 h-4 animate-spin text-realm-gold" />
                <span>The realm unfolds...</span>
              </div>
            </motion.div>
          )}

          <div ref={storyEndRef} />
        </div>

        {/* Choices */}
        <AnimatePresence>
          {choices.length > 0 && !isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-2 mb-4"
            >
              <h4 className="text-xs font-semibold text-realm-gold flex items-center gap-1">
                <Trophy className="w-3 h-3" /> What do you do?
              </h4>
              {choices.map((choice, i) => (
                <motion.button
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => handleChoice(choice)}
                  className="choice-btn w-full text-left px-4 py-3 rounded-xl text-sm text-realm-text flex items-center gap-3"
                >
                  <span className="text-realm-gold font-bold text-xs w-6 h-6 rounded-full border border-realm-gold/30 flex items-center justify-center flex-shrink-0">
                    {i + 1}
                  </span>
                  {choice}
                </motion.button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Custom Action Input */}
        {choices.length > 0 && !isLoading && (
          <div className="parchment-glow rounded-xl p-3">
            <div className="flex items-center gap-3">
              <input
                value={customAction}
                onChange={e => setCustomAction(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleCustomAction()}
                placeholder="Or type your own action..."
                className="flex-1 bg-transparent text-realm-text placeholder-realm-text-dim px-2 py-2 text-sm"
              />
              <button
                onClick={handleCustomAction}
                disabled={!customAction.trim()}
                className="p-2 bg-realm-gold/20 text-realm-gold rounded-lg disabled:opacity-30 hover:bg-realm-gold/30 transition-all"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
