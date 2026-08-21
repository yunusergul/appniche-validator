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
        brand: {
          50: '#f0fdf4',
          100: '#dcfce7',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
        },
        apple: {
          blue: '#0071e3',
          dark: '#1d1d1f',
          gray: '#86868b',
          light: '#f5f5f7'
        }
      }
    },
  },
  plugins: [],
}
