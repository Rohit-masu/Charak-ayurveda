// Homepage content blocks. Each block is plain data so the admin panel can edit it later.
import { asset, offerMrp, offers } from "./products";

const bestSaving = Math.max(0, ...offers.map((o) => offerMrp(o) - o.price));

// Hero slides (editable from the admin panel later).
// scene: "slate" | "silk" | null (photo backdrop from data/products.js images; null uses `bg`)
// packs: product ids shown as transparent cut-outs (only products with a `cutout` image)
// chips (optional): [{ icon, text, pos }] small floating facts around the packs — removed for now (client feedback)
// dark: light text on a dark backdrop
// image (optional): full Gemini banner with the real packs already in it (docs/GEMINI_ASSETS_V5.md, H1–H4).
//   When present it replaces scene, watermark and the cut-outs; on mobile it shows cropped to a square below the text.
export const heroSlides = [
  {
    id: "brand",
    dark: true,
    image: asset("hero-brand"),
    scene: "slate",
    bg: "#151a17",
    label: "Charak Ayurveda · चरक आयुर्वेद",
    title: ["The wisdom of Ayurveda,", "carried forward."],
    text: "Rati Shakti, made with ten classical Ayurvedic botanicals — in capsule and powder form. Now available to order online.",
    packs: ["rati-shakti-capsule-emerald", "rati-shakti-powder-royal"],
    cta: { label: "Shop now", href: "#products" },
    secondary: { label: "View offers", href: "#offers" },
  },
  {
    id: "capsule",
    image: asset("hero-capsule"),
    bg: "radial-gradient(ellipse at 72% 50%, #F4F7EE 0%, #DCE7D3 55%, #C9DABF 100%)",
    watermark: "रति शक्ति",
    label: "New launch",
    title: ["Rati Shakti", "Capsule."],
    text: "Strength · Energy · Vitality. Thirty 500 mg capsules with Ashwagandha, Safed Musli, Shilajit and seven more classical botanicals.",
    packs: ["rati-shakti-capsule-emerald"],
    cta: { label: "Add to cart", product: "rati-shakti-capsule-emerald" },
    secondary: { label: "View details", open: "rati-shakti-capsule-emerald" },
    showPrice: "rati-shakti-capsule-emerald",
  },
  {
    id: "powder",
    dark: true,
    image: asset("hero-powder"),
    scene: "silk",
    bg: "#2a1418",
    label: "Rati Shakti Powder",
    title: ["Ten botanicals,", "one spoonful."],
    text: "Strength · Stamina · Vitality. 100 g of Rati Shakti powder — Ashwagandha, Kaunch Beej, Shilajit and more, as printed on the pack.",
    packs: ["rati-shakti-powder-royal"],
    cta: { label: "Add to cart", product: "rati-shakti-powder-royal" },
    secondary: { label: "View details", open: "rati-shakti-powder-royal" },
    showPrice: "rati-shakti-powder-royal",
  },
  {
    id: "offers",
    dark: true,
    image: asset("hero-offers"),
    bg: "radial-gradient(ellipse at 70% 45%, #2F5A41 0%, #1F3A2B 55%, #142319 100%)",
    label: "Combo offers",
    title: bestSaving > 0 ? ["Save up to", `₹${bestSaving.toLocaleString("en-IN")} on combos.`] : ["Combo offers,", "now live."],
    text: "Pair the capsule with the powder, stock up for two months, or take the complete Rati Shakti range.",
    packs: ["rati-shakti-capsule-emerald", "rati-shakti-powder-royal"],
    seal: bestSaving > 0 ? `Save ₹${bestSaving.toLocaleString("en-IN")}` : "",
    cta: { label: "See all offers", href: "#offers" },
    secondary: { label: "Ask our doctor", doctor: true },
  },
];

// About section ("About us" chapter).
export const about = {
  label: "About Charak Ayurveda",
  title: ["Born from the Charaka Samhita.", "Made for today."],
  paragraphs: [
    "Charak Ayurveda takes its name from Acharya Charaka, whose Charaka Samhita is one of the founding texts of Ayurveda. Our crest — an open book between neem leaves — comes from that tradition, and it is the standard we hold our range to.",
    "We make focused Ayurvedic formulations from classical botanicals, print every ingredient on the pack, and keep a BAMS doctor one message away for anyone who wants advice before choosing. Doctors, chemists and distributors work with our team directly.",
  ],
  facts: [
    { value: "10", label: "classical botanicals in Rati Shakti" },
    { value: "4", label: "packs in the Rati Shakti range" },
    { value: "Free", label: "consultation with our BAMS doctor" },
  ],
  pillars: [
    {
      icon: "eye",
      title: "Our vision",
      text: "To carry classical Ayurveda into everyday life with honest formulations people can understand and trust.",
    },
    {
      icon: "target",
      title: "Our mission",
      text: "Make Ayurvedic products with clearly listed classical ingredients, offer free guidance from a qualified Ayurvedic doctor, and grow with doctors, chemists and distributors across India.",
    },
    {
      icon: "heart",
      title: "Our promise",
      text: "Every ingredient printed on the pack. No hidden blends and no exaggerated claims — just Ayurveda, made with care.",
    },
  ],
};
