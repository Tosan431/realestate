"use client";

import { agents } from "@/data/agents";
import AgentCard from "./AgentCard";
import { Reveal, RevealChild, RevealStagger } from "./Reveal";

export default function AgentsGrid() {
  return (
    <section id="agents" className="relative py-24 md:py-36">
      <div className="container-x">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <Reveal className="max-w-2xl">
            <span className="eyebrow">The team</span>
            <h2 className="display mt-5 text-display-2 text-brand">
              People who answer
              <br />
              <span className="text-accent italic font-normal">
                their own phones.
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.15} className="max-w-sm">
            <p className="text-ink/70 leading-relaxed">
              Fewer agents, deeper relationships. Every partner has at least a
              decade on the ground in their market.
            </p>
          </Reveal>
        </div>

        <RevealStagger className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {agents.map((a) => (
            <RevealChild key={a.id}>
              <AgentCard agent={a} />
            </RevealChild>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
