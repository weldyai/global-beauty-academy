import { LegalPage, legalMetadata } from "@/components/legal-page";

export const metadata = legalMetadata("conditions-generales", "ar");

export default function UconditionsUgeneralesArPage() {
  return <LegalPage slug="conditions-generales" lang="ar" />;
}
