import type { ArticleData } from "./types";
import { articlesData as enArticles } from "./en";
import { getPair } from "@/lib/conversions/registry";
import { tUnitName } from "@/lib/translations";
import type { Locale } from "@/app/[lang]/dictionaries";

const loaders: Record<string, () => Promise<ArticleData[]>> = {
  en: () => import("./en").then((m) => m.articlesData),
  fr: () => import("./fr").then((m) => m.articlesData),
  es: () => import("./es").then((m) => m.articlesData),
  de: () => import("./de").then((m) => m.articlesData),
  ja: () => import("./ja").then((m) => m.articlesData),
  zh: () => import("./zh").then((m) => m.articlesData),
  ko: () => import("./ko").then((m) => m.articlesData),
  ar: () => import("./ar").then((m) => m.articlesData),
  hi: () => import("./hi").then((m) => m.articlesData),
  ru: () => import("./ru").then((m) => m.articlesData),
  pt: () => import("./pt").then((m) => m.articlesData),
  it: () => import("./it").then((m) => m.articlesData),
  "zh-TW": () => import("./zh-TW").then((m) => m.articlesData),
};

// Slugs are stable across locales — derive them from the English source.
export const articlesSlugs = enArticles.map((a) => a.slug);

export async function getArticlesData(locale: string): Promise<ArticleData[]> {
  const loader = loaders[locale] ?? loaders.en;
  return loader();
}

export async function getArticle(
  locale: string,
  slug: string
): Promise<ArticleData | undefined> {
  const data = await getArticlesData(locale);
  return data.find((a) => a.slug === slug);
}

export async function getRelatedArticles(
  locale: string,
  slug: string,
  count: number = 3
): Promise<{ href: string; label: string }[]> {
  const data = await getArticlesData(locale);
  return data
    .filter((a) => a.slug !== slug)
    .slice(0, count)
    .map((a) => ({ href: `/articles/${a.slug}`, label: a.h1 }));
}

// Resolve related tool hrefs (e.g. "/volume/cups-to-ml") into localized labels.
export function getRelatedToolsWithLabels(
  slug: string,
  lang: Locale
): { href: string; label: string }[] {
  const hrefs = relatedToolsBySlug[slug] ?? [];
  return hrefs.map((href) => {
    const parts = href.split("/").filter(Boolean); // ["volume", "cups-to-ml"]
    const pair = parts.length === 2 ? getPair(parts[0], parts[1]) : null;
    const label = pair
      ? `${tUnitName(pair.from.name, lang)} → ${tUnitName(pair.to.name, lang)}`
      : href;
    return { href, label };
  });
}

// Maps each article to relevant converter tool pages (cross-links).
// Labels are generated at render time from the conversion registry via tUnitName.
export const relatedToolsBySlug: Record<string, string[]> = {
  "cooking-measurement-conversions": [
    "/volume/cups-to-ml",
    "/volume/tablespoons-to-ml",
    "/volume/fluid-ounces-to-ml",
  ],
  "cups-to-grams-guide": [
    "/volume/cups-to-ml",
    "/volume/fluid-ounces-to-ml",
    "/weight/ounces-to-grams",
  ],
  "fahrenheit-to-celsius-cooking": [
    "/temperature/fahrenheit-to-celsius",
    "/temperature/celsius-to-fahrenheit",
  ],
  "miles-to-kilometers-guide": [
    "/length/miles-to-km",
    "/length/km-to-miles",
    "/speed/mph-to-kmh",
  ],
  "mph-to-kmh-guide": [
    "/speed/mph-to-kmh",
    "/speed/kmh-to-mph",
    "/length/miles-to-km",
  ],
  "mpg-to-lper100km-guide": [
    "/fuel/mpg-us-to-lper100km",
    "/fuel/lper100km-to-mpg-us",
  ],
  "inches-to-centimeters-guide": [
    "/length/inches-to-cm",
    "/length/cm-to-inches",
    "/length/feet-to-meters",
  ],
  "feet-to-meters-guide": [
    "/length/feet-to-meters",
    "/length/meters-to-feet",
    "/length/yards-to-meters",
  ],
  "square-feet-to-square-meters": [
    "/area/square-feet-to-sq-meters",
    "/area/sq-meters-to-square-feet",
  ],
  "pounds-to-kilograms-guide": [
    "/weight/pounds-to-kg",
    "/weight/kg-to-pounds",
    "/weight/stone-to-kg",
  ],
  "feet-and-inches-to-cm": [
    "/length/feet-inches-to-cm",
    "/length/inches-to-cm",
    "/length/feet-to-meters",
  ],
  "horsepower-to-kilowatts": [
    "/power/hp-to-kw",
    "/power/kw-to-hp",
  ],
  "psi-to-bar-guide": [
    "/pressure/psi-to-bar",
    "/pressure/bar-to-psi",
  ],
  "metric-vs-imperial": [
    "/length/inches-to-cm",
    "/weight/pounds-to-kg",
    "/length/miles-to-km",
  ],
  "unit-conversion-for-travel": [
    "/length/miles-to-km",
    "/temperature/fahrenheit-to-celsius",
    "/speed/mph-to-kmh",
    "/weight/pounds-to-kg",
  ],
  "common-conversion-mistakes": [
    "/volume/cups-to-ml",
    "/area/square-feet-to-sq-meters",
    "/fuel/mpg-us-to-lper100km",
  ],
  "data-storage-units-explained": [
    "/data/mb-to-gb",
    "/data/gb-to-tb",
    "/data/gb-to-gib",
  ],
  "celsius-vs-fahrenheit": [
    "/temperature/fahrenheit-to-celsius",
    "/temperature/celsius-to-fahrenheit",
  ],
  "acres-to-hectares-guide": [
    "/area/acres-to-hectares",
    "/area/hectares-to-acres",
  ],
};
