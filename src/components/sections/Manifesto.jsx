import { Eye, HeartHandshake, Target } from "lucide-react";
import SplitText from "../bits/SplitText";
import ArrowLink from "../ui/ArrowLink";
import Crest from "../ui/Crest";
import { gsap, prefersReducedMotion, scrollToHash, useGsap } from "../../lib/motion";
import { images } from "../../data/products";
import { about } from "../../data/home";

const icons = { eye: Eye, target: Target, heart: HeartHandshake };

// "About us": one horizontal card (photo with the real pack | brand story) with hover motion,
// then vision / mission / promise.
export default function Manifesto() {
  const ref = useGsap((el) => {
    if (prefersReducedMotion()) return;
    gsap.from("[data-about-card]", {
      y: 80,
      opacity: 0,
      duration: 1.4,
      scrollTrigger: { trigger: "[data-about-card]", start: "top 85%", once: true },
    });
    gsap.from(el.querySelectorAll("[data-fact], [data-pillar]"), {
      y: 40,
      opacity: 0,
      stagger: 0.08,
      scrollTrigger: { trigger: el.querySelector("[data-facts]"), start: "top 90%", once: true },
    });
  });


  return (
    <section ref={ref} id="about" className="relative overflow-hidden bg-sand py-20 text-charcoal sm:py-28">
      <div className="shell">
        <article
          data-about-card
          className="group grid overflow-hidden rounded-[32px] bg-forest text-ivory shadow-[0_60px_90px_-60px_rgba(31,42,34,0.7)] lg:grid-cols-2"
        >
          {/* photo half — Gemini "about-story" (docs/GEMINI_ASSETS_V5.md, A1) once it exists, else the manuscript placeholder */}
          <div className="relative min-h-[380px] overflow-hidden sm:min-h-[460px] lg:min-h-[600px]">
            <img
              src={images.about ?? images.manuscript}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1800ms] ease-lux group-hover:scale-[1.06]"
              style={{ objectPosition: images.about ? "50% 100%" : "70% 50%" }}
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-forest/40" />
            <div className="absolute left-5 top-5 flex items-center gap-3 rounded-full bg-ivory/90 py-1.5 pl-1.5 pr-4 text-charcoal shadow-lg backdrop-blur sm:left-7 sm:top-7">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-forest text-gold-light">
                <Crest className="h-7 w-7" />
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em]">Since the Charaka Samhita</span>
            </div>
          </div>

          {/* story half */}
          <div className="relative flex flex-col justify-center overflow-hidden p-8 sm:p-12 lg:p-14">
            <Crest title="" className="pointer-events-none absolute -bottom-16 -right-16 h-72 w-72 opacity-[0.06] transition-transform duration-[2000ms] ease-lux group-hover:rotate-12" />
            <p className="label text-gold-light">{about.label}</p>
            <SplitText className="display mt-6 text-[clamp(2.2rem,3.6vw,3.8rem)]">
              {about.title[0]}
              <br />
              <em className="accent-text font-normal">{about.title[1]}</em>
            </SplitText>
            <span aria-hidden="true" className="mt-6 block h-px w-16 bg-gold-light transition-[width] duration-1000 ease-lux group-hover:w-40" />
            {about.paragraphs.map((t) => (
              <p key={t.slice(0, 20)} className="mt-5 max-w-xl text-[15px] leading-relaxed text-ivory/75">
                {t}
              </p>
            ))}

            <dl data-facts className="mt-8 grid grid-cols-3 gap-3 border-y border-ivory/15 py-6">
              {about.facts.map((f) => (
                <div key={f.label} data-fact>
                  <dt className="font-display text-[clamp(1.9rem,3vw,2.8rem)] font-light leading-none text-gold-light">{f.value}</dt>
                  <dd className="mt-2 text-xs leading-snug text-ivory/60">{f.label}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <ArrowLink href="#products">Shop the range</ArrowLink>
              <a
                href="#heritage"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToHash("#heritage");
                }}
                className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ivory/75 underline decoration-gold-light/60 underline-offset-8 hover:text-gold-light"
              >
                Our heritage
              </a>
            </div>
          </div>
        </article>

        <ul className="mt-20 grid gap-5 md:grid-cols-3">
          {about.pillars.map((p) => {
            const Icon = icons[p.icon];
            return (
              <li key={p.title} data-pillar className="group rounded-[24px] border border-sandstone bg-paper p-8 transition-colors duration-500 hover:border-gold/50">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-forest text-gold-light transition-transform duration-500 group-hover:-rotate-6">
                  <Icon size={24} strokeWidth={1.4} />
                </span>
                <h3 className="mt-6 font-display text-2xl text-charcoal">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/65">{p.text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
