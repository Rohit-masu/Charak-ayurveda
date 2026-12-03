import { BookOpen, ScrollText, Stethoscope } from "lucide-react";
import SplitText from "../bits/SplitText";
import ArrowLink from "../ui/ArrowLink";
import ProductShot from "../ui/ProductShot";
import { gsap, prefersReducedMotion, useGsap } from "../../lib/motion";
import { coverImage, products } from "../../data/products";
import { doctor } from "../../data/site";

const product = products[0];

// Short, scannable "About us" in the style of an Ayurvedic brand site: one line of copy and three badges.
// Brand-level facts only — no health claims.
const badges = [
  { icon: BookOpen, text: "Inspired by the Charaka Samhita" },
  { icon: ScrollText, text: "Ingredients printed on every pack" },
  { icon: Stethoscope, text: doctor.free ? "Free BAMS doctor advice" : "BAMS doctor advice" },
];

export default function Manifesto() {
  const ref = useGsap((el) => {
    if (prefersReducedMotion()) return;
    gsap.fromTo(
      "[data-float-pack]",
      { yPercent: 8, rotate: -3 },
      { yPercent: -8, rotate: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } }
    );
    gsap.from(el.querySelectorAll("[data-badge]"), {
      y: 24,
      opacity: 0,
      stagger: 0.1,
      scrollTrigger: { trigger: el.querySelector("[data-badges]"), start: "top 90%", once: true },
    });
  });

  return (
    <section ref={ref} id="about" className="relative overflow-hidden bg-ivory py-24 text-charcoal sm:py-32">
      <div className="shell grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <p className="label text-brand-dark">Chapter 01 — About us</p>
          <SplitText className="display mt-6 text-[clamp(2.6rem,5vw,4.8rem)] text-charcoal">
            Classical Ayurveda,
            <br />
            <em className="font-normal italic text-gold-dark">for everyday life.</em>
          </SplitText>
          <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-charcoal/70 sm:text-base">
            Charak Ayurveda takes its name from the Charaka Samhita. We make a focused range of Ayurvedic formulations, with every
            ingredient listed on the pack.
          </p>

          <ul data-badges className="mt-10 grid gap-3 sm:grid-cols-3">
            {badges.map(({ icon: Icon, text }) => (
              <li key={text} data-badge className="flex items-center gap-3 rounded-2xl border border-sandstone bg-paper p-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-sand text-gold-dark">
                  <Icon size={18} strokeWidth={1.5} />
                </span>
                <span className="text-[13px] font-medium leading-snug text-charcoal/80">{text}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <ArrowLink href="#products" variant="dark">
              See {product.name}
            </ArrowLink>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[420px] rounded-[28px] bg-sand">
            <div aria-hidden="true" className="absolute inset-4 rounded-[22px] border border-gold/30" />
            <div data-float-pack className="absolute inset-[10%]">
              <ProductShot src={product.feature || coverImage(product)} alt={`${product.name} carton`} className="h-full w-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
