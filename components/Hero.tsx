"use client";

import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import SearchBar from "./SearchBar";
import { ArrowDown } from "lucide-react";

const headlineWords = ["Homes", "you", "won't", "stop"];
const headlineWords2 = ["thinking", "about."];

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "20%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative isolate min-h-[100svh] w-full overflow-hidden bg-ink text-cream"
    >
      <motion.div
        style={{ y, scale }}
        className="absolute inset-0 -z-10"
      >
        <Image
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2400&q=80"
          alt="Modern architectural villa with floor-to-ceiling windows at dusk"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-ink/30 to-ink/80" />
        <div className="absolute inset-0 noise opacity-50 mix-blend-overlay" />
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="container-x relative z-10 flex min-h-[100svh] flex-col justify-between pt-28 pb-12"
      >
        <div className="flex-1 flex flex-col justify-center">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
            className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-cream/70"
          >
            <span className="h-px w-10 bg-accent-300" />
            Curated since 2007 · 42 cities
          </motion.div>

          {/* Headline */}
          <h1 className="display mt-8 max-w-[14ch] text-display-1 text-cream">
            <span className="block overflow-hidden">
              <AnimatedWords words={headlineWords} delay={0.6} />
            </span>
            <span className="block overflow-hidden">
              <AnimatedWords words={headlineWords2} delay={0.85} accentLast />
            </span>
          </h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 1.2 }}
            className="mt-8 max-w-xl text-base md:text-lg text-cream/75 leading-relaxed"
          >
            An editorial collection of architectural homes, penthouses and
            estates — researched, photographed and represented with the care
            of a magazine, not a marketplace.
          </motion.p>

          {/* Search bar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 1.4 }}
            className="mt-12 max-w-3xl"
          >
            <SearchBar />
          </motion.div>
        </div>

        {/* Footer row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 1.7 }}
          className="mt-10 flex items-end justify-between gap-6 text-xs text-cream/60"
        >
          <a
            href="#listings"
            className="group flex items-center gap-3 uppercase tracking-[0.25em]"
          >
            <span className="grid h-10 w-10 place-items-center rounded-full border border-cream/30 transition-colors group-hover:bg-cream group-hover:text-ink">
              <ArrowDown size={14} />
            </span>
            Scroll to explore
          </a>
          <div className="hidden md:flex items-center gap-8">
            <Stat label="Avg. sale" value="$6.4M" />
            <Stat label="Listings live" value="284" />
            <Stat label="Avg. close" value="32 days" />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col text-right">
      <span className="text-cream font-display font-bold text-lg tracking-tight">
        {value}
      </span>
      <span className="uppercase tracking-[0.2em] text-[10px] text-cream/50 mt-1">
        {label}
      </span>
    </div>
  );
}

function AnimatedWords({
  words,
  delay = 0,
  accentLast = false,
}: {
  words: string[];
  delay?: number;
  accentLast?: boolean;
}) {
  return (
    <span className="inline-flex flex-wrap gap-x-[0.25em]">
      {words.map((w, i) => {
        const isAccent = accentLast && i === words.length - 1;
        return (
          <motion.span
            key={`${w}-${i}`}
            initial={{ y: "110%" }}
            animate={{ y: "0%" }}
            transition={{
              duration: 1,
              ease: [0.16, 1, 0.3, 1],
              delay: delay + i * 0.08,
            }}
            className={`inline-block ${isAccent ? "text-accent-200 italic font-normal" : ""}`}
          >
            {w}
          </motion.span>
        );
      })}
    </span>
  );
}
