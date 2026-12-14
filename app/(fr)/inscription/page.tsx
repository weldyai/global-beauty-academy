import type { Metadata } from "next";
import { LandingInscription } from "@/components/landing-inscription";

export const metadata: Metadata = {
  title: "Inscription Formation Makeup Artist à Casablanca",
  description:
    "Formation Makeup Artist à Sidi Maarouf, Casablanca : 12 séances, groupes de 6 élèves, 4 500 DH au lieu de 5 500 DH. Places limitées.",
  robots: { index: false, follow: false },
  openGraph: {
    type: "website",
    locale: "fr_MA",
    url: "https://www.globalbeautyacademy.ma/inscription",
    siteName: "Global Beauty Academy",
    title: "Inscription Formation Makeup Artist à Casablanca",
    description:
      "Formation Makeup Artist à Sidi Maarouf, Casablanca : 12 séances, groupes de 6 élèves, 4 500 DH au lieu de 5 500 DH.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Global Beauty Academy, Formation Makeup Artist à Casablanca" }],
  },
  alternates: {
    canonical: "/inscription",
    languages: { "fr-MA": "/inscription", "ar-MA": "/ar/inscription" },
  },
};

export default function InscriptionPage() {
  return <LandingInscription lang="fr" form_mode />;
}
