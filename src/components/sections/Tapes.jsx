import ScrollVelocity from "../bits/ScrollVelocity";
import { products } from "../../data/products";

const Star = ({ className }) => (
  <svg viewBox="0 0 20 20" className={`h-3.5 w-3.5 shrink-0 ${className}`} aria-hidden="true">
    <path d="M10 0 L12 8 L20 10 L12 12 L10 20 L8 12 L0 10 L8 8 Z" fill="currentColor" />
  </svg>
);

const front = [...new Set(products.map((p) => p.name)), "Charak Ayurveda", "Combo offers live", "Inspired by the Charaka Samhita"];
const back = ["चरक संहिता", "Ayurveda", "आयुर्वेद", "Rati Shakti", "चरक आयुर्वेद", "Tradition"];

// Two crossing tapes in the pack colours (royal brown + gold foil), on their own ivory band between sections.
export default function Tapes() {
  return (
    <div className="relative h-36 overflow-hidden bg-ivory sm:h-44" aria-label="Product range">
      <ScrollVelocity
        items={back}
        direction={-1}
        baseSpeed={30}
        separator={<Star className="text-gold" />}
        className="absolute left-[-5%] top-1/2 w-[110%] -translate-y-1/2 rotate-[2deg] bg-[#2A1C17] py-3 font-display text-xl italic text-gold-light sm:text-2xl"
      />
      <ScrollVelocity
        items={front}
        baseSpeed={45}
        separator={<Star className="text-[#2A1C17]" />}
        className="absolute left-[-5%] top-1/2 w-[110%] -translate-y-1/2 -rotate-[2deg] bg-gradient-to-r from-gold via-gold-light to-gold py-4 text-[13px] font-bold uppercase tracking-[0.28em] text-[#2A1C17] shadow-[0_20px_40px_-18px_rgba(42,28,23,0.55)] sm:text-sm"
      />
    </div>
  );
}
