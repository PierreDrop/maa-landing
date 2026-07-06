"use client";

export default function Achievements() {
  return (
    <section className="achieve">
      <p className="ach-eyebrow">Le gaspillage alimentaire au fenua</p>

      {/* Grand paragraphe éditorial */}
      <p className="ach-editorial">
        Au fenua,{" "}
        <span className="ach-hl">80&nbsp;% des aliments</span>{" "}
        sont importés. Gaspiller coûte{" "}
        <span className="ach-hl">+40&nbsp;% de plus</span>{" "}
        qu'en métropole — et{" "}
        <span className="ach-hl">la moitié de nos déchets</span>{" "}
        sont de la nourriture.
      </p>

      {/* Barre solution */}
      <div className="ach-footer-row">
        {[
          "Moins de nourriture jetée chaque soir",
          "Des repas à −70% pour les consommateurs",
          "Des revenus récupérés pour les commerçants",
        ].map((t) => (
          <div key={t} className="ach-footer-item">
            <div className="ach-footer-dot" />
            <span>{t}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
