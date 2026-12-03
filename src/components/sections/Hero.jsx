import SplitText from "../bits/SplitText";
import ArrowLink from "../ui/ArrowLink";
import ProductShot from "../ui/ProductShot";
import { coverImage, products } from "../../data/products";
import { gsap, prefersReducedMotion, scrollToHash, useGsap } from "../../lib/motion";

const notes = ["Inspired by the Charaka Samhita", "Ingredients printed on every pack", "Free BAMS doctor consultation"];
const hero = products[0];

export default function Hero() {
  const scope = useGsap((el) => {
    if (prefersReducedMotion()) return;
    const intro = gsap.timeline({ paused: true });
    intro
      .from("[data-hero-visual]", { y: 60, scale: 0.94, opacity: 0, duration: 1.8, ease: "expo.out" })
      .from("[data-hero-fade]", { y: 24, opacity: 0, stagger: 0.1, duration: 1.2 }, 0.5);
    const play = () => intro.play();
    if (document.documentElement.dataset.ready) play();
    else window.addEventListener("charak:ready", play, { once: true });

    // Scroll-out: the pack drifts up while the copy fades.
    gsap
      .timeline({ scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: 1 } })
      .to("[data-hero-visual]", { yPercent: -10, ease: "none" }, 0)
      .to("[data-hero-copy]", { yPercent: -30, opacity: 0, ease: "none" }, 0);
  });

  return (
    <section ref={scope} id="top" className="relative isolate overflow-hidden bg-ivory pt-20 text-charcoal">
      <div className="shell grid min-h-[calc(100svh-5rem)] items-center gap-12 py-12 lg:grid-cols-12 lg:gap-8 lg:py-0">
        <div data-hero-copy className="relative z-20 lg:col-span-6 xl:col-span-5">
          <p data-hero-fade className="label flex items-center gap-4 text-brand-dark">
            <span className="h-px w-10 bg-brand" />
            Charak Ayurveda
          </p>
          <SplitText
            as="h1"
            trigger="ready"
            stagger={0.12}
            delay={0.15}
            className="display mt-6 text-[clamp(2.9rem,5.4vw,5.6rem)] text-charcoal"
          >
            The wisdom of
            <br />
            Ayurveda, <em className="font-normal italic text-brand-dark">carried</em>
            <br />
            <em className="font-normal italic text-brand-dark">forward.</em>
          </SplitText>
          <p data-hero-fade className="mt-6 max-w-md text-[15px] leading-relaxed text-charcoal/70">
            Ayurvedic formulations from Charak Ayurveda, a name taken from the Charaka Samhita. Our first, Rati Shakti, is available now —
            enquire on WhatsApp or speak to our BAMS doctor before you choose.
          </p>
          <div data-hero-fade className="mt-8 flex flex-wrap items-center gap-6">
            <ArrowLink href="#products" variant="dark">
              Explore products
            </ArrowLink>
            <a
              href="#associate"
              onClick={(e) => {
                e.preventDefault();
                scrollToHash("#associate");
              }}
              className="text-[11px] font-semibold uppercase tracking-[0.22em] text-charcoal/70 underline decoration-brand/60 underline-offset-8 transition-colors hover:text-brand-dark"
            >
              Become an associate
            </a>
          </div>
          <ul data-hero-fade className="mt-12 flex flex-wrap gap-x-6 gap-y-2 border-t border-charcoal/10 pt-6">
            {notes.map((n) => (
              <li key={n} className="flex items-center gap-2 text-xs text-charcoal/60">
                <span className="h-1 w-1 rotate-45 bg-brand" />
                {n}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative lg:col-span-6 xl:col-span-6 xl:col-start-7">
          <div data-hero-visual className="relative mx-auto aspect-square w-full max-w-[min(620px,78vh)]">
            <div aria-hidden="true" className="absolute inset-[6%] rounded-full bg-sand" />
            <div aria-hidden="true" className="absolute inset-[6%] rounded-full border border-sandstone" />
            <ProductShot
              src={coverImage(hero)}
              alt={`${hero.name} by Charak Ayurveda — ${hero.packs[0].label}`}
              eager
              className="absolute inset-[10%]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
