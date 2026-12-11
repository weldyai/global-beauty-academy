import Link from "next/link";
import { CookieSettingsLink } from "@/components/cookie-settings-link";
import { legalLabels, legalPath, legalSlugs, type LegalLang } from "@/components/legal-content";

export function LegalLinks({ lang = "fr", className = "" }: { lang?: LegalLang; className?: string }) {
  return (
    <nav
      aria-label={lang === "ar" ? "معلومات قانونية" : "Informations légales"}
      className={`flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-muted-foreground ${className}`}
    >
      {legalSlugs.map((slug) => (
        <Link key={slug} href={legalPath(slug, lang)} className="cursor-pointer underline-offset-4 hover:text-primary hover:underline">
          {legalLabels[slug][lang]}
        </Link>
      ))}
      <CookieSettingsLink lang={lang} />
    </nav>
  );
}
