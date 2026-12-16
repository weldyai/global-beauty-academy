import type { MetadataRoute } from "next";

const siteUrl = "https://www.globalbeautyacademy.ma";

import { guidePath, guideSlugs, guidesIndexPath, guideDates } from "@/components/guides-content";
import { methodeDates, methodePath } from "@/components/methode-content";
import { intentDates, intentPath, intentSlugs } from "@/components/intent-content";

const siteDates = { home: "2026-12-09", legal: "2026-12-09" };

const legalSlugs = ["mentions-legales", "conditions-generales", "politique-de-confidentialite"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: siteDates.home,
      alternates: { languages: { "fr-MA": siteUrl, "ar-MA": `${siteUrl}/ar`, "x-default": siteUrl } },
    },
    {
      url: `${siteUrl}/ar`,
      lastModified: siteDates.home,
      alternates: { languages: { "fr-MA": siteUrl, "ar-MA": `${siteUrl}/ar`, "x-default": siteUrl } },
    },
    ...intentSlugs.flatMap((slug) => {
      const languages = { "fr-MA": `${siteUrl}${intentPath(slug, "fr")}`, "ar-MA": `${siteUrl}${intentPath(slug, "ar")}`, "x-default": `${siteUrl}${intentPath(slug, "fr")}` };
      return ["fr", "ar"].map((l) => ({ url: `${siteUrl}${intentPath(slug, l as "fr" | "ar")}`, lastModified: intentDates.modified, alternates: { languages } }));
    }),
    ...(["fr", "ar"] as const).flatMap((lang) => {
      const alt = (fr: string, ar: string) => ({ "fr-MA": `${siteUrl}${fr}`, "ar-MA": `${siteUrl}${ar}`, "x-default": `${siteUrl}${fr}` });
      return [
        {
          url: `${siteUrl}${guidesIndexPath(lang)}`,
          lastModified: guideDates.modified,
          alternates: { languages: alt(guidesIndexPath("fr"), guidesIndexPath("ar")) },
        },
        ...guideSlugs.map((slug) => ({
          url: `${siteUrl}${guidePath(slug, lang)}`,
          lastModified: guideDates.modified,
          alternates: { languages: alt(guidePath(slug, "fr"), guidePath(slug, "ar")) },
        })),
      ];
    }),
    ...(["fr", "ar"] as const).map((lang) => ({
      url: `${siteUrl}${methodePath(lang)}`,
      lastModified: methodeDates.modified,
      alternates: { languages: { "fr-MA": `${siteUrl}${methodePath("fr")}`, "ar-MA": `${siteUrl}${methodePath("ar")}`, "x-default": `${siteUrl}${methodePath("fr")}` } },
    })),
    ...legalSlugs.flatMap((slug) => {
      const languages = { "fr-MA": `${siteUrl}/${slug}`, "ar-MA": `${siteUrl}/ar/${slug}`, "x-default": `${siteUrl}/${slug}` };
      return [
        { url: `${siteUrl}/${slug}`, lastModified: siteDates.legal, alternates: { languages } },
        { url: `${siteUrl}/ar/${slug}`, lastModified: siteDates.legal, alternates: { languages } },
      ];
    }),
  ];
}
