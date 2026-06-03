# 🏎️ ASPHALT RUSH — Ultimate 3D Car Racing Game

A high-octane 3D car racing game built with modern web technologies, inspired by the Asphalt racing franchise.

## 🎮 Game Modes

### Endless Mode
- Drive as far as you can on an infinite procedural track
- Collect boosters (Nitro, Turbo, Mega) to go faster
- Score is based on distance traveled + boost bonuses
- How far can you go?

### Timed Challenge
- Reach **12km** in **2 minutes**
- Use boosters strategically to maximize speed
- Earn bonus points for finishing with time remaining
- Race against the clock!

## 🕹️ Controls

| Action | Keyboard | Gamepad |
|--------|----------|---------|
| Accelerate | W / ↑ | Right Trigger |
| Brake | S / ↓ | Left Trigger |
| Steer Left | A / ← | Left Stick Left |
| Steer Right | D / → | Left Stick Right |
| Drift/Handbrake | Space / Shift | A Button |
| Pause | Escape | Start |

**Mobile:** Touch zones for left/right/accelerate/brake/drift

## 🚗 Car Colors
Choose from 8 car colors: Inferno Red, Electric Blue, Neon Purple, Toxic Green, Sunset Orange, Phantom Black, Titanium White, Gold Rush

## ⚡ Booster Types
- **Nitro (Orange):** 1.8x speed for 3s
- **Turbo (Blue):** 2.2x speed for 2s  
- **Mega (Pink):** 2.8x speed for 1.5s

## 🏗️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| **React 18** | UI framework |
| **Three.js + React Three Fiber** | 3D rendering engine |
| **@react-three/drei** | 3D helpers and components |
| **Zustand** | State management |
| **Tailwind CSS** | UI styling |
| **Framer Motion** | Animations |
| **Vite** | Build tool |
| **Node.js + Express** | Backend server & leaderboard |

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 📁 Project Structure

```
Car racing game/
├── index.html              # Entry HTML with loading screen
├── package.json            # Dependencies & scripts
├── vite.config.js          # Vite configuration
├── tailwind.config.js      # Tailwind CSS config
├── postcss.config.js       # PostCSS config
├── server.js               # Node.js Express server
├── src/
│   ├── main.jsx            # React entry point
│   ├── App.jsx             # Root app component
│   ├── index.css           # Global styles + Tailwind
│   ├── components/
│   │   ├── Car.jsx         # 3D car model with effects
│   │   ├── Track.jsx       # Procedural track renderer
│   │   ├── Environment.jsx # Sky, buildings, trees, lights
│   │   ├── Boosters.jsx    # Speed boost pads
│   │   ├── GameScene.jsx   # Main 3D scene + physics loop
│   │   ├── HUD.jsx         # Speedometer, score, timer
│   │   ├── MainMenu.jsx    # Main menu UI
│   │   └── GameOver.jsx    # Game over screen
│   ├── engine/
│   │   ├── physics.js      # Car physics engine
│   │   ├── controls.js     # Input manager (keyboard/touch/gamepad)
│   │   ├── trackGenerator.js # Procedural track generation
│   │   └── gameStore.js    # Zustand state store
│   └── utils/
│       ├── constants.js    # Game configuration constants
│       └── helpers.js      # Math & utility functions
└── README.md
```

## ✨ Features

- **3D Low-poly racing car** with animated wheels, headlights, taillights, exhaust flames
- **Neon underglow** that changes color during boost
- **Procedural track** with curves, lane markings, red/white curbs
- **City skyline** with lit windows and neon signs
- **Dynamic camera** that zooms with speed
- **Speed lines** effect during boost
- **Circular speedometer** gauge with color transitions
- **Mobile touch controls** for on-the-go racing
- **Gamepad support** for console-style play
- **Responsive UI** with glass-morphism design
- **Leaderboard API** for score submission

## 🎨 Design Language

- **Fonts:** Orbitron (racing headers), Rajdhani (body text)
- **Colors:** Neon blue, purple, red, green, orange accents on dark backgrounds
- **Effects:** Glass-morphism panels, neon glows, speed lines, vignette
