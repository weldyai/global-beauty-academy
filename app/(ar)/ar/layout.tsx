import type { Metadata } from "next";
import { Almarai } from "next/font/google";
import "../../globals.css";
import { ScrollProgress } from "@/components/scroll-progress";
import { ConsentGtm } from "@/components/consent-gtm";
import { FloatingSeatsBar } from "@/components/floating-seats-bar";

const almaraiHeading = Almarai({
  variable: "--font-heading",
  subsets: ["arabic"],
  weight: ["700", "800"],
});

const almaraiBody = Almarai({
  variable: "--font-sans",
  subsets: ["arabic"],
  weight: ["300", "400", "700"],
});

const siteUrl = "https://www.globalbeautyacademy.ma";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "تكوين Makeup Artist بالدار البيضاء | أكاديمية جلوبال بيوتي",
  description:
    "تكوين مكياج احترافي بالدار البيضاء (سيدي معروف)، شهادة GBA، 4500 درهم، 12 حصة، مجموعات من 6 تلميذات. دورة كل شهر، من الاثنين إلى الجمعة. الشينيون كخيار إضافي.",
  alternates: {
    canonical: "/ar",
    languages: {
      "fr-MA": "/",
      "ar-MA": "/ar",
      "x-default": "/",
    },
  },
  openGraph: {
    type: "website",
    locale: "ar_MA",
    url: `${siteUrl}/ar`,
    siteName: "Global Beauty Academy",
    title: "تكوين Makeup Artist بالدار البيضاء | أكاديمية جلوبال بيوتي",
    description: "كوني Makeup Artist بالدار البيضاء، شهادة GBA، 4500 درهم، 12 حصة.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "أكاديمية جلوبال بيوتي، تكوين Makeup Artist بالدار البيضاء",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "تكوين Makeup Artist بالدار البيضاء | أكاديمية جلوبال بيوتي",
    description: "كوني Makeup Artist بالدار البيضاء، شهادة GBA، 4500 درهم، 12 حصة.",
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
  name: "أكاديمية جلوبال بيوتي",
  alternateName: "GBA",
  legalName: "Global Beauty Academy SARL",
  taxID: "002662626000066",
  foundingDate: "2020",
  url: `${siteUrl}/ar`,
  logo: `${siteUrl}/logo.png`,
  description: "أكاديمية تكوين احترافي في المكياج (Makeup Artist) والشينيون بالدار البيضاء.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "شارع أبو بكر القادري، بانوراما أوفيس، عمارة 3، مكتب 6",
    addressLocality: "سيدي معروف، الدار البيضاء",
    postalCode: "20200",
    addressCountry: "MA",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 33.5270154,
    longitude: -7.6495321,
  },
  areaServed: ["الدار البيضاء", "الرباط", "مراكش", "المغرب"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "تكوينات أكاديمية جلوبال بيوتي",
    itemListElement: [
      {
        "@type": "Course",
        name: "المكياج الاحترافي (Makeup Artist)",
        description: "التكوين الرئيسي، 12 حصة، مجموعات من 6 تلميذات، دورة كل شهر من الاثنين إلى الجمعة، شهادة GBA.",
        offers: {
          "@type": "Offer",
          price: "4500",
          priceCurrency: "MAD",
          availability: "https://schema.org/LimitedAvailability",
        },
      },
      {
        "@type": "Course",
        name: "الهيرستايل: الشينيون",
        description: "تكوين الشينيون، 10 حصص.",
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

export default function ArLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`dark ${almaraiHeading.variable} ${almaraiBody.variable} h-full antialiased`}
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
        <ConsentGtm lang="ar" />
        <ScrollProgress />
        <FloatingSeatsBar lang="ar" />
        {children}
      </body>
    </html>
  );
}
