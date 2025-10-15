// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    // This tells Tailwind to look for class names in all JS, JSX, TS, and TSX files
    "./src/**/*.{js,ts,jsx,tsx}", 
  ],
  theme: {
    extend: {
      // (Optional) You could define your custom dark color here for consistency
      colors: {
        'dark-bg-main': '#0d0d0d', 
        'dark-card': '#1a1a1a', 
      }
    },
  },
  plugins: [],
}