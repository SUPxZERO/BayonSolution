const path = require('node:path');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    path.join(__dirname, '*.html'),
    path.join(__dirname, '*.js'),
    path.join(__dirname, '../../shared/bayon-2x-front.js'),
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
        c02stone: '#F7F5F2',
        c02canvas: '#FFFFFF',
        c02panel: '#EDE9E3',
        c02rig: '#161514',
        c02ink: '#141312',
        c02ink2: '#4A4744',
        c02electric: '#006AFF',
        c02electricInk: '#0052CC',
        c02electricSoft: '#E6F0FF',
        c02signal: '#B83200',
        c02safe: '#15803D',
        c02amber: '#B45309',
        c02rule: '#DDD8D0',
      },
      fontFamily: {
        display: ['"Sora"', '"Noto Sans Khmer"', 'system-ui', 'sans-serif'],
        sans: ['"IBM Plex Sans"', '"Noto Sans Khmer"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        c02display: ['"Outfit"', '"Kantumruy Pro"', 'system-ui', 'sans-serif'],
        c02sans: ['"Work Sans"', '"Kantumruy Pro"', 'system-ui', 'sans-serif'],
        c02khmer: ['"Kantumruy Pro"', '"Work Sans"', 'system-ui', 'sans-serif'],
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
