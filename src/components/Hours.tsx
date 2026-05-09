"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Clock, MapPin, Phone, Navigation, Camera } from "lucide-react";

const hours = [
  { day: "Monday", time: "Closed", closed: true },
  { day: "Tuesday", time: "1:00 PM – 1:00 AM" },
  { day: "Wednesday", time: "1:00 PM – 1:00 AM" },
  { day: "Thursday", time: "1:00 PM – 1:30 AM" },
  { day: "Friday", time: "1:00 PM – 1:30 AM" },
  { day: "Saturday", time: "1:00 PM – 1:30 AM" },
  { day: "Sunday", time: "1:00 PM – 1:00 AM" },
];

function getCurrentDay() {
  return new Date().toLocaleDateString("en-US", { weekday: "long" });
}

export default function HoursSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const today = getCurrentDay();

  return (
    <section id="hours" className="relative py-32 px-6 bg-bg-light" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-amber text-sm tracking-[0.3em] uppercase font-medium">
            Come Through
          </span>
          <h2 className="font-display text-6xl sm:text-7xl md:text-8xl tracking-wider mt-3 text-warm">
            FIND US
          </h2>
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-amber" />
            <MapPin size={16} className="text-amber" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-amber" />
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Hours */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-bg/60 border border-smoke/40 rounded-xl p-8"
          >
            <div className="flex items-center gap-3 mb-8">
              <Clock size={20} className="text-amber" />
              <h3 className="font-display text-2xl tracking-wider text-warm">
                HOURS
              </h3>
            </div>

            <div className="space-y-4">
              {hours.map((h) => (
                <div
                  key={h.day}
                  className={`flex items-center justify-between py-3 border-b border-smoke/20 ${
                    h.day === today
                      ? "text-amber font-semibold"
                      : h.closed
                      ? "text-cream-muted/40"
                      : "text-cream-muted/70"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {h.day === today && (
                      <span className="w-2 h-2 rounded-full bg-amber animate-pulse" />
                    )}
                    {h.day}
                  </span>
                  <span>{h.time}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Contact & Location */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-6"
          >
            <div className="bg-bg/60 border border-smoke/40 rounded-xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <MapPin size={20} className="text-amber" />
                <h3 className="font-display text-2xl tracking-wider text-warm">
                  LOCATION
                </h3>
              </div>
              <p className="text-cream-muted/70 text-lg leading-relaxed mb-4">
                501 Central Ave
                <br />
                City of Orange, NJ 07050
              </p>
              <a
                href="https://maps.google.com/?q=501+Central+Ave+City+of+Orange+NJ+07050"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-amber hover:text-amber-light transition-colors text-sm tracking-wider uppercase font-medium"
              >
                <Navigation size={14} />
                Get Directions
              </a>
            </div>

            <div className="bg-bg/60 border border-smoke/40 rounded-xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <Phone size={20} className="text-amber" />
                <h3 className="font-display text-2xl tracking-wider text-warm">
                  CONTACT
                </h3>
              </div>
              <a
                href="tel:+19736729100"
                className="text-2xl font-display tracking-wider text-amber hover:text-amber-light transition-colors"
              >
                (973) 672-9100
              </a>
              <div className="mt-6 flex items-center gap-4">
                <a
                  href="https://www.instagram.com/sokobarandgrill/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-cream-muted/60 hover:text-amber transition-colors text-sm"
                >
                  <Camera size={18} />
                  @sokobarandgrill
                </a>
              </div>
            </div>

            <div className="bg-amber/10 border border-amber/30 rounded-xl p-6 text-center">
              <p className="font-accent italic text-amber text-lg mb-1">
                Catering &amp; Private Events
              </p>
              <p className="text-cream-muted/60 text-sm">
                Planning a party or event? Call us to book our space.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
