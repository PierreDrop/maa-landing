export function ClientFeatures() {
  return (
    <div className="features" id="features">
      <div className="feat-sec" data-screen="s1">
        <div className="fs-label">Pour les clients · 01</div>
        <h2 className="fs-h2">
          LES MEILLEURS<br />PANIERS<br /><span className="outline">DU FENUA</span>
        </h2>
        <p className="fs-body">
          Des paniers surprise dans les meilleures adresses du fenua — boulangeries, restaurants, hôtels. Chaque soir, de nouvelles offres à moins de la moitié du prix. Réservez avant que ça disparaisse.
        </p>
      </div>

      <div className="feat-sec" data-screen="s2">
        <div className="fs-label">Géolocalisation · 02</div>
        <h2 className="fs-h2">
          LA CARTE<br />EN<br /><span className="outline">TEMPS RÉEL</span>
        </h2>
        <p className="fs-body">
          La carte temps réel montre les paniers disponibles maintenant, autour de vous. Filtrez par type de commerce, distance ou créneau de retrait. Le bon panier, au bon endroit, au bon moment.
        </p>
      </div>
    </div>
  );
}

export function FeatureSep() {
  return (
    <div className="feat-sep">
      <div>
        <div className="fsep-left-label">Maintenant</div>
        <div className="fsep-title">Pour les commerçants</div>
      </div>
      <a href="/inscrire" className="fsep-pill">Inscrire mon commerce →</a>
    </div>
  );
}

export function MerchantFeatures() {
  return (
    <div className="features">
      <div className="feat-sec" data-screen="s3">
        <div className="fs-label">Pour les commerçants · 03</div>
        <h2 className="fs-h2">
          ZÉRO<br />FRAIS<br /><span className="outline">FIXE</span>
        </h2>
        <p className="fs-body">
          Aucun abonnement. Aucun frais fixe. Vous ne payez que lorsque vous vendez — rien d&apos;autre. Si votre panier ne trouve pas preneur ce soir, vous ne payez rien.
        </p>
      </div>

      <div className="feat-sec" data-screen="s4">
        <div className="fs-label">Pour les commerçants · 04</div>
        <h2 className="fs-h2">
          60+<br /><span className="outline">COMMERCES</span><br />PARTENAIRES
        </h2>
        <p className="fs-body">
          Restaurants, épiceries, pâtisseries, hôtels de Tahiti. Chaque partenaire est sélectionné et validé manuellement — votre réputation est la nôtre. Rejoignez les 60+ enseignes du lancement.
        </p>
      </div>
    </div>
  );
}

// Keep default export for backward compat
export default function Features() {
  return (
    <>
      <ClientFeatures />
      <FeatureSep />
      <MerchantFeatures />
    </>
  );
}
