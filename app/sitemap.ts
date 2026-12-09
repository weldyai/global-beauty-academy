import type { MetadataRoute } from "next";

const siteUrl = "https://www.globalbeautyacademy.ma";

import { guidePath, guideSlugs, guidesIndexPath, guideDates } from "@/components/guides-content";

const legalSlugs = ["mentions-legales", "conditions-generales", "politique-de-confidentialite"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      alternates: { languages: { "fr-MA": siteUrl, "ar-MA": `${siteUrl}/ar`, "x-default": siteUrl } },
    },
    {
      url: `${siteUrl}/ar`,
      lastModified: new Date(),
      alternates: { languages: { "fr-MA": siteUrl, "ar-MA": `${siteUrl}/ar`, "x-default": siteUrl } },
    },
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
    ...legalSlugs.flatMap((slug) => {
      const languages = { "fr-MA": `${siteUrl}/${slug}`, "ar-MA": `${siteUrl}/ar/${slug}`, "x-default": `${siteUrl}/${slug}` };
      return [
        { url: `${siteUrl}/${slug}`, lastModified: new Date(), alternates: { languages } },
        { url: `${siteUrl}/ar/${slug}`, lastModified: new Date(), alternates: { languages } },
      ];
    }),
  ];
}
