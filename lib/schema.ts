export const siteUrl = "https://www.globalbeautyacademy.ma";
export const orgId = `${siteUrl}/#organization`;
export const tymaId = `${siteUrl}/#tyma`;

export const organizationRatingLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  "@id": orgId,
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    bestRating: "5",
    ratingCount: "21",
  },
};
