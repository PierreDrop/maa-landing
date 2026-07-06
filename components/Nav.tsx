"use client";
import { useState } from "react";

const IOS_STORE     = "https://apps.apple.com/app/id000000000";
const ANDROID_STORE = "https://play.google.com/store/apps/details?id=com.maa";

function getStoreUrl() {
  const ua = navigator.userAgent;
  if (/iPhone|iPad|iPod/i.test(ua)) return IOS_STORE;
  if (/Android/i.test(ua)) return ANDROID_STORE;
  return IOS_STORE; // desktop → App Store par défaut
}

const NAV_LEFT = [
  { label: "À propos", href: "#mission" },
  { label: "Comment ça marche", href: "#how" },
];

const FS_MAIN = [
  { label: "À propos", href: "#mission" },
  { label: "Comment ça marche", href: "#how" },
];

const FS_SECONDARY = [
  { label: "Inscrire mon commerce", href: "/inscrire" },
  { label: "Contact", href: "#" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  return (
    <>
      {/* ── Barre de navigation ── */}
      <nav className="nav">

        {/* GAUCHE — icône recherche + liens (desktop) */}
        <div className="nav-l">
          <button className="nav-search-icon" aria-label="Rechercher">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>
          <nav className="nav-mid">
            {NAV_LEFT.map((l) => (
              <a key={l.label} href={l.href}>{l.label}</a>
            ))}
          </nav>
        </div>

        {/* CENTRE — logo */}
        <a href="#" className="nav-logo nav-logo-center">Māʻa</a>

        {/* DROITE — liens + CTA (desktop) · CTA pill + hamburger (mobile) */}
        <div className="nav-r">
          {/* Desktop */}
          <a href="/inscrire" className="nav-ghost nav-desktop-only">Inscrivez votre commerce</a>
          <a href="#" onClick={(e) => { e.preventDefault(); window.open(getStoreUrl(), "_blank"); }} className="nav-btn nav-desktop-only">Téléchargez l&apos;application</a>

          {/* Mobile */}
          <a href="#" onClick={(e) => { e.preventDefault(); window.open(getStoreUrl(), "_blank"); }} className="nav-mobile-cta">Télécharger l&apos;application</a>
          <button
            className="nav-burger"
            onClick={() => { setOpen(!open); setSearch(""); }}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          >
            {open ? (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <line x1="3" y1="3" x2="17" y2="17" />
                <line x1="17" y1="3" x2="3" y2="17" />
              </svg>
            ) : (
              <svg width="22" height="18" viewBox="0 0 22 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <line x1="1" y1="2" x2="21" y2="2" />
                <line x1="1" y1="9" x2="21" y2="9" />
                <line x1="1" y1="16" x2="21" y2="16" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* ── Menu mobile plein écran ── */}
      {open && (
        <div className="nav-fullscreen">
          <div className="nav-fs-search-wrap">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              className="nav-fs-search"
              type="search"
              placeholder="Chercher sur le site…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              autoFocus
            />
          </div>
          <nav className="nav-fs-links">
            {FS_MAIN.map((l) => (
              <a key={l.label} href={l.href} className="nav-fs-item" onClick={() => setOpen(false)}>
                <span>{l.label}</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </a>
            ))}
          </nav>
          <div className="nav-fs-bottom">
            {FS_SECONDARY.map((l, i) => (
              <>
                {i > 0 && <span key={`pipe-${i}`} className="nav-fs-pipe">|</span>}
                <a key={l.label} href={l.href} className="nav-fs-secondary" onClick={() => setOpen(false)}>
                  {l.label}
                </a>
              </>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
