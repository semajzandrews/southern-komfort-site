"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";

const links = [
  { label: "Home", href: "#hero" },
  { label: "Menu", href: "#menu" },
  { label: "Vibes", href: "#vibes" },
  { label: "About", href: "#about" },
  { label: "Hours", href: "#hours" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-bg/95 backdrop-blur-md border-b border-smoke/50"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#hero" className="flex flex-col leading-none">
            <span className="font-display text-3xl tracking-wider text-amber">
              SOUTHERN
            </span>
            <span className="font-display text-lg tracking-[0.3em] text-cream-muted -mt-1">
              KOMFORT
            </span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-cream-muted hover:text-amber transition-colors duration-300 text-sm tracking-widest uppercase font-medium"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <a
              href="tel:+19736729100"
              className="flex items-center gap-2 bg-amber hover:bg-amber-dark text-bg px-5 py-2.5 text-sm font-semibold tracking-wider uppercase transition-colors duration-300 rounded"
            >
              <Phone size={14} />
              Order Now
            </a>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-cream p-2"
            aria-label="Toggle menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-bg/98 backdrop-blur-lg flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {links.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="font-display text-4xl tracking-wider text-cream hover:text-amber transition-colors"
              >
                {link.label}
              </motion.a>
            ))}
            <a
              href="tel:+19736729100"
              onClick={() => setOpen(false)}
              className="mt-4 flex items-center gap-2 bg-amber text-bg px-8 py-3 font-semibold tracking-wider uppercase rounded"
            >
              <Phone size={16} />
              (973) 672-9100
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
