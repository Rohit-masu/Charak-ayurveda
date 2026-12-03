import { announcements } from "../../data/store";

// Looping ticker above the header. The list is rendered twice so the CSS marquee can wrap seamlessly.
export default function AnnouncementBar() {
  if (!announcements.length) return null;
  const row = (hidden) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {[...announcements, ...announcements].map((a, i) => (
        <li key={i} className="flex items-center gap-6 px-6 whitespace-nowrap">
          <span className="text-gold-light">✦</span>
          {a}
        </li>
      ))}
    </ul>
  );
  return (
    <div className="group relative flex h-9 items-center overflow-hidden bg-forest text-[11px] font-medium uppercase tracking-[0.18em] text-ivory/90">
      <div className="flex animate-[marquee_38s_linear_infinite] group-hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
