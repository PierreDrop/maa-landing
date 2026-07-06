export default function CaptureLoginPage() {
  return (
    <div style={{
      minHeight: "100vh",
      background: "#ffffff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "-apple-system, 'SF Pro Display', 'Inter', sans-serif",
      cursor: "none",
    }}>
      <div style={{
        width: 360,
        background: "#ffffff",
        padding: "52px 36px 48px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}>

        {/* Logo */}
        <div style={{
          width: 72, height: 72,
          background: "#0071e3",
          borderRadius: "22%",
          display: "flex", alignItems: "center", justifyContent: "center",
          marginBottom: 20,
          boxShadow: "0 8px 28px rgba(0,113,227,.3)",
        }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 36, height: 36 }}>
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
            <line x1="3" y1="6" x2="21" y2="6"/>
            <path d="M16 10a4 4 0 0 1-8 0"/>
          </svg>
        </div>

        {/* Nom app */}
        <div style={{
          fontSize: 30, fontWeight: 700, color: "#1d1d1f",
          letterSpacing: "-.03em", marginBottom: 6,
        }}>
          Māʻa
        </div>
        <div style={{
          fontSize: 15, color: "#6e6e73", textAlign: "center",
          marginBottom: 40, lineHeight: 1.5,
        }}>
          Sauve le panier,<br />mange mieux.
        </div>

        {/* Champ email */}
        <div style={{
          width: "100%", background: "#f5f5f7",
          borderRadius: 14, padding: "15px 18px",
          marginBottom: 10, fontSize: 15, color: "#aeaeb2",
        }}>
          Adresse e-mail
        </div>

        {/* Champ mot de passe */}
        <div style={{
          width: "100%", background: "#f5f5f7",
          borderRadius: 14, padding: "15px 18px",
          marginBottom: 20, fontSize: 15, color: "#aeaeb2",
        }}>
          Mot de passe
        </div>

        {/* Bouton Se connecter */}
        <div style={{
          width: "100%", background: "#0071e3",
          borderRadius: 14, padding: "16px 0",
          textAlign: "center", fontSize: 16,
          fontWeight: 700, color: "#fff",
          marginBottom: 6,
          boxShadow: "0 4px 16px rgba(0,113,227,.3)",
        }}>
          Se connecter
        </div>

        {/* Mot de passe oublié */}
        <div style={{
          fontSize: 13, color: "#0071e3", fontWeight: 500,
          marginBottom: 28, alignSelf: "flex-end",
        }}>
          Mot de passe oublié ?
        </div>

        {/* Séparateur */}
        <div style={{
          width: "100%", display: "flex", alignItems: "center", gap: 12, marginBottom: 20,
        }}>
          <div style={{ flex: 1, height: 1, background: "#e5e5ea" }} />
          <span style={{ fontSize: 13, color: "#aeaeb2", fontWeight: 500 }}>ou continuer avec</span>
          <div style={{ flex: 1, height: 1, background: "#e5e5ea" }} />
        </div>

        {/* Apple + Google */}
        <div style={{ display: "flex", gap: 12, width: "100%", marginBottom: 36 }}>
          {[
            { name: "Apple", icon: (
              <svg viewBox="0 0 24 24" fill="#1d1d1f" style={{ width: 18, height: 18 }}>
                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.7 9.05 7.4c1.39.07 2.35.74 3.18.76 1.22-.24 2.39-.93 3.69-.84 1.56.12 2.73.72 3.5 1.89-3.19 1.93-2.42 6.11.65 7.28-.47 1.29-1.08 2.55-3.02 3.79zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
              </svg>
            )},
            { name: "Google", icon: (
              <svg viewBox="0 0 24 24" style={{ width: 18, height: 18 }}>
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
            )},
          ].map((p) => (
            <div key={p.name} style={{
              flex: 1, background: "#f5f5f7",
              borderRadius: 14, padding: "13px 0",
              display: "flex", alignItems: "center", justifyContent: "center",
              gap: 8,
            }}>
              {p.icon}
              <span style={{ fontSize: 14, fontWeight: 600, color: "#1d1d1f" }}>{p.name}</span>
            </div>
          ))}
        </div>

        {/* Créer un compte */}
        <div style={{ fontSize: 14, color: "#6e6e73" }}>
          Pas encore de compte ?{" "}
          <span style={{ color: "#0071e3", fontWeight: 600 }}>S'inscrire</span>
        </div>

      </div>
    </div>
  );
}
