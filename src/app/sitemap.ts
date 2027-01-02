import type { MetadataRoute } from "next";
import { getAllPairs } from "@/lib/conversions/registry";
import { sceneCategories } from "@/lib/site-config";
import { conversionRegistry } from "@/lib/conversions/registry";
import { articlesSlugs } from "@/lib/articles";
import { locales } from "./[lang]/dictionaries";
import { alternatesLanguages } from "@/lib/i18n-utils";

// Required for `output: "export"` so sitemap.xml is emitted as a static file.
export const dynamic = "force-static";

function sitemapEntry(
  path: string,
  priority: number,
  changeFrequency: "weekly" | "monthly",
): MetadataRoute.Sitemap {
  return locales.map((lang) => ({
    url: `https://www.convertlive.org/${lang}${path}`,
    lastModified: new Date(),
    changeFrequency,
    priority,
    alternates: {
      languages: alternatesLanguages(path),
    },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  entries.push(...sitemapEntry("", 1, "weekly"));
  entries.push(...sitemapEntry("/about", 0.3, "monthly"));
  entries.push(...sitemapEntry("/contact", 0.3, "monthly"));
  entries.push(...sitemapEntry("/privacy", 0.3, "monthly"));
  entries.push(...sitemapEntry("/terms", 0.3, "monthly"));

  entries.push(...sitemapEntry("/articles", 0.7, "weekly"));
  for (const slug of articlesSlugs) {
    entries.push(...sitemapEntry(`/articles/${slug}`, 0.8, "monthly"));
  }

  for (const s of sceneCategories) {
    entries.push(...sitemapEntry(`/${s.id}`, 0.7, "weekly"));
  }

  for (const c of conversionRegistry) {
    entries.push(...sitemapEntry(`/${c.id}`, 0.8, "weekly"));
  }

  for (const pair of getAllPairs()) {
    entries.push(...sitemapEntry(`/${pair.categoryId}/${pair.id}`, 0.9, "monthly"));
  }

  return entries;
}
