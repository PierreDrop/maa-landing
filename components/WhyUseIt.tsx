"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const features = [
  {
    icon: "🌿",
    title: "Agis pour le fenua",
    desc: "Chaque panier sauvé réduit l'impact environnemental de la surproduction alimentaire en Polynésie.",
    pos: "top-left",
  },
  {
    icon: "💸",
    title: "Économise vraiment",
    desc: "Profite de réductions allant jusqu'à -70 % sur des produits frais, plats préparés et viennoiseries.",
    pos: "top-right",
  },
  {
    icon: "🎁",
    title: "La surprise du panier",
    desc: "Tu ne sais pas exactement ce que tu vas trouver — et c'est tout l'intérêt ! Une bonne affaire à chaque fois.",
    pos: "bottom-left",
  },
  {
    icon: "📍",
    title: "Près de chez toi",
    desc: "Retrouve les commerçants participants sur la carte et filtre par quartier, type de cuisine ou horaire.",
    pos: "bottom-right",
  },
];

const posClass: Record<string, string> = {
  "top-left": "lg:col-start-1 lg:row-start-1 lg:text-right",
  "top-right": "lg:col-start-3 lg:row-start-1 lg:text-left",
  "bottom-left": "lg:col-start-1 lg:row-start-3 lg:text-right",
  "bottom-right": "lg:col-start-3 lg:row-start-3 lg:text-left",
};

export default function WhyUseIt() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="bg-light py-24 lg:py-36 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-16 lg:mb-20" ref={ref}>
          <motion.p
            className="text-brand font-semibold text-sm uppercase tracking-widest mb-4"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
          >
            Pourquoi Māʻa ?
          </motion.p>
          <motion.h2
            className="font-sora font-extrabold text-3xl sm:text-4xl lg:text-5xl text-ink"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            Un panier. Un geste.
          </motion.h2>
        </div>

        {/* Grid: 3 cols on desktop, feature cards + central bag */}
        <div className="grid grid-cols-1 lg:grid-cols-3 lg:grid-rows-[1fr_auto_1fr] gap-8 items-center">
          {features.map((feature, i) => {
            const pos = feature.pos;
            return (
              <motion.div
                key={feature.title}
                className={`${posClass[pos]} bg-white rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300 group`}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.15 + i * 0.1 }}
              >
                <div className="text-3xl mb-3">{feature.icon}</div>
                <h3 className="font-sora font-bold text-ink text-base mb-2 group-hover:text-brand transition-colors">
                  {feature.title}
                </h3>
                <p className="text-ink/60 text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            );
          })}

          {/* Central bag image */}
          <motion.div
            className="lg:col-start-2 lg:row-start-1 lg:row-end-4 flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative">
              {/* Glow */}
              <div className="absolute inset-0 rounded-full bg-accent/20 blur-[60px] scale-110" />
              {/* Bag placeholder — will be replaced by product-bag-hero.png */}
              <div className="relative w-48 h-48 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-full bg-gradient-to-br from-brand/30 to-brand/10 border-2 border-brand/20 flex items-center justify-center animate-float-slow">
                <div className="w-32 h-32 sm:w-44 sm:h-44 rounded-2xl bg-placeholder flex items-center justify-center">
                  {/* Bag SVG outline */}
                  <svg className="w-20 h-20 text-white/50" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M14 22h36l-4 32H18L14 22z" />
                    <path d="M24 22c0-4.418 3.582-8 8-8s8 3.582 8 8" />
                    <path d="M20 32h24" />
                  </svg>
                </div>
              </div>
              {/* Orbiting dots */}
              <div className="absolute top-2 right-2 w-4 h-4 rounded-full bg-accent animate-float" />
              <div className="absolute bottom-4 left-0 w-3 h-3 rounded-full bg-brand animate-float-reverse" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
