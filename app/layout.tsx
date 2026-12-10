import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SmoothScroll } from "@/components/immersive/SmoothScroll";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { RegisterServiceWorker } from "@/components/pwa/RegisterServiceWorker";
import { pageMetadata } from "@/lib/seo/metadata";
import { JsonLd } from "@/components/seo/JsonLd";
import { organizationSchema } from "@/lib/seo/schema";
import "./globals.css";

/* Polices servies en local (licence OFL 1.1, paquets @fontsource) */
const bodoni = localFont({
  src: [
    { path: "./fonts/bodoni-moda-latin-standard-normal.woff2", style: "normal" },
    { path: "./fonts/bodoni-moda-latin-standard-italic.woff2", style: "italic" },
  ],
  weight: "400 900",
  variable: "--font-bodoni",
  display: "swap",
});
const jost = localFont({
  src: "./fonts/jost-latin-wght-normal.woff2",
  weight: "300 700",
  variable: "--font-jost",
  display: "swap",
});
const pinyon = localFont({
  src: "./fonts/pinyon-script-latin-400-normal.woff2",
  weight: "400",
  variable: "--font-pinyon",
  display: "swap",
});

export const metadata: Metadata = pageMetadata({});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr-SN" className={`${bodoni.variable} ${jost.variable} ${pinyon.variable}`}>
      <body>
        <JsonLd data={organizationSchema()} />
        <a href="#contenu" className="skip-link">
          Aller au contenu
        </a>
        <SmoothScroll />
        <Header />
        {children}
        <Footer />
        <WhatsAppFloat />
        <RegisterServiceWorker />
      </body>
    </html>
  );
}
