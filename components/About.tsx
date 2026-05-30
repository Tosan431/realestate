"use client";

import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "./Reveal";
import { Check } from "lucide-react";

const pillars = [
  "Editorially curated — every listing personally vetted",
  "In-house architectural photography and film",
  "Discreet, off-market access to private collections",
  "A 32-day average from listing to close",
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [reduce ? "0%" : "-8%", reduce ? "0%" : "8%"]);

  return (
    <section id="about" className="relative py-24 md:py-36 overflow-hidden">
      <div className="container-x grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Image */}
        <div
          ref={ref}
          className="lg:col-span-6 relative aspect-[4/5] lg:aspect-[4/5] overflow-hidden rounded-2xl"
        >
          <motion.div style={{ y }} className="absolute inset-0 scale-110">
            <Image
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80"
              alt="Architectural interior with warm woods and oversized windows"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </motion.div>

          {/* Floating badge */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            className="absolute bottom-6 left-6 right-6 md:left-8 md:right-auto md:max-w-xs rounded-2xl bg-cream/95 backdrop-blur-md p-5 ring-1 ring-ink/5 shadow-xl"
          >
            <div className="flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-full bg-brand text-cream font-display font-bold">
                18
              </div>
              <div>
                <p className="font-display font-bold text-base text-brand leading-tight">
                  Years curating
                </p>
                <p className="text-xs text-ink/60">
                  the world's most considered homes
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Copy */}
        <div className="lg:col-span-6 lg:pl-6">
          <Reveal>
            <span className="eyebrow">Why Lumen</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="display mt-5 text-display-2 text-brand">
              We treat real estate
              <br />
              like <span className="text-accent italic font-normal">publishing.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-7 text-ink/70 leading-relaxed max-w-xl">
              Most brokerages move volume. We don't. Our team writes the
              listings, shoots the photography, and represents each home with
              the editorial care it deserves — so the right buyer finds it
              without you ever having to chase.
            </p>
          </Reveal>

          <ul className="mt-10 space-y-4">
            {pillars.map((p, i) => (
              <Reveal key={p} delay={0.18 + i * 0.07}>
                <li className="flex items-start gap-3 text-ink/80">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent/15 text-accent">
                    <Check size={13} strokeWidth={2.5} />
                  </span>
                  <span>{p}</span>
                </li>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={0.5}>
            <a href="#agents" className="btn-primary mt-10 inline-flex">
              Meet the team <span aria-hidden>→</span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
