/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        frieren: {
          light: {
            bg: '#FDFCFB',
            text: '#1C1C1C',
            accent: '#2D4F3E', // Forest green
            secondary: '#7A8C80',
            border: '#E2E2E2',
            gold: '#C5A059'
          },
          dark: {
            bg: '#121212',
            text: '#FDFCFB',
            accent: '#4A6E5A',
            secondary: '#A0B0A5',
            border: '#2A2A2A',
            gold: '#D4AF37'
          }
        }
      },
      fontFamily: {
        serif: ['"Noto Serif SC"', 'STSong', '"Songti SC"', '"Source Han Serif SC"', 'serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
