import type { Metadata } from "next";
import { LandingInscription } from "@/components/landing-inscription";

export const metadata: Metadata = {
  title: "Inscription Formation Makeup Artist à Casablanca",
  robots: { index: false, follow: false },
};

export default function InscriptionFormArPage() {
  return <LandingInscription lang="ar" form_mode />;
}
