"use client";

const IOS_STORE     = "https://apps.apple.com/app/id000000000";
const ANDROID_STORE = "https://play.google.com/store/apps/details?id=com.maa";

function openStore() {
  const ua = navigator.userAgent;
  window.open(/Android/i.test(ua) ? ANDROID_STORE : IOS_STORE, "_blank");
}

export default function Hero() {
  return (
    <section className="hero">
      <p className="hero-tag">Polynésie française · Q3 2026</p>
      <h1 className="hero-h1">
        Ensemble, sauvons<br />des repas du<br /><em>gaspillage au fenua.</em>
      </h1>
      <p className="hero-sub">
        Chaque soir, des repas parfaits sont jetés au fenua. Māʻa les sauve — et vous les propose à −70%. Réservez en un tap.
      </p>
      <div className="hero-btns">
        <a
          href="#"
          className="btn-dark"
          onClick={(e) => { e.preventDefault(); openStore(); }}
        >
          Commencer gratuitement{" "}
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </a>
        <a href="/inscrire" className="btn-light">Je suis commerçant</a>
      </div>
      <div className="hero-phone">
        <div className="phone">
          <div className="app-screen">
            <div className="as-island" />
            <div className="as-bar"><span>9:41</span><span>●●● 100%</span></div>
            <div className="as-head">
              <div className="as-brand">
                <div className="as-logo">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <span className="as-name">Māʻa</span>
              </div>
              <div className="as-city">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="2.5" strokeLinecap="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                </svg>
                Toutes les villes{" "}
                <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="var(--gray)" strokeWidth="2.5" strokeLinecap="round">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </div>
            </div>
            <div className="as-search">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--muted)" strokeWidth="2" strokeLinecap="round">
                <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <span>Rechercher une enseigne…</span>
            </div>
            <div className="as-chips">
              <div className="as-chip on">Tous</div>
              <div className="as-chip">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M3 2v7c0 1.1.9 2 2 2h0a2 2 0 0 0 2-2V2M5 2v20M16 2v20M16 12c0-4 1-6 3-6v16" />
                </svg>
                Restaurants
              </div>
              <div className="as-chip">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                </svg>
                Boulangeries
              </div>
            </div>
            <div className="as-greet">
              <div style={{ display: "inline-block" }}>
                <span style={{
                  display: "inline-block",
                  background: "rgba(255,159,10,.1)",
                  color: "var(--orange)",
                  fontSize: "8px",
                  fontWeight: 700,
                  padding: "4px 10px",
                  borderRadius: 980,
                }}>
                  Ia ora na 🌺
                </span>
              </div>
              <div className="as-greet-s">3 partenaires près de vous — réservez avant ce soir !</div>
            </div>
            <div className="as-sec-label">NOS PARTENAIRES</div>
            <div className="as-cards" style={{ display: "flex", gap: 8 }}>
              <div className="as-card" style={{ flex: 1, minWidth: 0 }}>
                <div className="as-card-img" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&w=300&h=200&fit=crop&q=80')", backgroundSize: "cover", backgroundPosition: "center", position: "relative" }}>
                  <div className="as-card-badge">−66%</div>
                  <div className="as-card-overlay">
                    <div className="as-card-name">Fare Miti</div>
                    <div className="as-card-cat">Boulangerie</div>
                  </div>
                  <div style={{ position: "absolute", bottom: 6, left: "50%", transform: "translateX(-50%)", background: "rgba(0,0,0,.6)", backdropFilter: "blur(6px)", color: "rgba(255,255,255,.9)", fontSize: "7px", fontWeight: 700, padding: "2px 8px", borderRadius: 980, whiteSpace: "nowrap" }}>
                    Ferme à 19h30
                  </div>
                </div>
                <div className="as-card-foot">
                  <div>
                    <div className="as-card-title">Fare Miti</div>
                    <div className="as-card-loc">Papeete · 0,4 km</div>
                  </div>
                  <div className="as-card-rate">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="#f5a623" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
                    5.0
                  </div>
                </div>
              </div>
              <div className="as-card" style={{ flex: 1, minWidth: 0 }}>
                <div className="as-card-img" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&w=300&h=200&fit=crop&q=80')", backgroundSize: "cover", backgroundPosition: "center" }}>
                  <div className="as-card-badge">−70%</div>
                  <div className="as-card-overlay">
                    <div className="as-card-name">Royal Kikiriri</div>
                    <div className="as-card-cat">Restaurant</div>
                  </div>
                </div>
                <div className="as-card-foot">
                  <div>
                    <div className="as-card-title">Royal Kikiriri</div>
                    <div className="as-card-loc">Papeete · 0,8 km</div>
                  </div>
                  <div className="as-card-rate">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="#f5a623" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
                    4.8
                  </div>
                </div>
              </div>
            </div>
            <div className="as-nav">
              <div className="as-tab on">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="9" /><polygon points="14.5 9.5 9.5 11 9.5 14.5 14.5 13 14.5 9.5" fill="currentColor" /></svg>
                Explorer
              </div>
              <div className="as-tab">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" /><line x1="8" y1="2" x2="8" y2="18" /><line x1="16" y1="6" x2="16" y2="22" /></svg>
                Carte
              </div>
              <div className="as-tab">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="4" y="4" width="16" height="16" rx="2" /><circle cx="9" cy="9" r="1.5" fill="currentColor" /></svg>
                Commandes
              </div>
              <div className="as-tab">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="8" r="4" /><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1" /></svg>
                Profil
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
