import { useEffect, useRef, useState } from "react";
import { ChevronDown, ChevronRight, MessageCircle, Phone, ShoppingBag, X } from "lucide-react";
import Crest from "../ui/Crest";
import AnnouncementBar from "../store/AnnouncementBar";
import MegaMenu from "./MegaMenu";
import { useCart } from "../../lib/cart";
import { whatsappUrl } from "../../lib/whatsapp";
import { gsap, ScrollTrigger, prefersReducedMotion, scrollToHash } from "../../lib/motion";
import { contact, nav, site } from "../../data/site";

export default function Navbar({ onOpenProduct, onChooseType }) {
  const bar = useRef(null);
  const menu = useRef(null);
  const panel = useRef(null);
  const closeTimer = useRef(null);
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [mega, setMega] = useState(null);
  const [shown, setShown] = useState(null);
  const wasOpen = useRef(false);
  const cart = useCart();

  const openMega = (key) => {
    clearTimeout(closeTimer.current);
    setMega(key);
    if (key) setShown(key);
  };
  const closeMega = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMega(null), 160);
  };

  useEffect(() => {
    if (!mega) return undefined;
    if (!prefersReducedMotion()) {
      gsap.fromTo(
        panel.current.querySelectorAll("[data-mega-item]"),
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.04, duration: 0.8, overwrite: true }
      );
    }
    const onKey = (e) => e.key === "Escape" && setMega(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mega]);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  // Hide on scroll down, reveal on scroll up; go solid once past the hero fold.
  useEffect(() => {
    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate(self) {
        setSolid(self.scroll() > 80);
        gsap.to(bar.current, {
          yPercent: self.direction === 1 && self.scroll() > 400 ? -110 : 0,
          duration: 0.6,
          ease: "power3.out",
          overwrite: true,
        });
      },
    });
    return () => st.kill();
  }, []);

  useEffect(() => {
    const el = menu.current;
    if (!el || (!open && !wasOpen.current)) return undefined;
    wasOpen.current = open;
    const drawer = el.querySelector("[data-drawer]");
    const shade = el.querySelector("[data-shade]");
    if (open) {
      window.lenis?.stop();
      gsap
        .timeline()
        .set(el, { visibility: "visible" })
        .fromTo(shade, { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0)
        .fromTo(drawer, { xPercent: 100 }, { xPercent: 0, duration: 0.6, ease: "expo.out" }, 0)
        .from(el.querySelectorAll("[data-menu-item]"), { x: 24, opacity: 0, stagger: 0.04, duration: 0.5 }, 0.15);
      el.querySelector("[data-menu-close]")?.focus();
      const onKey = (e) => e.key === "Escape" && setOpen(false);
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }
    window.lenis?.start();
    gsap
      .timeline({ onComplete: () => gsap.set(el, { visibility: "hidden" }) })
      .to(drawer, { xPercent: 100, duration: 0.45, ease: "power3.in" }, 0)
      .to(shade, { opacity: 0, duration: 0.45 }, 0);
    return undefined;
  }, [open]);

  const goTo = (href) => {
    setOpen(false);
    setMega(null);
    setTimeout(() => scrollToHash(href), open ? 350 : 0);
  };
  const openProduct = (product, pack) => {
    setMega(null);
    onOpenProduct(product, pack);
  };
  const chooseType = (type) => {
    onChooseType(type);
    goTo("#connect");
  };
  const go = (e, href) => {
    e.preventDefault();
    goTo(href);
  };

  return (
    <>
      <header ref={bar} className="fixed inset-x-0 top-0 z-50" onPointerLeave={closeMega}>
        <AnnouncementBar />
        <div
          className={`transition-[background-color,backdrop-filter,border-color] duration-700 ${
            mega
              ? "border-b border-charcoal/10 bg-ivory/95 backdrop-blur-xl"
              : solid && !open
                ? "border-b border-charcoal/10 bg-ivory/95 backdrop-blur-xl"
                : "border-b border-charcoal/5 bg-ivory/90 backdrop-blur-xl"
          }`}
        >
          <nav className="shell flex h-20 items-center justify-between" aria-label="Primary">
            <a href="#top" onClick={(e) => go(e, "#top")} className="flex items-center gap-3 text-gold-light">
              <Crest className="h-10 w-10" />
              <span className="leading-none">
                <span className="block font-display text-[19px] tracking-[0.22em] text-charcoal">CHARAK</span>
                <span className="label mt-1 block text-[8.5px] text-brand-dark">Ayurveda</span>
              </span>
            </a>

            <ul className="hidden items-center gap-6 lg:flex xl:gap-8">
              {nav.map((item) => {
                const active = item.menu && mega === item.menu;
                return (
                  <li key={item.href} onPointerEnter={() => openMega(item.menu || null)} onFocus={() => openMega(item.menu || null)}>
                    <a
                      href={item.href}
                      onClick={(e) => go(e, item.href)}
                      aria-expanded={item.menu ? active : undefined}
                      aria-haspopup={item.menu ? "true" : undefined}
                      className={`group relative flex items-center gap-1.5 py-7 text-[11px] font-medium uppercase tracking-[0.22em] transition-colors hover:text-charcoal ${
                        active ? "text-charcoal" : "text-charcoal/70"
                      }`}
                    >
                      {item.label}
                      {item.menu && (
                        <ChevronDown size={13} className={`text-brand-dark transition-transform duration-500 ${active ? "rotate-180" : ""}`} />
                      )}
                      <span
                        className={`absolute inset-x-0 bottom-6 h-px origin-right bg-brand transition-transform duration-500 ease-lux group-hover:origin-left group-hover:scale-x-100 ${
                          active ? "scale-x-100" : "scale-x-0"
                        }`}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-3">
              <a
                href={whatsappUrl(`Hello ${site.brand},\nI have a question.`)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with us on WhatsApp"
                className="hidden h-12 w-12 place-items-center rounded-full border border-charcoal/20 text-[#1F7A4D] transition-colors hover:bg-[#1F7A4D] hover:text-white sm:grid"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                  <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
                </svg>
              </a>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  cart.setOpen(true);
                }}
                aria-label={`Open cart, ${cart.count} ${cart.count === 1 ? "item" : "items"}`}
                className="relative z-[60] inline-flex h-12 items-center gap-2.5 rounded-full bg-forest pl-4 pr-5 text-ivory transition-colors hover:bg-brand-dark"
              >
                <ShoppingBag size={18} strokeWidth={1.7} />
                <span className="hidden text-[10.5px] font-semibold uppercase tracking-[0.22em] sm:inline">Cart</span>
                <span
                  key={cart.count}
                  className={`grid h-5 min-w-5 place-items-center rounded-full px-1 text-[11px] font-bold ${cart.count ? "animate-[hero-zoom_0.5s_ease-out] bg-gold-light text-charcoal" : "bg-ivory/20 text-ivory"}`}
                >
                  {cart.count}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="site-menu"
                className="relative z-[60] grid h-12 w-12 place-items-center rounded-full border border-charcoal/20 text-charcoal lg:hidden"
              >
                <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
                <span className={`absolute h-px w-5 bg-current transition-transform duration-500 ${open ? "rotate-45" : "-translate-y-1"}`} />
                <span className={`absolute h-px w-5 bg-current transition-transform duration-500 ${open ? "-rotate-45" : "translate-y-1"}`} />
              </button>
            </div>
          </nav>

          <div
            ref={panel}
            onPointerEnter={() => clearTimeout(closeTimer.current)}
            className={`hidden transition-[grid-template-rows,opacity] duration-700 ease-lux lg:grid ${
              mega ? "grid-rows-[1fr] opacity-100" : "pointer-events-none grid-rows-[0fr] opacity-0"
            }`}
            aria-hidden={!mega}
          >
            <div className="overflow-hidden border-t border-charcoal/10" inert={mega ? undefined : ""}>
              <MegaMenu active={shown} onGo={goTo} onOpenProduct={openProduct} onChooseType={chooseType} />
            </div>
          </div>
        </div>
      </header>

      {mega && (
        <div aria-hidden="true" className="fixed inset-0 z-40 hidden bg-forest/25 backdrop-blur-sm lg:block" onPointerEnter={closeMega} />
      )}

      {/* Mobile menu: a drawer from the right over a dimmed page (not a full-screen takeover). */}
      <div ref={menu} id="site-menu" className="invisible fixed inset-0 z-[70] lg:hidden" aria-hidden={!open} inert={open ? undefined : ""}>
        <div data-shade className="absolute inset-0 bg-charcoal/45 backdrop-blur-[2px]" onClick={() => setOpen(false)} />
        <aside
          data-drawer
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="absolute inset-y-0 right-0 flex w-[min(86vw,380px)] flex-col overflow-y-auto rounded-l-[28px] bg-ivory shadow-[-30px_0_60px_-30px_rgba(31,42,34,0.5)]"
        >
          <div className="flex items-center justify-between border-b border-charcoal/10 px-6 py-5">
            <span className="flex items-center gap-3 text-gold-light">
              <Crest className="h-9 w-9" />
              <span className="leading-none">
                <span className="block font-display text-[17px] tracking-[0.22em] text-charcoal">CHARAK</span>
                <span className="label mt-1 block text-[8px] text-brand-dark">Ayurveda</span>
              </span>
            </span>
            <button
              type="button"
              data-menu-close
              onClick={() => setOpen(false)}
              className="grid h-11 w-11 place-items-center rounded-full border border-charcoal/15 text-charcoal"
              aria-label="Close menu"
            >
              <X size={18} />
            </button>
          </div>

          <ul className="px-3 py-4">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  data-menu-item
                  href={item.href}
                  onClick={(e) => go(e, item.href)}
                  className="flex items-center justify-between rounded-2xl px-3 py-3.5 font-display text-[1.6rem] leading-tight text-charcoal transition-colors active:bg-sand"
                >
                  {item.label}
                  <ChevronRight size={18} className="text-brand-dark/60" />
                </a>
              </li>
            ))}
          </ul>

          <div data-menu-item className="mt-auto space-y-3 border-t border-charcoal/10 px-6 py-6">
            <div className="grid grid-cols-2 gap-2">
              <a href={contact.phoneHref} className="flex h-12 items-center justify-center gap-2 rounded-full border border-charcoal/15 text-[11px] font-semibold uppercase tracking-[0.16em] text-charcoal">
                <Phone size={15} /> Call
              </a>
              <a
                href={whatsappUrl(`Hello ${site.brand},\nI have a question.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 items-center justify-center gap-2 rounded-full bg-[#1F7A4D] text-[11px] font-semibold uppercase tracking-[0.16em] text-white"
              >
                <MessageCircle size={15} /> WhatsApp
              </a>
            </div>
            <button
              type="button"
              onClick={() => goTo("#connect")}
              className="flex h-12 w-full items-center justify-center rounded-full bg-forest text-[11px] font-semibold uppercase tracking-[0.2em] text-ivory"
            >
              Send an enquiry
            </button>
            <p className="pt-1 text-center text-xs text-charcoal/55">
              {contact.phoneDisplay} · {site.sanskrit}
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
