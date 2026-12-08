import { LegalPage, legalMetadata } from "@/components/legal-page";

export const metadata = legalMetadata("mentions-legales", "ar");

export default function UmentionsUlegalesArPage() {
  return <LegalPage slug="mentions-legales" lang="ar" />;
}
