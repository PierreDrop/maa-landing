"use client";
import { useEffect } from "react";

/* ── helpers ────────────────────────────────────────────── */
const NAV_H = 52;

const FOOD_IMGS = {
  fareMiti: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&w=200&h=200&fit=crop&q=80",
  marche:   "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&w=200&h=200&fit=crop&q=80",
  kikiriri: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&w=200&h=200&fit=crop&q=80",
};

/* ── Screen 1 — Liste paniers (client light) ────────────── */
function Screen1() {
  const cards = [
    {
      img: FOOD_IMGS.fareMiti,
      pct: "−66%",
      name: "Fare Miti",
      type: "Boulangerie · 0,4 km",
      old_: "2 800 XPF",
      new_: "960 XPF",
      timer: "↵ 19h30",
      bar: "linear-gradient(90deg,#ff9f0a,#ff6000)",
      badgeColor: "#ff9f0a",
    },
    {
      img: FOOD_IMGS.marche,
      pct: "−50%",
      name: "Marché de Papeete",
      type: "Épicerie · 1,2 km",
      old_: "1 800 XPF",
      new_: "890 XPF",
      timer: "↵ 20h00",
      bar: "linear-gradient(90deg,#34c759,#1aa33d)",
      badgeColor: "#34c759",
    },
    {
      img: FOOD_IMGS.kikiriri,
      pct: "−70%",
      name: "Royal Kikiriri",
      type: "Restaurant · 0,8 km",
      old_: "3 500 XPF",
      new_: "1 050 XPF",
      timer: "↵ 21h00",
      bar: "linear-gradient(90deg,#636de0,#8b7fff)",
      badgeColor: "#7c6fff",
    },
  ];

  return (
    <div className="pscreen-wrap active" data-for="s1">
      <div className="phone">
        {/* Light background — fond blanc */}
        <div className="phone-screen" style={{ background: "#fff" }}>
          <div className="ps-island" />
          {/* Status bar dark */}
          <div style={{ display: "flex", justifyContent: "space-between", padding: "5px 17px 0", fontSize: "8px", fontWeight: 600, color: "var(--ink)", flexShrink: 0 }}>
            <span>9:41</span><span>●●● 100%</span>
          </div>

          {/* Header */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "6px 14px 4px" }}>
            <span className="ps-logo">Māʻa</span>
            <div style={{
              width: 28, height: 28, borderRadius: "50%",
              background: "rgba(0,0,0,.06)",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
              </svg>
            </div>
          </div>

          {/* Location row */}
          <div style={{ display: "flex", alignItems: "center", gap: 4, padding: "0 14px 6px" }}>
            <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="var(--blue)" strokeWidth="2.5" strokeLinecap="round">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            <span style={{ fontSize: "9px", fontWeight: 600, color: "var(--gray)" }}>Papeete — Tahiti</span>
          </div>

          {/* Section header */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 14px 7px" }}>
            <span style={{ fontSize: "11px", fontWeight: 800, color: "var(--ink)" }}>Disponible ce soir</span>
            <span style={{ fontSize: "9px", fontWeight: 600, color: "var(--blue)" }}>Tout voir →</span>
          </div>

          {/* Card list */}
          <div style={{ flex: 1, overflow: "hidden", display: "flex", flexDirection: "column", gap: 6, padding: "0 11px" }}>
            {cards.map((c) => (
              <div key={c.name} style={{
                height: 58, borderRadius: 12, overflow: "hidden", position: "relative", flexShrink: 0,
                backgroundImage: `url('${c.img}')`,
                backgroundSize: "cover", backgroundPosition: "center",
              }}>
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(0,0,0,.72) 0%, rgba(0,0,0,.35) 60%, rgba(0,0,0,.15) 100%)" }} />
                <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "2.5px", background: c.bar }} />
                <div style={{ position: "absolute", top: 7, left: 8, background: c.badgeColor, color: "#fff", fontSize: "7.5px", fontWeight: 800, padding: "2px 6px", borderRadius: 6 }}>{c.pct}</div>
                <div style={{ position: "absolute", top: 7, right: 8, background: "rgba(0,0,0,.55)", backdropFilter: "blur(6px)", color: "rgba(255,255,255,.85)", fontSize: "7px", fontWeight: 700, padding: "2px 6px", borderRadius: 6 }}>{c.timer}</div>
                <div style={{ position: "absolute", bottom: 8, left: 8 }}>
                  <div style={{ fontSize: "9.5px", fontWeight: 800, color: "#fff", lineHeight: 1.1 }}>{c.name}</div>
                  <div style={{ fontSize: "7.5px", color: "rgba(255,255,255,.55)", marginTop: 1 }}>{c.type}</div>
                </div>
                <div style={{ position: "absolute", bottom: 8, right: 8, textAlign: "right" }}>
                  <div style={{ fontSize: "7px", color: "rgba(255,255,255,.4)", textDecoration: "line-through", lineHeight: 1.1 }}>{c.old_}</div>
                  <div style={{ fontSize: "10px", fontWeight: 800, color: "#fff" }}>{c.new_}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom nav — même style que les écrans commerçants */}
          <div className="pm-nav">
            <div className="pm-tab on">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              Explorer
            </div>
            <div className="pm-tab">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/></svg>
              Carte
            </div>
            <div className="pm-tab">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/></svg>
              Commandes
            </div>
            <div className="pm-tab">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              Moi
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Screen 2 — Carte plein écran (client dark) ─────────── */
function Screen2() {
  return (
    <div className="pscreen-wrap" data-for="s2">
      <div className="phone">
        <div className="phone-screen" style={{ position: "relative" }}>

          {/* Map fills the entire screen — Papeete centre, zoom 14 */}
          <iframe
            src="https://maps.google.com/maps?ll=-17.536,-149.560&z=13&t=m&output=embed"
            style={{
              position: "absolute", inset: 0, width: "100%", height: "100%", border: "none", display: "block",
              filter: "saturate(0.92) brightness(1.01)",
              pointerEvents: "none",
            }}
            loading="lazy"
            title="Carte Papeete Faaa"
          />

          {/* Overlay très léger — carte quasi naturelle */}
          <div style={{
            position: "absolute", inset: 0, zIndex: 3, pointerEvents: "none",
            background: "rgba(255,255,255,0.06)",
          }} />

          {/* Top gradient for readability */}
          <div style={{
            position: "absolute", top: 0, left: 0, right: 0, height: 130, zIndex: 5, pointerEvents: "none",
            background: "linear-gradient(to bottom, rgba(0,0,0,.88) 0%, rgba(0,0,0,.45) 55%, transparent 100%)",
          }} />

          {/* Island + status bar */}
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, zIndex: 10 }}>
            <div className="ps-island" />
            <div className="ps-bar"><span>9:41</span><span>●●● 100%</span></div>
          </div>

          {/* Māʻa logo + search button */}
          <div style={{ position: "absolute", top: 44, left: 0, right: 0, zIndex: 10, display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0 12px" }}>
            <span className="ps-logo">Māʻa</span>
            <div style={{ background: "rgba(255,255,255,.92)", borderRadius: "50%", width: 26, height: 26, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 2px 8px rgba(0,0,0,.2)" }}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#1d1d1f" strokeWidth="2.5" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            </div>
          </div>

          {/* Filter chips */}
          <div style={{ position: "absolute", top: 78, left: 0, right: 0, zIndex: 10, display: "flex", gap: 5, padding: "0 10px" }}>
            {["Tout", "Restaurants", "Boulangeries"].map((f, i) => (
              <div key={f} style={{
                background: i === 0 ? "#fff" : "rgba(20,20,20,.72)",
                backdropFilter: i > 0 ? "blur(10px)" : undefined,
                color: i === 0 ? "#1d1d1f" : "#fff",
                fontSize: "8px", fontWeight: 700,
                padding: "5px 10px", borderRadius: 980,
                whiteSpace: "nowrap",
                boxShadow: "0 2px 8px rgba(0,0,0,.2)",
              }}>{f}</div>
            ))}
          </div>

          {/* Prix pins — vert=moins cher, gris=plus cher, répartis haut/milieu/bas */}
          {[
            { top: "38%", left: "60%", price: "590 XPF",   color: "#34c759" },  // Pirae (haut)
            { top: "44%", left: "28%", price: "960 XPF",   color: "#6b7280" },  // Blvd Pomare
            { top: "46%", left: "52%", price: "1 050 XPF", color: "#6b7280" },  // Fare 'Ute route
            { top: "48%", left: "38%", price: "680 XPF",   color: "#34c759" },  // Papeete centre
            { top: "42%", left: "70%", price: "1 100 XPF", color: "#6b7280" },  // Pirae
            { top: "54%", left: "64%", price: "1 200 XPF", color: "#6b7280" },  // Av. Clemenceau
            { top: "59%", left: "44%", price: "750 XPF",   color: "#34c759" },  // Paofai (milieu)
            { top: "62%", left: "68%", price: "1 000 XPF", color: "#6b7280" },  // 'Orovini est
            { top: "72%", left: "32%", price: "720 XPF",   color: "#34c759" },  // Tīpaeru'i (bas)
          ].map((p) => (
            <div key={p.price + p.top} style={{ position: "absolute", top: p.top, left: p.left, zIndex: 10 }}>
              <div style={{ background: p.color, color: "#fff", fontSize: "7px", fontWeight: 800, padding: "2.5px 6px", borderRadius: 6, boxShadow: "0 2px 6px rgba(0,0,0,.3)", whiteSpace: "nowrap" }}>{p.price}</div>
            </div>
          ))}

          {/* User dot — centre Papeete */}
          <div style={{
            position: "absolute", top: "53%", left: "44%", zIndex: 10,
            width: 13, height: 13, background: "var(--blue)",
            border: "2.5px solid #fff", borderRadius: "50%",
            boxShadow: "0 0 0 6px rgba(0,113,227,.22), 0 2px 8px rgba(0,0,0,.3)",
          }} />

          {/* Bottom gradient */}
          <div style={{
            position: "absolute", bottom: 0, left: 0, right: 0, height: 80, zIndex: 5, pointerEvents: "none",
            background: "linear-gradient(to top, rgba(0,0,0,.75) 0%, transparent 100%)",
          }} />

          {/* Nav bar blanche — même style que tous les autres écrans */}
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, zIndex: 10 }}>
            <div className="pm-nav">
              <div className="pm-tab">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                Explorer
              </div>
              <div className="pm-tab on">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/></svg>
                Carte
              </div>
              <div className="pm-tab">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/></svg>
                Commandes
              </div>
              <div className="pm-tab">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                Moi
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Screen 3 — Dashboard recettes (merchant light) ─────── */
function Screen3() {
  const sales = [
    { time: "Aujourd'hui · 19h30", price: "960 XPF" },
    { time: "Hier · 18h45",        price: "960 XPF" },
    { time: "Hier · 19h15",        price: "960 XPF" },
  ];

  return (
    <div className="pscreen-wrap active" data-for="s3">
      <div className="phone">
        <div className="pm-screen">
          {/* Island */}
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div style={{ width: 96, height: 28, background: "#111", borderRadius: "0 0 18px 18px" }} />
          </div>
          {/* Status bar */}
          <div style={{ display: "flex", justifyContent: "space-between", padding: "4px 16px 0", fontSize: "9px", fontWeight: 700, color: "var(--ink)" }}>
            <span>9:41</span><span>●●● 100%</span>
          </div>

          {/* Header */}
          <div className="pm-head">
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <span className="pm-name">Fare Miti</span>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="var(--blue)" stroke="none">
                  <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
                </svg>
              </div>
              <span className="pm-type">Boulangerie</span>
            </div>
            <div className="pm-toggle">
              <span className="pm-toggle-lbl">Ouvert</span>
              <div className="pm-toggle-pill" />
            </div>
          </div>

          {/* Revenue card */}
          <div style={{
            margin: "10px 12px 0",
            background: "linear-gradient(135deg,#ff9f0a,#ff6000)",
            borderRadius: 16, padding: "14px 16px",
          }}>
            <div style={{ fontSize: "8.5px", color: "rgba(255,255,255,.75)", marginBottom: 6 }}>Mes recettes · ce mois</div>
            <div style={{ fontSize: "26px", fontWeight: 800, color: "#fff", letterSpacing: "-0.04em", lineHeight: 1 }}>47 520 XPF</div>
            <div style={{ display: "flex", gap: 6, marginTop: 10 }}>
              <div style={{ background: "rgba(255,255,255,.2)", color: "#fff", fontSize: "7.5px", fontWeight: 700, padding: "3px 9px", borderRadius: 980 }}>0 XPF abonnement</div>
              <div style={{ background: "rgba(255,255,255,.2)", color: "#fff", fontSize: "7.5px", fontWeight: 700, padding: "3px 9px", borderRadius: 980 }}>0 frais fixes</div>
            </div>
          </div>

          {/* Stats row */}
          <div style={{ display: "flex", gap: 8, margin: "8px 12px" }}>
            {[
              { val: "59",  label: "Paniers vendus",  color: "var(--orange)" },
              { val: "4,9", label: "Note clients",    color: "var(--ink)"    },
              { val: "12",  label: "Jours actifs",    color: "var(--ink)"    },
            ].map((s) => (
              <div key={s.label} style={{ flex: 1, background: "#fff", border: "1px solid var(--g1)", borderRadius: 12, padding: "9px 6px", textAlign: "center" }}>
                <div style={{ fontSize: "15px", fontWeight: 800, color: s.color, letterSpacing: "-0.03em" }}>{s.val}</div>
                <div style={{ fontSize: "7px", color: "var(--gray)", marginTop: 2 }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* Recent sales */}
          <div style={{ margin: "0 12px", flex: 1 }}>
            <div style={{ fontSize: "10px", fontWeight: 700, color: "var(--ink)", marginBottom: 6 }}>Dernières ventes</div>
            {sales.map((r, i) => (
              <div key={i} style={{
                display: "flex", justifyContent: "space-between", alignItems: "center",
                padding: "7px 0",
                borderTop: i > 0 ? ".5px solid var(--g1)" : ".5px solid var(--g1)",
              }}>
                <div>
                  <div style={{ fontSize: "9px", fontWeight: 600, color: "var(--ink)" }}>Panier boulangerie</div>
                  <div style={{ fontSize: "7.5px", color: "var(--muted)", marginTop: 1 }}>{r.time}</div>
                </div>
                <div style={{ fontSize: "10px", fontWeight: 700, color: "var(--green)" }}>{r.price}</div>
              </div>
            ))}
          </div>

          {/* Nav */}
          <div className="pm-nav">
            <div className="pm-tab">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>
              Accueil
            </div>
            <div className="pm-tab">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/></svg>
              Paniers
            </div>
            <div className="pm-tab">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 12h8M12 8v8"/></svg>
              Scanner
            </div>
            <div className="pm-tab on">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
              Stats
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Screen 4 — Liste partenaires (merchant light) ──────── */
function Screen4() {
  const partners = [
    { name: "Fare Miti",             cat: "Boulangerie",  dot: "#ff9f0a" },
    { name: "Royal Kikiriri",        cat: "Restaurant",   dot: "#636de0" },
    { name: "Marché de Papeete",     cat: "Épicerie",     dot: "#34c759" },
    { name: "Hôtel Tahiti Nui",      cat: "Hôtel",        dot: "#0071e3" },
    { name: "Lobby Café",            cat: "Café",         dot: "#ff6b35" },
    { name: "Heiva Traiteur",        cat: "Traiteur",     dot: "#5856d6" },
    { name: "Boulangerie Fare Hina", cat: "Boulangerie",  dot: "#ff9f0a" },
  ];

  return (
    <div className="pscreen-wrap" data-for="s4">
      <div className="phone">
        <div className="pm-screen">
          {/* Island */}
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div style={{ width: 96, height: 28, background: "#111", borderRadius: "0 0 18px 18px" }} />
          </div>
          {/* Status bar */}
          <div style={{ display: "flex", justifyContent: "space-between", padding: "4px 16px 0", fontSize: "9px", fontWeight: 700, color: "var(--ink)" }}>
            <span>9:41</span><span>●●● 100%</span>
          </div>

          {/* Header */}
          <div className="pm-head">
            <div>
              <span className="pm-name">Partenaires</span>
              <div className="pm-type">du fenua</div>
            </div>
            <div style={{
              background: "rgba(0,113,227,.1)", border: "1px solid rgba(0,113,227,.18)",
              borderRadius: 980, padding: "4px 10px",
              fontSize: "10px", fontWeight: 800, color: "var(--blue)",
            }}>60+</div>
          </div>

          {/* Search bar */}
          <div style={{
            margin: "0 12px 8px",
            background: "var(--off)", border: "1px solid var(--g1)",
            borderRadius: 10, padding: "7px 10px",
            display: "flex", alignItems: "center", gap: 6,
          }}>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="var(--muted)" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <span style={{ fontSize: "9px", color: "var(--muted)" }}>Rechercher un commerce…</span>
          </div>

          {/* Partner list */}
          <div style={{ flex: 1, overflow: "hidden", padding: "0 12px", display: "flex", flexDirection: "column", gap: 5 }}>
            {partners.map((p) => (
              <div key={p.name} style={{
                display: "flex", alignItems: "center", gap: 10,
                padding: "8px 10px",
                background: "#fff", border: "1px solid var(--g1)", borderRadius: 10,
              }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: p.dot, flexShrink: 0 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: "9.5px", fontWeight: 700, color: "var(--ink)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{p.name}</div>
                  <div style={{ fontSize: "7.5px", color: "var(--gray)", marginTop: 1 }}>{p.cat} · Papeete</div>
                </div>
                <svg width="6" height="6" viewBox="0 0 24 24" fill="none" stroke="var(--muted)" strokeWidth="3" strokeLinecap="round"><polyline points="9 18 15 12 9 6"/></svg>
              </div>
            ))}
            <div style={{ textAlign: "center", fontSize: "8.5px", color: "var(--muted)", padding: "4px 0" }}>Et 53 autres commerces…</div>
          </div>

          {/* Nav */}
          <div className="pm-nav">
            <div className="pm-tab on">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>
              Accueil
            </div>
            <div className="pm-tab">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/></svg>
              Paniers
            </div>
            <div className="pm-tab">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 12h8M12 8v8"/></svg>
              Scanner
            </div>
            <div className="pm-tab">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
              Stats
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── PhonePanel + scroll hook ───────────────────────────── */
function usePanelScroll(panelId: string, screens: string[]) {
  useEffect(() => {
    const panel = document.getElementById(panelId);
    if (!panel) return;

    function update() {
      const vh     = window.innerHeight;
      const center = vh / 2;

      const sections = screens
        .map(s => document.querySelector<HTMLElement>(`.feat-sec[data-screen="${s}"]`))
        .filter(Boolean) as HTMLElement[];

      if (!sections.length) return;

      let activeScreen: string | null = null;
      let bestDist = Infinity;
      sections.forEach((s) => {
        const r    = s.getBoundingClientRect();
        const dist = Math.abs(r.top + r.height / 2 - center);
        if (dist < bestDist) { bestDist = dist; activeScreen = s.dataset.screen ?? null; }
      });

      if (!activeScreen) return;

      panel.querySelectorAll<HTMLElement>(".pscreen-wrap").forEach((sc) => {
        sc.classList.toggle("active", sc.dataset.for === activeScreen);
      });
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [panelId, screens.join(",")]);
}

export function ClientPhonePanel() {
  usePanelScroll("panel-client", ["s1", "s2"]);
  return (
    <div className="feat-phone-panel" id="panel-client">
      <div className="panel-screens">
        <Screen1 />
        <Screen2 />
      </div>
    </div>
  );
}

export function MerchantPhonePanel() {
  usePanelScroll("panel-merchant", ["s3", "s4"]);
  return (
    <div className="feat-phone-panel" id="panel-merchant">
      <div className="panel-screens">
        <Screen3 />
        <Screen4 />
      </div>
    </div>
  );
}

export default function PhonePanel() {
  return <ClientPhonePanel />;
}
