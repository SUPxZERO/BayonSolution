/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './app.js'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Manrope', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['DM Sans', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['Newsreader', 'Georgia', 'serif'],
        mono: ['IBM Plex Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        canvas: '#F8F7F4',
        surface: '#FFFFFF',
        recessed: '#F1EFE9',
        ink: '#111315',
        muted: '#4B4F57',
        subtle: '#5A5E66',
        hairline: '#E2DFD7',
        'hairline-strong': '#CBC6BB',
        cobalt: '#0055FF',
        forest: '#135D3A',
      },
    },
  },
  plugins: [],
};
