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
        recessed: '#F6F9FC',
        elevated: '#FFFFFF',
        navy: {
          DEFAULT: '#0A2540',
          800: '#103152',
          700: '#1B436B',
        },
        ink: {
          primary: '#0A2540',
          secondary: '#425466',
          muted: '#697386',
          inverse: '#FFFFFF',
          inverseMuted: '#ADBDCC',
        },
        cobalt: {
          DEFAULT: '#0055FF',
          hover: '#0044CC',
          tint: '#EBF3FF',
        },
        positive: {
          DEFAULT: '#046C4E',
          dot: '#0E9F6E',
          tint: '#ECFDF5',
        },
        warning: {
          DEFAULT: '#B45309',
          dot: '#D97706',
          tint: '#FFFBEB',
        },
        risk: {
          DEFAULT: '#DC2626',
          tint: '#FEF2F2',
        },
        hairline: '#E3E8EE',
      },
      fontFamily: {
        display: ['Manrope', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        frame: '0 12px 28px -8px rgba(10, 37, 64, 0.12), 0 2px 6px rgba(10, 37, 64, 0.05)',
        card: '0 4px 12px -2px rgba(10, 37, 64, 0.06), 0 1px 3px rgba(10, 37, 64, 0.04)',
      },
      borderRadius: {
        control: '6px',
        frame: '12px',
      },
    },
  },
  plugins: [],
};
