# Charak Ayurveda v5: Store-style homepage

Goal: when the client first opens the site, it should feel full and look like a real Ayurvedic brand store.
The work covers the hero, products, offers and About. The lower sections (Doctor CTA, Why choose, Botanicals,
Heritage, Career, Associate, Contact, FAQ) stay, with small copy updates.

References studied: swadeshiayurved.com, parvayurveda.com, drvaidyas.com. All three share the same pattern:
an announcement bar, a header with cart, search and WhatsApp, a banner slider, a priced product grid with
Add to cart, combos, trust icons, a brand story and a big footer.

---

## 1. Decisions (Dec 2026)

| Topic | Decision |
| --- | --- |
| Products | The 4 real Rati Shakti packs are 4 separate products: Capsule (Emerald pack), Capsule (Ivory pack), Powder (Royal jar), Powder (Family tub). |
| Images | Only the photos in `src/assets/rati_shakti/` are real. The Gemini pack renders were wrong and have been removed. The web copies in `src/assets/img/real/` are the same photos with the grey backdrop lifted to white and the generator watermark removed, so they blend onto any tint (`mix-blend-multiply`). |
| Price | Default **₹3,000** per pack (`store.defaultPrice`). The printed MRP on the tub is ₹2,999, so confirm the price with the client. |
| GST | **5%**, added on top of the price (`store.pricesIncludeGst = false`). The cart shows Subtotal, GST (5%) and Total. Set `pricesIncludeGst: true` if prices should include GST. |
| Checkout | Cart in `localStorage`. **"Place order on WhatsApp"** sends every line, GST and the total, and asks for name, address and pin code. No payment gateway in phase 1. |
| Offers | 3 combo offers. These are **demo values** for the client to confirm: Capsule + Powder ₹5,400; 2 × Capsule ₹5,600; complete range ₹10,500. "Worth" is the sum of pack prices. |
| Claims | Copy uses only pack wording ("Strength · Energy · Vitality", ingredients, directions). No ratings, review counts, "bestseller" or sales stats until real data exists. No cure or performance claims. |

## 2. Built

| # | Piece | Where |
| --- | --- | --- |
| 1 | Announcement ticker above the header | `components/store/AnnouncementBar.jsx`, lines in `data/store.js` |
| 2 | Header: Shop / Offers / About / Associate / Career / Contact, plus WhatsApp and a cart button with count | `sections/Navbar.jsx`, `data/site.js → nav` |
| 3 | Hero slider: 4 slides (brand, capsule with price + Add to cart, powder, combo offers). Autoplay, pause, arrows, dots, swipe and keyboard | `sections/Hero.jsx`, `data/home.js → heroSlides` |
| 4 | Trust strip (5 icons) | `sections/TrustStrip.jsx`, `data/store.js → trustPoints` |
| 5 | Product grid with All / Capsules / Powder tabs; store cards with badge, size, price + GST note and Add to cart; 2 columns on mobile | `sections/Collection.jsx`, `store/ProductCard.jsx` |
| 6 | Quick view: pack switcher, quantity, Add to cart, Buy now, doctor link, and Description / Ingredients / How to use tabs | `sections/ProductDialog.jsx` |
| 7 | Offers & combos section | `sections/Offers.jsx`, `data/products.js → offers` |
| 8 | Cart drawer and "Added to cart" toast | `store/CartDrawer.jsx`, `lib/cart.jsx`, `lib/price.js` |
| 9 | About rewrite: real-pack collage with crest, story, 3 facts, Vision / Mission / Promise | `sections/Manifesto.jsx`, `data/home.js → about` |
| 10 | "What's inside" grid: the 10 pack botanicals with Devanagari name, Latin name and a Capsule/Powder quantity toggle (replaces the old hover list) | `sections/Botanicals.jsx`, `data/products.js → botanicals` |
| 12 | v5.1: hero rebuilt with transparent pack cut-outs on photo backdrops (slate, silk), floating fact chips, a Devanagari watermark and a savings seal | `sections/Hero.jsx`, `data/home.js` |
| 13 | v5.1: About is one horizontal card (real pack on the manuscript table, story on forest green) with hover motion | `sections/Manifesto.jsx` |
| 14 | v5.1: tapes recoloured to the pack palette (royal brown + gold foil) on their own ivory band between Products and Offers | `sections/Tapes.jsx` |
| 11 | FAQ, Why choose and footer copy updated for ordering; new share image (`public/og-image.jpg`) with the real packs | |

## 3. Still to do

| Priority | Task | Notes |
| --- | --- | --- |
| High | Client confirms prices, offers, product names and trust lines | See checklist §5 |
| High | Real product photos on a plain background (front, back, lifestyle) | A second image per product enables a hover swap and a gallery |
| Medium | Product pages `/product/:slug` with their own SEO title | Needs `react-router-dom`. `vercel.json` already rewrites to the SPA |
| Medium | Policy pages: Shipping, Returns & Refunds, Terms | Required once payments go live. Draft like `Privacy.jsx` |
| Medium | Ayurveda journal (3 educational articles) | General Ayurveda topics only, no product claims |
| Low | Testimonials section | Only with real customer reviews |
| Low | Gemini UI images: concern tiles (8 × 600²), hero backgrounds, journal covers | Scenes and herbs only. **Never redraw the packs**; composite the real photos on top |

## 3a. Gemini assets

The full brief, with prompts, file names, sizes and where each image plugs in, is in [GEMINI_ASSETS_V5.md](GEMINI_ASSETS_V5.md).
v5.2: the hero fact chips and the pack pasted onto the About photo were removed after client feedback.
The About photo stays a plain placeholder until asset A1 arrives.

## 4. Admin panel and MR app readiness

Everything the client will manage is plain data, so the admin API only needs to return the same shapes:

```js
// product (data/products.js → products[])
{ id, name, variant, category, size, badge, tagline, description, highlights[], ingredients[], directions,
  images[], theme: { deep, accent, tint }, price, mrp, inStock, concerns[], faq[] }

// offer / combo (data/products.js → offers[])
{ id, title, tag, text, items: [productId, ...], price }

// store settings (data/store.js)
{ defaultPrice, gstRate, pricesIncludeGst, checkoutNote }, announcements[], trustPoints[]

// homepage content (data/home.js)
heroSlides[], about
```

Components read only these exports. Swapping them for API calls (e.g. a `useCatalog()` hook) needs no layout changes.
Cart lines store only `{ key, qty }` and look up the price live, so admin price changes apply to carts already
in progress. Next steps for the admin:
- CRUD for products and offers, with image upload
- Store settings
- Hero slides
- Show or hide sections, and their order
- An orders table, once checkout posts to a backend instead of WhatsApp

## 5. Client checklist

- [ ] Final product names, or confirm the 4 working names
- [ ] Price and MRP per pack (default ₹3,000, while the tub label shows MRP ₹2,999). Should GST be added on top or included?
- [ ] Approve or change the 3 combo offers and their prices
- [ ] Which announcement and trust lines are true (shipping, COD, GMP, made in India…)
- [ ] Shipping charges and delivery areas
- [ ] Return and refund policy
- [ ] Registered company name, for the policy pages
- [ ] Founder or doctor name, photo and short note (optional)
- [ ] Real customer reviews (optional)
- [ ] Social media links
