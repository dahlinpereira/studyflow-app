/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2A4D8E',
        secondary: '#3DD6B4',
        background: '#F8F9FA',
        'background-dark': '#131720', 
        alert: '#FFC107',
        danger: '#DC3545',
        'tag-beginner': '#2E7D32',
        'tag-intermediate': '#F57F17',
        'tag-advanced': '#C62828',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}