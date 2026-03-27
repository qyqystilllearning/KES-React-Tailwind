/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'custom-red': '#ff0000',
        'custom-dark': '#000000',
      },
      fontFamily: {
        'montserrat': ['"Montserrat"', 'sans-serif'],
        'inter': ['"Inter"', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
