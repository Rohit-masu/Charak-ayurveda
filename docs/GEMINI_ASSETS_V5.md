# Gemini asset brief — Charak Ayurveda v5

These images fill the sections that still use placeholders. Generate them in Gemini, rename each file exactly as
listed, and drop it into `src/assets/img/v5/`. The code changes are small (one import per image), and they are
listed against each asset.

## Rules for every image

1. **No text, no logos, no watermarks.** Crop out Gemini's ✦ corner mark if it appears.
2. **Do not let Gemini draw the Rati Shakti packaging.** It gets the label wrong. Assets marked
   *"empty space"* leave room for the real pack, which the code places on top. Assets marked *"with real pack"*
   use Gemini's image-editing mode with the real photo uploaded (see A1).
3. Same look across the set:
   - Warm natural light from the left
   - Cream, emerald green and antique-gold palette
   - Real Ayurvedic props: ashwagandha roots, neem leaves, saffron, cardamom, brass mortar, palm-leaf manuscript
   - Premium editorial feel, shallow depth of field
4. Export WebP (or high-quality JPG) at the exact size given. Keep the most important subject away from the edges.

Real pack photos to upload as references: `src/assets/rati_shakti/rati_gb.jpeg` (green capsule),
`rati_gw.jpeg` (ivory capsule), `rati_rb.jpeg` (black/red powder), `rati_rw.jpeg` (white tub).

---

## Priority 1 — needed for the client demo

### A1 · About section photo — `about-story.webp` · 1200×1400 (portrait)
Section: About card, left half (`sections/Manifesto.jsx`). It replaces the manuscript placeholder.

**Option A, recommended (with real pack).** Upload `rati_gb.jpeg`, then:
> Place this exact product box and bottle, unchanged — keep every letter, colour and graphic of the packaging
> exactly as in the photo — standing on a warm cream travertine table. Behind them, slightly out of focus: a
> bundle of old palm-leaf manuscripts tied with jute string, a small brass mortar and pestle, a few neem leaves,
> green cardamom pods and saffron strands scattered on the table. Soft morning light from the left, gentle
> natural shadows, a cream plaster wall in the background. Portrait composition, products in the lower-left
> third, premium Ayurvedic editorial photography, no added text.

Check the result: the label must still read "Rati Shakti / CAPSULE / STRENGTH • ENERGY • VITALITY / 30 CAPSULES".
If any letter changed, regenerate or use option B.

**Option B (no pack):**
> Portrait still life: a bundle of old palm-leaf Ayurvedic manuscripts tied with jute string on a warm cream
> travertine table, a brass mortar and pestle, a few neem leaves, green cardamom pods and saffron strands. Soft
> morning light from the left, cream plaster wall behind, shallow depth of field. Leave the lower-left third of
> the table clear and evenly lit. Premium Ayurvedic editorial photography, no text, no products.

### H1 · Hero backdrop, light — `hero-light.webp` · 1920×1000 · mobile `hero-light-m.webp` · 900×1200
Section: hero slide 2 (capsule). Empty space.
> Wide product-photography backdrop: warm cream travertine surface with a soft cream wall behind, morning light
> from the left. A few ashwagandha roots, neem sprigs and saffron strands only along the far-right edge and the
> top-right corner. The centre-right foreground is an empty, flat, evenly lit surface for placing products. Left
> 40% of the frame is calm and plain (text goes there). Premium, minimal, no text, no products.

Mobile: same, portrait, with the empty surface in the lower half and the plain area at the top.

### H2 · Hero backdrop, dark green — `hero-emerald.webp` · 1920×1000 · mobile `hero-emerald-m.webp` · 900×1200
Section: hero slide 1 (brand) or 4 (offers). Empty space.
> Dark emerald-green velvet softly draped over a dark walnut surface, warm golden rim light from the right, a
> brass mortar and a few dried herbs out of focus at the far right edge. The centre-right foreground is an empty
> flat area for products. The left 40% is dark and plain for text. Luxurious, moody, premium Ayurvedic mood, no
> text, no products.

### H3 · Hero backdrop, royal powder — `hero-royal.webp` · 1920×1000 · mobile `hero-royal-m.webp` · 900×1200
Section: hero slide 3 (powder). It replaces the plain maroon silk. Empty space.
> Deep black slate surface with warm amber and red rim light, a few saffron strands, shilajit resin pieces and a
> small brass spoon of herbal powder at the far right edge. The centre-right foreground is empty and flat for
> products; the left 40% is dark and plain for text. Rich, premium, no text, no products.

---

## Priority 2 — makes the page fuller (can follow after the demo)

### O1 · Offers backdrop — `offers-bg.webp` · 1920×900
Section: Offers & combos background.
> Dark forest-green handmade paper texture with subtle antique-gold botanical line art (neem leaves, lotus
> motifs) only around the edges, a calm empty centre. Flat, top-down, no text.

### C1–C8 · Shop-by-concern tiles — `concern-<id>.webp` · 600×600
Section: Shop by concern (it replaces the icon circles). One file per id:
`vitality`, `digestive`, `joint`, `energy`, `balance`, `hair`, `kids`, `weight`.
> Minimal Ayurvedic still life centred on a plain cream background, soft shadow, same light and framing across
> the whole set, no text. Subject: [vitality: ashwagandha roots and a brass bowl / digestive: fennel seeds and
> fresh ginger / joint: fresh turmeric roots / energy: brahmi leaves in a small bowl / balance: triphala fruits
> (amla, harad, baheda) / hair: bhringraj leaves and a small oil bowl / kids: almonds, dates and a glass of milk /
> weight: green tea leaves and a lemon slice].

### I1–I10 · Ingredient cards — `herb-<name>.webp` · 500×500
Section: "Ten classical botanicals" grid. One per botanical:
`ashwagandha`, `kaunch-beej`, `safed-musli`, `vidarikand`, `gokhru`, `shatavari`, `baheda`, `harad`, `amla`, `shilajit`.
> Top-down photo of [ingredient — ashwagandha root / kaunch beej seeds / safed musli roots / dried vidarikand
> slices / gokhru fruits / shatavari roots / baheda fruits / harad fruits / fresh amla / shilajit resin] in a
> small brass bowl on a cream linen cloth, soft daylight, same framing for the whole set, no text.

---

## Hand-over

1. Put the files in `src/assets/img/v5/` with the names above. Send only the ones that are ready; each slot keeps
   its current placeholder until its file arrives.
2. Wiring, done by us:
   - **A1** — import into `data/products.js → images.about` and use it in `Manifesto.jsx`.
   - **H1–H3** — add to `images` and set `scene` on the slide in `data/home.js`. Mobile files go through a `<picture>` source.
   - **O1** — background image on `sections/Offers.jsx`.
   - **C / I** — add an `image` field to each concern and botanical in `data/products.js`. The cards show it when present.
