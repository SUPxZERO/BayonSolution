const path = require('node:path');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    path.join(__dirname, 'index.html'),
    path.join(__dirname, 'app.js'),
  ],
  theme: {
    extend: {
      colors: {
        floor: '#090A0C',
        surface: '#101216',
        panel: '#16191F',
        active: '#1D2129',
        mercury: '#F4F6F8',
        secondary: '#B0B7C3',
        tertiary: '#7B8494',
        cyan: {
          DEFAULT: '#38BDF8',
          hover: '#0EA5E9',
        },
        emerald: {
          telemetry: '#22C55E',
        },
        amber: {
          telemetry: '#F59E0B',
        },
        alert: {
          telemetry: '#EF4444',
        },
      },
      fontFamily: {
        display: ['"Sora"', 'system-ui', 'sans-serif'],
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      borderRadius: {
        btn: '6px',
        bento: '10px',
      },
    },
  },
  plugins: [],
};
