// Product catalogue. The shape below is what the Admin product API will return later, so swapping these arrays
// for a fetch should not need component changes. Adding a product = one entry here plus its image.
//
// Wording rules: description, highlights, ingredients and directions come only from what is printed on the pack
// (or from the client). Never add claims such as "cure", "guaranteed" or performance promises.
//
// Images: real pack photos live in src/assets/rati_shakti/ (originals). The copies in src/assets/img/real/ have the
// grey studio backdrop lifted to white and the generator watermark removed (see docs/V5_STORE_PLAN.md), so they
// can sit on any tint with `mix-blend-multiply`.
import capsuleEmerald from "../assets/img/real/rati-shakti-capsule-emerald.webp";
import powderRoyal from "../assets/img/real/rati-shakti-powder-royal.webp";
import oilSpray from "../assets/img/real/rati-shakti-oil-spray.webp";
import majunJar from "../assets/img/real/rati-shakti-majun-jar.webp";
// Transparent cut-outs (dark packs only — the white packs cannot be cut cleanly from a white backdrop).
// These can sit on any background, including dark photos.
import cutCapsuleEmerald from "../assets/img/real/cut-capsule-emerald.webp";
import cutPowderRoyal from "../assets/img/real/cut-powder-royal.webp";
import slate from "../assets/img/v3/scene-men.webp";
import silk from "../assets/img/v3/scene-women.webp";
import manuscript from "../assets/img/v3/heritage-manuscript.webp";
import craft from "../assets/img/v3/heritage-craft.webp";
import offersBg from "../assets/img/v5/offers-bg.webp";
// Shop-by-concern tiles (Gemini still lifes, watermark removed, 600×600).
import cVitality from "../assets/img/v5/concern-vitality.webp";
import cDigestive from "../assets/img/v5/concern-digestive.webp";
import cJoint from "../assets/img/v5/concern-joint.webp";
import cEnergy from "../assets/img/v5/concern-energy.webp";
import cBalance from "../assets/img/v5/concern-balance.webp";
import cHair from "../assets/img/v5/concern-hair.webp";
import cKids from "../assets/img/v5/concern-kids.webp";
import cWeight from "../assets/img/v5/concern-weight.webp";
import { store } from "./store";

// Optional Gemini images: each is used automatically once its file exists in assets/img/v5/
// (names and prompts in docs/GEMINI_ASSETS_V5.md). Missing files return null and the slot keeps its fallback.
const v5 = import.meta.glob("../assets/img/v5/*.webp", { eager: true, import: "default" });
export const asset = (name) => v5[`../assets/img/v5/${name}.webp`] ?? null;

export const images = { manuscript, craft, slate, silk, offersBg, about: asset("about-story") };

// As printed on the Rati Shakti packs.
const capsuleIngredients = [
  "Ashwagandha (Withania somnifera) — 50 mg",
  "Kaunch Beej (Mucuna pruriens) — 50 mg",
  "Safed Musli (Chlorophytum borivilianum) — 50 mg",
  "Vidarikand (Pueraria tuberosa) — 50 mg",
  "Gokhru (Tribulus terrestris) — 50 mg",
  "Shatavari (Asparagus racemosus) — 50 mg",
  "Baheda (Terminalia bellirica) — 50 mg",
  "Harad (Terminalia chebula) — 50 mg",
  "Amla (Phyllanthus emblica) — 50 mg",
  "Shilajit (Asphaltum punjabianum) — 50 mg",
];
const powderIngredients = [
  "Ashwagandha (Withania somnifera) — 15 g",
  "Kaunch Beej (Mucuna pruriens) — 12 g",
  "Safed Musli (Chlorophytum borivilianum) — 10 g",
  "Vidarikand (Pueraria tuberosa) — 12 g",
  "Gokhru (Tribulus terrestris) — 12 g",
  "Shatavari (Asparagus racemosus) — 10 g",
  "Baheda (Terminalia bellirica) — 8 g",
  "Harad (Terminalia chebula) — 6 g",
  "Amla (Phyllanthus emblica) — 10 g",
  "Shilajit (Asphaltum punjabianum) — 5 g",
];
const capsuleDirections = "Take one capsule daily with milk or water, approximately one hour after a meal.";
const powderDirections = "Take one spoonful daily with milk or water, approximately one hour after a meal.";
const capsuleHighlights = ["Strength", "Energy", "Vitality"];
const powderHighlights = ["Strength", "Stamina", "Vitality"];

