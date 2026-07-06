// V3 — Bento asymétrique : grande tuile + petites tuiles
export default function AchieveV3() {
  return (
    <section style={{ padding: "80px", background: "#fff" }}>
      <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: ".1em", textTransform: "uppercase", color: "#aeaeb2", marginBottom: 40 }}>Le gaspillage alimentaire au fenua</p>
      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gridTemplateRows: "auto auto", gap: 12 }}>

        {/* Grande tuile — 80% */}
        <div style={{ background: "#1d1d1f", borderRadius: 20, padding: "52px 48px", gridRow: "span 2", display: "flex", flexDirection: "column", justifyContent: "space-between", minHeight: 420 }}>
          <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: ".1em", textTransform: "uppercase", color: "rgba(255,255,255,.35)" }}>Des aliments importés</p>
          <div>
            <div style={{ fontSize: "clamp(80px, 10vw, 130px)", fontWeight: 700, fontFamily: "var(--display, system-ui)", letterSpacing: "-.06em", lineHeight: .9, color: "#fff", marginBottom: 24 }}>
              ~80<span style={{ fontSize: ".4em", verticalAlign: "super" }}>%</span>
            </div>
            <p style={{ fontSize: 15, color: "rgba(255,255,255,.45)", lineHeight: 1.65, maxWidth: 300 }}>des aliments consommés au fenua sont importés. Gaspiller, c'est gaspiller des milliers de kilomètres de transport.</p>
          </div>
        </div>

        {/* Petite tuile — +40% */}
        <div style={{ background: "#f5f5f7", borderRadius: 20, padding: "40px 40px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: ".1em", textTransform: "uppercase", color: "#aeaeb2" }}>Coût de la vie</p>
          <div>
            <div style={{ fontSize: "clamp(52px, 6vw, 80px)", fontWeight: 700, fontFamily: "var(--display, system-ui)", letterSpacing: "-.05em", lineHeight: 1, color: "#0071e3", marginBottom: 12 }}>+40%</div>
            <p style={{ fontSize: 14, color: "#6e6e73", lineHeight: 1.6 }}>plus cher qu'en métropole</p>
          </div>
        </div>

        {/* Petite tuile — ~50% */}
        <div style={{ background: "#0071e3", borderRadius: 20, padding: "40px 40px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: ".1em", textTransform: "uppercase", color: "rgba(255,255,255,.5)" }}>Biodéchets</p>
          <div>
            <div style={{ fontSize: "clamp(52px, 6vw, 80px)", fontWeight: 700, fontFamily: "var(--display, system-ui)", letterSpacing: "-.05em", lineHeight: 1, color: "#fff", marginBottom: 12 }}>~50%</div>
            <p style={{ fontSize: 14, color: "rgba(255,255,255,.65)", lineHeight: 1.6 }}>des déchets ménagers finissent enfouis</p>
          </div>
        </div>

      </div>

      {/* Solution strip */}
      <div style={{ marginTop: 12, background: "#f5f5f7", borderRadius: 20, padding: "36px 48px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 32 }}>
        <p style={{ fontSize: "clamp(15px,1.6vw,18px)", fontWeight: 700, color: "#1d1d1f", letterSpacing: "-.02em" }}>Ma'a transforme ces invendus en opportunités.</p>
        <div style={{ display: "flex", gap: 10, flexShrink: 0 }}>
          {["−70% sur les paniers", "0€ de frais fixes", "60+ enseignes"].map(t => (
            <span key={t} style={{ padding: "8px 16px", background: "#fff", borderRadius: 980, fontSize: 13, fontWeight: 500, color: "#1d1d1f", border: "1px solid #e8e8ed", whiteSpace: "nowrap" }}>{t}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
