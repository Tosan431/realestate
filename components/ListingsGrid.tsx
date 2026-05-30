"use client";

import { listings } from "@/data/listings";
import PropertyCard from "./PropertyCard";
import { Reveal, RevealChild, RevealStagger } from "./Reveal";
import { ArrowUpRight } from "lucide-react";

export default function ListingsGrid() {
  return (
    <section id="listings" className="relative py-24 md:py-36">
      <div className="container-x">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 md:gap-16">
          <Reveal className="max-w-2xl">
            <span className="eyebrow">Featured listings</span>
            <h2 className="display mt-5 text-display-2 text-brand">
              A small,
              <br />
              <span className="text-accent italic font-normal">
                considered
              </span>{" "}
              shortlist.
            </h2>
          </Reveal>
          <Reveal delay={0.15} className="max-w-sm md:text-right">
            <p className="text-ink/70 leading-relaxed">
              Six homes our team is personally representing this season. Each
              one chosen for its architecture, its setting, and the story it
              tells.
            </p>
            <a href="#" className="btn-ghost mt-6 inline-flex">
              View all 284 listings
              <ArrowUpRight size={16} />
            </a>
          </Reveal>
        </div>

        {/* Asymmetric grid */}
        <RevealStagger className="mt-16 md:mt-20 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
          <RevealChild className="md:col-span-7">
            <PropertyCard listing={listings[0]} aspect="wide" priority />
          </RevealChild>
          <RevealChild className="md:col-span-5">
            <PropertyCard listing={listings[1]} aspect="tall" />
          </RevealChild>

          <RevealChild className="md:col-span-4">
            <PropertyCard listing={listings[2]} aspect="tall" />
          </RevealChild>
          <RevealChild className="md:col-span-4">
            <PropertyCard listing={listings[3]} aspect="tall" />
          </RevealChild>
          <RevealChild className="md:col-span-4">
            <PropertyCard listing={listings[4]} aspect="tall" />
          </RevealChild>

          <RevealChild className="md:col-span-12">
            <PropertyCard listing={listings[5]} aspect="wide" />
          </RevealChild>
        </RevealStagger>
      </div>
    </section>
  );
}
