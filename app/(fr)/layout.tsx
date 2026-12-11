import type { Metadata } from "next";
import { Red_Hat_Display } from "next/font/google";
import "../globals.css";
import { ScrollProgress } from "@/components/scroll-progress";
import { ConsentGtm } from "@/components/consent-gtm";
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
    "Formation Makeup Artist à Casablanca (Sidi Maarouf), certificat GBA, 4 500 DH, 12 séances, groupes de 6 élèves. Session chaque mois, du lundi au vendredi. Chignons en option.",
  alternates: {
    canonical: "/",
    languages: {
      "fr-MA": "/",
      "ar-MA": "/ar",
      "x-default": "/",
    },
  },
  openGraph: {
    type: "website",
    locale: "fr_MA",
    url: siteUrl,
    siteName: "Global Beauty Academy",
    title: "Formation Makeup Artist Casablanca | Global Beauty Academy",
    description:
      "Devenez Makeup Artist à Casablanca, certificat GBA, 4 500 DH, 12 séances, groupes de 6 élèves.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Global Beauty Academy, Formation Makeup Artist à Casablanca",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Formation Makeup Artist Casablanca | Global Beauty Academy",
    description:
      "Devenez Makeup Artist à Casablanca, certificat GBA, 4 500 DH, 12 séances, groupes de 6 élèves.",
    images: ["/og-image.png"],
  },
};

const webSiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Global Beauty Academy",
  alternateName: ["GBA", "أكاديمية جلوبال بيوتي"],
  url: siteUrl,
  inLanguage: ["fr-MA", "ar-MA"],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "Global Beauty Academy",
  alternateName: "GBA",
  legalName: "Global Beauty Academy SARL",
  taxID: "002662626000066",
  foundingDate: "2020",
  url: siteUrl,
  logo: `${siteUrl}/logo.png`,
  description:
    "Académie de formation professionnelle en maquillage (makeup artist) et chignons à Casablanca.",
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
        description: "Formation phare, 12 séances, groupes de 6 élèves, session chaque mois du lundi au vendredi, certificat GBA.",
        offers: {
          "@type": "Offer",
          price: "4500",
          priceCurrency: "MAD",
          availability: "https://schema.org/LimitedAvailability",
        },
      },
      {
        "@type": "Course",
        name: "Hairstyle : chignons",
        description: "Formation chignons, 10 séances.",
        offers: {
          "@type": "Offer",
          price: "3000",
          priceCurrency: "MAD",
          availability: "https://schema.org/LimitedAvailability",
        },
      },
    ],
  },
  hasMap: "https://www.google.com/maps?cid=8559074135449049401",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    bestRating: "5",
    ratingCount: "21",
  },
  telephone: "+212708276986",
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+212708276986",
    contactType: "customer service",
    areaServed: "MA",
    availableLanguage: ["French", "Arabic"],
  },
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <ConsentGtm lang="fr" />
        <ScrollProgress />
        <FloatingSeatsBar lang="fr" />
        {children}
      </body>
    </html>
  );
}
