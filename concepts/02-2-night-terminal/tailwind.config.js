const path = require('node:path');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    path.join(__dirname, '*.html'),
    path.join(__dirname, '*.js'),
  ],
  theme: {
    extend: {
      colors: {
        obsidian: '#090A0C',
        surface: '#101216',
        panel: '#14171D',
        raised: '#1A1E26',
        cyan: {
          DEFAULT: '#38BDF8',
          deep: '#0EA5E9',
        },
        emerald: {
          night: '#22C55E',
        },
        amber: {
          night: '#F59E0B',
        },
        alert: {
          night: '#EF4444',
          ink: '#F87171',
        },
        ink: {
          1: '#F4F6F8',
          2: '#B0B7C3',
          3: '#8E97A8',
        },
      },
      fontFamily: {
        display: ['"Sora"', '"Noto Sans Khmer"', 'system-ui', 'sans-serif'],
        sans: ['"IBM Plex Sans"', '"Noto Sans Khmer"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      borderRadius: {
        btn: '6px',
        frame: '10px',
      },
      borderColor: {
        hair: 'rgba(255, 255, 255, 0.1)',
      },
    },
  },
  plugins: [],
};
