/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        outfit: ["Outfit", "sans-serif"],
      },
      colors: {
        brand: {
          gold: "#C9A84C",
          "gold-light": "#F0D080",
          dark: "#0A0A0F",
          "dark-2": "#0D0D18",
        },
      },
      letterSpacing: {
        widest2: "0.25em",
        widest3: "0.4em",
      },
    },
  },
  plugins: [],
};
