import type { Metadata } from "next";
import { LandingInscription } from "@/components/landing-inscription";

export const metadata: Metadata = {
  title: "التسجيل فتكوين الشينيون بالدار البيضاء",
  description:
    "تكوين الشينيون (الهيرستايل) بشهادة فسيدي معروف، الدار البيضاء: 10 حصص، مجموعات من 6 تلميذات، 3000 درهم بدل 4000 درهم. البلايص محدودة.",
  robots: { index: false, follow: false },
  openGraph: {
    type: "website",
    locale: "ar_MA",
    url: "https://www.globalbeautyacademy.ma/ar/inscription-chignons",
    siteName: "Global Beauty Academy",
    title: "التسجيل فتكوين الشينيون بالدار البيضاء",
    description: "تكوين الشينيون بسيدي معروف، الدار البيضاء: 10 حصص، مجموعات من 6 تلميذات، 3000 درهم بدل 4000 درهم.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "أكاديمية جلوبال بيوتي، تكوين الشينيون بالدار البيضاء" }],
  },
  alternates: {
    canonical: "/ar/inscription-chignons",
    languages: { "fr-MA": "/inscription-chignons", "ar-MA": "/ar/inscription-chignons" },
  },
};

export default function InscriptionChignonsArPage() {
  return <LandingInscription lang="ar" formation="chignons" />;
}
