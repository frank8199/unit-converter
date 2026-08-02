"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

type Dict = Record<string, any>;

const langDicts: Record<string, () => Promise<{ default: Dict }>> = {
  en: () => import("./dictionaries/en"),
  fr: () => import("./dictionaries/fr"),
  es: () => import("./dictionaries/es"),
  de: () => import("./dictionaries/de"),
  ja: () => import("./dictionaries/ja"),
  zh: () => import("./dictionaries/zh"),
  ko: () => import("./dictionaries/ko"),
  ar: () => import("./dictionaries/ar"),
  hi: () => import("./dictionaries/hi"),
  ru: () => import("./dictionaries/ru"),
  pt: () => import("./dictionaries/pt"),
  it: () => import("./dictionaries/it"),
  "zh-TW": () => import("./dictionaries/zh-TW"),
};

const fallback: Dict = {
  notFound: { title: "404", subtitle: "Page Not Found", description: "The page you're looking for doesn't exist." },
  common: { backToHome: "Back to Home" },
};

export default function NotFound() {
  const params = useParams();
  const lang = (params?.lang as string || "en");
  const [dict, setDict] = useState<Dict>(fallback);

  useEffect(() => {
    const loader = langDicts[lang];
    if (loader) {
      loader().then((m) => setDict(m.default));
    } else {
      langDicts.en().then((m) => setDict(m.default));
    }
  }, [lang]);

  return (
    <div className="flex flex-1 flex-col items-center justify-center px-4 py-24 text-center">
      <h1 className="text-6xl font-bold text-muted-foreground/30">{dict.notFound.title}</h1>
      <h2 className="mt-4 text-xl font-semibold">{dict.notFound.subtitle}</h2>
      <p className="mt-2 text-muted-foreground max-w-sm">{dict.notFound.description}</p>
      <Link
        href={`/${lang}`}
        className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground text-sm font-medium h-9 px-4 hover:bg-primary/80 transition-colors mt-4"
      >
        {dict.common.backToHome}
      </Link>
    </div>
  );
}
