import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = "Māʻa — Sauve des repas en Polynésie française"
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          background: '#040c1e',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'sans-serif',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Halo bleu haut droite */}
        <div style={{
          position: 'absolute', top: -120, right: -120,
          width: 500, height: 500, borderRadius: '50%',
          background: 'rgba(0,113,227,0.18)',
          filter: 'blur(80px)',
        }} />
        {/* Halo bleu bas gauche */}
        <div style={{
          position: 'absolute', bottom: -80, left: -80,
          width: 380, height: 380, borderRadius: '50%',
          background: 'rgba(0,113,227,0.12)',
          filter: 'blur(60px)',
        }} />

        {/* Icône app */}
        <div style={{
          width: 110, height: 110, borderRadius: 28,
          background: 'linear-gradient(145deg, #1a8fff 0%, #0055d4 100%)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          marginBottom: 36,
          boxShadow: '0 20px 60px rgba(0,113,227,0.5)',
        }}>
          {/* Feuille SVG */}
          <svg width="58" height="58" viewBox="0 0 48 48" fill="none">
            <path
              d="M36 10C36 10 20 12 14 26C11 33 13 40 13 40C13 40 20 38 26 32C32 26 36 10 36 10Z"
              fill="white"
            />
            <path
              d="M13 40C13 40 17 28 24 22"
              stroke="rgba(0,85,212,0.5)"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Titre */}
        <div style={{
          fontSize: 72, fontWeight: 800, color: 'white',
          letterSpacing: '-0.03em', lineHeight: 1, marginBottom: 20,
        }}>
          Māʻa
        </div>

        {/* Tagline */}
        <div style={{
          fontSize: 28, color: 'rgba(255,255,255,0.6)',
          fontWeight: 400, letterSpacing: '-0.01em',
          textAlign: 'center', maxWidth: 640,
          lineHeight: 1.4,
        }}>
          Sauve des repas du gaspillage alimentaire en Polynésie française
        </div>

        {/* Pill badge */}
        <div style={{
          marginTop: 36,
          background: 'rgba(255,255,255,0.08)',
          border: '1px solid rgba(255,255,255,0.12)',
          borderRadius: 999,
          padding: '10px 24px',
          color: 'rgba(255,255,255,0.5)',
          fontSize: 18,
          fontWeight: 600,
          letterSpacing: '0.08em',
        }}>
          POLYNÉSIE FRANÇAISE · TAHITI
        </div>
      </div>
    ),
    { ...size }
  )
}
