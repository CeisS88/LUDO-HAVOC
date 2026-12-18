# Ludo Havoc 🎲

A modern twist on classic Ludo featuring wild skills, a tilted 3D board, and cross-device online play across phones and laptops—no build step and no dedicated backend required.

## ✨ Features
- **2–4 Players:** Play against Bots, pass-and-play on a single screen, or play online across devices.
- **Wild Skills & 3D Animations:** Three tactical skills with per-match usage limits, plus 3D animations when sending enemy pieces back to base.
- **6 Interface Languages:** Switch between **ID**, **EN**, **JA**, **ZH**, **TH**, and **HI** via the 🌐 button.
- **Responsive Layout:** Tailored for phones (portrait & landscape), tablets, and laptops, complete with a home screen displaying the logo, player panel, and skill overview.
- **Smart Exit Confirmation:** Leaving a match against Bots requires a single confirmation. With more than one human player, every human player must approve (turn-by-turn on a single device, or on each player's own device online).

## 🎮 How to Play & Rules
Classic Ludo rules apply: roll a `6` to leave your base and earn an extra roll. Capturing an opponent's piece or reaching the finish also grants an extra roll, while `★` squares and starting squares are safe.

Skills are activated at the **start of your turn instead of rolling the dice**, ending your turn immediately afterward.

### Skills

| Skill | Effect | Limit |
| :--- | :--- | :---: |
| **Rocket** | Select any of your pieces on the track, then any enemy piece (not on a safe square). Your piece flies over and sends the target back to its base. | `2×` |
| **Limbo** | Banish an enemy piece to Limbo (displayed as a shadow on the board and a dot on the Limbo ring). It must travel `12` steps (1 full lap) before returning to its original spot. | `1×` |
| **Jail** | Chain an enemy piece inside its base; it requires rolling a `6` twice to break free. | `2×` |

## 🌐 Online Play
1. The host selects the player count and clicks **Create Room** to generate a **5-letter room code** and a shareable link button.
2. Friends join by opening the link or entering the room code under **Join**.
3. Empty seats are automatically filled by Bots, and the host starts the match. If a player disconnects mid-game, a Bot takes over their pieces.

## 🚀 Getting Started
Run locally with a static HTTP server:
```bash
python -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

For reliable cross-device online play, serve over HTTPS—for example via **GitHub Pages**:
1. Create a repository and upload all files with `index.html` in the root folder.
2. Go to **Settings** → **Pages** → **Deploy from a branch**, select `main` and `/ (root)`, then save.

## 🛠️ Tech Stack
- **HTML5 & CSS3:** Responsive markup, tilted 3D board layout, and animations.
- **Vanilla JavaScript (ES6+):** Game engine, rules, skills, animations, bot AI, and lobby state.
- **PeerJS (WebRTC P2P):** Cross-device peer-to-peer multiplayer over a free public broker with zero backend setup.

## 📁 Project Structure
```text
ludo-havoc/
│
├── index.html      # Page markup and UI screens
├── style.css       # Styling, tilted 3D board, and responsive layout
├── game.js         # Board, rules, skills, animations, and bot logic
├── net.js          # Room lobby and P2P online multiplayer
└── README.md       # Project documentation
```

## 📝 Good to Know
- **No Dedicated Server:** The host rolls the dice and runs bots while every connected device replays the exact same sequence of actions.
- **Network Compatibility:** Some campus or office Wi-Fi networks block WebRTC P2P connections and require a TURN server. Add `config: { iceServers: [...] }` inside `new Peer(...)`, or replace `net.js` with a WebSocket server.
- **Trust Model:** The host is trusted (there is no anti-cheat layer).
