import { useState } from "react";
import SplitText from "../bits/SplitText";
import ProductCard from "../store/ProductCard";
import { gsap, prefersReducedMotion, useGsap } from "../../lib/motion";
import { categories, products } from "../../data/products";

// Store grid with category tabs. Every product in data/products.js appears here; new products need no changes.
export default function Collection({ onOpen }) {
  const [tab, setTab] = useState("All");
  const list = tab === "All" ? products : products.filter((p) => p.category === tab);

  const ref = useGsap((el) => {
    if (prefersReducedMotion()) return;
    gsap.from(el.querySelectorAll("[data-card]"), {
      y: 60,
      opacity: 0,
      stagger: 0.08,
      scrollTrigger: { trigger: el.querySelector("[data-grid]"), start: "top 85%", once: true },
    });
  });

  return (
    <section ref={ref} id="products" className="bg-ivory py-20 text-charcoal sm:py-28">
      <div className="shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="label text-brand-dark">Shop the range</p>
            <SplitText className="display mt-5 text-[clamp(2.4rem,4.6vw,4.4rem)] text-charcoal">
              Our <em className="font-normal italic text-gold-dark">products.</em>
            </SplitText>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-charcoal/60">
              Rati Shakti in capsule and powder form, each made with the same ten classical Ayurvedic botanicals. Add to cart and
              place your order on WhatsApp in one tap.
            </p>
          </div>

          {categories.length > 2 && (
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter products">
              {categories.map((c) => {
                const n = c === "All" ? products.length : products.filter((p) => p.category === c).length;
                return (
                  <button
                    key={c}
                    type="button"
                    role="tab"
                    aria-selected={tab === c}
                    onClick={() => setTab(c)}
                    className={`h-10 rounded-full border px-4 text-[10.5px] sm:h-11 sm:px-5 sm:text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors duration-300 ${
                      tab === c ? "border-forest bg-forest text-ivory" : "border-charcoal/15 text-charcoal/70 hover:border-forest hover:text-charcoal"
                    }`}
                  >
                    {c} <span className={tab === c ? "text-gold-light" : "text-charcoal/40"}>({n})</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <ul data-grid className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {list.map((p) => (
            <li key={p.id}>
              <ProductCard product={p} onOpen={onOpen} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
