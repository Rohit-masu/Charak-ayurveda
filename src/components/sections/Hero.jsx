import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Clock, Gift, Leaf, Milk, Pause, Pill, Play, Scale, Stethoscope, Tag } from "lucide-react";
import Price from "../store/Price";
import { useCart } from "../../lib/cart";
import { scrollToHash } from "../../lib/motion";
import { doctorConsultUrl } from "../../lib/whatsapp";
import { fullName, images, productById } from "../../data/products";
import { heroSlides } from "../../data/home";

const DELAY = 6500;
const chipIcons = { leaf: Leaf, stethoscope: Stethoscope, tag: Tag, pill: Pill, clock: Clock, scale: Scale, milk: Milk, gift: Gift };

// Staggered entrance for the active slide (CSS only, so it replays on every slide change).
const enter = (active, i, className = "") =>
  active
    ? { className: `${className} animate-[slide-in_0.9s_cubic-bezier(0.22,1,0.36,1)_both]`, style: { animationDelay: `${120 + i * 90}ms` } }
    : { className };

function Action({ action, primary, dark, onOpen }) {
  const { add } = useCart();
  if (!action) return null;
  const base = primary
    ? `group inline-flex h-14 items-center gap-3 rounded-full pl-7 pr-2 text-[11px] font-semibold uppercase tracking-[0.22em] transition-colors duration-500 ${
        dark ? "bg-gold-light text-charcoal hover:bg-ivory" : "bg-forest text-ivory hover:bg-brand-dark"
      }`
    : `inline-flex h-14 items-center text-[11px] font-semibold uppercase tracking-[0.22em] underline underline-offset-8 transition-colors ${
        dark ? "text-ivory/85 decoration-gold-light/60 hover:text-gold-light" : "text-charcoal/75 decoration-brand/60 hover:text-brand-dark"
      }`;
  const inner = (
    <>
      {action.label}
      {primary && (
        <span className={`grid h-10 w-10 place-items-center rounded-full transition-transform duration-500 group-hover:translate-x-0.5 ${dark ? "bg-forest text-gold-light" : "bg-gold-light text-charcoal"}`}>
          <ArrowRight size={16} />
        </span>
      )}
    </>
  );
  if (action.doctor)
    return (
      <a href={doctorConsultUrl()} target="_blank" rel="noopener noreferrer" className={base}>
        {inner}
      </a>
    );
  const onClick = () => {
    if (action.product) add(action.product);
    else if (action.open) {
      // The product may have been hidden in the admin panel.
      const product = productById(action.open);
      if (product) onOpen(product);
    }
    else if (action.href) scrollToHash(action.href);
  };
  return (
    <button type="button" onClick={onClick} className={base}>
      {inner}
    </button>
  );
}

function Seal({ text, active }) {
  if (!text) return null;
  return (
    <div
      className={`absolute right-[4%] top-[2%] z-20 grid h-28 w-28 place-items-center rounded-full bg-gold-light text-center text-charcoal shadow-2xl sm:h-32 sm:w-32 ${
        active ? "animate-[hero-zoom_0.9s_cubic-bezier(0.22,1,0.36,1)_0.5s_both]" : ""
      }`}
    >
      <span className="absolute inset-1.5 rounded-full border border-dashed border-charcoal/30" />
      <span className="font-display text-xl font-semibold leading-tight sm:text-2xl">{text}</span>
    </div>
  );
}

// Gemini banner with the packs already in it: full-bleed behind the slide on desktop (see Slide),
// cropped 4:3 to the right-hand packs below the text on mobile. Desktop keeps an empty box here for the seal.
function BannerVisual({ slide, active }) {
  return (
    <div className="relative mx-auto aspect-[4/3] w-full max-w-[680px] lg:aspect-[5/4]">
      <img
        src={slide.image}
        alt=""
        aria-hidden="true"
        loading={slide === heroSlides[0] ? "eager" : "lazy"}
        className="absolute inset-0 h-full w-full rounded-[28px] object-cover lg:hidden"
        style={{ objectPosition: "100% 50%" }}
      />
      <Seal text={slide.seal} active={active} />
    </div>
  );
}

