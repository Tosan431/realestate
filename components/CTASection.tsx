"use client";

import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";

export default function CTASection() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [reduce ? "0%" : "10%", reduce ? "0%" : "-10%"]);

  return (
    <section
      id="cta"
      ref={ref}
      className="relative isolate overflow-hidden"
    >
      <div className="container-x py-16 md:py-24">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand via-brand-700 to-accent-600 px-6 sm:px-10 md:px-16 py-16 md:py-24 text-cream">
          {/* Background flair */}
          <motion.div
            style={{ y }}
            aria-hidden
            className="absolute -top-32 -right-32 h-[28rem] w-[28rem] rounded-full bg-accent/40 blur-3xl"
          />
          <div className="absolute inset-0 noise opacity-40 mix-blend-overlay pointer-events-none" />

          {/* Decorative numerals */}
          <div className="absolute right-6 bottom-4 md:right-10 md:bottom-6 hidden md:block font-display font-bold text-[10rem] lg:text-[14rem] leading-none tracking-tightest text-cream/5 select-none pointer-events-none">
            01
          </div>

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <Reveal>
                <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.3em] text-cream/70">
                  <span className="h-px w-10 bg-accent-200" />
                  Ready when you are
                </span>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="display mt-6 text-display-1 text-cream max-w-[14ch]">
                  Find your next
                  <br />
                  <span className="text-accent-200 italic font-normal">
                    chapter.
                  </span>
                </h2>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="mt-7 max-w-xl text-cream/75 leading-relaxed">
                  Book a private viewing or a thirty-minute introductory call.
                  Either way, you'll talk to a partner — never an assistant.
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.2} className="lg:col-span-4 flex flex-col gap-3 lg:items-end">
              <a
                href="#"
                className="group inline-flex items-center justify-between gap-6 rounded-full bg-cream px-7 py-5 text-ink transition-all duration-500 ease-out-expo hover:bg-accent-200 w-full lg:w-auto"
              >
                <span className="font-medium">Book a private viewing</span>
                <span className="grid h-9 w-9 place-items-center rounded-full bg-brand text-cream transition-transform duration-500 ease-out-expo group-hover:rotate-45">
                  <ArrowUpRight size={16} />
                </span>
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-between gap-6 rounded-full border border-cream/30 px-7 py-5 text-cream transition-all hover:bg-cream/10 w-full lg:w-auto"
              >
                <span className="font-medium">Schedule a 30-min call</span>
                <span className="text-cream/70">→</span>
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
