/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50:  '#fdf8ed',
          100: '#f9edcf',
          200: '#f3d98f',
          300: '#edc24e',
          400: '#e9ae2c',
          500: '#d49320',
          600: '#b8731a',
          700: '#945417',
          800: '#78421a',
          900: '#64381a',
        },
        charcoal: {
          50:  '#f5f5f4',
          100: '#e7e5e4',
          200: '#d6d3d1',
          300: '#b4b0ac',
          400: '#8d8883',
          500: '#716d68',
          600: '#605b56',
          700: '#4e4843',
          800: '#2d2a27',
          900: '#1a1816',
          950: '#0d0c0b',
        },
        cream: '#f7f3ee',
        ivory: '#faf8f5',
      },
      fontFamily: {
        display: ['var(--font-cormorant)', 'Georgia', 'serif'],
        sans:    ['var(--font-jost)', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest: '0.25em',
        ultra:  '0.4em',
      },
    },
  },
  plugins: [],
};
