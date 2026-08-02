import type { MetadataRoute } from "next";
import { getAllPairs } from "@/lib/conversions/registry";
import { sceneCategories } from "@/lib/site-config";
import { conversionRegistry } from "@/lib/conversions/registry";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://convertlive.com";

  const staticPages = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 1 },
    { url: `${baseUrl}/about`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.3 },
    { url: `${baseUrl}/contact`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.3 },
    { url: `${baseUrl}/privacy`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.3 },
    { url: `${baseUrl}/terms`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.3 },
  ];

  const scenePages = sceneCategories.map((s) => ({
    url: `${baseUrl}/${s.id}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const categoryPages = conversionRegistry.map((c) => ({
    url: `${baseUrl}/${c.id}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const conversionPages = getAllPairs().map((pair) => ({
    url: `${baseUrl}/${pair.categoryId}/${pair.id}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  return [...staticPages, ...scenePages, ...categoryPages, ...conversionPages];
}
