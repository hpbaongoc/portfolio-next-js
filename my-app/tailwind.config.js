// tailwind.config.js

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}', // Quét thư mục 'app'
    './components/**/*.{js,ts,jsx,tsx,mdx}', // Quét thư mục 'components'
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};