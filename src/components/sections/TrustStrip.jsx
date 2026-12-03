import { Flag, Leaf, MessageCircle, ScrollText, Stethoscope } from "lucide-react";
import { trustPoints } from "../../data/store";

const icons = { leaf: Leaf, stethoscope: Stethoscope, message: MessageCircle, scroll: ScrollText, india: Flag };

// Icon strip directly under the hero.
export default function TrustStrip() {
  return (
    <section aria-label="Why shop with us" className="border-y border-sandstone bg-paper">
      <ul className="shell grid grid-cols-2 gap-y-6 py-7 sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-sandstone">
        {trustPoints.map((t, i) => {
          const Icon = icons[t.icon] || Leaf;
          return (
            <li key={t.title} className={`flex items-center gap-3.5 lg:justify-center lg:px-4 ${i === trustPoints.length - 1 ? "col-span-2 sm:col-span-1" : ""}`}>
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-sand text-gold-dark">
                <Icon size={21} strokeWidth={1.5} />
              </span>
              <span>
                <span className="block text-[13.5px] font-semibold leading-tight text-charcoal">{t.title}</span>
                <span className="mt-0.5 block text-xs text-charcoal/55">{t.text}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
