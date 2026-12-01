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
        stone: '#F4F2EF',
        card: '#FCFBFA',
        dark: '#181715',
        ink: '#0C0A08',
        hushed: 'rgba(12, 10, 8, 0.62)',
        muted: '#6E6A65',
        citron: {
          DEFAULT: '#E4F222',
          hover: '#D4E312',
        },
        forest: {
          DEFAULT: '#11693E',
          soft: '#EBF5EF',
          border: '#B8DEC8',
        },
        alert: {
          DEFAULT: '#C81E1E',
          soft: '#FDF0F0',
          border: '#F2C2C2',
        },
        rule: '#D6D2CC',
      },
      fontFamily: {
        display: ['Archivo', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['"Instrument Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      borderRadius: {
        btn: '8px',
        panel: '10px',
      },
      maxWidth: {
        wrap: '1220px',
      },
      letterSpacing: {
        display: '-0.03em',
      },
    },
  },
  plugins: [],
};
