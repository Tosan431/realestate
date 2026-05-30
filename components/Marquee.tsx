"use client";

const items = [
  "Architectural Digest",
  "Dwell",
  "Wallpaper*",
  "Financial Times",
  "Robb Report",
  "Monocle",
  "WSJ Mansion",
];

export default function Marquee() {
  return (
    <div className="relative border-y border-ink/10 bg-cream overflow-hidden py-6">
      <div className="flex w-max animate-marquee gap-16 will-change-transform">
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className="flex shrink-0 items-center gap-16 font-display font-bold text-xl md:text-2xl tracking-tightest text-ink/40"
          >
            {item}
            <span className="text-accent">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
