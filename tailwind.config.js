/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',       // Next.js 13+ app folder
    './pages/**/*.{js,ts,jsx,tsx}',     // pages folder
    './components/**/*.{js,ts,jsx,tsx}',// components folder
    'node_modules/flowbite-react/**/*.{js,ts,jsx,tsx}', // Flowbite components
  ],
  theme: {
    extend: {},
  },
  plugins: [
    require('flowbite/plugin'), // enables Flowbite
  ],
};
