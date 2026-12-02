import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    path.join(__dirname, '*.html'),
    path.join(__dirname, '*.js'),
    path.join(__dirname, '../../shared/bayon-2x-front.js'),
  ],
  theme: {
    extend: {
      colors: {
        canvas: '#FFFFFF',
        stone: '#F7F5F2',
        panel: '#EDE9E3',
        hardware: '#161514',
        rig: '#161514',
        ink: '#141312',
        'ink-secondary': '#4A4744',
        'ink-muted': '#6B665F',
        electric: '#006AFF',
        'electric-hover': '#0052CC',
        'electric-ink': '#0052CC',
        'electric-soft': '#E6F0FF',
        'electric-light': '#7DB3FF',
        signal: '#B83200',
        'signal-light': '#FF8A5C',
        safe: '#15803D',
        'safe-light': '#4ADE80',
        amber: '#B45309',
        'amber-light': '#F5B041',
        rule: '#DDD8D0',
        'rule-strong': '#8A847B',
      },
      fontFamily: {
        display: ['Outfit', 'Kantumruy Pro', 'system-ui', 'sans-serif'],
        sans: ['Work Sans', 'Kantumruy Pro', 'system-ui', 'sans-serif'],
        khmer: ['Kantumruy Pro', 'Work Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Kantumruy Pro', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      borderRadius: {
        tile: '12px',
        frame: '20px',
      },
    },
  },
  plugins: [],
};
