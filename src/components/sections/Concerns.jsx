import { Baby, Bone, Brain, Droplets, Flame, PersonStanding, Salad, Scale } from "lucide-react";
import SplitText from "../bits/SplitText";
import { gsap, prefersReducedMotion, scrollToHash, useGsap } from "../../lib/motion";
import { concerns, minLiveConcerns, productsFor } from "../../data/products";

const icons = {
  flame: Flame,
  digestive: Salad,
  joint: Bone,
  energy: Brain,
  balance: PersonStanding,
  hair: Droplets,
  kids: Baby,
  weight: Scale,
};

// "Shop by concern": photo roundels (or an icon when a concern has no `image`) from data/products.js `concerns`.
// One product opens its details, several scroll to the collection, none shows "Coming soon".
export default function Concerns({ onOpen }) {
  const ref = useGsap((el) => {
    if (prefersReducedMotion()) return;
    gsap.from(el.querySelectorAll("[data-concern]"), {
      y: 40,
      opacity: 0,
      stagger: 0.06,
      scrollTrigger: { trigger: el.querySelector("[data-concerns]"), start: "top 85%", once: true },
    });
  });

  const live = concerns.filter((c) => productsFor(c).length > 0).length;

  const choose = (list) => (list.length === 1 ? onOpen(list[0], 0) : scrollToHash("#products"));

  if (live < minLiveConcerns) return null;

  return (
    <section ref={ref} id="concerns" className="bg-sand py-24 text-charcoal sm:py-32">
      <div className="shell text-center">
        <p className="label text-brand-dark">Shop by concern</p>
        <SplitText className="display mx-auto mt-6 max-w-4xl text-[clamp(2.4rem,4.6vw,4.6rem)] text-charcoal">
          Ayurvedic wellness, <em className="font-normal italic text-gold-dark">by concern.</em>
        </SplitText>
        <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-charcoal/60">
          Find Charak Ayurveda formulations for the wellness needs that matter to you. More ranges are on the way.
        </p>

        <ul data-concerns className="mx-auto mt-16 grid max-w-6xl grid-cols-2 gap-x-4 gap-y-12 sm:grid-cols-4 xl:grid-cols-8">
          {concerns.map((c) => {
            const Icon = icons[c.icon];
            const list = productsFor(c);
            const live = list.length > 0;
            return (
              <li key={c.id} data-concern>
                <button
                  type="button"
                  disabled={!live}
                  onClick={() => choose(list)}
                  className="group mx-auto flex flex-col items-center disabled:cursor-default"
                >
                  {c.image ? (
                    <span
                      className={`relative block aspect-square w-28 overflow-hidden rounded-full bg-paper outline-dashed outline-1 outline-offset-[5px] transition-[transform,outline-offset] duration-700 ease-lux sm:w-32 xl:w-[7.25rem] 2xl:w-32 ${
                        live
                          ? "shadow-[0_18px_30px_-18px_rgba(31,42,34,0.55)] outline-gold/70 group-hover:-translate-y-1.5 group-hover:outline-offset-[9px]"
                          : "outline-charcoal/15"
                      }`}
                    >
                      <img
                        src={c.image}
                        alt=""
                        loading="lazy"
                        width="600"
                        height="600"
                        className={`h-full w-full scale-[1.3] object-cover transition-[transform,filter,opacity] duration-700 ease-lux ${
                          live ? "group-hover:scale-[1.45]" : "opacity-75 grayscale-[35%]"
                        }`}
                      />
                    </span>
                  ) : (
                    <span
                      className={`grid aspect-square w-28 place-items-center rounded-full outline-dashed outline-1 outline-offset-[5px] transition-[transform,outline-offset,background-color] duration-700 ease-lux sm:w-32 xl:w-[7.25rem] 2xl:w-32 ${
                        live
                          ? "bg-forest text-gold-light outline-gold/70 group-hover:-translate-y-1.5 group-hover:bg-graphite-light group-hover:outline-offset-[9px]"
                          : "bg-sandstone/70 text-charcoal/45 outline-charcoal/15"
                      }`}
                    >
                      <Icon size={44} strokeWidth={1.25} className={live ? "transition-transform duration-700 ease-lux group-hover:scale-110" : ""} />
                    </span>
                  )}
                  <span className="mt-5 font-display text-xl leading-tight text-charcoal">{c.label}</span>
                  <span className={`mt-1 text-xs ${live ? "text-charcoal/50 group-hover:text-brand-dark" : "text-gold-dark"}`}>
                    {live ? `${list.length} ${list.length === 1 ? "product" : "products"}` : "Coming soon"}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
