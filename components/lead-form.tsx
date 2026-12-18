"use client";

import { useState, type FormEvent } from "react";
import { AGENT_NUMBER } from "@/lib/whatsapp";
import type { LeadCity, LeadGoal, LeadLang, LeadSlot } from "@/lib/lead";

const copy = {
  fr: {
    title: "Vérifiez votre place",
    intro: "4 questions, 30 secondes. Vous confirmez ensuite votre place sur WhatsApp.",
    first_name: "Prénom",
    phone: "Numéro WhatsApp",
    phone_hint: "Ex. 06 12 34 56 78",
    email: "E-mail (facultatif)",
    city: "Ville",
    cities: { casablanca: "Casablanca", autre: "Autre ville" },
    slot: "Créneau souhaité",
    slots: { matin: "Matin", apres_midi: "Après-midi", indifferent: "Indifférent" },
    goal: "Votre objectif",
    goals: { metier: "Devenir Makeup Artist", complement: "Me former pour compléter mon activité", renseignement: "Je me renseigne" },
    consent: "En envoyant ce formulaire, vous acceptez d'être recontactée sur WhatsApp au sujet de la formation. Vos données ne servent qu'à cet effet.",
    privacy: "Politique de confidentialité",
    privacy_href: "/politique-de-confidentialite",
    submit: "Vérifier ma place",
    sending: "Envoi…",
    error: "Une erreur est survenue. Vérifiez vos informations et réessayez.",
    error_phone: "Numéro invalide. Exemple : 06 12 34 56 78 ou +212 6 12 34 56 78.",
    ok_title: "Merci, dernière étape pour votre place",
    ok_text: "écrivez-nous maintenant sur WhatsApp pour confirmer votre place : quelques questions rapides, puis nous vous donnons les dates et les places disponibles.",
    ok_cta: "Confirmer ma place sur WhatsApp",
    out_title: "Merci pour votre intérêt",
    out_text: "Les formations ont lieu à Casablanca. Nous vous écrirons si une session s'ouvre dans votre ville.",
    wa_message: (name: string, code: string) => `Bonjour, je m'appelle ${name} et je souhaite réserver ma place pour la formation Makeup Artist (${code})`,
  },
  ar: {
    title: "تأكدي من بلاصتك",
    intro: "4 أسئلة، 30 ثانية. من بعد كتأكدي بلاصتك فواتساب.",
    first_name: "الاسم الشخصي",
    phone: "رقم الواتساب",
    phone_hint: "مثال 06 12 34 56 78",
    email: "البريد الإلكتروني (اختياري)",
    city: "المدينة",
    cities: { casablanca: "الدار البيضاء", autre: "مدينة أخرى" },
    slot: "الوقت المناسب ليك",
    slots: { matin: "الصباح", apres_midi: "العشية", indifferent: "عادي" },
    goal: "شنو هدفك",
    goals: { metier: "نولي Makeup Artist", complement: "نتكون باش نكمل خدمتي", renseignement: "غير كنسول" },
    consent: "بإرسال هاد الاستمارة كتقبلي نتواصلو معاك فواتساب على موضوع التكوين. المعلومات ديالك كتستعمل غير لهاد الغرض.",
    privacy: "سياسة الخصوصية",
    privacy_href: "/ar/politique-de-confidentialite",
    submit: "تأكدي من بلاصتي",
    sending: "كنصيفطو…",
    error: "وقع مشكل. تأكدي من المعلومات وعاودي.",
    error_phone: "الرقم ماشي صحيح. مثال: 06 12 34 56 78 أو +212 6 12 34 56 78.",
    ok_title: "شكرا، بقات ليك آخر خطوة لبلاصتك",
    ok_text: "كتبي لينا دابا فواتساب باش تأكدي بلاصتك: غير شي أسئلة قصيرة، من بعد كنعطيوك التواريخ والبلايص المتوفرة.",
    ok_cta: "أكدي بلاصتي فواتساب",
    out_title: "شكرا على اهتمامك",
    out_text: "التكوينات كاينة فالدار البيضاء. غادي نكتبو ليك إلا تحلات حصة فمدينتك.",
    wa_message: (name: string, code: string) => `السلام، سميتي ${name} وبغيت نحجز بلاصتي فتكوين Makeup Artist (${code})`,
  },
} as const;

function read_cookie(name: string): string | undefined {
  return document.cookie.split("; ").find((row) => row.startsWith(`${name}=`))?.split("=")[1];
}

type Status = "idle" | "sending" | "error" | "error_phone" | "qualified" | "out_of_zone";

