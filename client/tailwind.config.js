/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        graphite: { 900: "#17181c", 800: "#1f2126", 700: "#2a2d34", 600: "#3a3e47" },
        fintech: { 500: "#16a34a", 600: "#15803d", 400: "#4ade80" },
        violet: { 500: "#7c3aed", 600: "#6d28d9" },
      },
      fontFamily: { sans: ["Manrope", "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
};
