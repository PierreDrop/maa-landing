const IOS_STORE     = "https://apps.apple.com/app/id000000000";
const ANDROID_STORE = "https://play.google.com/store/apps/details?id=com.maa";

const NAV_COLS = [
  { label: "Explorer", links: ["L'app", "Comment ça marche", "Carte du fenua", "Partenaires"] },
  { label: "Utile", links: ["À propos", "Commerçants", "Presse", "Contact"] },
  { label: "Réseaux sociaux", links: ["Instagram", "Facebook", "TikTok", "LinkedIn"] },
  { label: "Légal", links: ["Tous les commerces", "Confidentialité", "CGU"] },
];

export default function FinalCTA() {
  return (
    <section className="cta-section" id="cta">

      {/* ── CTA principale ── */}
      <div className="cta-grid">
        <div>
          <h2 className="cta-big">
            DEVENEZ <span className="thin">un</span> ACTEUR
          </h2>
          <p className="cta-sub">
            Rejoignez le mouvement. Économisez sur vos repas du quotidien et réduisez le gaspillage du fenua — un panier à la fois.
          </p>
        </div>
        <div className="cta-r">
          <div className="cta-r-title">Téléchargez Māʻa</div>
          <div className="cta-r-body">Disponible sur App Store et Google Play. Gratuit, sans engagement. Compte actif en une minute.</div>
          <div className="cta-stores">
            <a href={IOS_STORE} target="_blank" rel="noopener noreferrer" className="store-btn light">
              <svg width="18" height="22" viewBox="0 0 18 22" fill="currentColor">
                <path d="M14.96 11.6c-.02-2.55 2.09-3.78 2.18-3.84-1.19-1.74-3.04-1.97-3.69-2-1.56-.16-3.06.93-3.86.93-.8 0-2.01-.91-3.31-.88C4.47 5.84 2.8 6.94 1.88 8.6-.02 11.98 1.37 17.03 3.2 19.8c.92 1.32 2 2.8 3.42 2.75 1.38-.06 1.9-.89 3.56-.89 1.66 0 2.14.89 3.59.86 1.48-.03 2.41-1.34 3.3-2.67.66-.95 1.16-1.97 1.46-3.01-3.07-1.17-3.57-5.24-.57-6.24zM13.23 3.48C14 2.54 14.52 1.22 14.37 0c-1.19.05-2.63.8-3.48 1.74-.77.84-1.44 2.17-1.26 3.45 1.32.1 2.67-.67 3.6-1.71z" />
              </svg>
              <div><span className="store-sub">Télécharger sur</span>App Store</div>
            </a>
            <a href={ANDROID_STORE} target="_blank" rel="noopener noreferrer" className="store-btn dark">
              <svg width="18" height="20" viewBox="0 0 18 20" fill="white">
                <path d="M.3 1.04C.11 1.25 0 1.59 0 2.04v15.93c0 .45.11.79.3 1l.06.06 8.93-8.93v-.22L.36.98.3 1.04zM14.47 11.86l-2.97-2.97v-.22l2.97-2.97.07.04 3.52 2-3.52 1.99-.07-.04.07.04-3.52 2 3.52 2-.07.13zM9.36 9.11L.3 18.17c.25.27.65.3 1.1.06l9.99-5.67-2.03-1.45zM9.36 10.89l2.03-1.45-9.99-5.67c-.45-.26-.85-.21-1.1.06l9.06 9.06z" />
              </svg>
              <div><span className="store-sub">Télécharger sur</span>Google Play</div>
            </a>
          </div>
        </div>
      </div>

      {/* ── Footer nav ── */}
      <div className="cta-footer">
        <div className="cta-footer-nav">
          {NAV_COLS.map((col) => (
            <div key={col.label}>
              <div className="fn-lbl">{col.label}</div>
              <div className="fn-links">
                {col.links.map((link) => (
                  <a key={link} href="#">{link}</a>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="cta-footer-copy">© 2026 Māʻa · Papeete, Polynésie française · maa.pf</div>
      </div>

    </section>
  );
}
