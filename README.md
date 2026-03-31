# Blackjack CLI (Node.js)

A terminal-based blackjack game with user + bot opponents and step-by-step action control.

## 🎯 Features

- Player vs 2 bot opponents + dealer
- Step-by-step game flow:
  - Human can choose Hit/Stand
  - Bots evaluate and reveal decisions each action
  - Dealer draws stepwise until at least 17
- Perpetual mode:
  - Round auto-restarts after result
  - Exit with `Ctrl+C`
- ASCII board styling using `boxen` and `chalk`

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ (or modern version that supports ES Modules)

### Install

```bash
npm install
```

### Run

```bash
npm start
```

Controls:

- `h` then Enter: Hit
- `s` then Enter: Stand
- Enter while prompt says `Press Enter to continue...`: continue after each step
- `Ctrl+C`: quit game

## 🧩 Project Structure

- `src/index.js` - game loop and UI interaction
- `src/game.js` - deck, draw, scoring, bot/dealer logic
- `src/player.js` - player model + bot decision rules
- `src/ui.js` - console rendering utilities

## 🛠️ Customize

- Adjust bots in `src/game.js` or `src/player.js` `botDecision`
- Change dealer behavior in `playDealerTurn()`
- Tweak prompt messages in `src/index.js`

## 💡 Notes

- Current card deck shuffling is random by array sort; not cryptographically secure but ideal for casual play.
- This is a simple educational CLI game; gamification and unit tests could be added as next steps.

---

Made with ❤️ by Rishabh Malhotra
