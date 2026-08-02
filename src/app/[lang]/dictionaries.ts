import "server-only";

const dictionaries = {
  en: () => import("./dictionaries/en").then((m) => m.default),
  fr: () => import("./dictionaries/fr").then((m) => m.default),
  es: () => import("./dictionaries/es").then((m) => m.default),
  de: () => import("./dictionaries/de").then((m) => m.default),
  ja: () => import("./dictionaries/ja").then((m) => m.default),
  zh: () => import("./dictionaries/zh").then((m) => m.default),
  ko: () => import("./dictionaries/ko").then((m) => m.default),
  ar: () => import("./dictionaries/ar").then((m) => m.default),
  hi: () => import("./dictionaries/hi").then((m) => m.default),
  ru: () => import("./dictionaries/ru").then((m) => m.default),
  pt: () => import("./dictionaries/pt").then((m) => m.default),
  it: () => import("./dictionaries/it").then((m) => m.default),
  "zh-TW": () => import("./dictionaries/zh-TW").then((m) => m.default),
};

export type Locale = keyof typeof dictionaries;

export const locales = Object.keys(dictionaries) as Locale[];

export const defaultLocale: Locale = "en";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Dictionary = Record<string, any>;

export function hasLocale(locale: string): locale is Locale {
  return locales.includes(locale as Locale);
}

export async function getDictionary(locale: Locale): Promise<Dictionary> {
  return dictionaries[locale]?.() ?? dictionaries.en();
}
