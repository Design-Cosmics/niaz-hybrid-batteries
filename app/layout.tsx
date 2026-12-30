import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import Analytics from "@/components/Analytics";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Motion from "@/components/Motion";
import { businessSchema, JsonLd, websiteSchema } from "@/lib/seo";
import { NAV, SITE, SITE_URL, TEL, wa } from "@/lib/site";
import "./globals.css";

const head = localFont({ src: "./fonts/space-grotesk-latin-wght-normal.woff2", weight: "300 700", variable: "--font-head", display: "swap" });
const body = localFont({ src: "./fonts/manrope-latin-wght-normal.woff2", weight: "200 800", variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE.name,
  icons: { icon: [{ url: "/img/brand/icon.svg", type: "image/svg+xml" }] },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#05070B" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${head.variable} ${body.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} /></head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header nav={NAV} tel={TEL} phone={SITE.phone} wa={wa()} />
        <main id="main">{children}</main>
        <Footer />
        <JsonLd data={[businessSchema, websiteSchema]} />
        <Motion />
        <Analytics />
      </body>
    </html>
  );
}