// theme — card colours, exposed as CSS variables by productVars():
//   deep: the pack's main colour, accent: its foil/gold, tint: the light stage behind the pack shot.
const emerald = { deep: "#1F5A36", accent: "#E3C77E", tint: "#EEF2E7" };
const ivoryGreen = { deep: "#2B5E41", accent: "#D9B25A", tint: "#F3F1EA" };
const royal = { deep: "#1E1614", accent: "#E5A85A", tint: "#F5ECE4" };
const tub = { deep: "#3A1A14", accent: "#F0B24A", tint: "#F6EFE8" };

const base = {
  brand: "Rati Shakti",
  concerns: ["vitality"],
  price: store.defaultPrice,
  mrp: null, // set an MRP above the price to show a strike-through and "% off" (price is the MRP today)
  inStock: true,
  faq: [],
};

// Client line-up and MRPs (Dec 2026): Capsule ₹3,999 · Powder ₹2,999 · Oil ₹1,999 · Majun ₹2,999.
// Oil and Majun have no pack photo or label details yet: they show a placeholder until the admin panel adds them.
export const products = [
  {
    ...base,
    id: "rati-shakti-capsule",
    name: "Rati Shakti Capsule",
    variant: "",
    category: "Capsules",
    size: "30 capsules",
    badge: "New launch", // only badges that are true — no "Bestseller" until sales data backs it
    tagline: "Strength · Energy · Vitality",
    description:
      "An Ayurvedic supplement from Charak Ayurveda in 500 mg hard gelatin capsules, made with ten classical botanicals including Ashwagandha, Safed Musli and Shilajit.",
    highlights: capsuleHighlights,
    ingredients: capsuleIngredients,
    directions: capsuleDirections,
    images: [capsuleEmerald],
    cutout: cutCapsuleEmerald,
    theme: emerald,
    price: 3999,
  },
  {
    ...base,
    id: "rati-shakti-powder",
    name: "Rati Shakti Powder",
    variant: "",
    category: "Powder",
    size: "100 g",
    badge: "",
    tagline: "Strength · Stamina · Vitality",
    description:
      "Rati Shakti in powder form — an Ayurvedic preparation of ten classical botanicals in a 100 g amber jar with its gift carton.",
    highlights: powderHighlights,
    ingredients: powderIngredients,
    directions: powderDirections,
    images: [powderRoyal],
    cutout: cutPowderRoyal,
    theme: royal,
    price: 2999,
  },
  {
    ...base,
    id: "rati-shakti-oil",
    name: "Rati Shakti Oil",
    variant: "",
    // Details as printed on the pack (client photos, Dec 2026). Ingredients and directions still to come from the client.
    category: "Oil",
    size: "50 ml spray",
    badge: "New launch",
    tagline: "For Hair · Skin · Body",
    description: "Rati Shakti Herbal Massage Oil from Charak Ayurveda — a 100% Ayurvedic herbal formulation in a 50 ml spray bottle, for hair, skin and body.",
    highlights: ["Herbal massage oil", "Easy spray bottle", "For hair, skin and body", "GMP-certified Ayurvedic product"],
    ingredients: [],
    directions: "",
    images: [oilSpray],
    theme: ivoryGreen,
    price: 1999,
  },
  {
    ...base,
    id: "rati-shakti-majun",
    name: "Rati Shakti Majun",
    variant: "",
    category: "Majun",
    size: "100 g",
    badge: "New launch",
    tagline: "Strength · Vitality · Wellness",
    description: "Rati Shakti Majun from Charak Ayurveda — a 100% Ayurvedic herbal avaleh in a 100 g jar.",
    highlights: ["Herbal avaleh", "Strength · Vitality · Wellness", "100% Ayurvedic herbal formulation", "GMP-certified Ayurvedic product"],
    ingredients: [],
    directions: "",
    images: [majunJar],
    theme: tub,
    price: 2999,
  },
];

export const coverImage = (p) => p.images[0];
export const fullName = (p) => (p.variant ? `${p.name} — ${p.variant}` : p.name);
export const productById = (id) => products.find((p) => p.id === id);
export const categories = ["All", ...new Set(products.map((p) => p.category))];

export const productVars = (p) => ({ "--p-deep": p.theme.deep, "--p-accent": p.theme.accent, "--p-tint": p.theme.tint });

