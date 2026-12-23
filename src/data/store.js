// Store settings. These move to the admin panel later; keep components reading from here.
export const store = {
  // Default selling price for a product with no price of its own (client, Dec 2026).
  defaultPrice: 3000,
  // GST on Ayurvedic medicines. Shown as its own line in the cart.
  gstRate: 5,
  // false: product prices are before GST and the cart adds GST on top.
  // true:  product prices already include GST and the cart shows the GST part inside the total.
  // Product prices are MRPs (client, Dec 2026). MRP already includes all taxes, so GST must not be added on top.
  pricesIncludeGst: true,
  // Line under the cart total. Shipping and payment are confirmed on WhatsApp in phase 1 (no payment gateway yet).
  checkoutNote: "Our team confirms delivery and payment with you on WhatsApp.",
};

// Scrolling bar above the header. Keep every line true — confirm with the client before adding shipping or COD claims.
export const announcements = [
  "Free consultation with our BAMS doctor",
  "Order in one tap on WhatsApp",
  "Ayurvedic formulations by Charak Ayurveda",
  "Ingredients printed on every pack",
  "Combo offers now live",
];

// Icon strip under the hero. `icon` keys map to lucide icons in components/sections/TrustStrip.jsx.
export const trustPoints = [
  { icon: "leaf", title: "Ayurvedic formulations", text: "Ten classical botanicals" },
  { icon: "stethoscope", title: "Free BAMS consultation", text: "Ask before you choose" },
  { icon: "message", title: "Easy WhatsApp ordering", text: "Order in one message" },
  { icon: "scroll", title: "Ingredients on the pack", text: "Nothing hidden" },
  { icon: "india", title: "Made in India", text: "Rooted in the Charaka Samhita" },
];
