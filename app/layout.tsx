import type { Metadata, Viewport } from "next";
import { Gloock, Montserrat } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/CartProvider";
import { CartDrawer } from "@/components/CartDrawer";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { addressLine, site } from "@/lib/site";

// Gloock: closest web serif to the logo's flared, high-contrast "KEOWEE" (the logo itself is used as artwork).
const gloock = Gloock({ weight: "400", subsets: ["latin"], variable: "--font-gloock", display: "swap" });
// Montserrat tracked wide: the "MARKET & CREAMERY" voice.
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Keowee Market & Creamery | Specialty grocery, coffee & ice cream in Salem, SC", template: "%s | Keowee Market & Creamery" },
  description:
    "A specialty grocery and creamery on Stamp Creek Road in Salem, SC, near Lake Keowee. Jams, pantry goods, coffee and ice cream. Order ahead for pickup, plan catering, or sell your goods with us.",
  openGraph: { type: "website", siteName: site.name, images: [{ url: "/img/og.jpg", width: 1200, height: 630, alt: "Keowee Market storefront at golden hour" }] },
  robots: { index: false, follow: false }, // draft: flip to index on launch
};

export const viewport: Viewport = { themeColor: "#151515" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "GroceryStore",
  name: site.name,
  email: site.email,
  address: { "@type": "PostalAddress", streetAddress: site.street, addressLocality: site.city, addressRegion: site.region, postalCode: site.postal, addressCountry: "US" },
  url: site.url,
  openingHoursSpecification: site.openingHoursSpec.map((h) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: h.days, opens: h.opens, closes: h.closes })),
  image: `${site.url}/img/og.jpg`,
  description: `Specialty grocery and creamery at ${addressLine}.`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${gloock.variable} ${montserrat.variable}`}>
      <body>
        <a href="#main" className="skip-link btn btn-light">Skip to content</a>
        <CartProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
