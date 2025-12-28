/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // This ensures Tailwind scans your src folder
  ],
  theme: {
    extend: {
      colors: {
        // Adding custom colors to match the "Isuri Technologies" theme
        primaryCyan: "#06b6d4",
        darkAccent: "#111111",
      },
    },
  },
  plugins: [],
}