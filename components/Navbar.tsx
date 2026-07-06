"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Comment ça marche", href: "#how-it-works" },
  { label: "Commerçants", href: "#solutions" },
  { label: "Notre mission", href: "#mission" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm"
          : "bg-transparent"
      }`}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center">
            <span className="text-white font-bold text-sm font-sora">M</span>
          </div>
          <span
            className={`font-bold text-xl font-sora transition-colors duration-300 ${
              scrolled ? "text-ink" : "text-white"
            }`}
          >
            Māʻa
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`text-sm font-medium transition-colors duration-200 hover:text-accent ${
                scrolled ? "text-ink" : "text-white/90"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA buttons */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#solutions"
            className={`text-sm font-medium px-4 py-2 rounded-full border transition-all duration-200 hover:bg-accent hover:border-accent hover:text-white ${
              scrolled
                ? "border-ink/30 text-ink"
                : "border-white/40 text-white"
            }`}
          >
            Inscrire mon commerce
          </a>
          <a
            href="#download"
            className="text-sm font-semibold px-5 py-2 rounded-full bg-accent text-white hover:bg-amber-500 transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5"
          >
            Télécharger
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className={`md:hidden p-2 ${scrolled ? "text-ink" : "text-white"}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
        >
          <svg width="22" height="16" viewBox="0 0 22 16" fill="none">
            <motion.rect
              x="0" y="0" width="22" height="2" rx="1" fill="currentColor"
              animate={mobileOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
              style={{ originX: 0.5, originY: 0.5 }}
              transition={{ duration: 0.25 }}
            />
            <motion.rect
              x="0" y="7" width="22" height="2" rx="1" fill="currentColor"
              animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
              transition={{ duration: 0.15 }}
            />
            <motion.rect
              x="0" y="14" width="22" height="2" rx="1" fill="currentColor"
              animate={mobileOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
              style={{ originX: 0.5, originY: 0.5 }}
              transition={{ duration: 0.25 }}
            />
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="md:hidden bg-white/95 backdrop-blur-md border-t border-ink/10 px-6 pb-6"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
          >
            <nav className="flex flex-col gap-4 pt-4">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  className="text-ink font-medium text-sm hover:text-accent transition-colors"
                  onClick={() => setMobileOpen(false)}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.06 }}
                >
                  {link.label}
                </motion.a>
              ))}
              <div className="flex flex-col gap-3 pt-2 border-t border-ink/10">
                <a
                  href="#solutions"
                  className="text-center text-sm font-medium px-4 py-2.5 rounded-full border border-ink/30 text-ink hover:bg-ink hover:text-white transition-all"
                  onClick={() => setMobileOpen(false)}
                >
                  Inscrire mon commerce
                </a>
                <a
                  href="#download"
                  className="text-center text-sm font-semibold px-5 py-2.5 rounded-full bg-accent text-white hover:bg-amber-500 transition-all shadow-md"
                  onClick={() => setMobileOpen(false)}
                >
                  Télécharger gratuitement
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
