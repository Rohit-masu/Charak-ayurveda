/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // v4 palette: clean white + deep green-black + controlled green accents, matched to the
        // Rati Shakti packaging. Product colours live on each product's `theme` in src/data/products.js.
        // Token names are semantic and kept from v3 so components did not need a rename sweep.
        ivory: "#FAFBF9", // page background
        paper: "#FFFFFF", // cards, inputs, dialogs
        sand: "#F1F5F2", // alternate sections, soft cards
        sandstone: "#D8E2DA", // borders, dividers
        charcoal: "#16211B", // headings, body text, dark sections
        graphite: { DEFAULT: "#1E2C24", light: "#2A3B31" },
        onyx: "#0D1510",
        stone: "#5E6B63", // captions (AA on white)
        brand: { DEFAULT: "#4F9D6E", light: "#9ED3B0", dark: "#1E5E3A" }, // DEFAULT takes dark text; dark is for small text on light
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
