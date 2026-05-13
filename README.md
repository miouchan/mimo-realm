# MiMo Realm 灵境

> **An AI-Powered Text Adventure RPG Game — Powered by Xiaomi MiMo V2.5 Pro**

[![MiMo V2.5 Pro](https://img.shields.io/badge/Powered%20by-MiMo%20V2.5%20Pro-d4a843?style=for-the-badge)](https://mimo.xiaomi.com)
[![React](https://img.shields.io/badge/React-18-61dafb?style=for-the-badge&logo=react)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?style=for-the-badge&logo=vite)](https://vite.dev)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

---

## Overview

**MiMo Realm** (灵境) is an open-source AI-powered text adventure RPG game where every choice shapes your destiny. Using **Xiaomi MiMo V2.5 Pro** as the game master, the AI dynamically generates rich, atmospheric narratives, reactive NPCs, branching quests, and stat-based combat encounters — all in real-time.

Unlike traditional text adventures with pre-written scripts, MiMo Realm creates a **truly infinite, living world** where no two playthroughs are the same. The AI understands your character's race, class, stats, inventory, and quest history, weaving them naturally into an evolving story.

Built for the [Xiaomi MiMo Orbit 百万亿 Token Creator Incentive Program](https://100t.xiaomimimo.com/).

### Why "灵境" (Líng Jìng)?

"灵境" means "Spiritual Realm" — a mystical dimension where imagination becomes reality. Just as MiMo V2.5 Pro breathes life into text, MiMo Realm transforms words into a living, breathing fantasy world.

---

## Features

### Character Creation System
- **4 Races**: Human 🧑, Elf 🧝, Dwarf ⛏️, Halfling 🍀 — each with unique stat bonuses
- **4 Classes**: Warrior ⚔️, Mage 🔮, Rogue 🗡️, Healer ✨ — each with primary stats and starting equipment
- **Stat System**: Strength, Dexterity, Intelligence, Charisma — calculated with race/class bonuses
- **Live Preview**: See your stats update in real-time as you make choices

### AI-Driven Storytelling
- **Dynamic Narratives**: MiMo V2.5 Pro generates rich, atmospheric prose with sensory details
- **Branching Choices**: 3-4 unique choices after each narrative beat
- **Custom Actions**: Type your own actions — the AI adapts to anything
- **Streaming Text**: Watch the story unfold word by word with real-time streaming
- **Context Memory**: The AI remembers your entire adventure history

### RPG Game Mechanics
- **HP/MP System**: Health and Mana bars with visual feedback
- **XP & Leveling**: Gain experience and level up with stat increases
- **Gold Economy**: Earn and spend gold throughout the adventure
- **Inventory System**: Collect items, potions, and equipment
- **Quick-Use Items**: Use consumables directly from the sidebar
- **Quest Tracking**: Active quests displayed in the character sheet
- **Achievements**: Earn achievements for notable deeds
- **Game Over**: Death screen with adventure summary stats

### Visual Design
- **Dark Fantasy Aesthetic**: Deep purple/gold color scheme inspired by classic RPGs
- **Particle Effects**: Floating magical particles in the background
- **Animated UI**: Smooth Framer Motion transitions throughout
- **Medieval Typography**: Cinzel font for headings, creating an authentic fantasy feel
- **Glassmorphism Cards**: Parchment-styled containers with subtle glow effects
- **Responsive Design**: Full mobile support with collapsible sidebar
- **Streaming Cursor**: Blinking cursor while the AI generates text

---

## Quick Start

### Prerequisites
- Node.js 18+

### Installation

```bash
# Clone the repository
git clone https://github.com/miouchan/mimo-realm.git
cd mimo-realm

# Install dependencies
npm install

# Start development server
npm run dev
```

### Configuration

1. Open the app and click **"Configure API Key"** on the landing page
2. Enter your MiMo API key (get one from [platform.xiaomimimo.com](https://platform.xiaomimimo.com))
3. Click **"Begin Adventure"** and create your hero!

> **Free tokens**: Apply at [100t.xiaomimimo.com](https://100t.xiaomimimo.com/)

---

## How It Works

```
┌──────────────┐     ┌──────────────────┐     ┌─────────────────┐
│  Player      │────▶│  Game Engine     │────▶│  MiMo V2.5 Pro  │
│  Choices     │     │  (State Manager) │     │  (AI Game Master)│
└──────────────┘     └──────────────────┘     └─────────────────┘
                              │                        │
                              ▼                        ▼
                     ┌──────────────────┐     ┌─────────────────┐
                     │  Character State │     │  JSON Response   │
                     │  HP/MP/XP/Items  │◀────│  Narration +     │
                     │  Quests/Location │     │  Choices + Effects│
                     └──────────────────┘     └─────────────────┘
```

1. **Player** makes a choice (predefined or custom)
2. **Game Engine** builds a prompt with full character state + history
3. **MiMo V2.5 Pro** generates a structured JSON response with narration, choices, and game effects
4. **Game Engine** parses the response, applies effects (HP/XP/Gold changes, items, quests)
5. **UI** renders the narration with streaming and presents new choices

The AI prompt includes the full character sheet, ensuring the story naturally references your race, class, abilities, and equipment.

---

## Tech Stack

| Technology | Purpose |
|---|---|
| **React 18** | UI framework with hooks-based state management |
| **Vite 8** | Lightning-fast build tool |
| **Tailwind CSS 4** | Utility-first styling with custom theme |
| **Framer Motion** | Smooth animations and transitions |
| **React Markdown** | Render AI-generated markdown narratives |
| **Lucide React** | Beautiful icon library |
| **MiMo V2.5 Pro API** | AI game master (OpenAI-compatible) |

---

## Project Structure

```
mimo-realm/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── CharacterSheet.jsx   # Full character sheet with stats/inventory
│   │   └── ParticleBackground.jsx # Canvas-based magical particles
│   ├── pages/
│   │   ├── LandingPage.jsx      # Game title screen with API config
│   │   ├── CharacterCreation.jsx # 3-step character creation wizard
│   │   ├── GamePage.jsx         # Main game: story log, choices, sidebar
│   │   └── GameOverPage.jsx     # Death screen with adventure summary
│   ├── utils/
│   │   ├── api.js               # MiMo API client with streaming
│   │   └── gameEngine.js        # Game logic: races, classes, stats, effects
│   ├── App.jsx                  # Screen state machine
│   ├── main.jsx                 # Entry point
│   └── index.css                # Global styles, theme, animations
├── index.html
├── package.json
└── vite.config.js
```

---

## MiMo API Integration

MiMo Realm uses the **MiMo V2.5 Pro** model (310B parameters, 1M context) via the OpenAI-compatible API:

```javascript
// The AI generates structured game responses
const response = await fetch('https://api.xiaomimimo.com/v1/chat/completions', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    model: 'MiMo-V2.5-Pro',
    messages: gameMessages,
    stream: true,
    temperature: 0.85,
  }),
});

// Response format:
{
  "narration": "The tavern door creaks open...",
  "choices": ["Draw your sword", "Greet the stranger", "Slip into the shadows"],
  "effects": { "xp_gain": 10, "gold_change": 5, "new_quest": "Find the lost amulet" }
}
```

---

## Security

- API keys stored **locally** in browser localStorage only
- No server-side component — all API calls go directly to MiMo
- No data collection or tracking
- Fully open source

---

## MiMo Orbit 100T Program

This project is built for the **Xiaomi MiMo Orbit 百万亿 Token Creator Incentive Program**.

- **Program**: [100t.xiaomimimo.com](https://100t.xiaomimimo.com/)
- **MiMo Platform**: [platform.xiaomimimo.com](https://platform.xiaomimimo.com/)
- **MiMo Homepage**: [mimo.xiaomi.com](https://mimo.xiaomi.com/)

---

## License

MIT License — see [LICENSE](LICENSE) for details.

---

<p align="center">
  <b>MiMo Realm 灵境</b> — Where AI Breathes Life Into Fantasy<br/>
  <sub>Built with ❤️ for the Xiaomi MiMo Orbit 100T Program</sub>
</p>
