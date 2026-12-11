/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        heist: {
          black: '#040405',
          noir: '#0a0809',
          panel: '#120b0d',
          red: '#c40c16',
          crimson: '#b80a14',
          blood: '#7a050b',
          silver: '#b4b0a8',
          paper: '#f6f3ee',
        },
      },
      fontFamily: {
        display: ['"Barlow Condensed"', 'Impact', 'sans-serif'],
        sans: ['"Space Grotesk"', '"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
};
