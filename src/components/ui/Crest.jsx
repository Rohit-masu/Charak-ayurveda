import crest from "../../assets/img/brand/crest.webp";

// The Charak Ayurveda crest (open book, crossed neem leaves, gold ring), cut from the pack artwork.
// Size it with className (e.g. h-10 w-10).
export default function Crest({ className = "", title = "Charak Ayurveda" }) {
  return <img src={crest} alt={title} width="384" height="384" decoding="async" draggable="false" className={`shrink-0 rounded-full object-contain ${className}`} />;
}
