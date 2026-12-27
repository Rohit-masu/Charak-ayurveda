import { ArrowUp } from "lucide-react";
import Crest from "../ui/Crest";
import ArrowLink from "../ui/ArrowLink";
import { gsap, prefersReducedMotion, scrollToHash, useGsap } from "../../lib/motion";
import { contact, legal, nav, site } from "../../data/site";
import { fullName, products } from "../../data/products";

const year = new Date().getFullYear();
// The office app, for staff only. Set VITE_STAFF_URL once the app is online; until then no link is shown.
const STAFF_URL = import.meta.env.VITE_STAFF_URL;

export default function Footer({ onOpen }) {
  const ref = useGsap((el) => {
    if (prefersReducedMotion()) return;
    gsap.from(el.querySelectorAll("[data-mark] span"), {
      yPercent: 100,
      stagger: 0.05,
      duration: 1.4,
      scrollTrigger: { trigger: el.querySelector("[data-mark]"), start: "top 95%", once: true },
    });
  });

  const go = (e, href) => {
    e.preventDefault();
    scrollToHash(href);
  };

  return (
    <footer ref={ref} className="relative overflow-hidden bg-forest pt-24 text-ivory">
      <div className="shell">
        <div className="flex flex-col justify-between gap-10 border-b border-ivory/10 pb-16 lg:flex-row lg:items-end">
          <p className="display max-w-2xl text-[clamp(2.4rem,4.6vw,4.6rem)]">
            Ayurveda, delivered <em className="accent-text font-normal">to your door.</em>
          </p>
          <ArrowLink href="#products">Shop now</ArrowLink>
        </div>

        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Crest className="h-16 w-16" />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-ivory/55">{site.tagline}.</p>
            <p className="mt-3 font-deva text-lg text-gold-light/70">{site.sanskrit}</p>
          </div>
          <nav className="lg:col-span-2" aria-label="Footer">
            <p className="label text-ivory/35">Explore</p>
            <ul className="mt-5 space-y-3">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} onClick={(e) => go(e, n.href)} className="text-sm text-ivory/75 transition-colors hover:text-gold-light">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="lg:col-span-3">
            <p className="label text-ivory/35">Shop</p>
            <ul className="mt-5 space-y-3">
              {products.map((p) => (
                <li key={p.id}>
                  <button type="button" onClick={() => onOpen(p)} className="text-left text-sm text-ivory/75 transition-colors hover:text-gold-light">
                    {fullName(p)}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-3">
            <p className="label text-ivory/35">Contact</p>
            <ul className="mt-5 space-y-3 text-sm text-ivory/75">
              <li>
                <a href={contact.phoneHref} className="hover:text-gold-light">
                  {contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className="hover:text-gold-light">
                  {contact.email}
                </a>
              </li>
              <li className="text-ivory/55">{contact.address}</li>
            </ul>
          </div>
        </div>

        <div className="space-y-2 border-t border-ivory/10 py-8 text-xs leading-relaxed text-ivory/45">
          {(legal.gstin || legal.udyam) && (
            <p className="text-ivory/60">
              {[!legal.company.startsWith("[") && legal.company, legal.gstin && `GSTIN ${legal.gstin}`, legal.udyam && `MSME (Udyam) ${legal.udyam}`].filter(Boolean).join(" · ")}
            </p>
          )}
          <p>{site.disclaimer}</p>
        </div>
      </div>

      <p
        data-mark
        aria-hidden="true"
        className="flex select-none justify-center overflow-hidden whitespace-nowrap font-display text-[11.6vw] font-light leading-[0.9] tracking-[-0.04em]"
      >
        {site.brand.split("").map((c, i) => (
          <span key={i} className="accent-text inline-block whitespace-pre">
            {c}
          </span>
        ))}
      </p>

      <div className="shell flex items-center justify-between py-6 text-[11px] uppercase tracking-[0.2em] text-ivory/40">
        <span className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <span>
            © {year} {site.brand}
          </span>
          <a href="/privacy" className="hover:text-gold-light">
            Privacy policy
          </a>
          {STAFF_URL && (
            <a href={STAFF_URL} rel="nofollow" className="hover:text-gold-light">
              Staff login
            </a>
          )}
        </span>
        <a href="#top" onClick={(e) => go(e, "#top")} className="inline-flex items-center gap-2 hover:text-gold-light">
          Back to top <ArrowUp size={13} />
        </a>
      </div>
    </footer>
  );
}
