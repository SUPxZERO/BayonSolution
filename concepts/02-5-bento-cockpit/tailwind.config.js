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
        canvas: '#F8FAFC',
        surface: '#FFFFFF',
        navy: '#0F172A',
        ink2: '#475569',
        cobalt: '#2563EB',
        'cobalt-hover': '#1D4ED8',
        'cobalt-soft': '#EFF6FF',
        coral: '#DC2626',
        'coral-soft': '#FEF2F2',
        safe: '#15803D',
        'safe-soft': '#F0FDF4',
        amber: '#B45309',
        teal: '#0F766E',
        line: '#E2E8F0',
        'line-strong': '#64748B',
      },
      fontFamily: {
        display: ['Manrope', 'Noto Sans Khmer', 'system-ui', 'sans-serif'],
        sans: ['IBM Plex Sans', 'Noto Sans Khmer', 'system-ui', 'sans-serif'],
        khmer: ['Noto Sans Khmer', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Noto Sans Khmer', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      borderRadius: {
        tile: '14px',
        pill: '8px',
      },
      boxShadow: {
        tile: '0 4px 16px rgba(15, 23, 42, 0.06)',
        lift: '0 10px 28px rgba(15, 23, 42, 0.12)',
      },
      transitionTimingFunction: {
        bento: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
