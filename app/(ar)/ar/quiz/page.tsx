import type { Metadata } from "next";
import { Quiz } from "@/components/quiz";

export const metadata: Metadata = {
  title: "اختبار: أي تكوين من GBA يناسبك؟",
  description: "مكياج أم شينيون؟ أجيبي عن 3 أسئلة لتعرفي تكوين أكاديمية جلوبال بيوتي المناسب لك.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/ar/quiz", languages: { "fr-MA": "/quiz", "ar-MA": "/ar/quiz" } },
};

export default function QuizArPage() {
  return <Quiz lang="ar" />;
}
