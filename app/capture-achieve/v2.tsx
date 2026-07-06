// V2 — Chiffre héro : un grand chiffre dominant, les autres en secondaire
export default function AchieveV2() {
  return (
    <section style={{ padding: "80px", background: "#fff", borderBottom: "1px solid #e8e8ed" }}>
      <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: ".1em", textTransform: "uppercase", color: "#aeaeb2", marginBottom: 64 }}>Le gaspillage alimentaire au fenua</p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center", marginBottom: 64 }}>
        <div>
          <div style={{ fontSize: "clamp(120px, 18vw, 200px)", fontWeight: 700, fontFamily: "var(--display, system-ui)", letterSpacing: "-.06em", lineHeight: .85, color: "#1d1d1f" }}>
            ~80<span style={{ fontSize: ".38em", verticalAlign: "super" }}>%</span>
          </div>
        </div>
        <div>
          <p style={{ fontSize: "clamp(18px, 2vw, 24px)", fontWeight: 600, color: "#1d1d1f", lineHeight: 1.3, marginBottom: 16 }}>des aliments consommés au fenua sont importés.</p>
          <p style={{ fontSize: 15, color: "#6e6e73", lineHeight: 1.7 }}>Chaque produit gaspillé a traversé des milliers de kilomètres avant d'atterrir à la poubelle. Et ici, tout coûte déjà +40% plus cher.</p>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1, background: "#e8e8ed", borderRadius: 16, overflow: "hidden" }}>
        {[{ n: "+40%", l: "plus cher qu'en métropole", d: "Gaspiller ici coûte bien plus cher — à votre portefeuille et à la planète." },
          { n: "~50%", l: "des déchets sont des biodéchets", d: "Sans filière de valorisation, ils finissent enfouis et produisent du méthane." }].map(s => (
          <div key={s.n} style={{ background: "#fff", padding: "40px 48px" }}>
            <div style={{ fontSize: "clamp(48px,6vw,72px)", fontWeight: 700, fontFamily: "var(--display, system-ui)", letterSpacing: "-.05em", lineHeight: 1, color: "#0071e3", marginBottom: 16 }}>{s.n}</div>
            <div style={{ fontSize: 15, fontWeight: 600, color: "#1d1d1f", marginBottom: 8 }}>{s.l}</div>
            <p style={{ fontSize: 13, color: "#6e6e73", lineHeight: 1.65 }}>{s.d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
