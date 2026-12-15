import type { Metadata, Viewport } from "next";
import "@fontsource/barlow/400.css";
import "@fontsource/barlow/500.css";
import "@fontsource/barlow/600.css";
import "@fontsource/barlow-condensed/600.css";
import "@fontsource/barlow-condensed/700.css";
import "@fontsource/barlow-condensed/800.css";
import "@fontsource/barlow-condensed/800-italic.css";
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
  themeColor: "#0a1730",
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
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="pb-[72px] md:pb-0">
        <a
          href="#main"
          className="fixed top-[-60px] left-3 z-[1000] rounded-lg bg-ink px-4 py-2.5 text-white focus:top-3"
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
