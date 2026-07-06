import type { Metadata } from "next";
import "./globals.css";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? 'https://maa.pf'

export const metadata: Metadata = {
  metadataBase: new URL(APP_URL),

  title: {
    default: "Māʻa — Sauve des repas en Polynésie française",
    template: "%s | Māʻa",
  },

  description:
    "Réservez des paniers surprises auprès des restaurants et commerces de Tahiti. Jusqu'à -70 % sur des produits frais invendus. Contre le gaspillage alimentaire en Polynésie française.",

  keywords: [
    'anti-gaspillage', 'Polynésie française', 'Tahiti', 'Papeete',
    'paniers surprises', 'nourriture pas chère', 'restaurants Tahiti',
    'Too Good To Go', 'fenua', 'invendus', 'gaspillage alimentaire',
  ],

  authors: [{ name: 'Māʻa', url: APP_URL }],

  openGraph: {
    type: 'website',
    locale: 'fr_PF',
    url: APP_URL,
    siteName: 'Māʻa',
    title: "Māʻa — Sauve des repas en Polynésie française",
    description:
      "Réservez des paniers surprises auprès des restaurants et commerces de Tahiti. Jusqu'à -70 % sur des produits frais invendus.",
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: "Māʻa — Sauve des repas en Polynésie française",
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: "Māʻa — Sauve des repas en Polynésie française",
    description:
      "Réservez des paniers surprises auprès des restaurants et commerces de Tahiti. Jusqu'à -70 % sur des produits frais invendus.",
    images: ['/opengraph-image'],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
