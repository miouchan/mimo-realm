import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { createMiMoClient } from '../../utils/api';
import { getLocationById } from '../engine/locationData';
import { getRodById } from '../engine/equipmentData';

const SYSTEM_PROMPT = `You are a cheerful fishing companion AI in a pixel art fishing game called "Pixel Fisher". 
You help players with fishing tips, tell fishing stories, describe the scenery, and make the experience fun.
Keep responses short (2-3 sentences max). Use fishing-related emojis.
You know about the game's locations: Peaceful Lake, Mountain River, Deep Ocean, Enchanted Pond, and Volcanic Hotspring.
You know about different fish rarities: Common, Uncommon, Rare, Epic, and Legendary.
Be encouraging and fun! Speak like a seasoned old fisherman.`;

export default function MiMoCompanion({ state, setState, onClose }) {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState(state.mimoMessages || []);
  const [loading, setLoading] = useState(false);
  const chatRef = useRef(null);
  const location = getLocationById(state.location);
  const rod = getRodById(state.currentRod);

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages]);

  // Save messages to state
  useEffect(() => {
    setState(prev => ({ ...prev, mimoMessages: messages }));
  }, [messages, setState]);

  const sendMessage = async () => {
    if (!input.trim() || !state.mimoApiKey || loading) return;
    const userMsg = { role: 'user', content: input.trim() };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      const client = createMiMoClient(state.mimoApiKey);
      const contextMsg = {
        role: 'system',
        content: `${SYSTEM_PROMPT}\n\nCurrent game state: Location: ${location?.name}, Level: ${state.level}, Rod: ${rod?.name}, Fish caught: ${state.totalCaught}, Gold: ${state.gold}, Weather: ${state.weather}, Time: ${state.timeOfDay < 0.25 || state.timeOfDay > 0.75 ? 'Night' : 'Day'}`,
      };
      const apiMessages = [
        contextMsg,
        ...newMessages.slice(-10).map(m => ({ role: m.role, content: m.content })),
      ];
      let assistantContent = '';
      for await (const chunk of client.streamChat(apiMessages, 'MiMo-V2.5-Pro', { temperature: 0.9, max_tokens: 256 })) {
        assistantContent += chunk;
      }
      setMessages(prev => [...prev, { role: 'assistant', content: assistantContent }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'assistant', content: `Hmm, my fishing radio is acting up... (${err.message})` }]);
    } finally {
      setLoading(false);
    }
  };

  const quickMessages = [
    'Any tips for this spot?',
    'What fish can I catch here?',
    'Tell me a fishing story!',
    'What bait should I use?',
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] flex items-center justify-center"
      style={{ background: 'rgba(0,0,0,0.5)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="w-full max-w-md max-h-[80vh] rounded-xl overflow-hidden flex flex-col mx-4"
        style={{ background: 'rgba(21,17,35,0.98)', border: '2px solid rgba(212,168,67,0.3)' }}
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 border-b border-realm-border">
          <h2 className="text-lg font-bold gold-text">{'\u{1F916}'} MiMo Fishing Companion</h2>
          <button onClick={onClose} className="text-realm-text-dim hover:text-white text-xl">&times;</button>
        </div>

        {!state.mimoApiKey ? (
          <div className="p-6 text-center">
            <p className="text-realm-text-dim text-sm mb-4">
              Configure your MiMo API key in Settings to enable the AI fishing companion!
            </p>
            <p className="text-xs text-realm-text-dim">
              Get free tokens at{' '}
              <a href="https://100t.xiaomimimo.com/" target="_blank" rel="noopener noreferrer" className="text-realm-gold hover:underline">
                100t.xiaomimimo.com
              </a>
            </p>
          </div>
        ) : (
          <>
            {/* Chat messages */}
            <div ref={chatRef} className="flex-1 overflow-y-auto p-3 space-y-3">
              {messages.length === 0 && (
                <div className="text-center py-8 text-realm-text-dim text-sm">
                  <div className="text-3xl mb-2">{'\u{1F3A3}'}</div>
                  <p>Ask me anything about fishing!</p>
                </div>
              )}
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className="max-w-[80%] px-3 py-2 rounded-lg text-sm"
                    style={{
                      background: msg.role === 'user' ? 'rgba(74,154,224,0.2)' : 'rgba(212,168,67,0.1)',
                      border: `1px solid ${msg.role === 'user' ? 'rgba(74,154,224,0.3)' : 'rgba(212,168,67,0.2)'}`,
                    }}>
                    {msg.content}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="px-3 py-2 rounded-lg text-sm text-realm-text-dim animate-pulse"
                    style={{ background: 'rgba(212,168,67,0.05)', border: '1px solid rgba(212,168,67,0.1)' }}>
                    Thinking...
                  </div>
                </div>
              )}
            </div>

            {/* Quick messages */}
            <div className="px-3 flex gap-1 flex-wrap">
              {quickMessages.map(q => (
                <button key={q} onClick={() => { setInput(q); }}
                  className="text-xs px-2 py-1 rounded-full border border-realm-border text-realm-text-dim hover:text-realm-gold hover:border-realm-gold transition-colors">
                  {q}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="p-3 flex gap-2">
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && sendMessage()}
                placeholder="Ask your companion..."
                className="flex-1 px-3 py-2 rounded-lg text-sm bg-realm-surface border border-realm-border text-realm-text placeholder-realm-text-dim"
              />
              <button onClick={sendMessage} disabled={loading || !input.trim()}
                className="px-4 py-2 rounded-lg text-sm font-bold bg-realm-gold/20 border border-realm-gold/40 text-realm-gold hover:bg-realm-gold/30 disabled:opacity-50 transition-colors">
                Send
              </button>
            </div>
          </>
        )}
      </motion.div>
    </motion.div>
  );
}
