"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Music, Wine, Wind, Tv, Sun, Users } from "lucide-react";

const features = [
  {
    icon: Music,
    title: "Live DJs",
    desc: "Weekly DJ sets spinning R&B, hip-hop, and Afrobeats to keep the energy right.",
  },
  {
    icon: Wine,
    title: "Bottle Service",
    desc: "VIP tables with premium bottle service. Celebrate in style with your crew.",
  },
  {
    icon: Wind,
    title: "Hookah Lounge",
    desc: "Premium hookah with dozens of flavor options in a relaxed, social setting.",
  },
  {
    icon: Tv,
    title: "Game Day",
    desc: "Catch every game on our screens with wings, drinks, and good company.",
  },
  {
    icon: Sun,
    title: "Outdoor Patio",
    desc: "Our backyard space — perfect for warm nights, good food, and great vibes.",
  },
  {
    icon: Users,
    title: "Private Events",
    desc: "Birthdays, parties, corporate gatherings. Let us host your next event.",
  },
];

export default function Vibes() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="vibes" className="relative py-32 px-6 bg-bg-light" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-amber text-sm tracking-[0.3em] uppercase font-medium">
            More Than A Restaurant
          </span>
          <h2 className="font-display text-6xl sm:text-7xl md:text-8xl tracking-wider mt-3 text-warm">
            THE VIBES
          </h2>
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-amber" />
            <Music size={16} className="text-amber" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-amber" />
          </div>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, i) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative bg-bg/60 border border-smoke/40 rounded-xl p-8 hover:border-amber/30 transition-all duration-500 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-amber/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative">
                  <div className="w-14 h-14 rounded-lg bg-amber/10 flex items-center justify-center mb-5 group-hover:bg-amber/20 transition-colors duration-300">
                    <Icon
                      size={24}
                      className="text-amber group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <h3 className="font-display text-xl tracking-wider text-warm mb-2">
                    {feat.title}
                  </h3>
                  <p className="text-cream-muted/60 text-sm leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
