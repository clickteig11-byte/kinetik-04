/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Anton"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      colors: {
        concrete: '#F4F4F0',
        acid: '#CCFF00',
        pitch: '#0A0A0A',
        charcoal: '#161616',
      },
    },
  },
  plugins: [],
};
