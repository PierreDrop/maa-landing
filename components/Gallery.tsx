"use client";

const partners = [
  "Fare Miti", "Pâtisserie Vaima", "Hôtel Le Méridien", "Boulangerie Fifi",
  "Sushi Tahiti", "Le Rétro", "Intercontinental Resort", "Pizza Hiro",
  "Carrefour Punaauia", "Brasserie Les Roulettes", "Sofitel Ia Ora", "Le Coco's",
  "Fare Miti", "Pâtisserie Vaima", "Hôtel Le Méridien", "Boulangerie Fifi",
  "Sushi Tahiti", "Le Rétro", "Intercontinental Resort", "Pizza Hiro",
  "Carrefour Punaauia", "Brasserie Les Roulettes", "Sofitel Ia Ora", "Le Coco's",
];

export default function Gallery() {
  return (
    <section className="partners-section">

      {/* Headline */}
      <div className="partners-head">
        <p className="partners-label">Nos partenaires</p>
        <h2 className="partners-title">
          Rejoignez les commerces du fenua<br />
          qui luttent contre le gaspillage alimentaire.
        </h2>
        <div className="partners-btns">
          <a href="#" onClick={(e) => { e.preventDefault(); const ua = navigator.userAgent; window.open(/Android/i.test(ua) ? "https://play.google.com/store/apps/details?id=com.maa" : "https://apps.apple.com/app/id000000000", "_blank"); }} className="btn-dark">Télécharger l&apos;application</a>
          <a href="/inscrire" className="btn-outline">Inscrire mon commerce</a>
        </div>
      </div>

      {/* Ticker */}
      <div className="partners-ticker-wrap">
        <div className="partners-ticker">
          {partners.map((name, i) => (
            <span key={i} className="ticker-item">{name}</span>
          ))}
        </div>
      </div>

    </section>
  );
}
