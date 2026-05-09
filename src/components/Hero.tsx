"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { MapPin, Clock, ChevronDown } from "lucide-react";

function seededRandom(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 49297;
  return x - Math.floor(x);
}

function EmberParticles() {
  const particles = useMemo(
    () =>
      Array.from({ length: 20 }, (_, i) => ({
        left: seededRandom(i * 7 + 1) * 100,
        top: seededRandom(i * 7 + 2) * 100,
        baseOpacity: 0.2 + seededRandom(i * 7 + 3) * 0.4,
        yEnd: -80 - seededRandom(i * 7 + 4) * 120,
        xEnd: (seededRandom(i * 7 + 5) - 0.5) * 40,
        duration: 3 + seededRandom(i * 7 + 6) * 4,
        delay: seededRandom(i * 7 + 7) * 5,
      })),
    [],
  );

  return (
    <div className="absolute inset-0 overflow-hidden">
      {particles.map((p, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-amber"
          style={{ left: `${p.left}%`, top: `${p.top}%`, opacity: p.baseOpacity }}
          animate={{
            y: [0, p.yEnd],
            x: [0, p.xEnd],
            opacity: [p.baseOpacity, 0],
            scale: [1, 0.3],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Warm radial gradients */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-bg via-bg-light to-bg" />
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full opacity-20"
          style={{
            background:
              "radial-gradient(circle, rgba(212,137,63,0.4) 0%, rgba(194,120,64,0.1) 40%, transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full opacity-10"
          style={{
            background:
              "radial-gradient(circle, rgba(139,69,19,0.5) 0%, transparent 60%)",
          }}
        />
      </div>

      {/* Floating ember particles */}
      <EmberParticles />

      <div className="relative z-10 text-center px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6"
        >
          <span className="inline-block text-amber text-sm tracking-[0.4em] uppercase font-medium border border-amber/30 px-6 py-2 rounded-full">
            Soul Food &middot; Cocktails &middot; Hookah &middot; Live DJs
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-display text-7xl sm:text-8xl md:text-9xl lg:text-[10rem] leading-[0.85] tracking-wider mb-2"
        >
          <span className="text-gradient">SOUTHERN</span>
          <br />
          <span className="text-warm">KOMFORT</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="font-accent italic text-xl sm:text-2xl text-cream-muted mb-3"
        >
          Bar &amp; Grill
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-cream-muted/70 text-lg max-w-xl mx-auto mb-10"
        >
          Where culture, cuisine &amp; music meet. Soulful Southern cooking,
          craft cocktails, and unforgettable vibes in the heart of Orange, NJ.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <a
            href="#menu"
            className="bg-amber hover:bg-amber-dark text-bg px-10 py-4 font-semibold tracking-wider uppercase text-sm transition-all duration-300 rounded hover:scale-105"
          >
            View Our Menu
          </a>
          <a
            href="tel:+19736729100"
            className="border border-amber/50 text-amber hover:bg-amber/10 px-10 py-4 font-semibold tracking-wider uppercase text-sm transition-all duration-300 rounded"
          >
            Call to Order
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 text-cream-muted/60 text-sm"
        >
          <span className="flex items-center gap-2">
            <MapPin size={14} className="text-amber" />
            501 Central Ave, City of Orange, NJ
          </span>
          <span className="hidden sm:block text-smoke">|</span>
          <span className="flex items-center gap-2">
            <Clock size={14} className="text-amber" />
            Tue–Sun &middot; 1PM–1AM
          </span>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown size={24} className="text-amber/50" />
        </motion.div>
      </motion.div>
    </section>
  );
}
