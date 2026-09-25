/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#0B0E14',
          panel: '#141824',
          primary: '#FF2E4D',
          success: '#10B981',
          warning: '#F59E0B',
          info: '#3B82F6',
          text: '#F3F4F6',
          muted: '#9CA3AF',
          border: '#1F2937',
        }
      }
    },
  },
  plugins: [],
}
