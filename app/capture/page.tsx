export default function CapturePage() {
  return (
    <div style={{
      minHeight: "100vh",
      background: "#ffffff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "-apple-system, 'Inter', sans-serif",
    }}>
      {/* Carte de confirmation — grande taille pour capture Canva */}
      <div style={{
        width: 380,
        background: "#ffffff",
        borderRadius: 24,
        padding: "40px 32px 36px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        boxShadow: "0 2px 40px rgba(0,0,0,.08)",
        border: "1px solid #f0f0f0",
      }}>

        {/* Coche verte */}
        <div style={{
          width: 80, height: 80, borderRadius: "50%",
          background: "linear-gradient(135deg,#34c759,#28a745)",
          display: "flex", alignItems: "center", justifyContent: "center",
          marginBottom: 18,
          boxShadow: "0 8px 28px rgba(52,199,89,.35)",
        }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.8"
            strokeLinecap="round" strokeLinejoin="round" style={{ width: 40, height: 40 }}>
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>

        {/* Titre */}
        <div style={{
          fontSize: 22, fontWeight: 700, color: "#1d1d1f",
          textAlign: "center", marginBottom: 6, letterSpacing: "-.02em",
        }}>
          Paiement validé !
        </div>
        <div style={{
          fontSize: 14, color: "#6e6e73", textAlign: "center",
          marginBottom: 28, lineHeight: 1.6,
        }}>
          Māuruuru 🌺<br />Votre panier est réservé.
        </div>

        {/* Carte commande */}
        <div style={{
          width: "100%", background: "#f5f5f7", borderRadius: 14,
          padding: "16px 18px", marginBottom: 14,
        }}>
          <div style={{
            fontSize: 10, color: "#aeaeb2", fontWeight: 700,
            letterSpacing: ".08em", textTransform: "uppercase", marginBottom: 8,
          }}>
            Votre commande
          </div>
          <div style={{ fontSize: 16, fontWeight: 700, color: "#1d1d1f", marginBottom: 4 }}>
            Fare Miti · Boulangerie
          </div>
          <div style={{ fontSize: 13, color: "#6e6e73", marginBottom: 10 }}>
            Retrait · 17h00 – 19h30
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 13, color: "#aeaeb2", textDecoration: "line-through" }}>
              2 800 XPF
            </span>
            <span style={{ fontSize: 17, fontWeight: 800, color: "#34c759" }}>
              960 XPF
            </span>
          </div>
        </div>

        {/* Code de retrait */}
        <div style={{
          width: "100%",
          border: "2px dashed #0071e3",
          borderRadius: 14,
          padding: "16px 18px",
          textAlign: "center",
        }}>
          <div style={{
            fontSize: 10, color: "#0071e3", fontWeight: 700,
            letterSpacing: ".08em", textTransform: "uppercase", marginBottom: 8,
          }}>
            Code de retrait
          </div>
          <div style={{
            fontSize: 28, fontWeight: 800, color: "#1d1d1f", letterSpacing: ".15em",
          }}>
            M·4827
          </div>
        </div>

      </div>
    </div>
  );
}
