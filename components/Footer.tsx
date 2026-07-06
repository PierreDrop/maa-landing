const NAV_COLS = [
  { label: "Explorer", links: ["L'app", "Comment ça marche", "Carte du fenua", "Partenaires"] },
  { label: "Utile", links: ["À propos", "Commerçants", "Presse", "Contact"] },
  { label: "Réseaux sociaux", links: ["Instagram", "Facebook", "TikTok", "LinkedIn"] },
  { label: "Légal", links: ["Tous les commerces", "Confidentialité", "CGU"] },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-brand">MĀʻA</div>
      <div className="footer-nav">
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
      <div className="footer-copy">© 2026 Māʻa · Papeete, Polynésie française · maa.pf</div>
    </footer>
  );
}
