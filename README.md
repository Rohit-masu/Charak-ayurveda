# Charak Ayurveda — landing page

React 18 + Vite + Tailwind, animated with GSAP (ScrollTrigger, SplitText) and Lenis smooth scroll.

```bash
npm install
npm run dev      # http://localhost:5174
npm run lint
npm run build    # static files in dist/ — upload to Hostinger public_html
```

Run these with Node from inside WSL (nvm), not the Windows install — `node_modules` built on one
OS will not run on the other.

## Where to edit

| What | File |
| --- | --- |
| Brand copy, contact details, nav, FAQ, disclaimer | `src/data/site.js` |
| Products, prices, ingredients, offers/combos, concerns, botanicals | `src/data/products.js` |
| Default price, GST rate, GST inclusive/exclusive, announcement bar, trust strip | `src/data/store.js` |
| Hero slides and About copy | `src/data/home.js` |
| A product's own colours (card accent, stage tint) | `theme` on the product in `src/data/products.js` |
| Real pack photos (originals) / processed web copies | `src/assets/rati_shakti/` / `src/assets/img/real/` |
| Career openings and steps | `careers` in `src/data/site.js` |
| Site colours (ivory / charcoal / bronze) and fonts | `tailwind.config.js` |
| Section images (WebP, placeholders) | `src/assets/img/v3/` — see `docs/GEMINI_ASSET_BRIEF.md` |
| Store plan, cart and checkout notes | `docs/V5_STORE_PLAN.md` |
| Navbar mega-menu panels | `menu` key on `nav` items in `src/data/site.js` |

Page order lives in `src/App.jsx`. Reusable animation pieces (split text, scroll-velocity marquee,
scroll reveal, magnet, circular text, spotlight card, cursor) are in `src/components/bits/`.

## Content rules

Product wording comes only from what is printed on the packs. Do not add benefits, prices,
certifications or testimonials unless the client supplies them — see `docs/brand-brief.md` for the
full compliance rules. The contact details in `site.js` still need client confirmation. The enquiry
form opens WhatsApp with a prefilled message; there is no form backend yet.

The v3 re-theme plan is in `docs/REDESIGN_PLAN.md`. Product images are concept visuals until real photos arrive — set
`concept: false` on a product once its real photos are in. The previous v1 site and the earlier v2 draft are preserved
under the `v1-archive` git tag.
