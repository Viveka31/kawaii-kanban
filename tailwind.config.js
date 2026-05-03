/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        nunito: ['Nunito', 'sans-serif'],
        pacifico: ['Pacifico', 'cursive'],
      },
      colors: {
        pink: {
          hot: '#E91E8C',
          neon: '#FF6EC7',
          light: '#F9A8D4',
          pale: '#FDF2F8',
          bg: '#FFF0F9',
          deep: '#9D174D',
          mid: '#F472B6',
        }
      }
    },
  },
  plugins: [],
}
