/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Sora', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        dark: {
          900: '#0A0D14',
          800: '#111520',
          700: '#171C2C',
          600: '#1E2538',
          500: '#252D42',
        },
        blue: {
          primary: '#3B82F6',
          light: '#60A5FA',
          dark: '#1D4ED8',
          glow: '#3B82F620',
        },
        accent: {
          green: '#10B981',
          red: '#EF4444',
          yellow: '#F59E0B',
        }
      }
    },
  },
  plugins: [],
};
