// Product wording comes only from the client or from what is printed on the packs.
// Do not add benefits, claims, ingredients, prices or certifications here unless the client supplies them.
// Empty fields (line, labels, ingredients, directions) hide their UI.
//
// Static data for the public launch. The shape below is what the Admin product API will return later,
// so swapping this array for a fetch should not need component changes.
import capsuleGreenWhite from "../assets/img/products/rati-shakti-capsule-green-white.webp";
import capsuleGreenAmber from "../assets/img/products/rati-shakti-capsule-green-amber.webp";
import powderTub from "../assets/img/products/rati-shakti-powder-tub.webp";
import powderJar from "../assets/img/products/rati-shakti-powder-jar.webp";
import capsuleBox from "../assets/img/products/rati-shakti-capsule-box.webp";
import manuscript from "../assets/img/v3/heritage-manuscript.webp";
import craft from "../assets/img/v3/heritage-craft.webp";

export const images = { manuscript, craft };

// Adding a product = one entry here plus its pack images. Nothing in the components changes.
//
// Every product card is two-tone: a light stage for the pack shot and a dark details panel.
// theme — colours exposed to components as CSS variables (see productVars below)
//   deep:   the dark details panel (match the pack's main colour)
//   accent: highlights on the deep colour (pack's foil/gold)
//   tint:   the light stage behind the pack shot
// packs — each pack shot is a transparent cut-out (WebP with alpha) of the real packaging;
//         packs[0] is the product's cover image everywhere on the site.
//         A pack may carry its own `theme`, which overrides the product theme while it is selected.
// feature — optional single-carton cut-out used where one clean pack reads better (About section).
//
// Rati Shakti: the client is choosing between four packaging designs (source renders in
// src/assets/rati_shakti/). All four are listed as packs until one is final; then delete the others.
// Rati Shakti Women is off the site until it has real packaging; its v3 concept images are still in assets/img/v3.
const greenPack = { deep: "#2B5E41", accent: "#E3C77E", tint: "#EEF1E6" };
const redPack = { deep: "#2A1C17", accent: "#E5A85A", tint: "#F4EADF" };

export const products = [
  {
    id: "rati-shakti-men",
    numeral: "I",
    name: "Rati Shakti",
    category: "For men",
    line: "An Ayurvedic formulation from Charak Ayurveda.",
    labels: [],
    ingredients: [],
    directions: "",
    feature: capsuleBox,
    theme: greenPack,
    packs: [
      { label: "Capsules — green & white", image: capsuleGreenWhite },
      { label: "Capsules — green & amber", image: capsuleGreenAmber },
      { label: "Powder — tub", image: powderTub, theme: redPack },
      { label: "Powder — jar & box", image: powderJar, theme: redPack },
    ],
  },
];

export const coverImage = (p) => p.packs[0].image;

// Inline style that exposes a product's theme to Tailwind arbitrary values,
// e.g. bg-[var(--p-deep)], text-[var(--p-accent)].
export const themeFor = (p, pack = 0) => ({ ...p.theme, ...(p.packs[pack]?.theme || {}) });

export const productVars = (p, pack = 0) => {
  const t = themeFor(p, pack);
  return { "--p-deep": t.deep, "--p-accent": t.accent, "--p-tint": t.tint };
};

// "Shop by concern" circles (client's reference layout). `products` lists product ids from above.
// A concern with no products shows "Coming soon" and is not clickable — add ids here as new products arrive.
// The section shows while at least `minLiveConcerns` concerns have products (0 = always show).
// `icon` keys map to lucide icons in components/sections/Concerns.jsx.
// Keep labels to general wellness areas; never name a disease or promise a result (Drugs & Magic Remedies Act).
export const concerns = [
  { id: "vitality", label: "Strength & Vitality", icon: "flame", products: ["rati-shakti-men"] },
  { id: "digestive", label: "Digestive Health", icon: "digestive", products: [] },
  { id: "joint", label: "Joint Care", icon: "joint", products: [] },
  { id: "energy", label: "Stress & Energy", icon: "energy", products: [] },
  { id: "balance", label: "Body Balance", icon: "balance", products: [] },
  { id: "hair", label: "Hair Care", icon: "hair", products: [] },
  { id: "kids", label: "Kids Nutrition", icon: "kids", products: [] },
  { id: "weight", label: "Weight Management", icon: "weight", products: [] },
];

export const minLiveConcerns = 0;

export const productsFor = (concern) => concern.products.map((id) => products.find((p) => p.id === id)).filter(Boolean);

// Combo offers — empty until the client confirms pairings; the section hides itself while empty.
// Shape: { id, name, items: [{ product: <product object>, pack: <index> }], price: number|null, mrp: number|null }
// With price and mrp the card shows the discount; with neither it shows "Price on request".
export const combos = [];

// Classical Ayurvedic botanicals — names and Devanagari spellings only, no therapeutic descriptions.
// The Botanicals section only appears once a product lists one of them in `ingredients`.
export const botanicals = [
  { name: "Shilajit", deva: "शिलाजीत", latin: "Asphaltum punjabianum" },
  { name: "Ashwagandha", deva: "अश्वगंधा", latin: "Withania somnifera" },
  { name: "Safed Musli", deva: "सफ़ेद मूसली", latin: "Chlorophytum borivilianum" },
  { name: "Kaunch Beej", deva: "कौंच बीज", latin: "Mucuna pruriens" },
  { name: "Gokshura", deva: "गोक्षुर", latin: "Tribulus terrestris" },
  { name: "Kesar", deva: "केसर", latin: "Crocus sativus" },
  { name: "Akarkara", deva: "अकरकरा", latin: "Anacyclus pyrethrum" },
  { name: "Clove", deva: "लौंग", latin: "Syzygium aromaticum", match: "Clove Oil" },
  { name: "Jaiphal", deva: "जायफल", latin: "Myristica fragrans" },
];

export function productsWith(botanical) {
  const key = botanical.match || botanical.name;
  return products.filter((p) => p.ingredients.some((i) => i === key || i.startsWith(key + " ")));
}

export const listedBotanicals = () => botanicals.filter((b) => productsWith(b).length > 0);