// Offers: combo packs sold as one cart line. `items` are product ids; `price` is the offer price before GST.
// DEMO VALUES — confirm every offer and price with the client before launch. Later these come from the admin panel.
export const offers = [
  {
    id: "offer-capsule-powder",
    title: "Capsule + Powder duo",
    tag: "Combo offer",
    text: "One Rati Shakti Capsule and one Rati Shakti Powder, packed as one order.",
    items: ["rati-shakti-capsule", "rati-shakti-powder"],
    price: 6299,
  },
  {
    id: "offer-capsule-two",
    title: "Two-month capsule pack",
    tag: "Save more",
    text: "Two packs of Rati Shakti Capsule (30 capsules each).",
    items: ["rati-shakti-capsule", "rati-shakti-capsule"],
    price: 7499,
  },
  {
    id: "offer-complete-range",
    title: "The complete range",
    tag: "Best value",
    text: "The whole Rati Shakti range — Capsule, Powder, Oil and Majun.",
    items: ["rati-shakti-capsule", "rati-shakti-powder", "rati-shakti-oil", "rati-shakti-majun"],
    price: 10499,
  },
];

export const offerMrp = (offer) => offer.items.reduce((sum, id) => sum + (productById(id)?.price || 0), 0);

// "Shop by concern" tiles. `products` lists product ids. A concern with none shows "Coming soon".
// Keep labels to general wellness areas; never name a disease or promise a result (Drugs & Magic Remedies Act).
export const concerns = [
  { id: "vitality", label: "Strength & Vitality", icon: "flame", image: cVitality, products: products.map((p) => p.id) },
  { id: "digestive", label: "Digestive Health", icon: "digestive", image: cDigestive, products: [] },
  { id: "joint", label: "Joint Care", icon: "joint", image: cJoint, products: [] },
  { id: "energy", label: "Stress & Energy", icon: "energy", image: cEnergy, products: [] },
  { id: "balance", label: "Body Balance", icon: "balance", image: cBalance, products: [] },
  { id: "hair", label: "Hair Care", icon: "hair", image: cHair, products: [] },
  { id: "kids", label: "Kids Nutrition", icon: "kids", image: cKids, products: [] },
  { id: "weight", label: "Weight Management", icon: "weight", image: cWeight, products: [] },
];

export const minLiveConcerns = 0;

export const productsFor = (concern) => concern.products.map(productById).filter(Boolean);

// The botanicals printed on the Rati Shakti packs — names, Devanagari and Latin only, no therapeutic descriptions.
export const botanicals = [
// capsule: per 500 mg capsule; powder: per 100 g — both as printed on the packs.
  { name: "Ashwagandha", deva: "अश्वगंधा", latin: "Withania somnifera", capsule: "50 mg", powder: "15 g" },
  { name: "Kaunch Beej", deva: "कौंच बीज", latin: "Mucuna pruriens", capsule: "50 mg", powder: "12 g" },
  { name: "Safed Musli", deva: "सफ़ेद मूसली", latin: "Chlorophytum borivilianum", capsule: "50 mg", powder: "10 g" },
  { name: "Vidarikand", deva: "विदारीकंद", latin: "Pueraria tuberosa", capsule: "50 mg", powder: "12 g" },
  { name: "Gokhru", deva: "गोखरू", latin: "Tribulus terrestris", capsule: "50 mg", powder: "12 g" },
  { name: "Shatavari", deva: "शतावरी", latin: "Asparagus racemosus", capsule: "50 mg", powder: "10 g" },
  { name: "Baheda", deva: "बहेड़ा", latin: "Terminalia bellirica", capsule: "50 mg", powder: "8 g" },
  { name: "Harad", deva: "हरड़", latin: "Terminalia chebula", capsule: "50 mg", powder: "6 g" },
  { name: "Amla", deva: "आंवला", latin: "Phyllanthus emblica", capsule: "50 mg", powder: "10 g" },
  { name: "Shilajit", deva: "शिलाजीत", latin: "Asphaltum punjabianum", capsule: "50 mg", powder: "5 g" },
];

export function productsWith(botanical) {
  return products.filter((p) => p.ingredients.some((i) => i.startsWith(botanical.name + " ")));
}

export const listedBotanicals = () => botanicals.filter((b) => productsWith(b).length > 0);
