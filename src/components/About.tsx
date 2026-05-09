"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Heart, Star, Award } from "lucide-react";

const stats = [
  { value: "350+", label: "Happy Reviews", icon: Star },
  { value: "2018", label: "Est. Year", icon: Award },
  { value: "100%", label: "Black-Owned", icon: Heart },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative py-32 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="text-amber text-sm tracking-[0.3em] uppercase font-medium">
              Our Story
            </span>
            <h2 className="font-display text-5xl sm:text-6xl md:text-7xl tracking-wider mt-3 text-warm">
              ROOTED IN
              <br />
              <span className="text-gradient">CULTURE</span>
            </h2>
            <div className="space-y-5 mt-8 text-cream-muted/70 leading-relaxed">
              <p>
                Southern Komfort Bar &amp; Grill is more than a restaurant — it&apos;s
                a gathering place. A Black-owned gem in the heart of City of Orange
                where Southern hospitality meets modern nightlife.
              </p>
              <p>
                Every dish carries the soul of generations of Southern cooking.
                From our famous Lemon Pepper Wings to slow-braised Smothered
                Turkey Wings, we pour love into every plate. And when the sun
                goes down, the DJs spin, the hookah flows, and the energy shifts
                into something unforgettable.
              </p>
              <p>
                Whether you&apos;re here for a family dinner, a night out with
                friends, or a private celebration — you&apos;re family the
                moment you walk through our doors.
              </p>
            </div>

            <div className="mt-10">
              <a
                href="https://www.instagram.com/sokobarandgrill/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-amber hover:text-amber-light transition-colors text-sm tracking-wider uppercase font-medium"
              >
                Follow us @sokobarandgrill
                <span className="text-lg">→</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Visual card */}
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-gradient-to-br from-amber/20 via-bg-card to-rust/20 border border-smoke/40">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="font-display text-8xl text-amber/30 tracking-wider">
                    SK
                  </div>
                  <div className="font-accent italic text-cream-muted/40 text-lg mt-2">
                    est. City of Orange, NJ
                  </div>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-bg/60 to-transparent" />
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.4 + i * 0.1 }}
                    className="text-center bg-bg-card/60 border border-smoke/30 rounded-xl p-5"
                  >
                    <Icon
                      size={18}
                      className="text-amber mx-auto mb-2"
                    />
                    <div className="font-display text-2xl text-warm tracking-wider">
                      {stat.value}
                    </div>
                    <div className="text-cream-muted/50 text-xs tracking-wider uppercase mt-1">
                      {stat.label}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