// Transparent pack cut-outs standing on the backdrop, with floating fact chips around them.
function Visual({ slide, active }) {
  const items = slide.packs.map(productById).filter((p) => p?.cutout);
  const dark = slide.dark;
  const two = items.length > 1;
  return (
    <div className="relative mx-auto aspect-[5/4] w-full max-w-[680px]">
      {/* soft glow / floor */}
      <div
        aria-hidden="true"
        className="absolute inset-x-[8%] bottom-[6%] h-[16%] rounded-[50%] blur-2xl"
        style={{ background: dark ? "rgba(0,0,0,0.55)" : "rgba(31,58,43,0.22)" }}
      />
      {!slide.scene && (
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-[46%] aspect-square w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ background: dark ? "radial-gradient(circle, rgba(227,199,126,0.22), transparent 68%)" : "radial-gradient(circle, rgba(255,255,255,0.9), transparent 68%)" }}
        />
      )}

      <div className="absolute inset-0 flex items-end justify-center pb-[8%]">
        {items.map((p, i) => (
          <img
            key={p.id}
            src={p.cutout}
            alt={fullName(p)}
            width="1100"
            height="880"
            loading={slide === heroSlides[0] ? "eager" : "lazy"}
            decoding="async"
            draggable="false"
            style={active ? { animationDelay: `${250 + i * 160}ms` } : undefined}
            className={`relative object-contain drop-shadow-[0_30px_35px_rgba(0,0,0,0.45)] ${
              two ? `w-[56%] ${i === 0 ? "z-10 -mr-[8%]" : "-ml-[8%] mb-[2%] w-[50%]"}` : "w-[82%]"
            } ${active ? "animate-[hero-zoom_1.2s_cubic-bezier(0.22,1,0.36,1)_both]" : ""}`}
          />
        ))}
      </div>

      <Seal text={slide.seal} active={active} />

      {slide.chips?.map((c, i) => {
        const Icon = chipIcons[c.icon] || Leaf;
        return (
          <div key={c.text} className={`absolute z-20 hidden sm:block ${c.pos}`}>
            <div
              {...enter(active, 4 + i, `flex items-center gap-2.5 rounded-full py-2 pl-2 pr-4 text-[12.5px] font-semibold shadow-[0_18px_40px_-18px_rgba(0,0,0,0.5)] backdrop-blur-md ${
                dark ? "border border-ivory/15 bg-ivory/10 text-ivory" : "border border-white bg-white/80 text-charcoal"
              }`)}
            >
              <span className={`grid h-8 w-8 place-items-center rounded-full ${dark ? "bg-gold-light text-charcoal" : "bg-forest text-gold-light"}`}>
                <Icon size={15} />
              </span>
              {c.text}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function Slide({ slide, active, onOpen }) {
  const priced = slide.showPrice && productById(slide.showPrice);
  const dark = slide.dark;
  const Heading = slide === heroSlides[0] ? "h1" : "h2";
  const banner = slide.image;
  const scene = !banner && slide.scene && images[slide.scene];
  return (
    <div
      aria-hidden={!active}
      inert={active ? undefined : ""}
      className={`relative overflow-hidden [grid-area:1/1] transition-[opacity,visibility] duration-[900ms] ease-lux ${active ? "visible opacity-100" : "invisible opacity-0"}`}
      style={{ background: slide.bg }}
    >
      {scene && (
        <>
          <img
            src={scene}
            alt=""
            aria-hidden="true"
            loading={slide === heroSlides[0] ? "eager" : "lazy"}
            className={`absolute inset-0 h-full w-full object-cover ${active ? "animate-[ken-burns_14s_ease-out_both]" : ""}`}
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/10" />
        </>
      )}
      {banner && (
        <>
          {/* banner fits the slide height on the right; its left edge fades into imageBg, so it never zooms to cover */}
          <div aria-hidden="true" className="absolute inset-0 hidden lg:block" style={{ background: slide.imageBg || slide.bg }} />
          <img
            src={banner}
            alt=""
            aria-hidden="true"
            loading={slide === heroSlides[0] ? "eager" : "lazy"}
            className="absolute inset-y-0 right-0 hidden h-full w-auto max-w-none lg:block"
            style={{
              maskImage: "linear-gradient(90deg, transparent 0%, #000 22%)",
              WebkitMaskImage: "linear-gradient(90deg, transparent 0%, #000 22%)",
            }}
          />
          {/* keeps the text side readable if the plain area of the banner is busier than asked for */}
          <div
            aria-hidden="true"
            className={`absolute inset-0 hidden bg-gradient-to-r lg:block ${dark ? "from-black/55 via-black/15 to-transparent" : "from-white/55 via-white/10 to-transparent"}`}
          />
        </>
      )}
      {!banner && slide.watermark && (
        <p
          aria-hidden="true"
          className="pointer-events-none absolute -right-[4%] top-1/2 -translate-y-1/2 select-none whitespace-nowrap font-deva text-[22vw] leading-none text-forest/[0.06]"
        >
          {slide.watermark}
        </p>
      )}

      <div className="shell relative grid min-h-[clamp(600px,calc(100svh-7.25rem),840px)] items-center gap-6 pb-24 pt-10 lg:grid-cols-12 lg:gap-6 lg:py-12">
        <div className={`relative z-10 lg:col-span-6 xl:col-span-5 ${dark ? "text-ivory" : "text-charcoal"}`}>
          <p {...enter(active, 0)}>
            <span className={`label inline-flex items-center gap-3 ${dark ? "text-gold-light" : "text-brand-dark"}`}>
              <span className={`h-px w-10 ${dark ? "bg-gold-light" : "bg-brand"}`} />
              {slide.label}
            </span>
          </p>
          <Heading {...enter(active, 1, "display mt-6 text-[clamp(2.7rem,5.4vw,5.6rem)]")}>
            {slide.title[0]}
            <br />
            <em className={`font-normal italic ${dark ? "text-gold-light" : "text-gold-dark"}`}>{slide.title[1]}</em>
          </Heading>
          <p {...enter(active, 2, `mt-6 max-w-lg text-[15px] leading-relaxed sm:text-base ${dark ? "text-ivory/80" : "text-charcoal/70"}`)}>{slide.text}</p>
          {priced && (
            <div {...enter(active, 3)}>
              <Price price={priced.price} mrp={priced.mrp} size="lg" tone={dark ? "light" : "dark"} className={`mt-6 ${dark ? "text-ivory" : "text-charcoal"}`} />
            </div>
          )}
          <div {...enter(active, 4, "mt-8 flex flex-wrap items-center gap-x-7 gap-y-3")}>
            <Action action={slide.cta} primary dark={dark} onOpen={onOpen} />
            <Action action={slide.secondary} dark={dark} onOpen={onOpen} />
          </div>
        </div>

        <div className="relative lg:col-span-6 xl:col-span-7">
          {banner ? <BannerVisual slide={slide} active={active} /> : <Visual slide={slide} active={active} />}
        </div>
      </div>
    </div>
  );
}

export default function Hero({ onOpenProduct }) {
  const [index, setIndex] = useState(0);
  const [hover, setHover] = useState(false);
  const [stopped, setStopped] = useState(false);
  const start = useRef(null);
  const count = heroSlides.length;
  const go = useCallback((i) => setIndex((i + count) % count), [count]);

  useEffect(() => {
    if (hover || stopped) return undefined;
    const t = setTimeout(() => go(index + 1), DELAY);
    return () => clearTimeout(t);
  }, [index, hover, stopped, go]);

  const dark = heroSlides[index].dark;

  return (
    <section id="top" aria-roledescription="carousel" aria-label="Featured" className="relative bg-ivory pt-[7.25rem]">
      <div
        className="relative grid overflow-hidden"
        onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
        onPointerLeave={() => setHover(false)}
        onFocus={() => setHover(true)}
        onBlur={() => setHover(false)}
        onPointerDown={(e) => (start.current = e.clientX)}
        onPointerUp={(e) => {
          if (start.current == null) return;
          const dx = e.clientX - start.current;
          start.current = null;
          if (Math.abs(dx) > 60) go(index + (dx < 0 ? 1 : -1));
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(index + 1);
          if (e.key === "ArrowLeft") go(index - 1);
        }}
      >
        {heroSlides.map((s, i) => (
          <Slide key={s.id} slide={s} active={i === index} onOpen={onOpenProduct} />
        ))}

        <div className="pointer-events-none absolute inset-x-0 bottom-6 z-30 sm:bottom-8">
          <div className={`shell flex items-center justify-between ${dark ? "text-ivory" : "text-charcoal"}`}>
            <div className="pointer-events-auto flex items-center gap-2">
              {heroSlides.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Slide ${i + 1} of ${count}`}
                  aria-current={i === index}
                  className="relative h-6 overflow-hidden transition-[width] duration-500"
                  style={{ width: i === index ? 56 : 22 }}
                >
                  <span className={`absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 rounded-full ${dark ? "bg-ivory/25" : "bg-charcoal/15"}`} />
                  {i === index && (
                    <span
                      key={`${index}-${hover || stopped}`}
                      className={`absolute left-0 top-1/2 h-[3px] w-full -translate-y-1/2 rounded-full ${dark ? "bg-gold-light" : "bg-forest"}`}
                      style={hover || stopped ? undefined : { transformOrigin: "left", animation: `progress ${DELAY}ms linear both` }}
                    />
                  )}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setStopped((v) => !v)}
                className={`ml-2 grid h-8 w-8 place-items-center rounded-full border ${dark ? "border-ivory/25" : "border-charcoal/15"}`}
                aria-label={stopped ? "Play slideshow" : "Pause slideshow"}
              >
                {stopped ? <Play size={12} /> : <Pause size={12} />}
              </button>
            </div>
            <div className="pointer-events-auto flex gap-2">
              {[
                [-1, ChevronLeft, "Previous slide"],
                [1, ChevronRight, "Next slide"],
              ].map(([d, Icon, label]) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => go(index + d)}
                  aria-label={label}
                  className={`grid h-12 w-12 place-items-center rounded-full border backdrop-blur transition-colors ${
                    dark ? "border-ivory/25 bg-ivory/5 hover:bg-ivory hover:text-charcoal" : "border-charcoal/15 bg-paper/60 hover:bg-forest hover:text-ivory"
                  }`}
                >
                  <Icon size={18} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
