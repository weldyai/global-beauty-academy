"use client";

export const OPEN_CONSENT_EVENT = "gba-open-consent";

export function CookieSettingsLink({ lang = "fr" }: { lang?: "fr" | "ar" }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}
      className="cursor-pointer underline-offset-4 hover:text-primary hover:underline"
    >
      {lang === "ar" ? "إدارة الكوكيز" : "Gérer mes cookies"}
    </button>
  );
}
