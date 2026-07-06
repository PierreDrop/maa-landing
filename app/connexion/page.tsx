"use client";
import { useEffect } from "react";
import Link from "next/link";

// ── À mettre à jour à la publication ──
const APP_SCHEME    = "maa://";
const IOS_STORE     = "https://apps.apple.com/app/id000000000";
const ANDROID_STORE = "https://play.google.com/store/apps/details?id=com.maa";

export default function ConnexionPage() {
  useEffect(() => {
    const ua = navigator.userAgent;
    const isIOS     = /iPhone|iPad|iPod/i.test(ua);
    const isAndroid = /Android/i.test(ua);

    if (isIOS || isAndroid) {
      window.location.href = APP_SCHEME + "login";
      const timeout = setTimeout(() => {
        window.location.href = isIOS ? IOS_STORE : ANDROID_STORE;
      }, 1500);
      const onBlur = () => clearTimeout(timeout);
      window.addEventListener("blur", onBlur);
      return () => {
        clearTimeout(timeout);
        window.removeEventListener("blur", onBlur);
      };
    }
  }, []);

  return (
    <div className="cx-wrap">

      {/* Fond décoratif */}
      <div className="cx-bg-blob cx-blob-1" />
      <div className="cx-bg-blob cx-blob-2" />

      {/* Header */}
      <header className="cx-header">
        <Link href="/" className="cx-header-logo">Māʻa</Link>
        <Link href="/" className="cx-header-back">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
          Retour au site
        </Link>
      </header>

      {/* Carte centrale */}
      <main className="cx-main">

        {/* Gauche : texte */}
        <div className="cx-left">
          <div className="cx-badge">Application mobile</div>

          <h1 className="cx-title">
            Votre espace<br />
            <span className="cx-title-accent">commerçant</span><br />
            sur mobile
          </h1>

          <p className="cx-sub">
            Gérez vos paniers surprise, suivez vos ventes et récupérez vos revenus directement depuis l&apos;application Māʻa.
          </p>

          {/* Features list */}
          <ul className="cx-features">
            {[
              "Créez et gérez vos paniers en temps réel",
              "Suivez vos réservations et vos revenus",
              "Communiquez avec vos clients",
            ].map((f) => (
              <li key={f} className="cx-feature-item">
                <span className="cx-feature-dot" />
                {f}
              </li>
            ))}
          </ul>

          {/* Boutons stores */}
          <div className="cx-stores">
            <a href={IOS_STORE} className="cx-store-btn cx-store-dark" target="_blank" rel="noopener noreferrer">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
              </svg>
              <div className="cx-store-text">
                <span className="cx-store-label">Télécharger sur</span>
                <span className="cx-store-name">App Store</span>
              </div>
            </a>

            <a href={ANDROID_STORE} className="cx-store-btn cx-store-outline" target="_blank" rel="noopener noreferrer">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3.18 23.76c.3.17.64.22.99.14l12.12-6.99-2.55-2.55-10.56 9.4zM.96 1.5C.36 1.83 0 2.47 0 3.24v17.52c0 .77.36 1.41.96 1.74l.09.05 9.82-9.82v-.23L1.05 1.45l-.09.05zM20.38 10.5l-2.58-1.49-2.85 2.85 2.85 2.85 2.6-1.5c.74-.43.74-1.28-.02-1.71zM4.17.24L16.3 7.23 13.74 9.8 3.18.4c.35-.22.73-.27 1-.16z"/>
              </svg>
              <div className="cx-store-text">
                <span className="cx-store-label">Disponible sur</span>
                <span className="cx-store-name">Google Play</span>
              </div>
            </a>
          </div>
        </div>

        {/* Droite : mockup téléphone */}
        <div className="cx-right">
          <div className="cx-phone">
            <div className="cx-phone-screen">
              {/* Mini UI simulée */}
              <div className="cx-phone-nav">
                <span className="cx-phone-logo">Māʻa</span>
              </div>
              <div className="cx-phone-body">
                <div className="cx-phone-card cx-pcard-1">
                  <div className="cx-pcard-img" />
                  <div className="cx-pcard-info">
                    <div className="cx-pcard-line cx-pcard-bold" />
                    <div className="cx-pcard-line" />
                    <div className="cx-pcard-pill">−70%</div>
                  </div>
                </div>
                <div className="cx-phone-card cx-pcard-2">
                  <div className="cx-pcard-img" />
                  <div className="cx-pcard-info">
                    <div className="cx-pcard-line cx-pcard-bold" />
                    <div className="cx-pcard-line" />
                    <div className="cx-pcard-pill">−65%</div>
                  </div>
                </div>
                <div className="cx-phone-stat-row">
                  <div className="cx-phone-stat">
                    <span className="cx-stat-n">12</span>
                    <span className="cx-stat-l">Paniers vendus</span>
                  </div>
                  <div className="cx-phone-stat">
                    <span className="cx-stat-n">4 890</span>
                    <span className="cx-stat-l">XPF récupérés</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="cx-phone-notch" />
          </div>

          {/* Halo décoratif derrière le phone */}
          <div className="cx-phone-glow" />
        </div>

      </main>
    </div>
  );
}
