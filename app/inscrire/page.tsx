"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const TYPES = [
  "Boulangerie / Pâtisserie",
  "Restaurant / Snack",
  "Épicerie / Supérette",
  "Traiteur",
  "Hôtel / Hébergement",
  "Café / Salon de thé",
  "Autre",
];

export default function InscrirePage() {
  const [form, setForm] = useState({
    nom: "",
    type: "",
    responsable: "",
    email: "",
    telephone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const valid =
    form.nom.trim() &&
    form.type &&
    form.responsable.trim() &&
    form.email.trim() &&
    form.telephone.trim();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid) return;
    // TODO : envoyer vers API / email
    setSubmitted(true);
  };

  return (
    <div className="ins-wrap">

      {/* ── GAUCHE : photo ── */}
      <div className="ins-photo">
        <Image
          src="/images/image21.avif"
          alt="Commerçant Māʻa"
          fill
          sizes="48vw"
          quality={100}
          style={{ objectFit: "cover", objectPosition: "center" }}
          priority
        />
        <div className="ins-photo-overlay" />
        <Link href="/#how" className="ins-photo-pill">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5v14l11-7z"/>
          </svg>
          Comment fonctionne Māʻa
        </Link>
      </div>

      {/* ── DROITE : formulaire ── */}
      <div className="ins-panel">

        <div className="ins-panel-top">
          <Link href="/" className="ins-logo">Māʻa</Link>
          <Link href="/" className="ins-back">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            Retour
          </Link>
        </div>

        <div className="ins-content">

          {submitted ? (
            /* ── Confirmation ── */
            <div className="ins-success">
              <div className="ins-success-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
              </div>
              <h1 className="ins-title" style={{ marginTop: 24 }}>Demande envoyée&nbsp;!</h1>
              <p className="ins-subtitle">
                Merci <strong>{form.responsable}</strong>, nous reviendrons vers vous sous 48h pour finaliser l&apos;inscription de <strong>{form.nom}</strong>.
              </p>
              <Link href="/" className="ins-cta" style={{ display:"flex", alignItems:"center", justifyContent:"center", textDecoration:"none", marginTop: 8 }}>
                Retour à l&apos;accueil
              </Link>
            </div>

          ) : (
            /* ── Formulaire ── */
            <>
              <h1 className="ins-title">Inscrire votre commerce</h1>
              <p className="ins-subtitle">
                Remplissez ce formulaire et nous vous contacterons sous 48h pour finaliser votre inscription.
              </p>

              <form className="ins-form" onSubmit={handleSubmit} noValidate>

                {/* Nom du commerce */}
                <div className="ins-field">
                  <label className="ins-label">Nom du commerce *</label>
                  <input
                    className="ins-input"
                    type="text"
                    placeholder="Ex : Boulangerie Teva"
                    value={form.nom}
                    onChange={(e) => set("nom", e.target.value)}
                    required
                  />
                </div>

                {/* Type de commerce */}
                <div className="ins-field">
                  <label className="ins-label">Type de commerce *</label>
                  <div className="ins-select-wrap">
                    <select
                      className="ins-select"
                      value={form.type}
                      onChange={(e) => set("type", e.target.value)}
                      required
                    >
                      <option value="" disabled>Sélectionnez une catégorie</option>
                      {TYPES.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                    <svg className="ins-select-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <polyline points="6 9 12 15 18 9"/>
                    </svg>
                  </div>
                </div>

                {/* Nom du responsable */}
                <div className="ins-field">
                  <label className="ins-label">Nom du responsable *</label>
                  <input
                    className="ins-input"
                    type="text"
                    placeholder="Prénom Nom"
                    value={form.responsable}
                    onChange={(e) => set("responsable", e.target.value)}
                    required
                  />
                </div>

                {/* Email + Téléphone côte à côte */}
                <div className="ins-row">
                  <div className="ins-field">
                    <label className="ins-label">Email *</label>
                    <input
                      className="ins-input"
                      type="email"
                      placeholder="contact@commerce.pf"
                      value={form.email}
                      onChange={(e) => set("email", e.target.value)}
                      required
                    />
                  </div>
                  <div className="ins-field">
                    <label className="ins-label">Téléphone *</label>
                    <input
                      className="ins-input"
                      type="tel"
                      placeholder="+689 87 00 00 00"
                      value={form.telephone}
                      onChange={(e) => set("telephone", e.target.value)}
                      required
                    />
                  </div>
                </div>

                {/* Message optionnel */}
                <div className="ins-field">
                  <label className="ins-label">Message <span style={{ color:"var(--muted)", fontWeight:400 }}>(optionnel)</span></label>
                  <textarea
                    className="ins-textarea"
                    placeholder="Dites-nous en plus sur votre commerce…"
                    rows={3}
                    value={form.message}
                    onChange={(e) => set("message", e.target.value)}
                  />
                </div>

                <button className="ins-cta" type="submit" disabled={!valid}>
                  Envoyer ma demande
                </button>

                <p className="ins-signin">
                  Vous avez déjà un compte commerçant&nbsp;?{" "}
                  <a href="/connexion">Connectez-vous</a>
                </p>

              </form>
            </>
          )}

        </div>
      </div>
    </div>
  );
}
