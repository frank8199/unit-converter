"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import FlagIcon from "./flag-icon";

type Locale = "en" | "fr" | "es" | "de" | "ja" | "zh" | "ko" | "ar" | "hi" | "ru" | "pt" | "it" | "zh-TW";

const langLabels: Record<Locale, string> = {
  en: "English",
  fr: "Français",
  es: "Español",
  de: "Deutsch",
  ja: "日本語",
  zh: "中文",
  ko: "한국어",
  ar: "العربية",
  hi: "हिन्दी",
  ru: "Русский",
  pt: "Português",
  it: "Italiano",
  "zh-TW": "繁體中文",
};

const allLocales: Locale[] = ["en", "fr", "es", "de", "ja", "zh", "ko", "ar", "hi", "ru", "pt", "it", "zh-TW"];

export default function LangSwitcher({ lang }: { lang: Locale }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const pathWithoutLang = pathname.replace(/^\/[a-z]{2}(?:-[A-Z]{2})?(?:\/|$)/, "/") || "/";

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    if (open) {
      document.addEventListener("mousedown", handleClick);
      return () => document.removeEventListener("mousedown", handleClick);
    }
  }, [open]);

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1 px-2 py-1 text-xs font-medium rounded border bg-background hover:bg-muted transition-colors"
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <FlagIcon locale={lang} className="h-3.5 w-[21px]" />
        <span className="leading-none">{langLabels[lang]}</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      {open && (
        <div className="absolute end-0 top-full mt-1 bg-background border rounded-lg shadow-lg z-50 min-w-[150px] py-1">
          {allLocales.map((locale) => (
            <Link
              key={locale}
              href={`/${locale}${pathWithoutLang === "/" ? "" : pathWithoutLang}`}
              onClick={() => setOpen(false)}
              className={`flex items-center gap-2 px-3 py-1.5 text-sm hover:bg-muted transition-colors ${
                locale === lang ? "font-semibold bg-muted/50" : ""
              }`}
            >
              <FlagIcon locale={locale} className="h-3.5 w-[21px]" />
              {langLabels[locale]}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
