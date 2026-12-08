import { LegalPage, legalMetadata } from "@/components/legal-page";

export const metadata = legalMetadata("politique-de-confidentialite", "fr");

export default function UpolitiqueUdeUconfidentialitePage() {
  return <LegalPage slug="politique-de-confidentialite" lang="fr" />;
}
