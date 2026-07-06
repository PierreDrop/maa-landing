// V1 — Texte éditorial : les chiffres dans un grand paragraphe courant
export default function AchieveV1() {
  return (
    <section style={{ padding: "80px", background: "#fff", borderBottom: "1px solid #e8e8ed" }}>
      <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: ".1em", textTransform: "uppercase", color: "#aeaeb2", marginBottom: 48 }}>Le gaspillage alimentaire au fenua</p>
      <p style={{ fontSize: "clamp(28px, 4vw, 52px)", fontWeight: 700, fontFamily: "var(--display, system-ui)", letterSpacing: "-.04em", lineHeight: 1.15, color: "#1d1d1f", maxWidth: 880, marginBottom: 64 }}>
        Au fenua,{" "}
        <span style={{ color: "#0071e3" }}>80 % des aliments</span>{" "}
        sont importés. Gaspiller coûte{" "}
        <span style={{ color: "#0071e3" }}>+40 % de plus</span>{" "}
        qu'en métropole — et{" "}
        <span style={{ color: "#0071e3" }}>la moitié de nos déchets</span>{" "}
        sont de la nourriture.
      </p>
      <div style={{ display: "flex", gap: 48, borderTop: "1px solid #e8e8ed", paddingTop: 48 }}>
        {["Moins de nourriture jetée chaque soir", "Des repas à −70% pour les consommateurs", "Des revenus récupérés pour les commerçants"].map(t => (
          <div key={t} style={{ flex: 1, display: "flex", gap: 12, alignItems: "flex-start" }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#0071e3", marginTop: 6, flexShrink: 0 }} />
            <span style={{ fontSize: 14, color: "#1d1d1f", fontWeight: 500, lineHeight: 1.5 }}>{t}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
