const path = require('node:path');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    path.join(__dirname, '*.html'),
    path.join(__dirname, '*.js'),
    path.join(__dirname, '../../shared/bayon-2x-front.js'),
  ],
  theme: {
    borderRadius: {
      none: '0px',
      sm: '0px',
      DEFAULT: '0px',
      md: '0px',
      lg: '0px',
      xl: '0px',
      '2xl': '0px',
      '3xl': '0px',
      full: '0px',
    },
    boxShadow: {
      none: 'none',
      DEFAULT: 'none',
      sm: 'none',
      md: 'none',
      lg: 'none',
      xl: 'none',
      '2xl': 'none',
      inner: 'none',
    },
    extend: {
      colors: {
        limestone: '#F3F1EC',
        ledger: '#FFFFFF',
        header: '#EAE6DD',
        banknote: '#10241B',
        ink: {
          DEFAULT: '#111613',
          secondary: '#3D4741',
          muted: '#4B554F',
          inverse: '#FFFFFF',
          'inverse-muted': '#C9D6CE',
        },
        forest: {
          DEFAULT: '#135D3A',
          hover: '#0D462B',
          tint: '#E7EFEA',
        },
        brass: {
          DEFAULT: '#B4832E',
          ink: '#765214',
          tint: '#F5EFE2',
        },
        risk: {
          DEFAULT: '#B91C1C',
          tint: '#FCEAEA',
        },
        gridline: '#CBC5B9',
        'gridline-dark': '#274235',
        c02Stone: '#F7F5F2',
        c02Canvas: '#FFFFFF',
        c02Panel: '#EDE9E3',
        c02Hardware: '#161514',
        c02Ink: '#141312',
        c02Muted: '#4A4744',
        c02Electric: '#006AFF',
        c02ElectricText: '#0052CC',
        c02Signal: '#B83200',
        c02Safe: '#15803D',
        c02Rule: '#DDD8D0',
        c02RuleStrong: '#A39C90',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', '"Noto Sans Khmer"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"IBM Plex Sans"', '"Noto Sans Khmer"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', '"Noto Sans Khmer"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        khmer: ['"Noto Sans Khmer"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        c02Display: ['"Outfit"', '"Kantumruy Pro"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        c02Sans: ['"Work Sans"', '"Kantumruy Pro"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        c02Mono: ['"JetBrains Mono"', '"Kantumruy Pro"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      maxWidth: {
        ledger: '1320px',
      },
    },
  },
  plugins: [],
};
