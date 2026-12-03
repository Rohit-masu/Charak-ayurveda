import { BadgePercent, Plus, ShoppingBag } from "lucide-react";
import SplitText from "../bits/SplitText";
import PackImage from "../store/PackImage";
import { useCart } from "../../lib/cart";
import { gstLabel, inr, percentOff } from "../../lib/price";
import { gsap, prefersReducedMotion, useGsap } from "../../lib/motion";
import { coverImage, fullName, images, offerMrp, offers, productById } from "../../data/products";

function OfferCard({ offer, featured }) {
  const { add } = useCart();
  const items = offer.items.map(productById).filter(Boolean);
  const worth = offerMrp(offer);
  const save = worth - offer.price;
  const off = percentOff(offer.price, worth);
  // Identical packs collapse into one image with a "× n" count.
  const groups = Object.values(
    items.reduce((acc, p) => {
      acc[p.id] = acc[p.id] ? { ...acc[p.id], n: acc[p.id].n + 1 } : { p, n: 1 };
      return acc;
    }, {})
  );

  return (
    <article
      data-offer
      className={`group relative flex h-full flex-col overflow-hidden rounded-[28px] bg-paper text-charcoal transition-transform duration-700 ease-lux hover:-translate-y-1.5 ${
        featured ? "ring-2 ring-gold-light" : ""
      }`}
    >
      <div className="relative flex h-64 items-center justify-center bg-sand px-6 pt-6 sm:h-72">
        <span className="absolute left-5 top-5 z-10 rounded-full bg-forest px-3.5 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-gold-light">
          {offer.tag}
        </span>
        {off > 0 && (
          <span className="absolute right-5 top-5 z-10 grid h-16 w-16 place-items-center rounded-full bg-gold-light text-center font-display text-lg font-semibold leading-none text-charcoal shadow-md">
            {off}%
            <span className="-mt-3 block text-[9px] font-sans font-bold uppercase tracking-wider">off</span>
          </span>
        )}
        <div className="flex h-full w-full items-end justify-center">
          {groups.map(({ p, n }, i) => (
            <div key={p.id} className={`relative h-[92%] ${groups.length > 2 ? "w-[34%]" : "w-[50%]"} ${i > 0 ? "-ml-[8%]" : ""}`}>
              <PackImage src={coverImage(p)} alt={fullName(p)} />
              {n > 1 && (
                <span className="absolute bottom-[12%] right-[8%] rounded-full bg-charcoal px-2.5 py-1 text-xs font-semibold text-ivory">× {n}</span>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="font-display text-[1.7rem] leading-tight">{offer.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-charcoal/60">{offer.text}</p>
        <ul className="mt-4 space-y-1.5 border-t border-sandstone pt-4">
          {groups.map(({ p, n }) => (
            <li key={p.id} className="flex items-center gap-2.5 text-[13px] text-charcoal/75">
              <Plus size={12} className="shrink-0 text-brand-dark" />
              {n > 1 ? `${n} × ` : ""}
              {fullName(p)}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-6">
          <p className="flex flex-wrap items-baseline gap-x-2.5">
            <span className="font-display text-3xl font-medium">{inr(offer.price)}</span>
            {save > 0 && <span className="text-sm text-charcoal/45 line-through">{inr(worth)}</span>}
            <span className="text-[11px] text-charcoal/45">{gstLabel()}</span>
          </p>
          {save > 0 && <p className="mt-1 text-sm font-semibold text-brand-dark">You save {inr(save)}</p>}
          <button
            type="button"
            onClick={() => add(offer.id)}
            className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-full bg-forest text-[11px] font-semibold uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-brand-dark"
          >
            <ShoppingBag size={15} /> Add offer to cart
          </button>
        </div>
      </div>
    </article>
  );
}

export default function Offers() {
  const ref = useGsap((el) => {
    if (prefersReducedMotion()) return;
    gsap.from(el.querySelectorAll("[data-offer]"), {
      y: 70,
      opacity: 0,
      stagger: 0.12,
      scrollTrigger: { trigger: el.querySelector("[data-offers]"), start: "top 85%", once: true },
    });
  });

  if (!offers.length) return null;

  return (
    <section ref={ref} id="offers" className="relative overflow-hidden bg-forest py-20 text-ivory sm:py-28">
      {/* forest paper with gold line art at the edges; the overlay keeps the centre calm behind the cards */}
      <img src={images.offersBg} alt="" aria-hidden="true" loading="lazy" className="pointer-events-none absolute inset-0 h-full w-full object-cover" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(31,42,34,0.55),rgba(31,42,34,0.15)_75%)]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(227,199,126,0.16), transparent 70%)" }}
      />
      <div className="shell relative">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="label inline-flex items-center gap-2 text-gold-light">
              <BadgePercent size={15} /> Offers & combos
            </p>
            <SplitText className="display mt-5 text-[clamp(2.4rem,4.6vw,4.4rem)]">
              Better <em className="accent-text font-normal">together.</em>
            </SplitText>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-ivory/70">
            Combo packs at a lower price than buying each pack on its own. Add an offer to your cart and order on WhatsApp.
          </p>
        </div>

        <ul data-offers className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {offers.map((o, i) => (
            <li key={o.id}>
              <OfferCard offer={o} featured={i === offers.length - 1} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
