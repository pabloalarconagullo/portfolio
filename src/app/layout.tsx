import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";

import { displayName, site } from "@content/site";
import { MobileCta } from "@/components/mobile-cta";
import { MotionEffects } from "@/components/motion/motion-effects";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { RevealObserver } from "@/components/reveal-observer";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { baseUrl } from "@/lib/seo";

import "./globals.css";

// Una sola familia variable: el eje de anchura va de normal (lectura) a expandida (titulares).
const archivo = Archivo({
  subsets: ["latin"],
  style: ["normal"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const title = site.role ? `${displayName}, ${site.role.toLowerCase()}` : displayName;

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: title,
    template: `%s · ${displayName}`,
  },
  description: site.hero.description,
  applicationName: displayName,
  authors: site.name ? [{ name: site.name, url: baseUrl }] : undefined,
  creator: site.name ?? undefined,
  keywords: [
    "desarrollador web",
    "aplicaciones web a medida",
    "automatización de procesos",
    "aplicaciones de escritorio",
    "PWA",
    "Elche",
    "Alicante",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: site.locale,
    siteName: displayName,
    title,
    description: site.hero.description,
    url: "/",
  },
  twitter: { card: "summary_large_image", title, description: site.hero.description },
  // Mientras no haya dominio configurado, que no se indexe una URL provisional.
  robots: site.url ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#123029",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" data-scroll-behavior="smooth" className={archivo.variable}>
      <body className="min-h-dvh antialiased">
        <SiteHeader name={site.name} />
        <main id="contenido" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <SiteFooter />
        <MobileCta />
        <RevealObserver />
        <SmoothScroll />
        <MotionEffects />
      </body>
    </html>
  );
}
