import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// Self-hosted Geist font — no external network round-trip at render time.
// This improves LCP, eliminates FOUT (Flash of Unstyled Text) and earns a
// better Cumulative Layout Shift (CLS) score, all of which are Core Web Vitals
// that Google uses directly in its ranking algorithm.
const geist = localFont({
  src: [
    { path: "../../public/fonts/geist-latin-ext.woff2", weight: "100 900", style: "normal" },
    { path: "../../public/fonts/geist-latin.woff2", weight: "100 900", style: "normal" },
  ],
  variable: "--font-inter",
  display: "swap",
});

const SITE_URL = "https://www.laser-esthetiquemedical.fr";

// ---------------------------------------------------------------------------
// Root metadata — inherited by all pages unless they override individual fields
// ---------------------------------------------------------------------------
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    // Template lets child pages write just their unique title segment
    template: "%s | Laser Esthétique Médical",
    default: "Laser Esthétique Médical — Épilation & Soins Laser à Paris",
  },
  description:
    "Centre médical spécialisé en épilation laser, photorajeunissement et soins esthétiques à Paris. Traitements réalisés par des médecins qualifiés avec des technologies laser de dernière génération.",
  keywords: [
    "épilation laser Paris",
    "centre laser médical",
    "photorajeunissement Paris",
    "soins esthétiques médicaux",
    "laser médical",
    "dermatologue Paris",
  ],

  // Canonical URL prevents duplicate-content issues
  alternates: {
    canonical: "/",
    languages: { "fr-FR": "/" },
  },

  // Open Graph — controls how the page appears when shared on social media
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE_URL,
    siteName: "Laser Esthétique Médical",
    title: "Laser Esthétique Médical — Épilation & Soins Laser à Paris",
    description:
      "Centre médical spécialisé en épilation laser et soins esthétiques à Paris. Médecins qualifiés, technologies de pointe.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Laser Esthétique Médical — Centre médical Paris",
      },
    ],
  },

  // Twitter / X card
  twitter: {
    card: "summary_large_image",
    title: "Laser Esthétique Médical — Épilation & Soins Laser à Paris",
    description:
      "Centre médical spécialisé en épilation laser et soins esthétiques à Paris.",
    images: ["/og-image.jpg"],
  },

  // Robots
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // Verification tags (add actual codes when you register the site)
  verification: {
    google: "REPLACE_WITH_GOOGLE_SEARCH_CONSOLE_CODE",
  },
};

// ---------------------------------------------------------------------------
// JSON-LD — LocalBusiness + MedicalClinic structured data
// This appears in Google's Knowledge Panel and rich results
// ---------------------------------------------------------------------------
const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "MedicalClinic"],
  name: "Laser Esthétique Médical",
  description:
    "Centre médical spécialisé en épilation laser, photorajeunissement et soins esthétiques médicaux à Paris.",
  url: SITE_URL,
  telephone: "+33-1-XX-XX-XX-XX", // replace with real number
  email: "contact@laser-esthetiquemedical.fr",
  image: `${SITE_URL}/og-image.jpg`,
  logo: `${SITE_URL}/logo.svg`,
  priceRange: "€€",
  currenciesAccepted: "EUR",
  paymentAccepted: "Cash, Credit Card",
  address: {
    "@type": "PostalAddress",
    streetAddress: "XX Rue XXXX", // replace with real address
    addressLocality: "Paris",
    postalCode: "75000",
    addressCountry: "FR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 48.8566,
    longitude: 2.3522,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "19:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:00",
      closes: "17:00",
    },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Soins Laser & Esthétiques",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Épilation laser" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Photorajeunissement" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Traitement acné laser" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Soin du visage médical" } },
    ],
  },
  sameAs: [
    "https://www.facebook.com/laseresthetiquemedical",
    "https://www.instagram.com/laseresthetiquemedical",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <head>
        {/* JSON-LD structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${geist.variable} antialiased`}>
        {/* Skip link — accessibility + Googlebot readability */}
        <a href="#main-content" className="skip-link">
          Aller au contenu principal
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
