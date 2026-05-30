"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "#listings", label: "Listings" },
  { href: "#about", label: "About" },
  { href: "#agents", label: "Agents" },
  { href: "#stories", label: "Stories" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -32, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-out-expo",
        scrolled
          ? "bg-cream/85 backdrop-blur-xl border-b border-ink/5"
          : "bg-transparent"
      )}
    >
      <nav className="container-x flex items-center justify-between py-4 md:py-5">
        <a
          href="#top"
          className="font-display font-bold text-xl md:text-2xl tracking-tightest text-brand"
          aria-label="Lumen Estates home"
        >
          Lumen<span className="text-accent">.</span>
        </a>

        <ul className="hidden md:flex items-center gap-9">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="link-underline text-sm font-medium text-ink/80 hover:text-ink"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <a href="#cta" className="btn-primary">
            Book a viewing
            <span aria-hidden>→</span>
          </a>
        </div>

        <button
          aria-label="Open menu"
          className="md:hidden rounded-full border border-ink/15 p-2.5 text-ink"
          onClick={() => setOpen(true)}
        >
          <Menu size={18} />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-cream md:hidden"
          >
            <div className="container-x flex items-center justify-between py-4">
              <span className="font-display font-bold text-xl text-brand">
                Lumen<span className="text-accent">.</span>
              </span>
              <button
                aria-label="Close menu"
                className="rounded-full border border-ink/15 p-2.5"
                onClick={() => setOpen(false)}
              >
                <X size={18} />
              </button>
            </div>
            <motion.ul
              initial="hidden"
              animate="visible"
              variants={{
                visible: { transition: { staggerChildren: 0.06 } },
              }}
              className="container-x mt-8 flex flex-col gap-2"
            >
              {navLinks.map((link) => (
                <motion.li
                  key={link.href}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block font-display font-bold text-5xl tracking-tightest text-brand py-3"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
              <motion.li
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="mt-8"
              >
                <a
                  href="#cta"
                  onClick={() => setOpen(false)}
                  className="btn-primary w-full"
                >
                  Book a viewing →
                </a>
              </motion.li>
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
