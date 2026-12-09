import type { Metadata } from "next";
import { LandingInscription } from "@/components/landing-inscription";

export const metadata: Metadata = {
  title: "Inscription Formation Chignons à Casablanca",
  description:
    "Formation chignons (hairstyle) à Sidi Maarouf, Casablanca : 10 séances, groupes de 6 élèves, 3 000 DH au lieu de 4 000 DH. Places limitées.",
  robots: { index: false, follow: false },
  openGraph: {
    type: "website",
    locale: "fr_MA",
    url: "https://www.globalbeautyacademy.ma/inscription-chignons",
    siteName: "Global Beauty Academy",
    title: "Inscription Formation Chignons à Casablanca",
    description: "Formation chignons à Sidi Maarouf, Casablanca : 10 séances, groupes de 6 élèves, 3 000 DH au lieu de 4 000 DH.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Global Beauty Academy, Formation Chignons à Casablanca" }],
  },
  alternates: {
    canonical: "/inscription-chignons",
    languages: { "fr-MA": "/inscription-chignons", "ar-MA": "/ar/inscription-chignons" },
  },
};

export default function InscriptionChignonsPage() {
  return <LandingInscription lang="fr" formation="chignons" />;
}
