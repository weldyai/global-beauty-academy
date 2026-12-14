import type { Metadata } from "next";
import { LandingInscription } from "@/components/landing-inscription";

export const metadata: Metadata = {
  title: "التسجيل فتكوين Makeup Artist بالدار البيضاء",
  description:
    "تكوين Makeup Artist بشهادة فسيدي معروف، الدار البيضاء: 12 حصة، مجموعات من 6 تلميذات، 4500 درهم بدل 5500 درهم. البلايص محدودة.",
  robots: { index: false, follow: false },
  openGraph: {
    type: "website",
    locale: "ar_MA",
    url: "https://www.globalbeautyacademy.ma/ar/inscription",
    siteName: "Global Beauty Academy",
    title: "التسجيل فتكوين Makeup Artist بالدار البيضاء",
    description: "تكوين Makeup Artist بسيدي معروف، الدار البيضاء: 12 حصة، مجموعات من 6 تلميذات، 4500 درهم بدل 5500 درهم.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "أكاديمية جلوبال بيوتي، تكوين Makeup Artist بالدار البيضاء" }],
  },
  alternates: {
    canonical: "/ar/inscription",
    languages: { "fr-MA": "/inscription", "ar-MA": "/ar/inscription" },
  },
};

export default function InscriptionArPage() {
  return <LandingInscription lang="ar" form_mode />;
}
