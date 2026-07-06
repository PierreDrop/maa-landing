"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { value: "-70%", label: "sur les invendus", sub: "du prix original" },
  { value: "0 XPF", label: "d'abonnement", sub: "téléchargement gratuit" },
  { value: "1ère", label: "app du fenua", sub: "anti-gaspillage alimentaire" },
];

export default function Stats() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="bg-brand py-16 lg:py-20">
      <div
        className="max-w-5xl mx-auto px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-4"
        ref={ref}
      >
        {stats.map((stat, i) => (
          <motion.div
            key={stat.value}
            className="text-center relative"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Divider for non-first cols */}
            {i > 0 && (
              <div className="hidden sm:block absolute left-0 top-1/2 -translate-y-1/2 w-px h-16 bg-white/20" />
            )}
            <div className="font-sora font-extrabold text-4xl lg:text-6xl text-accent mb-2">
              {stat.value}
            </div>
            <div className="text-white font-semibold text-base mb-1">{stat.label}</div>
            <div className="text-white/50 text-sm">{stat.sub}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
