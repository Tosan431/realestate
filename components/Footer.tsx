"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Instagram, Twitter, Linkedin, Youtube, ArrowUpRight } from "lucide-react";

const cols = [
  {
    title: "Explore",
    links: ["Listings", "Off-market", "New developments", "Sold archive"],
  },
  {
    title: "Company",
    links: ["About", "Our team", "Press", "Careers"],
  },
  {
    title: "Resources",
    links: ["Stories", "Market reports", "Buyer's guide", "Seller's guide"],
  },
];

const socials = [
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Twitter, label: "Twitter", href: "#" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
  { icon: Youtube, label: "YouTube", href: "#" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <footer className="relative bg-ink text-cream pt-20 md:pt-28 pb-10 overflow-hidden">
      <div className="absolute inset-0 noise opacity-25 pointer-events-none" />

      {/* Oversized brandmark */}
      <div className="container-x">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="display text-[clamp(4rem,16vw,16rem)] leading-none tracking-tightest text-cream/95 select-none"
        >
          Lumen<span className="text-accent-300">.</span>
        </motion.h2>
      </div>

      <div className="container-x mt-14 md:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10">
        {/* Newsletter */}
        <div className="lg:col-span-5">
          <p className="font-display font-bold text-2xl md:text-3xl tracking-tight text-cream max-w-md">
            Quiet emails. New listings, market notes, and the occasional
            essay.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (email.trim()) setSubmitted(true);
            }}
            className="mt-8 flex items-stretch gap-2 max-w-md"
          >
            <label className="sr-only" htmlFor="newsletter-email">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@domain.com"
              className="flex-1 rounded-full bg-cream/5 border border-cream/15 px-5 py-3.5 text-sm text-cream placeholder:text-cream/40 outline-none focus:border-accent-300 transition-colors"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-cream text-ink px-5 py-3.5 text-sm font-medium transition-all duration-300 hover:bg-accent-200 hover:gap-3"
            >
              {submitted ? "Thank you" : "Subscribe"}
              {!submitted && <ArrowUpRight size={14} />}
            </button>
          </form>
          <p className="mt-4 text-xs text-cream/40">
            No more than one email a month. Unsubscribe any time.
          </p>
        </div>

        {/* Link columns */}
        {cols.map((c) => (
          <div key={c.title} className="lg:col-span-2">
            <p className="text-[11px] uppercase tracking-[0.25em] text-cream/40">
              {c.title}
            </p>
            <ul className="mt-5 space-y-3">
              {c.links.map((l) => (
                <li key={l}>
                  <a
                    href="#"
                    className="link-underline text-sm text-cream/85 hover:text-cream"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Contact */}
        <div className="lg:col-span-1">
          <p className="text-[11px] uppercase tracking-[0.25em] text-cream/40">
            Contact
          </p>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <a href="mailto:hello@lumenestates.com" className="link-underline text-cream/85">
                hello@lumenestates.com
              </a>
            </li>
            <li className="text-cream/85">+1 (310) 555 0142</li>
            <li className="text-cream/60 leading-relaxed">
              1208 Abbot Kinney Blvd
              <br />
              Venice, CA 90291
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="container-x mt-16 pt-8 border-t border-cream/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <p className="text-xs text-cream/40">
          © {new Date().getFullYear()} Lumen Estates. All rights reserved. License #02014887.
        </p>
        <div className="flex items-center gap-2">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              aria-label={s.label}
              className="grid h-10 w-10 place-items-center rounded-full border border-cream/15 text-cream/75 transition-all hover:bg-cream hover:text-ink hover:border-cream"
            >
              <s.icon size={15} />
            </a>
          ))}
        </div>
        <div className="flex items-center gap-6 text-xs text-cream/50">
          <a href="#" className="link-underline">Privacy</a>
          <a href="#" className="link-underline">Terms</a>
          <a href="#" className="link-underline">Accessibility</a>
        </div>
      </div>
    </footer>
  );
}
