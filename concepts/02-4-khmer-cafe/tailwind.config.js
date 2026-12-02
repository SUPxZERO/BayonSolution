import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/** @type {import('tailwindcss').Config} */
export default {
  content: [path.join(__dirname, '*.html'), path.join(__dirname, '*.js')],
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
      },
      fontFamily: {
        display: ['DM Sans', 'Kantumruy Pro', 'system-ui', 'sans-serif'],
        sans: ['DM Sans', 'Kantumruy Pro', 'system-ui', 'sans-serif'],
        khmer: ['Kantumruy Pro', 'DM Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      borderRadius: {
        card: '16px',
        chip: '8px',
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
