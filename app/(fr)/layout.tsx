import type { Metadata } from "next";
import { Red_Hat_Display } from "next/font/google";
import "../globals.css";
import { ScrollProgress } from "@/components/scroll-progress";
import { FloatingSeatsBar } from "@/components/floating-seats-bar";

const redHatHeading = Red_Hat_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const redHatBody = Red_Hat_Display({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const siteUrl = "https://www.globalbeautyacademy.ma";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Formation Makeup Artist Casablanca | Global Beauty Academy",
    template: "%s | Global Beauty Academy",
  },
  description:
    "Formation Makeup Artist certifiante à Casablanca (Sidi Maarouf) — 4 500 DH, 12 séances, formatrices expertes, insertion pro accompagnée. Cours accéléré ou week-end. Coiffure en option.",
  alternates: {
    canonical: "/",
    languages: {
      "fr-MA": "/",
      "ar-MA": "/ar",
    },
  },
  openGraph: {
    type: "website",
    locale: "fr_MA",
    url: siteUrl,
    siteName: "Global Beauty Academy",
    title: "Formation Makeup Artist Casablanca | Global Beauty Academy",
    description:
      "Devenez Makeup Artist certifiée à Casablanca — 4 500 DH, 12 séances, cours accéléré ou week-end.",
    images: [
      {
        url: "/og-image.png",
        width: 1024,
        height: 576,
        alt: "Global Beauty Academy — Formation Makeup Artist à Casablanca",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Formation Makeup Artist Casablanca | Global Beauty Academy",
    description:
      "Devenez Makeup Artist certifiée à Casablanca — 4 500 DH, 12 séances, cours accéléré ou week-end.",
    images: ["/og-image.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "Global Beauty Academy",
  alternateName: "GBA",
  url: siteUrl,
  logo: `${siteUrl}/logo.png`,
  description:
    "Académie de formation professionnelle en maquillage (makeup artist) et coiffure à Casablanca.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Bd Abou Bakr El Kadiri, Panorama Offices, Immeuble 3, Bureau 6",
    addressLocality: "Sidi Maarouf, Casablanca",
    postalCode: "20200",
    addressCountry: "MA",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 33.5270154,
    longitude: -7.6495321,
  },
  areaServed: ["Casablanca", "Rabat", "Marrakech", "Maroc"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Formations Global Beauty Academy",
    itemListElement: [
      {
        "@type": "Course",
        name: "Maquillage Professionnel (Makeup Artist)",
        description: "Formation phare, 12 séances, cours accéléré ou week-end.",
        offers: {
          "@type": "Offer",
          price: "4500",
          priceCurrency: "MAD",
          availability: "https://schema.org/LimitedAvailability",
        },
      },
      { "@type": "Course", name: "Coiffure & Styling" },
    ],
  },
  hasMap: "https://www.google.com/maps?cid=8559074135449049401",
  telephone: "+212694863646",
  sameAs: [
    "https://www.google.com/maps?cid=8559074135449049401",
    "https://web.facebook.com/gbaacademy/",
    "https://www.instagram.com/gbamaroc/",
    "https://www.tiktok.com/@global.beauty.academy",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      dir="ltr"
      className={`dark ${redHatHeading.variable} ${redHatBody.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <ScrollProgress />
        <FloatingSeatsBar lang="fr" />
        {children}
      </body>
    </html>
  );
}
