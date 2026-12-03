import { useState } from "react";
import SplitText from "../bits/SplitText";
import { gsap, prefersReducedMotion, useGsap } from "../../lib/motion";
import { listedBotanicals } from "../../data/products";

const botanicals = listedBotanicals();
const forms = [
  { id: "capsule", label: "Capsule", note: "per 500 mg capsule" },
  { id: "powder", label: "Powder", note: "per 100 g" },
];

// "What's inside": the botanicals printed on the Rati Shakti packs, with the quantity for each form.
// Names and quantities only — no therapeutic descriptions.
export default function Botanicals() {
  const [form, setForm] = useState(forms[0]);

  const ref = useGsap((el) => {
    if (prefersReducedMotion()) return;
    gsap.from(el.querySelectorAll("[data-herb]"), {
      y: 50,
      opacity: 0,
      stagger: 0.05,
      scrollTrigger: { trigger: el.querySelector("[data-herbs]"), start: "top 85%", once: true },
    });
  });

  if (!botanicals.length) return null;

  return (
    <section ref={ref} id="botanicals" className="relative bg-sand py-20 text-charcoal sm:py-28">
      <div className="shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="label text-brand-dark">What’s inside</p>
            <SplitText className="display mt-5 text-[clamp(2.4rem,4.6vw,4.4rem)]">
              Ten classical <em className="font-normal italic text-gold-dark">botanicals.</em>
            </SplitText>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-charcoal/60">
              Every Rati Shakti pack lists the same ten Ayurvedic botanicals. Quantities are shown exactly as printed on the pack.
            </p>
          </div>
          <div className="flex items-center gap-1 self-start rounded-full border border-charcoal/15 bg-paper p-1 lg:self-auto" role="tablist" aria-label="Pack form">
            {forms.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={form.id === f.id}
                onClick={() => setForm(f)}
                className={`h-10 rounded-full px-5 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors duration-300 ${
                  form.id === f.id ? "bg-forest text-ivory" : "text-charcoal/60 hover:text-charcoal"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <ul data-herbs className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
          {botanicals.map((b, i) => (
            <li
              key={b.name}
              data-herb
              className="group relative flex min-h-[220px] flex-col overflow-hidden rounded-[22px] border border-sandstone bg-paper p-5 transition-[transform,box-shadow] duration-500 ease-lux hover:-translate-y-1.5 hover:shadow-[0_30px_50px_-30px_rgba(31,42,34,0.5)] sm:p-6"
            >
              <span aria-hidden="true" className="absolute inset-0 origin-bottom scale-y-0 bg-forest transition-transform duration-500 ease-lux group-hover:scale-y-100" />
              <span className="relative flex items-start justify-between">
                <span className="text-xs font-semibold text-charcoal/35 transition-colors group-hover:text-ivory/40">{String(i + 1).padStart(2, "0")}</span>
                <span
                  key={form.id}
                  className="animate-[fade-up_0.5s_ease-out] rounded-full bg-sand px-2.5 py-1 text-[11px] font-bold tabular-nums text-gold-dark transition-colors group-hover:bg-gold-light group-hover:text-charcoal"
                >
                  {b[form.id]}
                </span>
              </span>
              <span className="relative mt-6 font-deva text-[1.9rem] leading-tight text-brand-dark transition-colors group-hover:text-gold-light sm:text-[2.1rem]">
                {b.deva}
              </span>
              <span className="relative mt-auto pt-4">
                <span className="block font-display text-xl leading-tight text-charcoal transition-colors group-hover:text-ivory">{b.name}</span>
                <span className="mt-1 block font-display text-sm italic text-charcoal/50 transition-colors group-hover:text-ivory/60">{b.latin}</span>
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-xs text-charcoal/45">Quantities {form.note}, as printed on the Rati Shakti {form.label.toLowerCase()} pack.</p>
      </div>
    </section>
  );
}
