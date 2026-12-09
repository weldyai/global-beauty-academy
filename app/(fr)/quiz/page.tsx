import type { Metadata } from "next";
import { Quiz } from "@/components/quiz";

export const metadata: Metadata = {
  title: "Quiz : quelle formation GBA vous correspond ?",
  description: "Maquillage ou chignons ? Répondez à 3 questions pour trouver la formation Global Beauty Academy qui vous correspond.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/quiz", languages: { "fr-MA": "/quiz", "ar-MA": "/ar/quiz" } },
};

export default function QuizPage() {
  return <Quiz lang="fr" />;
}
