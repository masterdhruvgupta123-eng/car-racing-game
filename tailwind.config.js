/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        neon: {
          blue: '#00d4ff',
          purple: '#b300ff',
          red: '#ff0040',
          green: '#00ff88',
          orange: '#ff6600',
          yellow: '#ffcc00',
          pink: '#ff0080',
        },
        asphalt: {
          dark: '#0a0a0f',
          mid: '#1a1a2e',
          light: '#16213e',
          accent: '#0f3460',
        },
      },
      fontFamily: {
        racing: ['Orbitron', 'sans-serif'],
        display: ['Rajdhani', 'sans-serif'],
      },
      animation: {
        'pulse-neon': 'pulseNeon 2s ease-in-out infinite',
        'slide-in': 'slideIn 0.5s ease-out',
        'speed-lines': 'speedLines 0.3s linear infinite',
        'boost-flash': 'boostFlash 0.5s ease-in-out',
        'drift-smoke': 'driftSmoke 1s ease-out forwards',
      },
      keyframes: {
        pulseNeon: {
          '0%, 100%': { opacity: 1, textShadow: '0 0 10px currentColor' },
          '50%': { opacity: 0.8, textShadow: '0 0 20px currentColor, 0 0 40px currentColor' },
        },
        slideIn: {
          '0%': { transform: 'translateX(-100%)', opacity: 0 },
          '100%': { transform: 'translateX(0)', opacity: 1 },
        },
        speedLines: {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '0 100px' },
        },
        boostFlash: {
          '0%': { filter: 'brightness(1)' },
          '50%': { filter: 'brightness(2)' },
          '100%': { filter: 'brightness(1)' },
        },
        driftSmoke: {
          '0%': { opacity: 0.8, transform: 'scale(1)' },
          '100%': { opacity: 0, transform: 'scale(3)' },
        },
      },
      backgroundImage: {
        'gradient-racing': 'linear-gradient(135deg, #0a0a0f 0%, #1a1a2e 50%, #16213e 100%)',
        'gradient-neon': 'linear-gradient(90deg, #00d4ff, #b300ff, #ff0040)',
        'gradient-boost': 'linear-gradient(180deg, #ff6600 0%, #ff0040 100%)',
      },
      boxShadow: {
        'neon-blue': '0 0 5px #00d4ff, 0 0 20px #00d4ff, 0 0 40px #00d4ff',
        'neon-purple': '0 0 5px #b300ff, 0 0 20px #b300ff, 0 0 40px #b300ff',
        'neon-red': '0 0 5px #ff0040, 0 0 20px #ff0040, 0 0 40px #ff0040',
        'neon-green': '0 0 5px #00ff88, 0 0 20px #00ff88, 0 0 40px #00ff88',
        'boost': '0 0 10px #ff6600, 0 0 30px #ff0040, 0 0 60px #ff0040',
      },
    },
  },
  plugins: [],
};
