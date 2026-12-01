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
        paper: '#FAF7F2',
        highlight: '#F2EDE4',
        sheet: '#FFFFFF',
        action: '#161616',
        ink: '#161412',
        secondary: '#4A453E',
        muted: '#787166',
        vermilion: {
          DEFAULT: '#D9381E',
          hover: '#B92B14',
        },
        forest: {
          DEFAULT: '#1B6B3A',
          soft: '#EAF4EE',
        },
        mark: '#FFF3A8',
        rule: '#D9D2C5',
      },
      fontFamily: {
        serif: ['"Newsreader"', 'Georgia', 'serif'],
        sans: ['"Public Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        stepped: '0 4px 0 #161412',
        'stepped-sm': '0 2px 0 #161412',
        'stepped-vermilion': '0 4px 0 #8F1E0C',
        proof: '0 1px 2px rgba(22, 20, 18, 0.08)',
      },
    },
  },
  plugins: [],
};
