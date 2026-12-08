import { LegalPage, legalMetadata } from "@/components/legal-page";

export const metadata = legalMetadata("mentions-legales", "fr");

export default function UmentionsUlegalesPage() {
  return <LegalPage slug="mentions-legales" lang="fr" />;
}
