import { GuidesIndexPage, guidesIndexMetadata } from "@/components/guide-page";

export const metadata = guidesIndexMetadata("fr");

export default function GuidesPage() {
  return <GuidesIndexPage lang="fr" />;
}
