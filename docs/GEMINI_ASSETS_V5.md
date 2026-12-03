# Gemini asset brief — Charak Ayurveda v5

These images fill the sections that still use placeholders. Generate them in Gemini, rename each file exactly as
listed, and drop it into `src/assets/img/v5/`. We remove the ✦ watermark, crop, and convert to `.webp`. The
code already looks for each file name: once the file is there, it shows up on the site with no code change.

## Status (4 Dec 2026)

| Asset | Status |
| --- | --- |
| O1 offers-bg | ✅ Live on the Offers section |
| C1–C8 concern tiles | ✅ Live on Shop by concern |
| I1–I10 herbs | ⏳ 2 of 10 received (ashwagandha, kaunch-beej). Held back until all 10 arrive, so the grid stays consistent |
| H1–H3 hero banners (brand, capsule, powder) | ✅ Live. Small icon captions on the powder pack are slightly garbled by Gemini; the main label is correct |
| H4 hero-offers | ➖ Not used: the combo shot went to the About card instead (client call). The offers slide keeps the cut-out look |
| A1 about-story | ✅ Live: the all-four-packs combo shot, cropped to 4:5 with the wall extended upward |

Originals go in `src/assets/img/v5/source/` (gitignored). The processed `.webp` files sit in `src/assets/img/v5/`.

---

## Round 2: 5 images with the real product (hero × 4, About × 1)

The current hero (cut-out packs on a separate background) looks pasted on. These 5 images are full photographs
with the real packs **inside the scene**. They are made in Gemini's **image-editing mode**: upload the real pack
photo, then paste the prompt.

### How to make each one

1. Start a new Gemini chat for each image, so one scene does not bleed into the next.
2. Upload the real pack photo(s) listed for that image, from `src/assets/rati_shakti/`:
   - `rati_gb.jpeg`: green capsule box and bottle
   - `rati_gw.jpeg`: ivory capsule
   - `rati_rb.jpeg`: black/red powder box and jar
   - `rati_rw.jpeg`: white powder tub
3. Paste the **product lock** line first, then the image's prompt.
4. **Check the label before saving.** Zoom in and compare it letter by letter with the uploaded photo:
   - Capsule: "Rati Shakti / CAPSULE / STRENGTH • ENERGY • VITALITY / AYURVEDIC SUPPLEMENT / 30 CAPSULES"
   - Powder: "Rati Shakti / POWDER / 100 Gram", plus the same icons
   - Crest logo, colours and borders the same

   If any letter, colour or shape changed, say *"the packaging changed — keep it exactly like the uploaded
   photo"* and regenerate. Do not keep an image with a wrong label.
5. Save it with the file name given and drop it into `src/assets/img/v5/`.

**Product lock (paste before every prompt):**
> Use the uploaded product photo exactly as it is. Do not redraw, retype, recolour, resize or restyle the
> packaging: every letter, colour, border, logo and graphic must stay identical to the photo. Only build the
> scene around the products, with natural contact shadows and light that matches the scene.

### Layout rules for the 4 hero banners (they must fit the slider)

```
 ┌──────────────────────────────────────────────────────────┐
 │                         │                                │
 │   LEFT 45 %             │        PRODUCTS                │
 │   plain, empty,         │     centred ~70 % across,      │
 │   same tone             │     ~55 % of frame height,     │
 │   (website text         │     vertically centred         │
 │    goes here)           │                                │
 │                         │                                │
 └──────────────────────────────────────────────────────────┘
   16:9 landscape · keep products away from the top and bottom 15 %
```

- **Landscape 16:9**, as large as Gemini allows.
- **Left 45%: plain and empty.** The heading, text and buttons sit on top of it. No props or bright light there.
- **Products in the right half**, centred at about 70% across. Keep them well inside the frame. On mobile the
  site shows a 4:3 crop from the right edge, so nothing important may touch the right edge.
- **Top and bottom 15% stay calm.** Wide screens crop them a little, and the slider dots sit at the bottom.
- Same light and quality across all four, so the slider feels like one set.

### H1 · Brand slide — `hero-brand.png` · upload `rati_gb.jpeg` + `rati_rb.jpeg`
> Premium Ayurvedic product photograph, 16:9 landscape. The green Rati Shakti Capsule box with its amber bottle
> and the black-and-red Rati Shakti Powder box with its jar, standing together as one group on a dark textured
> black slate surface. The group sits in the right half of the frame, centred at about 70% across, about 55% of
> the frame height. Behind and to the right of the products, softly out of focus: a few dried ashwagandha
> roots, saffron strands and a small brass bowl. Warm golden rim light from the right, soft natural shadows. The
> left 45% of the frame is plain dark slate fading to near-black, completely empty. No added text, no logos, no
> watermark.

