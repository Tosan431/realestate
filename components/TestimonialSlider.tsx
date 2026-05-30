"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { Reveal } from "./Reveal";

export default function TestimonialSlider() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const reduce = useReducedMotion();
  const t = testimonials[index];

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => {
      setDirection(1);
      setIndex((i) => (i + 1) % testimonials.length);
    }, 7000);
    return () => clearInterval(id);
  }, [reduce]);

  const go = (n: number) => {
    setDirection(n > index ? 1 : -1);
    setIndex((n + testimonials.length) % testimonials.length);
  };

  return (
    <section id="stories" className="relative bg-cream py-24 md:py-36 overflow-hidden">
      <div className="container-x">
        <Reveal>
          <span className="eyebrow">Stories from clients</span>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Big quote */}
          <div className="lg:col-span-9 relative">
            <Quote
              className="absolute -top-4 -left-2 text-accent/15"
              size={140}
              strokeWidth={1}
            />
            <div className="relative min-h-[260px] md:min-h-[300px]">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.blockquote
                  key={t.id}
                  custom={direction}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className="display text-3xl md:text-5xl lg:text-6xl leading-[1.1] text-brand tracking-tight">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <footer className="mt-10 flex items-center gap-4">
                    <span className="h-px w-12 bg-accent" />
                    <div>
                      <p className="font-medium text-ink">{t.name}</p>
                      <p className="text-sm text-ink/60">
                        {t.role} · {t.city}
                      </p>
                    </div>
                  </footer>
                </motion.blockquote>
              </AnimatePresence>
            </div>
          </div>

          {/* Controls + counter */}
          <div className="lg:col-span-3 flex lg:flex-col items-center lg:items-end justify-between lg:justify-start gap-8">
            <div className="flex items-center gap-3">
              <button
                onClick={() => go(index - 1)}
                aria-label="Previous testimonial"
                className="grid h-12 w-12 place-items-center rounded-full border border-ink/15 text-ink transition-all hover:border-ink hover:bg-ink hover:text-cream"
              >
                <ArrowLeft size={16} />
              </button>
              <button
                onClick={() => go(index + 1)}
                aria-label="Next testimonial"
                className="grid h-12 w-12 place-items-center rounded-full border border-ink/15 text-ink transition-all hover:border-ink hover:bg-ink hover:text-cream"
              >
                <ArrowRight size={16} />
              </button>
            </div>
            <div className="flex items-center gap-3 font-display font-bold tracking-tight">
              <span className="text-3xl text-brand">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="text-ink/30">/</span>
              <span className="text-sm text-ink/50">
                {String(testimonials.length).padStart(2, "0")}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
