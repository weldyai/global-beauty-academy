"use client";

import { useState } from "react";
import Link from "next/link";
import { company } from "@/components/legal-content";
import { intentPath } from "@/components/intent-content";
import type { GuideLang } from "@/components/guides-content";

type Focus = "makeup" | "chignons" | "both";

interface Option<T extends string> {
  id: T;
  label: string;
}

const content = {
  fr: {
    title: "Quelle formation vous correspond ?",
    intro: "3 questions, 30 secondes. Aucune donnée n'est enregistrée : le résultat s'ouvre sur WhatsApp si vous le souhaitez.",
    step: (n: number) => `Question ${n} sur 3`,
    questions: {
      focus: {
        q: "Qu'est-ce qui vous attire le plus ?",
        options: [
          { id: "makeup", label: "Maquiller : mariées, soirées, shootings" },
          { id: "chignons", label: "Coiffer : les chignons pour les grandes occasions" },
          { id: "both", label: "Les deux me tentent" },
        ] as Option<Focus>[],
      },
      level: {
        q: "Votre niveau aujourd'hui ?",
        options: [
          { id: "debutante", label: "Débutante, je pars de zéro" },
          { id: "bases", label: "J'ai quelques bases" },
        ] as Option<string>[],
      },
      goal: {
        q: "Votre objectif ?",
        options: [
          { id: "activite", label: "Lancer mon activité" },
          { id: "reconversion", label: "Me reconvertir" },
          { id: "passion", label: "Une passion personnelle" },
        ] as Option<string>[],
      },
    },
    results: {
      makeup: {
        title: "Formation Makeup Artist",
        text: "12 séances à 4 500 DH, groupes de 6 élèves maximum, certificat Global Beauty Academy, à Sidi Maarouf, Casablanca. Aucun niveau requis.",
        formation: "la formation Makeup Artist (4 500 DH, 12 séances)",
      },
      chignons: {
        title: "Formation chignons",
        text: "10 séances à 3 000 DH, groupes de 6 élèves maximum, certificat Global Beauty Academy, à Sidi Maarouf, Casablanca. Aucun niveau requis. Chignons uniquement : ni coupe ni coloration.",
        formation: "la formation chignons (3 000 DH, 10 séances)",
      },
      both: {
        title: "Formation Makeup Artist, puis chignons",
        text: "Les deux formations sont indépendantes : Makeup Artist (4 500 DH, 12 séances) et chignons (3 000 DH, 10 séances). Parlez-en avec nous pour choisir par laquelle commencer.",
        formation: "les formations Makeup Artist (4 500 DH) et chignons (3 000 DH)",
      },
    },
    cta: "Continuer sur WhatsApp",
    details: "Voir le détail de la formation",
    detailsBoth: "Voir la formation chignons",
    restart: "Refaire le quiz",
    message: (formation: string, level: string, goal: string) =>
      `Bonjour, j'ai fait le quiz GBA. Je suis intéressée par ${formation}. Mon niveau : ${level}. Mon objectif : ${goal}.`,
    levelLabels: { debutante: "débutante", bases: "quelques bases" } as Record<string, string>,
    goalLabels: { activite: "lancer mon activité", reconversion: "me reconvertir", passion: "une passion personnelle" } as Record<string, string>,
    home: "← Accueil",
    homePath: "/",
  },
  ar: {
    title: "أي تكوين يناسبك؟",
    intro: "3 أسئلة في 30 ثانية. لا يتم تسجيل أي معطيات: النتيجة تُفتح على واتساب إذا رغبتِ في ذلك.",
    step: (n: number) => `السؤال ${n} من 3`,
    questions: {
      focus: {
        q: "ما الذي يجذبك أكثر؟",
        options: [
          { id: "makeup", label: "المكياج: العرائس والسهرات والتصوير" },
          { id: "chignons", label: "التصفيف: الشينيون للمناسبات الكبرى" },
          { id: "both", label: "الاثنان يشدّاني" },
        ] as Option<Focus>[],
      },
      level: {
        q: "ما مستواك اليوم؟",
        options: [
          { id: "debutante", label: "مبتدئة، أبدأ من الصفر" },
          { id: "bases", label: "لدي بعض الأساسيات" },
        ] as Option<string>[],
      },
      goal: {
        q: "ما هدفك؟",
        options: [
          { id: "activite", label: "إطلاق نشاطي الخاص" },
          { id: "reconversion", label: "إعادة التوجيه المهني" },
          { id: "passion", label: "شغف شخصي" },
        ] as Option<string>[],
      },
    },
    results: {
      makeup: {
        title: "تكوين Makeup Artist",
        text: "12 حصة بثمن 4500 درهم، مجموعات من 6 طالبات كحد أقصى، شهادة أكاديمية جلوبال بيوتي، بسيدي معروف في الدار البيضاء. لا يُشترط أي مستوى.",
        formation: "تكوين Makeup Artist (4500 درهم، 12 حصة)",
      },
      chignons: {
        title: "تكوين الشينيون",
        text: "10 حصص بثمن 3000 درهم، مجموعات من 6 طالبات كحد أقصى، شهادة أكاديمية جلوبال بيوتي، بسيدي معروف في الدار البيضاء. لا يُشترط أي مستوى. الشينيون فقط: بدون قص وبدون صباغة.",
        formation: "تكوين الشينيون (3000 درهم، 10 حصص)",
      },
      both: {
        title: "تكوين Makeup Artist ثم الشينيون",
        text: "التكوينان مستقلان: Makeup Artist (4500 درهم، 12 حصة) والشينيون (3000 درهم، 10 حصص). تحدثي معنا لاختيار أيهما تبدئين به.",
        formation: "تكوين Makeup Artist (4500 درهم) وتكوين الشينيون (3000 درهم)",
      },
    },
    cta: "تابعي على واتساب",
    details: "تفاصيل التكوين",
    detailsBoth: "تفاصيل تكوين الشينيون",
    restart: "إعادة الاختبار",
    message: (formation: string, level: string, goal: string) =>
      `السلام، دزت الاختبار ديال GBA. مهتمة بـ ${formation}. المستوى ديالي: ${level}. الهدف ديالي: ${goal}.`,
    levelLabels: { debutante: "مبتدئة", bases: "عندي شي أساسيات" } as Record<string, string>,
    goalLabels: { activite: "نطلق نشاطي الخاص", reconversion: "نعاود توجيه مساري المهني", passion: "شغف شخصي" } as Record<string, string>,
    home: "← الرئيسية",
    homePath: "/ar",
  },
};

