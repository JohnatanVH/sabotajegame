import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/**
 * Configuración de metadata para SEO y compartir en redes sociales
 */
export const metadata: Metadata = {
  title: "SABOTAJE - Juego de Deducción Social",
  description: "Un juego de deducción social para 3-8 jugadores. Desactiva la bomba antes de que explote, pero cuidado... hay un saboteador entre vosotros.",
  keywords: ["juego", "deducción", "social", "sabotaje", "party game", "multijugador"],
  authors: [{ name: "Tu Nombre" }],
  
  // Open Graph para compartir en redes sociales
  openGraph: {
    title: "SABOTAJE - Juego de Deducción Social",
    description: "Confía poco. Decide rápido. Un juego de deducción para 3-8 jugadores.",
    type: "website",
    locale: "es_ES",
  },
  
  // Twitter Card
  twitter: {
    card: "summary_large_image",
    title: "SABOTAJE - Juego de Deducción Social",
    description: "Confía poco. Decide rápido.",
  },
  
  // Iconos
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  
  // Manifest para PWA
  manifest: '/manifest.json',
};

/**
 * Configuración de viewport y tema (separada de metadata en Next.js 15+)
 */
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#0f172a',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <head>
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="SABOTAJE" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}