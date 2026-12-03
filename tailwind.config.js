/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // v4.1 palette: warm cream + light/mid green + gold highlights, taken from the Rati Shakti packs.
        // Product card colours live on each pack's `theme` in src/data/products.js.
        ivory: "#F8F4EC", // page background (cream)
        paper: "#FFFDF8", // cards, inputs
        sand: "#F0EADD", // alternate sections, soft cards
        sandstone: "#E0D5C1", // borders, dividers
        charcoal: "#1F2A22", // body text and headings (dark green-tinted ink)
        forest: "#355F48", // dark sections and dark buttons (lighter than ink, never black)
        graphite: { DEFAULT: "#3F6B53", light: "#4A7760" }, // raised cards on forest
        onyx: "#2A4C39",
        stone: "#5E6B63",
        brand: { DEFAULT: "#5E9E74", light: "#A9D3B5", dark: "#2F6B47" }, // green UI accents; dark is for small text on cream
        gold: { DEFAULT: "#C9A24A", light: "#E3C77E", dark: "#8E6B1F" }, // highlight words; dark on cream, light on forest
      },
      fontFamily: {
        display: ["'Fraunces Variable'", "Georgia", "serif"],
        sans: ["'Manrope Variable'", "system-ui", "sans-serif"],
        deva: ["'Tiro Devanagari Sanskrit'", "serif"],
      },
      letterSpacing: {
        label: "0.32em",
      },
      transitionTimingFunction: {
        lux: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
