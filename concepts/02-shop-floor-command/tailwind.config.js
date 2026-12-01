import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    path.join(__dirname, 'index.html'),
    path.join(__dirname, 'app.js'),
  ],
  theme: {
    extend: {
      colors: {
        canvas: '#FFFFFF',
        stone: '#F7F5F2',
        panel: '#EDE9E3',
        hardware: '#161514',
        ink: '#141312',
        'ink-secondary': '#4A4744',
        'ink-muted': '#76716B',
        electric: '#006AFF',
        'electric-hover': '#0052CC',
        'electric-ink': '#0052CC',
        'electric-soft': '#E6F0FF',
        signal: '#FF4C00',
        'signal-ink': '#B83200',
        'signal-fill': '#B83200',
        safe: '#15803D',
        amber: '#B45309',
        rule: '#DDD8D0',
      },
      fontFamily: {
        display: ['Outfit', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['Work Sans', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      borderRadius: {
        tile: '12px',
        frame: '20px',
      },
    },
  },
  plugins: [],
};
