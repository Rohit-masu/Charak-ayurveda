import ScrollReveal from "../bits/ScrollReveal";
import ArrowLink from "../ui/ArrowLink";
import ProductShot from "../ui/ProductShot";
import { gsap, prefersReducedMotion, useGsap } from "../../lib/motion";
import { coverImage, products } from "../../data/products";

const product = products[0];

// Brand-level facts only: where the name comes from, what is on the pack, and how to reach us.
const points = [
  { k: "Our name", v: "Taken from the Charaka Samhita, one of the classical texts of Ayurveda." },
  { k: "On every pack", v: "Ingredients and directions are printed plainly, so you know what you are choosing." },
  { k: "Before you choose", v: "Speak to our BAMS doctor on WhatsApp, free of charge." },
];

export default function Manifesto() {
  const ref = useGsap((el) => {
    if (prefersReducedMotion()) return;
    gsap.fromTo(
      "[data-float-pack]",
      { yPercent: 12 },
      { yPercent: -12, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } }
    );
    gsap.from(el.querySelectorAll("[data-point]"), {
      y: 30,
      opacity: 0,
      stagger: 0.1,
      scrollTrigger: { trigger: el.querySelector("[data-points]"), start: "top 85%", once: true },
    });
  });

  return (
    <section ref={ref} id="about" className="relative overflow-hidden bg-ivory py-24 text-charcoal sm:py-36">
      <div className="shell grid grid-cols-12 gap-y-14 lg:gap-x-10">
        <div className="col-span-12 flex items-center justify-between">
          <p className="label text-brand-dark">Chapter 01 — About Charak Ayurveda</p>
          <p className="font-deva text-lg text-brand-dark">चरक आयुर्वेद</p>
        </div>

        <div className="col-span-12 lg:col-span-7">
          <ScrollReveal
            className="font-display text-[clamp(1.9rem,3.4vw,3.4rem)] font-light leading-[1.1] tracking-[-0.015em]"
            accent={["everyday", "clearly"]}
            accentClassName="italic text-brand-dark"
            text="Charak Ayurveda brings classical Ayurveda to everyday life, with formulations that are made carefully and explained clearly."
          />
          <p className="mt-8 max-w-xl text-[15px] leading-relaxed text-charcoal/70">
            We are a focused Ayurvedic brand, not a long catalogue. Each formulation carries its full ingredient list and directions on
            the pack, and our team is a WhatsApp message away for customers, doctors, chemists and distributors alike.
          </p>

          <dl data-points className="mt-12 grid gap-6 border-t border-sandstone pt-8 sm:grid-cols-3">
            {points.map((p) => (
              <div key={p.k} data-point>
                <dt className="label text-brand-dark">{p.k}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-charcoal/70">{p.v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-10">
            <ArrowLink href="#products" variant="dark">
              See {product.name}
            </ArrowLink>
          </div>
        </div>

        <div className="relative col-span-12 lg:col-span-5">
          <div data-float-pack className="relative mx-auto aspect-[4/5] w-full max-w-[440px] overflow-hidden rounded-[28px] border border-sandstone bg-sand">
            <ProductShot src={coverImage(product)} alt={`${product.name} pack`} className="absolute inset-[8%]" />
          </div>
        </div>
      </div>
    </section>
  );
}
