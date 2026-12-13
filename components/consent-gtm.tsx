"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { OPEN_CONSENT_EVENT } from "@/components/cookie-settings-link";

const GTM_ID = "GTM-5LSGQPSB";
const STORAGE_KEY = "gba-consent";

type Lang = "fr" | "ar";

const content = {
  fr: {
    text: "Nous utilisons des cookies publicitaires (Meta, TikTok) pour mesurer l'efficacité de nos annonces. Vous pouvez les refuser.",
    more: "En savoir plus",
    href: "/politique-de-confidentialite",
    accept: "Accepter",
    refuse: "Refuser",
  },
  ar: {
    text: "نستعمل كوكيز إشهارية (Meta وTikTok) لقياس فعالية إعلاناتنا. يمكنك رفضها.",
    more: "اعرف المزيد",
    href: "/ar/politique-de-confidentialite",
    accept: "قبول",
    refuse: "رفض",
  },
};

const LANDING_REGEX = String.raw`/^\/(ar\/)?inscription(-chignons)?\/?$/`;

const bootstrap = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
var L=${LANDING_REGEX}.test(location.pathname),d=L?'granted':'denied';
gtag('consent','default',{ad_storage:d,ad_user_data:d,ad_personalization:d,analytics_storage:d,wait_for_update:500});
try{var c=localStorage.getItem('${STORAGE_KEY}');if(c==='denied'||(c==='granted'&&!L)){gtag('consent','update',{ad_storage:c,ad_user_data:c,ad_personalization:c,analytics_storage:c});}}catch(e){}
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`;

export function ConsentGtm({ lang = "fr" }: { lang?: Lang }) {
  const t = content[lang];
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (new RegExp(LANDING_REGEX.slice(1, -1)).test(window.location.pathname)) return;
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored !== "granted" && stored !== "denied") setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  useEffect(() => {
    const open = () => setVisible(true);
    window.addEventListener(OPEN_CONSENT_EVENT, open);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, open);
  }, []);

  function choose(value: "granted" | "denied") {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {}
    const layer = ((window as unknown as { dataLayer?: unknown[] }).dataLayer ??= []);
    function gtag(..._args: unknown[]) {
      // eslint-disable-next-line prefer-rest-params
      layer.push(arguments);
    }
    gtag("consent", "update", { ad_storage: value, ad_user_data: value, ad_personalization: value, analytics_storage: value });
    layer.push({ event: "gba_consent_update", consent: value });
    setVisible(false);
  }

  return (
    <>
      <Script id="gtm" strategy="afterInteractive">
        {bootstrap}
      </Script>
      <noscript>
        <iframe src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`} height="0" width="0" style={{ display: "none", visibility: "hidden" }} />
      </noscript>
      {visible && (
        <div
          role="dialog"
          aria-label={t.text}
          dir={lang === "ar" ? "rtl" : "ltr"}
          className="fixed inset-x-3 bottom-3 z-[70] mx-auto flex max-w-xl flex-col gap-3 rounded-2xl border border-[#d4af37]/40 bg-[#141138] p-4 text-sm text-white shadow-2xl sm:flex-row sm:items-center"
        >
          <p className="flex-1 leading-relaxed">
            {t.text}{" "}
            <a href={t.href} className="underline underline-offset-2 text-[#d4af37]">
              {t.more}
            </a>
          </p>
          <div className="flex gap-2">
            <button type="button" onClick={() => choose("denied")} className="rounded-full border border-white/30 px-4 py-2 font-medium text-white">
              {t.refuse}
            </button>
            <button type="button" onClick={() => choose("granted")} className="rounded-full bg-[#d4af37] px-4 py-2 font-bold text-[#141138]">
              {t.accept}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