export function Quiz({ lang }: { lang: GuideLang }) {
  const t = content[lang];
  const [step, setStep] = useState(0);
  const [focus, setFocus] = useState<Focus | null>(null);
  const [level, setLevel] = useState("");
  const [goal, setGoal] = useState("");

  const done = step === 3 && focus !== null;
  const result = focus ? t.results[focus] : null;

  const steps = [
    { key: "focus", data: t.questions.focus, pick: (id: string) => setFocus(id as Focus) },
    { key: "level", data: t.questions.level, pick: (id: string) => setLevel(id) },
    { key: "goal", data: t.questions.goal, pick: (id: string) => setGoal(id) },
  ];

  const restart = () => {
    setStep(0);
    setFocus(null);
    setLevel("");
    setGoal("");
  };

  const waLink =
    result && `${company.whatsapp}?text=${encodeURIComponent(t.message(result.formation, t.levelLabels[level] ?? "", t.goalLabels[goal] ?? ""))}`;

  return (
    <div className="mx-auto w-full max-w-xl px-6 py-12">
      <Link href={t.homePath} className="text-sm text-muted-foreground hover:text-primary">
        {t.home}
      </Link>
      <h1 className="mt-6 font-heading text-3xl font-semibold text-balance md:text-4xl">{t.title}</h1>
      {!done && step === 0 && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t.intro}</p>}
      {!done && (
        <section className="mt-8" aria-live="polite">
          <p className="text-xs uppercase tracking-widest text-primary">{t.step(step + 1)}</p>
          <h2 className="mt-2 font-heading text-xl font-semibold">{steps[step].data.q}</h2>
          <div className="mt-5 space-y-3">
            {steps[step].data.options.map((o) => (
              <button
                key={o.id}
                type="button"
                onClick={() => {
                  steps[step].pick(o.id);
                  setStep(step + 1);
                }}
                className="block w-full cursor-pointer rounded-2xl border border-primary/25 bg-card/60 px-5 py-4 text-start transition-colors hover:border-primary hover:bg-primary/10"
              >
                {o.label}
              </button>
            ))}
          </div>
        </section>
      )}
      {done && result && focus && (
        <section className="mt-8 rounded-2xl border border-primary/25 bg-primary/5 p-6">
          <h2 className="font-heading text-2xl font-semibold text-primary">{result.title}</h2>
          <p className="mt-3 leading-relaxed text-foreground/90">{result.text}</p>
          <a
            href={waLink ?? company.whatsapp}
            className="mt-6 inline-block cursor-pointer rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            {t.cta}
          </a>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <Link
              href={intentPath(focus === "chignons" ? "formation-chignons-casablanca" : "formation-maquillage-casablanca", lang)}
              className="underline underline-offset-4 hover:text-primary"
            >
              {t.details}
            </Link>
            {focus === "both" && (
              <Link href={intentPath("formation-chignons-casablanca", lang)} className="underline underline-offset-4 hover:text-primary">
                {t.detailsBoth}
              </Link>
            )}
            <button type="button" onClick={restart} className="cursor-pointer underline underline-offset-4 hover:text-primary">
              {t.restart}
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
