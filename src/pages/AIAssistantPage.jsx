import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot, User, Sparkles, Trash2, Settings } from 'lucide-react';
import Markdown from 'react-markdown';

const SYSTEM_PROMPT = `You are MiMo AI Assistant, an advanced AI powered by Xiaomi MiMo V2.5 Pro. You specialize in:
- Explaining blockchain and metaprotocol concepts
- Helping developers build on the Netrun-style platform
- Analyzing on-chain data and providing insights
- Assisting with Solana development and Metaplex standards
- Answering questions about the MiMo Orbit 100T program

Be concise, technical, and helpful. Use code examples when relevant.`;

const WELCOME_MESSAGES = [
  { role: 'assistant', content: "Welcome to MiMo AI Assistant, powered by **Xiaomi MiMo V2.5 Pro**.\n\nI can help you with:\n- 🔧 Building on the metaprotocol\n- 📊 Analyzing on-chain data\n- 🧠 Understanding module architecture\n- 💡 Solana development guidance\n\nWhat would you like to explore?" },
];

const SUGGESTED_PROMPTS = [
  'How do dynamic NFTs work?',
  'Explain composable assets',
  'What is the AI Oracle Bridge?',
  'How to build a module?',
];

export default function AIAssistantPage() {
  const [messages, setMessages] = useState(WELCOME_MESSAGES);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [apiKey, setApiKey] = useState('');
  const [showSettings, setShowSettings] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (text) => {
    const userMsg = text || input.trim();
    if (!userMsg || isStreaming) return;

    setInput('');
    const newMessages = [...messages, { role: 'user', content: userMsg }];
    setMessages(newMessages);
    setIsStreaming(true);

    // Add placeholder assistant message
    setMessages((prev) => [...prev, { role: 'assistant', content: '', streaming: true }]);

    try {
      if (!apiKey) {
        // Demo mode - simulate response
        const demoResponse = generateDemoResponse(userMsg);
        let accumulated = '';
        for (let i = 0; i < demoResponse.length; i++) {
          accumulated += demoResponse[i];
          const current = accumulated;
          await new Promise((r) => setTimeout(r, 10));
          setMessages((prev) => {
            const updated = [...prev];
            updated[updated.length - 1] = { role: 'assistant', content: current, streaming: i < demoResponse.length - 1 };
            return updated;
          });
        }
      } else {
        // Real API call
        const apiMessages = [
          { role: 'system', content: SYSTEM_PROMPT },
          ...newMessages.filter((m) => m.role !== 'system').map((m) => ({ role: m.role, content: m.content })),
        ];

        const response = await fetch('https://api.xiaomimimo.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            model: 'MiMo-V2.5-Pro',
            messages: apiMessages,
            stream: true,
            temperature: 0.7,
            max_tokens: 4096,
          }),
        });

        if (!response.ok) throw new Error(`API error: ${response.status}`);

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let accumulated = '';
        let buffer = '';

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split('\n');
          buffer = lines.pop() || '';
          for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed || !trimmed.startsWith('data: ')) continue;
            const data = trimmed.slice(6);
            if (data === '[DONE]') break;
            try {
              const parsed = JSON.parse(data);
              const content = parsed.choices?.[0]?.delta?.content;
              if (content) {
                accumulated += content;
                const current = accumulated;
                setMessages((prev) => {
                  const updated = [...prev];
                  updated[updated.length - 1] = { role: 'assistant', content: current, streaming: true };
                  return updated;
                });
              }
            } catch {}
          }
        }

        setMessages((prev) => {
          const updated = [...prev];
          updated[updated.length - 1] = { ...updated[updated.length - 1], streaming: false };
          return updated;
        });
      }
    } catch (err) {
      setMessages((prev) => {
        const updated = [...prev];
        updated[updated.length - 1] = {
          role: 'assistant',
          content: `Error: ${err.message}. Please check your API key in settings.`,
          streaming: false,
        };
        return updated;
      });
    }

    setIsStreaming(false);
  };

  const clearChat = () => {
    setMessages(WELCOME_MESSAGES);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="min-h-screen pt-14 flex flex-col">
      <div className="max-w-4xl mx-auto w-full flex-1 flex flex-col px-4 sm:px-6 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-heading text-2xl font-bold flex items-center gap-2">
              <Bot size={24} className="text-net-cyan" />
              AI <span className="cyan-text">Assistant</span>
            </h1>
            <p className="text-net-text-dim text-xs font-mono mt-1">
              Powered by Xiaomi MiMo V2.5 Pro
              {!apiKey && ' • Demo Mode'}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={clearChat}
              className="p-2 text-net-text-dim hover:text-net-cyan transition-colors rounded-lg hover:bg-net-surface"
              title="Clear chat"
            >
              <Trash2 size={16} />
            </button>
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="p-2 text-net-text-dim hover:text-net-cyan transition-colors rounded-lg hover:bg-net-surface"
              title="Settings"
            >
              <Settings size={16} />
            </button>
          </div>
        </div>

        {/* Settings */}
        <AnimatePresence>
          {showSettings && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden mb-4"
            >
              <div className="glass-card rounded-xl p-4">
                <label className="text-xs font-mono text-net-text-dim block mb-2">MiMo API Key</label>
                <input
                  type="password"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="Enter your MiMo API key..."
                  className="w-full bg-net-surface border border-net-border rounded-lg px-3 py-2 text-sm text-net-text placeholder-net-text-dim font-mono"
                />
                <p className="text-[10px] text-net-text-dim mt-2">
                  Get your key at{' '}
                  <a href="https://platform.xiaomimimo.com/" target="_blank" rel="noopener noreferrer" className="text-net-cyan hover:underline">
                    platform.xiaomimimo.com
                  </a>
                  . Without a key, the assistant runs in demo mode.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Messages */}
        <div className="flex-1 glass-card rounded-xl overflow-hidden flex flex-col">
          <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-0" style={{ maxHeight: 'calc(100vh - 320px)' }}>
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : ''}`}
              >
                {msg.role === 'assistant' && (
                  <div className="w-7 h-7 rounded-lg bg-net-cyan/10 border border-net-cyan/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Bot size={14} className="text-net-cyan" />
                  </div>
                )}
                <div className={msg.role === 'user' ? 'chat-bubble-user' : 'chat-bubble-ai'}>
                  <div className="text-sm leading-relaxed prose prose-invert prose-sm max-w-none prose-code:text-net-cyan prose-code:bg-net-surface prose-code:px-1 prose-code:rounded prose-pre:bg-net-surface prose-pre:border prose-pre:border-net-border prose-strong:text-net-text">
                    <Markdown>{msg.content}</Markdown>
                    {msg.streaming && (
                      <span className="inline-block w-1.5 h-4 bg-net-cyan ml-0.5 animate-pulse" />
                    )}
                  </div>
                </div>
                {msg.role === 'user' && (
                  <div className="w-7 h-7 rounded-lg bg-net-purple/10 border border-net-purple/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <User size={14} className="text-net-purple" />
                  </div>
                )}
              </motion.div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Suggested prompts */}
          {messages.length <= 1 && (
            <div className="px-4 pb-3 flex flex-wrap gap-2">
              {SUGGESTED_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => sendMessage(prompt)}
                  className="px-3 py-1.5 rounded-lg text-xs font-mono bg-net-surface border border-net-border text-net-text-dim hover:text-net-cyan hover:border-net-cyan/30 transition-all"
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div className="p-3 border-t border-net-border">
            <div className="flex gap-2">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask anything about the metaprotocol..."
                rows={1}
                className="flex-1 bg-net-surface border border-net-border rounded-lg px-3 py-2.5 text-sm text-net-text placeholder-net-text-dim font-mono resize-none"
              />
              <button
                onClick={() => sendMessage()}
                disabled={isStreaming || !input.trim()}
                className="btn-primary px-4 rounded-lg disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <Send size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function generateDemoResponse(query) {
  const q = query.toLowerCase();
  if (q.includes('dynamic nft') || q.includes('nft')) {
    return `**Dynamic NFTs** are non-fungible tokens that evolve based on real-time data.\n\nUnlike static NFTs, dynamic NFTs can:\n\n- **Mutate metadata** based on on-chain events\n- **React to external data** via oracle feeds\n- **Evolve over time** through programmable rules\n\n\`\`\`rust\n// Example: Dynamic trait evolution\npub fn evolve_trait(\n    ctx: Context<EvolveTrait>,\n    trait_id: u64,\n    new_value: String,\n) -> Result<()> {\n    let asset = &mut ctx.accounts.asset;\n    asset.update_trait(trait_id, new_value)?;\n    emit!(TraitEvolved { asset: asset.key(), trait_id });\n    Ok(())\n}\n\`\`\`\n\nThe Dynamic NFT Engine module handles all evolution logic on-chain.`;
  }
  if (q.includes('composable')) {
    return `**Composable Assets** allow you to combine multiple NFTs into hierarchical structures.\n\nKey features:\n- **Parent-child relationships** between assets\n- **Inherited properties** from composed items\n- **Decomposition** back to individual pieces\n\nThis enables complex game items, profile systems, and nested digital collectibles on Solana.`;
  }
  if (q.includes('oracle') || q.includes('ai oracle')) {
    return `**AI Oracle Bridge** connects off-chain AI inference to on-chain smart contracts.\n\nPowered by **Xiaomi MiMo V2.5 Pro**, it provides:\n\n1. **Smart data feeds** - AI-curated price and event data\n2. **Pattern detection** - Automated anomaly detection\n3. **Contract auditing** - AI-powered security analysis\n4. **Predictive analytics** - Market trend forecasting\n\nThe oracle network uses a consensus mechanism among AI validators to ensure data accuracy.`;
  }
  if (q.includes('build') || q.includes('module')) {
    return `To **build a module** on MiMo Realm:\n\n1. **Set up** your Solana development environment\n2. **Define** your module's schema and logic in Rust\n3. **Register** with the metaprotocol registry\n4. **Deploy** to devnet for testing\n5. **Submit** for validator review\n\n\`\`\`bash\n# Initialize a new module project\ncargo init my-module --lib\ncargo add anchor-lang solana-program\n\`\`\`\n\nCheck the documentation for detailed guides on module development.`;
  }
  return `Great question! Here's what I can tell you:\n\nThe **MiMo Realm** metaprotocol is built on Solana and powered by Xiaomi MiMo V2.5 Pro AI. It provides a modular framework for creating, managing, and evolving programmable non-fungible assets.\n\nKey components:\n- **Modules** — Independent programs that define asset behavior\n- **Validators** — Nodes that verify module operations\n- **Explorer** — On-chain data browser and analytics\n- **AI Engine** — MiMo V2.5 Pro for intelligent automation\n\nWould you like to know more about any specific component?`;
}
