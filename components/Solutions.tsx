"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const cards = [
  {
    icon: "🛍️",
    title: "Paniers Surprise",
    desc: "Transformez vos invendus en paniers à prix réduit. Définissez le contenu, le prix et le créneau de retrait en quelques secondes.",
    image: "lifestyle-couple-breakfast.jpg",
    highlight: true,
  },
  {
    icon: "📊",
    title: "Tableau de bord",
    desc: "Gérez vos paniers en temps réel depuis votre téléphone. Statistiques, historique et notifications en un coup d'œil.",
    image: "app-detail-lifestyle.jpg",
  },
  {
    icon: "💳",
    title: "Paiement intégré",
    desc: "Māʻa encaisse pour vous. 18 % de commission uniquement sur les ventes réalisées — zéro frais fixe.",
    image: "app-confirmation-lifestyle.jpg",
  },
  {
    icon: "📍",
    title: "Visibilité locale",
    desc: "Apparaissez sur la carte Māʻa et touchez de nouveaux clients dans votre quartier. Votre profil commerce, visible 24h/24.",
    image: "merchant-portrait.jpg",
  },
];

export default function Solutions() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="solutions" className="bg-light py-24 lg:py-36 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 lg:px-8" ref={ref}>
        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
          <div>
            <motion.p
              className="text-brand font-semibold text-sm uppercase tracking-widest mb-4"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5 }}
            >
              Pour les commerçants
            </motion.p>
            <motion.h2
              className="font-sora font-extrabold text-3xl sm:text-4xl lg:text-5xl text-ink max-w-md"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              Rejoignez le mouvement fenua
            </motion.h2>
          </div>
          <motion.a
            href="#"
            className="inline-flex items-center gap-2 bg-brand text-white font-semibold text-sm px-7 py-3.5 rounded-2xl hover:bg-brand/90 transition-all hover:-translate-y-0.5 shadow-lg shadow-brand/20 self-start lg:self-auto flex-shrink-0"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            Inscrire mon commerce
            <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </motion.a>
        </div>

        {/* Cards grid — overlapping lifestyle images TGTG style */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              className={`group relative rounded-3xl overflow-hidden ${
                i === 0 ? "sm:col-span-2 lg:col-span-1" : ""
              } cursor-pointer`}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Image area */}
              <div className="relative h-52 sm:h-60 overflow-hidden">
                <div className="absolute inset-0 bg-placeholder transition-transform duration-500 group-hover:scale-105" />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
                {/* Image filename tag */}
                <div className="absolute top-3 right-3 bg-black/30 backdrop-blur-sm text-white/60 text-[10px] px-2.5 py-1 rounded-full font-mono">
                  {card.image}
                </div>
                {/* Highlight badge */}
                {card.highlight && (
                  <div className="absolute top-3 left-3 bg-accent text-white text-xs font-bold px-3 py-1 rounded-full">
                    ★ Le plus populaire
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="bg-white p-6">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-brand/10 flex items-center justify-center text-xl flex-shrink-0 group-hover:bg-brand/20 transition-colors">
                    {card.icon}
                  </div>
                  <div>
                    <h3 className="font-sora font-bold text-ink text-base mb-2 group-hover:text-brand transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-ink/60 text-sm leading-relaxed">{card.desc}</p>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-1.5 text-brand text-sm font-semibold group-hover:gap-3 transition-all">
                  <span>En savoir plus</span>
                  <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 8h10M9 4l4 4-4 4" />
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
