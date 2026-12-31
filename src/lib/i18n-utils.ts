import { locales, type Locale } from "@/app/[lang]/dictionaries";
import { siteConfig } from "./site-config";

/** Prepend locale to an absolute path (e.g. "/length/feet-to-meters" → "/fr/length/feet-to-meters") */
export function localizedPath(lang: Locale, path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `/${lang}${normalized}`;
}

/** Build alternates.languages map for generateMetadata */
export function alternatesLanguages(path: string): Record<string, string> {
  const langs: Record<string, string> = {};
  for (const l of locales) {
    langs[l] = `${siteConfig.url}${localizedPath(l, path)}`;
  }
  langs["x-default"] = `${siteConfig.url}${localizedPath("en", path)}`;
  return langs;
}
