import { useLayoutEffect, useRef, useState } from "react";
import Crest from "../ui/Crest";
import { gsap, prefersReducedMotion } from "../../lib/motion";
import { site } from "../../data/site";

function markReady() {
  document.documentElement.dataset.ready = "true";
  window.lenis?.start();
  window.dispatchEvent(new Event("charak:ready"));
}

export default function Preloader() {
  const root = useRef(null);
  const [done, setDone] = useState(prefersReducedMotion);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) {
      markReady();
      return undefined;
    }
    window.lenis?.stop();
    const ctx = gsap.context(() => {
      gsap
        .timeline({ onComplete: () => setDone(true) })
        .from("[data-pre-logo]", { scale: 0.6, opacity: 0, rotate: -25, duration: 1.4, ease: "expo.out" })
        .from("[data-pre-word] span", { yPercent: 120, stagger: 0.035, duration: 1 }, "-=0.9")
        .from("[data-pre-line]", { scaleX: 0, duration: 1.1, ease: "power3.inOut" }, "<")
        .to("[data-pre-inner]", { opacity: 0, y: -30, duration: 0.6, ease: "power2.in" }, "+=0.35")
        .add(markReady)
        .to(root.current, { clipPath: "inset(0 0 100% 0)", duration: 1.1, ease: "expo.inOut" }, "<");
    }, root);
    return () => ctx.revert();
  }, []);

  if (done) return null;

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[100] grid place-items-center bg-ivory"
      style={{ clipPath: "inset(0 0 0 0)" }}
      aria-hidden="true"
    >
      <div data-pre-inner className="flex flex-col items-center text-brand-dark">
        <span data-pre-logo className="block">
          <Crest className="h-24 w-24 sm:h-28 sm:w-28" />
        </span>
        {/* sized by viewport width on phones so "CHARAK AYURVEDA" never runs off a narrow screen */}
        <p data-pre-word className="mt-8 flex max-w-[92vw] overflow-hidden font-display text-[6.2vw] font-light tracking-[0.18em] text-charcoal sm:text-4xl sm:tracking-[0.3em]">
          {site.brand.toUpperCase().split("").map((c, i) => (
            <span key={i} className="inline-block whitespace-pre">
              {c}
            </span>
          ))}
        </p>
        <span data-pre-line className="hairline mt-6 block w-56" />
        <p className="mt-5 font-deva text-lg text-brand-dark/80">{site.sanskrit}</p>
      </div>
    </div>
  );
}
