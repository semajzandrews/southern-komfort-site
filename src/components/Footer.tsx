"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Camera } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative py-20 px-6 bg-bg border-t border-smoke/30">
      <div className="max-w-6xl mx-auto">
        <div className="grid sm:grid-cols-3 gap-12 mb-16">
          <div>
            <div className="mb-6">
              <span className="font-display text-3xl tracking-wider text-amber">
                SOUTHERN
              </span>
              <br />
              <span className="font-display text-lg tracking-[0.3em] text-cream-muted">
                KOMFORT
              </span>
            </div>
            <p className="text-cream-muted/50 text-sm leading-relaxed">
              A modern soul food experience where culture, cuisine &amp; music
              meet. Black-owned &amp; proudly serving City of Orange, NJ.
            </p>
          </div>

          <div>
            <h4 className="font-display text-lg tracking-wider text-warm mb-4">
              QUICK LINKS
            </h4>
            <div className="space-y-3">
              {[
                { label: "Menu", href: "#menu" },
                { label: "The Vibes", href: "#vibes" },
                { label: "About Us", href: "#about" },
                { label: "Hours & Location", href: "#hours" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block text-cream-muted/50 hover:text-amber transition-colors text-sm"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-lg tracking-wider text-warm mb-4">
              CONNECT
            </h4>
            <div className="space-y-3 text-cream-muted/50 text-sm">
              <a
                href="tel:+19736729100"
                className="flex items-center gap-2 hover:text-amber transition-colors"
              >
                <Phone size={14} />
                (973) 672-9100
              </a>
              <div className="flex items-center gap-2">
                <MapPin size={14} />
                501 Central Ave, Orange, NJ
              </div>
              <a
                href="https://www.instagram.com/sokobarandgrill/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-amber transition-colors"
              >
                <Camera size={14} />
                @sokobarandgrill
              </a>
            </div>

            <div className="mt-6 flex gap-3">
              <a
                href="https://www.grubhub.com/restaurant/southern-komfort-bar-and-grill-501-central-avenue-city-of-orange/4398160"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs tracking-wider uppercase bg-smoke/40 hover:bg-amber/20 text-cream-muted/60 hover:text-amber px-3 py-1.5 rounded transition-colors"
              >
                GrubHub
              </a>
              <a
                href="https://www.doordash.com/store/southern-komfort-grill-city-of-orange-23608877/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs tracking-wider uppercase bg-smoke/40 hover:bg-amber/20 text-cream-muted/60 hover:text-amber px-3 py-1.5 rounded transition-colors"
              >
                DoorDash
              </a>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="border-t border-smoke/20 pt-8 text-center"
        >
          <p className="text-cream-muted/30 text-xs tracking-wider">
            &copy; {new Date().getFullYear()} Southern Komfort Bar &amp; Grill.
            All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
