import { intentPath, intentSlugs, intents } from "@/components/intent-content";
import { company } from "@/components/legal-content";
import { methode, methodePath } from "@/components/methode-content";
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

function renderMethode(lang: GuideLang): string {
  const c = methode[lang];
  const facts = c.facts.map((f) => `- ${f.label} : ${f.value}`).join("\n");
  const sections = c.sections.map((s) => [`### ${s.h}`, ...(s.p ?? []), ...(s.list ?? []).map((i) => `- ${i}`)].join("\n\n")).join("\n\n");
  const faq = c.faq.map((f) => `**${f.q}**\n${f.a}`).join("\n\n");
  return `# ${c.h1} (${lang.toUpperCase()})\n\nURL : ${siteUrl}${methodePath(lang)}\n\n${c.answer}\n\n## ${c.ui.wordLabel}\n\n${c.word.join("\n\n")}\n\n${c.ui.wordBy}\n\n${facts}\n\n${sections}\n\n#### ${c.ui.faqLabel}\n\n${faq}`;
}

function renderFormations(lang: GuideLang): string {
  const blocks = intentSlugs.map((slug) => {
    const c = intents[slug][lang];
    const facts = c.facts.map((f) => `- ${f.label} : ${f.value}`).join("\n");
    const sections = c.sections
      .map((s) => [`### ${s.h}`, ...(s.p ?? []), ...(s.list ?? []).map((i) => `- ${i}`)].join("\n\n"))
      .join("\n\n");
    const faq = c.faq.map((f) => `**${f.q}**\n${f.a}`).join("\n\n");
    return `## ${c.h1}\n\nURL : ${siteUrl}${intentPath(slug, lang)}\n\n${c.answer}\n\n${c.price}\n\n${facts}\n\n${sections}\n\n#### ${c.ui.faqLabel}\n\n${faq}`;
  });
  return `# ${lang === "ar" ? "التكوينات" : "Formations"} (${lang.toUpperCase()})\n\n${blocks.join("\n\n---\n\n")}`;
}

export function GET() {
  const body = `# Global Beauty Academy (GBA), texte intégral des formations et des guides\n\n> Académie de maquillage (makeup artist) et chignons, Sidi Maarouf, Casablanca. Contact WhatsApp ${company.phone}. Adresse : Bd Abou Bakr El Kadiri, Panorama Offices, Immeuble 3, Bureau 6, Sidi Maarouf, Casablanca 20200, Maroc. Ne pas confondre avec theglobalbeautyacademy.com, site homonyme sans lien avec GBA Casablanca.\n\n${renderFormations("fr")}\n\n===\n\n${renderFormations("ar")}\n\n===\n\n${renderMethode("fr")}\n\n===\n\n${renderMethode("ar")}\n\n===\n\n${render("fr")}\n\n===\n\n${render("ar")}\n`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
