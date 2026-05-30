"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Mail, Phone } from "lucide-react";
import type { Agent } from "@/data/agents";

export default function AgentCard({ agent }: { agent: Agent }) {
  return (
    <motion.div
      whileHover="hover"
      initial="rest"
      animate="rest"
      className="group relative overflow-hidden rounded-2xl bg-card ring-1 ring-ink/5"
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden">
        <Image
          src={agent.image}
          alt={agent.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover grayscale transition-all duration-[1100ms] ease-out-expo group-hover:grayscale-0 group-hover:scale-[1.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/65 via-ink/0 to-transparent" />

        {/* Sales badge */}
        <div className="absolute right-4 top-4 rounded-full bg-cream/90 backdrop-blur-md px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-brand">
          {agent.sales} sold
        </div>

        {/* Hover reveal — contact */}
        <motion.div
          variants={{
            rest: { y: "100%", opacity: 0 },
            hover: { y: "0%", opacity: 1 },
          }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-x-4 bottom-4 rounded-xl bg-cream/95 backdrop-blur-md p-4 ring-1 ring-ink/5"
        >
          <div className="flex items-center gap-2 text-xs text-ink/80">
            <Mail size={13} className="text-accent" />
            <a href={`mailto:${agent.email}`} className="link-underline">
              {agent.email}
            </a>
          </div>
          <div className="mt-2 flex items-center gap-2 text-xs text-ink/80">
            <Phone size={13} className="text-accent" />
            <a href={`tel:${agent.phone}`} className="link-underline">
              {agent.phone}
            </a>
          </div>
        </motion.div>
      </div>

      <div className="relative p-5 md:p-6">
        <span className="absolute left-0 top-0 h-px w-0 bg-accent transition-all duration-700 ease-out-expo group-hover:w-full" />
        <h3 className="font-display font-bold text-lg md:text-xl tracking-tight text-ink">
          {agent.name}
        </h3>
        <p className="mt-1 text-sm text-ink/60">{agent.title}</p>
      </div>
    </motion.div>
  );
}
