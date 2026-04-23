/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './src/**/*.{html,ts}',
  ],
  theme: {
    extend: {
      boxShadow: {
        card: '0 8px 30px rgba(15, 23, 42, 0.45)',
      },
    },
  },
  plugins: [],
};