/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'coffee': {
          50: '#faf6f2',
          100: '#f0e8de',
          200: '#e0d0be',
          300: '#cfb89e',
          400: '#bfa07e',
          500: '#a8845e',
          600: '#8c6a48',
          700: '#6f5237',
          800: '#523b27',
          900: '#352417',
        },
        'gold': {
          50: '#fbf7ed',
          100: '#f5ead0',
          200: '#ebd5a3',
          300: '#e0bf76',
          400: '#d6a949',
          500: '#c4932c',
          600: '#9d7623',
          700: '#76591a',
          800: '#4f3c12',
          900: '#281e09',
        }
      },
      fontFamily: {
        'display': ['Playfair Display', 'serif'],
        'body': ['Inter', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        'pulse-slow': 'pulse 4s ease-in-out infinite',
        'bounce-slow': 'bounce 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        }
      }
    },
  },
  plugins: [],
}