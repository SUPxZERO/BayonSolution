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
        cream: '#FAF7F2',
        sand: '#EAE2D6',
        'sand-deep': '#D9CDBB',
        paper: '#FFFFFF',
        espresso: '#1F1916',
        roast: '#4E423B',
        muted: '#6B5D54',
        terracotta: '#C2410C',
        'terracotta-ink': '#9A3412',
        matcha: '#15803D',
        amber: '#B45309',
        c02stone: '#F7F5F2',
        c02canvas: '#FFFFFF',
        c02panel: '#EDE9E3',
        c02hardware: '#161514',
        c02ink: '#141312',
        c02secondary: '#4A4744',
        c02muted: '#6B665F',
        c02electric: '#006AFF',
        c02electricink: '#0052CC',
        c02electricsoft: '#E6F0FF',
        c02signal: '#B83200',
        c02safe: '#15803D',
        c02rule: '#DDD8D0',
        c02rulestrong: '#8A847B',
      },
      fontFamily: {
        display: ['DM Sans', 'Kantumruy Pro', 'system-ui', 'sans-serif'],
        sans: ['DM Sans', 'Kantumruy Pro', 'system-ui', 'sans-serif'],
        khmer: ['Kantumruy Pro', 'DM Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        c02display: ['Outfit', 'Kantumruy Pro', 'system-ui', 'sans-serif'],
        c02sans: ['Work Sans', 'Kantumruy Pro', 'system-ui', 'sans-serif'],
        c02mono: ['JetBrains Mono', 'Kantumruy Pro', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      borderRadius: {
        card: '16px',
        chip: '8px',
        c02tile: '12px',
        c02rig: '20px',
      },
      boxShadow: {
        step: '0 3px 0 #1F1916',
        'step-deep': '0 6px 0 #1F1916',
        'step-press': '0 1px 0 #1F1916',
      },
      transitionTimingFunction: {
        spring: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
