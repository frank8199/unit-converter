"use client";

// Global 404 page for the static export. The app's root layout lives under the
// dynamic [lang] segment, so unmatched URLs are rendered by this file (it must
// return a full HTML document and import the global stylesheet itself).
import "./globals.css";
import { useEffect, useState } from "react";

type Dict = Record<string, any>;

const langDicts: Record<string, () => Promise<{ default: Dict }>> = {
  en: () => import("./[lang]/dictionaries/en"),
  fr: () => import("./[lang]/dictionaries/fr"),
  es: () => import("./[lang]/dictionaries/es"),
  de: () => import("./[lang]/dictionaries/de"),
  ja: () => import("./[lang]/dictionaries/ja"),
  zh: () => import("./[lang]/dictionaries/zh"),
  ko: () => import("./[lang]/dictionaries/ko"),
  ar: () => import("./[lang]/dictionaries/ar"),
  hi: () => import("./[lang]/dictionaries/hi"),
  ru: () => import("./[lang]/dictionaries/ru"),
  pt: () => import("./[lang]/dictionaries/pt"),
  it: () => import("./[lang]/dictionaries/it"),
  "zh-TW": () => import("./[lang]/dictionaries/zh-TW"),
};

const fallback: Dict = {
  notFound: {
    title: "404",
    subtitle: "Page Not Found",
    description: "The page you're looking for doesn't exist.",
  },
  common: { backToHome: "Back to Home" },
};

export default function GlobalNotFound() {
  const [lang, setLang] = useState("en");
  const [dict, setDict] = useState<Dict>(fallback);

  useEffect(() => {
    const seg = window.location.pathname.split("/")[1] || "";
    const resolved = langDicts[seg] ? seg : "en";
    setLang(resolved);
    langDicts[resolved]()
      .then((m) => setDict(m.default))
      .catch(() => {});
  }, []);

  return (
    <html lang={lang} suppressHydrationWarning>
      <body className="min-h-screen flex flex-col bg-background text-foreground antialiased">
        <main className="flex flex-1 flex-col items-center justify-center px-4 py-24 text-center">
          <h1 className="text-6xl font-bold text-muted-foreground/30">
            {dict.notFound.title}
          </h1>
          <h2 className="mt-4 text-xl font-semibold">{dict.notFound.subtitle}</h2>
          <p className="mt-2 text-muted-foreground max-w-sm">
            {dict.notFound.description}
          </p>
          <a
            href={`/${lang}`}
            className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground text-sm font-medium h-9 px-4 hover:bg-primary/80 transition-colors mt-4"
          >
            {dict.common.backToHome}
          </a>
        </main>
      </body>
    </html>
  );
}
