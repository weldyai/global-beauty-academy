import { guidePath, guides, guideSlugs, guidesIndex, type GuideLang } from "@/components/guides-content";

export const dynamic = "force-static";

const siteUrl = "https://www.globalbeautyacademy.ma";

function render(lang: GuideLang): string {
  const t = guidesIndex[lang];
  const blocks = guideSlugs.map((slug) => {
    const g = guides[slug][lang];
    const sections = g.sections
      .map((s) => [`### ${s.h}`, ...(s.p ?? []), ...(s.list ?? []).map((i) => `- ${i}`)].join("\n\n"))
      .join("\n\n");
    const faq = g.faq.map((f) => `**${f.q}**\n${f.a}`).join("\n\n");
    return `## ${g.title}\n\nURL : ${siteUrl}${guidePath(slug, lang)}\n\n${t.summaryLabel} : ${g.summary}\n\n${sections}\n\n#### ${t.faqLabel}\n\n${faq}`;
  });
  return `# ${t.title} (${lang.toUpperCase()})\n\n${blocks.join("\n\n---\n\n")}`;
}

export function GET() {
  const body = `# Global Beauty Academy (GBA), texte intégral des guides\n\n> Académie de maquillage (makeup artist) et chignons, Sidi Maarouf, Casablanca. Contact WhatsApp +212 6 94 86 36 46.\n\n${render("fr")}\n\n===\n\n${render("ar")}\n`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