### H2 · Capsule slide (light) — `hero-capsule.png` · upload `rati_gb.jpeg`
> Premium Ayurvedic product photograph, 16:9 landscape, bright and fresh. The green Rati Shakti Capsule box with
> its amber bottle beside it, standing on a warm cream travertine surface in front of a soft sage-green plaster
> wall. The products sit in the right half, centred at about 70% across, about 55% of the frame height. Around
> their base, sparingly: fresh neem sprigs, two ashwagandha roots and a few green cardamom pods. Soft morning
> light from the left, gentle natural shadows, shallow depth of field. The left 45% is a calm, plain sage-cream
> wall and surface, completely empty. No added text, no logos, no watermark.

### H3 · Powder slide (royal) — `hero-powder.png` · upload `rati_rb.jpeg`
> Premium Ayurvedic product photograph, 16:9 landscape, rich and moody. The black-and-red Rati Shakti Powder box
> with its jar beside it, standing on a deep black slate surface. The products sit in the right half, centred at
> about 70% across, about 55% of the frame height. Next to them: a small brass spoon of light-brown herbal
> powder, a few saffron strands and two pieces of shilajit resin. Warm amber and deep red rim light from the
> right. The left 45% is plain, very dark maroon-black, completely empty. No added text, no logos, no watermark.

### H4 · Combo offers slide — `hero-offers.png` · upload all four: `rati_gb`, `rati_gw`, `rati_rb`, `rati_rw`
> Premium Ayurvedic product photograph, 16:9 landscape. All four Rati Shakti packs from the uploaded photos —
> the green capsule box and bottle, the ivory capsule pack, the black-and-red powder box and jar, and the white
> powder tub — arranged as one neat gift group on dark emerald-green velvet over a walnut surface. The group
> sits in the right half, centred at about 70% across, about 50% of the frame height. Leave clear space above
> the group (a price badge goes there). Warm golden light from the right, a few dried herbs and a brass bowl
> softly out of focus at the far right edge. The left 45% is plain, deep forest green, completely empty. No added
> text, no logos, no watermark.

If four packs at once keep coming out with wrong labels, use only `rati_gb` + `rati_rb` (capsule + powder).

### A1 · About section photo — `about-story.png` · upload `rati_gb.jpeg`

It fills the left half of the About card. That box is **portrait (about 4:5)** on desktop and **nearly square** on
mobile, and a small "Since the Charaka Samhita" badge sits in its **top-left corner**.

```
 ┌──────────────────┐
 │ [badge]   calm   │
 │                  │
 │  ┌────────────┐  │
 │  │  products  │  │   everything important inside
 │  │ + manuscr. │  │   the central square
 │  └────────────┘  │
 │                  │
 └──────────────────┘
   4:5 portrait
```

> Premium Ayurvedic still-life photograph, 4:5 portrait. The green Rati Shakti Capsule box with its amber bottle,
> standing on a warm cream travertine table, slightly right of centre and a little below the middle. Just behind
> and around them: a bundle of old palm-leaf manuscripts tied with jute string, a small brass mortar and pestle,
> a few neem leaves, green cardamom pods and saffron strands. Keep the products and props together in the
> centre of the frame, inside the central square, with comfortable space on all sides. The top-left corner is a
> calm, plain cream plaster wall. Soft morning light from the left, gentle natural shadows, shallow depth of
> field. No added text, no logos, no watermark.

---

## Rules for the other images (no product)

1. **No text, no logos, no watermarks.** Crop out Gemini's ✦ corner mark if it appears.
2. Same look across the set:
   - Warm natural light from the left
   - Cream, emerald green and antique-gold palette
   - Real Ayurvedic props: ashwagandha roots, neem leaves, saffron, cardamom, brass mortar, palm-leaf manuscript
   - Premium editorial feel, shallow depth of field

### O1 · Offers backdrop — `offers-bg` ✅ done

### C1–C8 · Shop-by-concern tiles — `concern-<id>` ✅ done

### I1–I10 · Ingredient cards — `herb-<name>.png` · square
Section: "Ten classical botanicals" grid. One per botanical. Still needed (8):
`safed-musli`, `vidarikand`, `gokhru`, `shatavari`, `baheda`, `harad`, `amla`, `shilajit`.
Already done: `ashwagandha`, `kaunch-beej`.
> Top-down photo of [ingredient — safed musli roots / dried vidarikand slices / gokhru fruits / shatavari roots /
> baheda fruits / harad fruits / fresh amla / shilajit resin] in a small brass bowl on a cream linen cloth, soft
> daylight, same framing for the whole set, no text.

Tip: upload `src/assets/img/v5/herb-ashwagandha.webp` as a style reference, so the bowl, cloth and framing match.

---

## Hand-over

1. Drop the PNGs into `src/assets/img/v5/` with the names above. Send only the ones that are ready.
2. We then:
   - remove the watermark, crop and convert each to `.webp`;
   - move the original to `source/`.
3. The code picks each file up by name (`asset("hero-brand")` and so on in `data/home.js` and `data/products.js`):
   - **H1–H4:** the slide shows the full banner. The website text stays real text on top of it. On mobile the
     packs show as a square crop below the text. A slide without a banner keeps its current cut-out look.
   - **A1:** it replaces the manuscript placeholder in the About card.
   - **I1–I10:** they go live once all 10 are in.
