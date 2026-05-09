"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Flame } from "lucide-react";

const categories = [
  {
    name: "Wings & Starters",
    icon: "🍗",
    items: [
      {
        name: "Lemon Pepper Wings",
        desc: "Our famous crispy wings tossed in house-made lemon pepper seasoning",
        price: null,
        popular: true,
      },
      {
        name: "Salmon Bites",
        desc: "Golden-fried Atlantic salmon bites with tangy remoulade",
        price: null,
        popular: true,
      },
      {
        name: "Fried Whiting",
        desc: "Seasoned and fried to golden perfection, served with tartar sauce",
        price: null,
      },
      {
        name: "Seafood Salad",
        desc: "Fresh mixed seafood over crisp greens with house dressing",
        price: null,
      },
    ],
  },
  {
    name: "Soul Food Plates",
    icon: "🍽️",
    items: [
      {
        name: "Smothered Turkey Wings",
        desc: "Slow-braised turkey wings in rich homestyle gravy",
        price: null,
        popular: true,
      },
      {
        name: "Fried Chicken Dinner",
        desc: "Crispy seasoned chicken served with two sides of your choice",
        price: null,
      },
      {
        name: "Grilled Shrimp Plate",
        desc: "Jumbo shrimp grilled with garlic butter and Cajun spices",
        price: null,
        popular: true,
      },
      {
        name: "Oxtail Special",
        desc: "Fall-off-the-bone braised oxtail in a savory brown gravy",
        price: null,
      },
    ],
  },
  {
    name: "Sides",
    icon: "🥘",
    items: [
      { name: "Mac & Cheese", desc: "Creamy three-cheese baked mac, golden-crusted on top", price: null },
      { name: "Candied Yams", desc: "Sweet potatoes slow-cooked with brown sugar and warm spices", price: null },
      { name: "Collard Greens", desc: "Slow-simmered Southern greens with smoked turkey", price: null },
      { name: "Cornbread", desc: "Sweet golden cornbread baked fresh daily", price: null },
      { name: "Potato Salad", desc: "Homestyle creamy potato salad with eggs and mustard", price: null },
      { name: "Rice & Gravy", desc: "Fluffy white rice smothered in savory brown gravy", price: null },
    ],
  },
  {
    name: "Bar & Lounge",
    icon: "🥃",
    items: [
      { name: "Signature Cocktails", desc: "Handcrafted cocktails made with premium spirits", price: null },
      { name: "Bottle Service", desc: "VIP bottle service available — reserve your table", price: null },
      { name: "Hookah", desc: "Premium hookah with a variety of flavor options", price: null },
      { name: "Draft & Craft Beer", desc: "Rotating selection of local and imported brews", price: null },
    ],
  },
];

export default function MenuSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="menu" className="relative py-32 px-6" ref={ref}>
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "radial-gradient(circle at 2px 2px, rgba(212,137,63,0.3) 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-amber text-sm tracking-[0.3em] uppercase font-medium">
            From Our Kitchen
          </span>
          <h2 className="font-display text-6xl sm:text-7xl md:text-8xl tracking-wider mt-3 text-warm">
            THE MENU
          </h2>
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-amber" />
            <Flame size={16} className="text-amber" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-amber" />
          </div>
          <p className="text-cream-muted/70 mt-4 max-w-lg mx-auto">
            Soulful flavors made fresh daily. Call{" "}
            <a href="tel:+19736729100" className="text-amber hover:underline">
              (973) 672-9100
            </a>{" "}
            for today&apos;s specials and prices.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {categories.map((cat, catIdx) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: catIdx * 0.15 }}
              className="bg-bg-card/60 backdrop-blur-sm border border-smoke/50 rounded-xl p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl">{cat.icon}</span>
                <h3 className="font-display text-2xl tracking-wider text-amber">
                  {cat.name}
                </h3>
              </div>

              <div className="space-y-5">
                {cat.items.map((item) => (
                  <div key={item.name} className="group">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h4 className="text-warm font-medium group-hover:text-amber transition-colors duration-300">
                            {item.name}
                          </h4>
                          {item.popular && (
                            <span className="text-[10px] tracking-wider uppercase bg-amber/20 text-amber px-2 py-0.5 rounded-full font-semibold">
                              Popular
                            </span>
                          )}
                        </div>
                        <p className="text-cream-muted/60 text-sm mt-1">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                    <div className="border-b border-smoke/30 mt-4" />
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-12"
        >
          <a
            href="tel:+19736729100"
            className="inline-flex items-center gap-2 bg-amber hover:bg-amber-dark text-bg px-10 py-4 font-semibold tracking-wider uppercase text-sm transition-all duration-300 rounded hover:scale-105"
          >
            Call to Order &middot; (973) 672-9100
          </a>
        </motion.div>
      </div>
    </section>
  );
}
