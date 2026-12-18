export const NUMBER = "212708276986";
export const AGENT_NUMBER = "212663018114";

const messages = {
  fr: "Bonjour, je souhaite des informations sur la formation Makeup Artist",
  ar: "السلام، بغيت معلومات على تكوين Makeup Artist",
} as const;

export function whatsappHref(lang: "fr" | "ar", source: string): string {
  const code = `SITE-${lang.toUpperCase()}-${source}`;
  return `https://wa.me/${NUMBER}?text=${encodeURIComponent(`${messages[lang]} (${code})`)}`;
}
