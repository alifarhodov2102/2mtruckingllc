import type { Metadata, Viewport } from "next";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource-variable/archivo/wdth-italic.css";
import "./globals.css";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBar } from "@/components/layout/MobileBar";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Reliable Trucking & Freight Across the USA`, template: `%s | ${site.name}` },
  description: site.description,
  icons: {
    icon: [
      { url: "/img/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/img/favicon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/img/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    siteName: site.name,
    images: ["/img/hero.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0b1424",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MovingCompany",
  name: site.name,
  url: site.url,
  telephone: site.phoneTel,
  email: site.emailDispatch,
  logo: `${site.url}/img/logo-footer.png`,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: "Dayton",
    addressRegion: "OH",
    postalCode: "45404",
    addressCountry: "US",
  },
  foundingDate: String(site.founded),
  sameAs: [site.instagram.url],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a
          href="#main"
          className="fixed top-[-60px] left-3 z-[1000] rounded-full bg-ice px-5 py-2.5 font-semibold text-night focus:top-3"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileBar />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
