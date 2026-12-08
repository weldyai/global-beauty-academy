import type { MetadataRoute } from "next";

const siteUrl = "https://www.globalbeautyacademy.ma";

const legalSlugs = ["mentions-legales", "conditions-generales", "politique-de-confidentialite"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      alternates: { languages: { "fr-MA": siteUrl, "ar-MA": `${siteUrl}/ar` } },
    },
    {
      url: `${siteUrl}/ar`,
      lastModified: new Date(),
      alternates: { languages: { "fr-MA": siteUrl, "ar-MA": `${siteUrl}/ar` } },
    },
    {
      url: `${siteUrl}/formation-maquillage-en-ligne`,
      lastModified: new Date(),
      alternates: {
        languages: {
          "fr-MA": `${siteUrl}/formation-maquillage-en-ligne`,
          "ar-MA": `${siteUrl}/ar/formation-maquillage-en-ligne`,
        },
      },
    },
    {
      url: `${siteUrl}/ar/formation-maquillage-en-ligne`,
      lastModified: new Date(),
      alternates: {
        languages: {
          "fr-MA": `${siteUrl}/formation-maquillage-en-ligne`,
          "ar-MA": `${siteUrl}/ar/formation-maquillage-en-ligne`,
        },
      },
    },
      ...legalSlugs.flatMap((slug) => {
      const languages = { "fr-MA": `${siteUrl}/${slug}`, "ar-MA": `${siteUrl}/ar/${slug}` };
      return [
        { url: `${siteUrl}/${slug}`, lastModified: new Date(), alternates: { languages } },
        { url: `${siteUrl}/ar/${slug}`, lastModified: new Date(), alternates: { languages } },
      ];
    }),
  ];
}
