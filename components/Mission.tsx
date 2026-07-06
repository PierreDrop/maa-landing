"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function Mission() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="mission" className="bg-light py-24 lg:py-36 overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center" ref={ref}>
        {/* Eyebrow */}
        <motion.p
          className="text-brand font-semibold text-sm uppercase tracking-widest mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          Notre mission
        </motion.p>

        {/* Large italic text — TGTG style */}
        <motion.blockquote
          className="font-sora font-light text-2xl sm:text-3xl lg:text-5xl text-ink leading-[1.25] italic"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          &ldquo;Māʻa est une application à impact social dont la mission est
          d&apos;inspirer et de donner les clés à tous de lutter contre le{" "}
          <span className="text-brand not-italic font-semibold">
            gaspillage alimentaire
          </span>{" "}
          en Polynésie.&rdquo;
        </motion.blockquote>

        {/* Divider */}
        <motion.div
          className="flex items-center justify-center gap-4 mt-12"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={inView ? { opacity: 1, scaleX: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          <div className="h-px w-16 bg-brand/30" />
          <div className="w-2 h-2 rounded-full bg-accent" />
          <div className="h-px w-16 bg-brand/30" />
        </motion.div>
      </div>
    </section>
  );
}