export function LeadForm({ lang, source }: { lang: LeadLang; source: string }) {
  const t = copy[lang];
  const [status, setStatus] = useState<Status>("idle");
  const [first_name, setFirstName] = useState("");
  const [wa_href, setWaHref] = useState("");

  async function on_submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = new FormData(event.currentTarget);
    const name = String(form.get("first_name") ?? "").trim();
    const event_id = crypto.randomUUID();
    setStatus("sending");
    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          first_name: name,
          phone: form.get("phone"),
          email: form.get("email"),
          city: form.get("city") as LeadCity,
          slot: form.get("slot") as LeadSlot,
          goal: form.get("goal") as LeadGoal,
          consent: true,
          website: form.get("hp_url"),
          lang,
          source,
          event_id,
          fbp: read_cookie("_fbp"),
          fbc: read_cookie("_fbc"),
        }),
      });
      const result = (await response.json()) as { ok: boolean; qualified?: boolean; error?: string };
      if (!response.ok || !result.ok) {
        setStatus(result.error === "phone" ? "error_phone" : "error");
        return;
      }
      setFirstName(name);
      if (result.qualified) {
        (window.dataLayer ??= []).push({ event: "gba_lead_form", event_id, content_name: source });
        setWaHref(`https://wa.me/${AGENT_NUMBER}?text=${encodeURIComponent(t.wa_message(name, source))}`);
        setStatus("qualified");
      } else {
        setStatus("out_of_zone");
      }
    } catch {
      setStatus("error");
    }
  }

  const field = "w-full rounded-lg border border-primary/25 bg-background px-3 py-3 text-base text-foreground outline-none focus-visible:ring-2 focus-visible:ring-primary/60";
  const label = "mb-1 block text-sm font-medium text-foreground";

  if (status === "qualified") {
    return (
      <div dir={lang === "ar" ? "rtl" : "ltr"} className="rounded-2xl border border-primary/30 bg-card p-6 text-center">
        <h3 className="font-heading text-xl font-semibold">{t.ok_title}</h3>
        <p className="mt-2 text-sm text-foreground/80">{first_name}, {t.ok_text}</p>
        <a
          href={wa_href}
          className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-[#25D366] px-6 py-4 text-base font-semibold text-white shadow-lg"
        >
          {t.ok_cta}
        </a>
      </div>
    );
  }

  if (status === "out_of_zone") {
    return (
      <div dir={lang === "ar" ? "rtl" : "ltr"} className="rounded-2xl border border-primary/30 bg-card p-6 text-center">
        <h3 className="font-heading text-xl font-semibold">{t.out_title}</h3>
        <p className="mt-2 text-sm text-foreground/80">{t.out_text}</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={on_submit}
      dir={lang === "ar" ? "rtl" : "ltr"}
      lang={lang}
      className="space-y-4 rounded-2xl border border-primary/30 bg-card p-6 shadow-lg shadow-primary/5"
    >
      <div>
        <h3 className="font-heading text-xl font-semibold">{t.title}</h3>
        <p className="mt-1 text-sm text-foreground/80">{t.intro}</p>
      </div>
      <div className="hidden" aria-hidden>
        <input type="text" name="hp_url" tabIndex={-1} autoComplete="off" />
      </div>
      <div>
        <label htmlFor="lf_first_name" className={label}>{t.first_name}</label>
        <input id="lf_first_name" name="first_name" required maxLength={60} autoComplete="given-name" className={field} />
      </div>
      <div>
        <label htmlFor="lf_phone" className={label}>{t.phone}</label>
        <input id="lf_phone" name="phone" type="tel" inputMode="tel" required autoComplete="tel" placeholder={t.phone_hint} dir="ltr" className={field} />
      </div>
      <div>
        <label htmlFor="lf_email" className={label}>{t.email}</label>
        <input id="lf_email" name="email" type="email" inputMode="email" maxLength={120} autoComplete="email" dir="ltr" className={field} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="lf_city" className={label}>{t.city}</label>
          <select id="lf_city" name="city" required defaultValue="casablanca" className={field}>
            <option value="casablanca">{t.cities.casablanca}</option>
            <option value="autre">{t.cities.autre}</option>
          </select>
        </div>
        <div>
          <label htmlFor="lf_slot" className={label}>{t.slot}</label>
          <select id="lf_slot" name="slot" required defaultValue="indifferent" className={field}>
            <option value="matin">{t.slots.matin}</option>
            <option value="apres_midi">{t.slots.apres_midi}</option>
            <option value="indifferent">{t.slots.indifferent}</option>
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="lf_goal" className={label}>{t.goal}</label>
        <select id="lf_goal" name="goal" defaultValue="metier" className={field}>
          <option value="metier">{t.goals.metier}</option>
          <option value="complement">{t.goals.complement}</option>
          <option value="renseignement">{t.goals.renseignement}</option>
        </select>
      </div>
      <p className="text-xs leading-relaxed text-foreground/80">
        {t.consent} <a href={t.privacy_href} className="underline">{t.privacy}</a>
      </p>
      {(status === "error" || status === "error_phone") && (
        <p role="alert" className="text-sm text-destructive">{status === "error_phone" ? t.error_phone : t.error}</p>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-full bg-primary px-6 py-4 text-base font-bold text-[#141138] disabled:opacity-60"
      >
        {status === "sending" ? t.sending : t.submit}
      </button>
    </form>
  );
}
