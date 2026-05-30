"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
  animate,
} from "framer-motion";
import { stats } from "@/data/stats";

export default function StatsCounter() {
  return (
    <section className="relative bg-brand text-cream py-20 md:py-28 overflow-hidden">
      <div className="absolute inset-0 noise opacity-40 mix-blend-overlay pointer-events-none" />
      <div
        aria-hidden
        className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-accent/20 blur-3xl"
      />
      <div className="container-x relative">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-12 md:gap-12">
          {stats.map((s, i) => (
            <Counter
              key={s.id}
              value={s.value}
              label={s.label}
              prefix={s.prefix}
              suffix={s.suffix}
              delay={i * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Counter({
  value,
  label,
  prefix = "",
  suffix = "",
  delay = 0,
}: {
  value: number;
  label: string;
  prefix?: string;
  suffix?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) =>
    Math.round(latest).toLocaleString()
  );
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setDisplay(value.toLocaleString());
      return;
    }
    const controls = animate(count, value, {
      duration: 2.2,
      delay,
      ease: [0.16, 1, 0.3, 1],
    });
    const unsub = rounded.on("change", (v) => setDisplay(v));
    return () => {
      controls.stop();
      unsub();
    };
  }, [inView, value, count, rounded, reduce, delay]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay }}
      className="flex flex-col gap-3"
    >
      <span className="font-display font-bold text-5xl md:text-6xl lg:text-7xl tracking-tightest leading-none text-cream">
        {prefix}
        {display}
        <span className="text-accent-300">{suffix}</span>
      </span>
      <span className="text-xs md:text-sm uppercase tracking-[0.22em] text-cream/60">
        {label}
      </span>
    </motion.div>
  );
}
