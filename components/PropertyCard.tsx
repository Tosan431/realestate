"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Bed, Bath, Maximize2, MapPin, ArrowUpRight } from "lucide-react";
import type { Listing } from "@/data/listings";
import { formatPrice, cn } from "@/lib/utils";

type Props = {
  listing: Listing;
  className?: string;
  aspect?: "tall" | "wide" | "square";
  priority?: boolean;
};

export default function PropertyCard({
  listing,
  className,
  aspect = "tall",
  priority = false,
}: Props) {
  const aspectClass =
    aspect === "tall"
      ? "aspect-[4/5]"
      : aspect === "wide"
      ? "aspect-[16/10]"
      : "aspect-square";

  return (
    <motion.a
      href="#"
      className={cn(
        "group relative block overflow-hidden rounded-2xl bg-card transition-all duration-500 ease-out-expo",
        "hover:-translate-y-1 hover:shadow-[0_28px_60px_-30px_rgba(20,54,110,0.35)]",
        className
      )}
      aria-label={`${listing.title} in ${listing.location}`}
    >
      <div className={cn("relative w-full overflow-hidden", aspectClass)}>
        <Image
          src={listing.image}
          alt={`${listing.title} — ${listing.location}`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          priority={priority}
          className="object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-[1.06]"
        />

        {/* Status pill */}
        <div className="absolute left-4 top-4 flex items-center gap-2">
          <span
            className={cn(
              "rounded-full px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] backdrop-blur-md",
              listing.status === "New"
                ? "bg-accent text-cream"
                : listing.status === "Featured"
                ? "bg-brand text-cream"
                : "bg-cream/85 text-ink"
            )}
          >
            {listing.status}
          </span>
          {listing.tag && (
            <span className="rounded-full bg-cream/85 backdrop-blur-md px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-ink">
              {listing.tag}
            </span>
          )}
        </div>

        {/* Hover arrow */}
        <div className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-cream/0 text-cream backdrop-blur-md transition-all duration-500 ease-out-expo group-hover:bg-cream group-hover:text-ink">
          <ArrowUpRight
            size={18}
            className="-translate-x-1 translate-y-1 opacity-0 transition-all duration-500 ease-out-expo group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"
          />
        </div>

        {/* Bottom price gradient */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 via-ink/20 to-transparent p-5 pt-16">
          <span className="font-display font-bold text-2xl md:text-3xl tracking-tight text-cream">
            {formatPrice(listing.price)}
          </span>
        </div>
      </div>

      {/* Card body */}
      <div className="relative p-5 md:p-6">
        {/* Accent line */}
        <span className="absolute left-0 top-0 h-px w-0 bg-accent transition-all duration-700 ease-out-expo group-hover:w-full" />

        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3 className="font-display font-bold text-lg md:text-xl tracking-tight text-ink truncate">
              {listing.title}
            </h3>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-ink/60">
              <MapPin size={13} className="text-accent" />
              {listing.location}
            </p>
          </div>
          <span className="shrink-0 text-[10px] font-medium uppercase tracking-[0.2em] text-ink/50">
            {listing.type}
          </span>
        </div>

        <div className="mt-5 flex items-center gap-5 border-t border-ink/10 pt-4 text-sm text-ink/70">
          <Meta icon={<Bed size={14} />} value={`${listing.beds} bd`} />
          <Meta icon={<Bath size={14} />} value={`${listing.baths} ba`} />
          <Meta
            icon={<Maximize2 size={14} />}
            value={`${listing.sqft.toLocaleString()} sqft`}
          />
        </div>
      </div>
    </motion.a>
  );
}

function Meta({ icon, value }: { icon: React.ReactNode; value: string }) {
  return (
    <span className="flex items-center gap-1.5">
      <span className="text-accent">{icon}</span>
      {value}
    </span>
  );
}
