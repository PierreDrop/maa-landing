const steps = [
  { n: "1", title: <>Télécharger <span className="blue">l'app</span></>, body: "App Store ou Google Play. Compte actif en 60 secondes. Gratuit, zéro engagement." },
  { n: "2", title: <>Explorer <span className="blue">la carte</span></>, body: "Commerces proches de vous, paniers disponibles maintenant. Filtrez par type, distance ou heure de retrait." },
  { n: "3", title: <><span className="blue">Réserver</span> & payer</>, body: "BdP, BdT, SOCREDO, OPT, Apple Pay ou Google Pay. Validation instantanée, code de retrait envoyé immédiatement." },
  { n: "4", title: <>Retirer <span className="blue">le panier</span></>, body: "Passez au créneau, présentez votre code. Ce que vous trouvez est une surprise — toujours bonne, toujours à moins de la moitié du prix." },
];

/* ─── Step 1 : phone photo ─── */
function Step1Image() {
  return (
    <div style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden" }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/step1-phone.png"
        alt="Télécharger Māʻa"
        style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", display: "block" }}
      />
    </div>
  );
}

/* ─── Step 2 : phone photo ─── */
function Step2Image() {
  return (
    <div style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden" }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/step2-phone.png"
        alt="Explorer la carte"
        style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", display: "block" }}
      />
    </div>
  );
}

/* ─── Step 3 : photo Canva ─── */
function Step3Image() {
  return (
    <div style={{
      width: "100%", height: "100%",
      display: "flex", alignItems: "center", justifyContent: "center",
      position: "relative", overflow: "hidden",
    }}>

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/step3-phone.png"
        alt="Réserver & payer"
        style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", display: "block" }}
      />
    </div>
  );
}

/* ─── Step 4 : pickup photo ─── */
function Step4Image() {
  return (
    <div style={{ width: "100%", height: "100%", overflow: "hidden" }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/step4-pickup.png"
        alt="Retirer le panier"
        style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", display: "block" }}
      />
    </div>
  );
}

const stepImages = [Step1Image, Step2Image, Step3Image, Step4Image];

export default function HowItWorks() {
  return (
    <section className="how" id="how">
      <div className="how-label">Comment ça marche</div>
      <div className="how-grid">
        {steps.map((s, i) => {
          const Img = stepImages[i];
          return (
            <div key={s.n} className="how-item">
              <div className="how-img-slot">
                <Img />
              </div>
              <div className="how-item-body">
                <span className="how-n">{s.n}</span>
                <div className="how-title">{s.title}</div>
                <div className="how-body">{s.body}</div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
