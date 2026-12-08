import { LegalPage, legalMetadata } from "@/components/legal-page";

export const metadata = legalMetadata("conditions-generales", "fr");

export default function UconditionsUgeneralesPage() {
  return <LegalPage slug="conditions-generales" lang="fr" />;
}
