import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  conversionRegistry,
  getCategory,
} from "@/lib/conversions/registry";
import { sceneCategories, siteConfig } from "@/lib/site-config";
import { locales, getDictionary, type Locale } from "../dictionaries";
import {
  tCategoryName,
  tCategoryDesc,
  tSceneName,
  tSceneDesc,
  tUnitName,
  getLocalizedCategories,
  getLocalizedSceneCategories,
} from "@/lib/translations";
import { alternatesLanguages } from "@/lib/i18n-utils";
import { jsonLdBreadcrumb, jsonLdCollectionPage } from "@/lib/structured-data";
import { Button } from "@/components/ui/button";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export async function generateStaticParams() {
  const conversionCategoryIds = conversionRegistry.map((c) => ({ category: c.id }));
  const sceneIds = sceneCategories.map((s) => ({ category: s.id }));
  const params: { lang: string; category: string }[] = [];
  for (const lang of locales) {
    for (const c of conversionCategoryIds) {
      params.push({ lang, category: c.category });
    }
    for (const s of sceneIds) {
      params.push({ lang, category: s.category });
    }
  }
  return params;
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; category: string }>;
}): Promise<Metadata> {
  const { lang, category } = await params;
  const dict = await getDictionary(lang as Locale);
  const cat = getCategory(category);
  if (cat) {
    return {
      title: dict.category.converterTitle.replace("{name}", tCategoryName(cat.name, lang as Locale)).replace("{siteName}", siteConfig.name),
      description: tCategoryDesc(cat.id, lang as Locale),
      alternates: {
        canonical: `${siteConfig.url}/${lang}/${category}`,
        languages: alternatesLanguages(`/${category}`),
      },
    };
  }
  const scene = sceneCategories.find((s) => s.id === category);
  if (scene) {
    return {
      title: dict.category.sceneTitle.replace("{name}", tSceneName(scene.name, lang as Locale)),
      description: tSceneDesc(scene.id, lang as Locale),
      alternates: {
        canonical: `${siteConfig.url}/${lang}/${category}`,
        languages: alternatesLanguages(`/${category}`),
      },
    };
  }
  return { title: dict.notFound.title };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ lang: string; category: string }>;
}) {
  const { lang, category } = await params;
  const dict = await getDictionary(lang as Locale);
  const cat = getCategory(category);
  const scene = !cat ? sceneCategories.find((s) => s.id === category) : null;

  if (!cat && !scene) notFound();

  const categories = scene
    ? conversionRegistry.filter((c) => c.sceneIds.includes(scene.id))
    : cat
      ? [cat]
      : [];

  if (categories.length === 0) notFound();

  const title = cat
    ? tCategoryName(cat.name, lang as Locale)
    : tSceneName(scene!.name, lang as Locale);
  const description = cat
    ? tCategoryDesc(cat.id, lang as Locale)
    : tSceneDesc(scene!.id, lang as Locale);

  const localizedCats = categories.map((c) => ({
    ...c,
    name: tCategoryName(c.name, lang as Locale),
    pairs: c.pairs.map((p) => ({
      ...p,
      from: { ...p.from, name: tUnitName(p.from.name, lang as Locale) },
      to: { ...p.to, name: tUnitName(p.to.name, lang as Locale) },
    })),
  }));

  const itemUrls = localizedCats.flatMap((c) =>
    c.pairs.map((p) => `/${lang}/${c.id}/${p.id}`)
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            jsonLdBreadcrumb([
              { name: dict.common.home, href: `/${lang}` },
              { name: title, href: `/${lang}/${category}` },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            jsonLdCollectionPage(`/${lang}/${category}`, title, description, itemUrls)
          ),
        }}
      />
      <div className="max-w-5xl mx-auto px-4 py-6 sm:py-8 space-y-8">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink render={<Link href={`/${lang}`} />}>
                {dict.common.home}
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{title}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
          {title}
        </h1>
        <p className="mt-2 text-muted-foreground">{description}</p>
      </div>

      {localizedCats.map((c) => {
        const imperialToMetric = c.pairs.filter((p) => p.from.system === "imperial");
        const metricToImperial = c.pairs.filter((p) => p.from.system === "metric");

        return (
        <section key={c.id}>
          <h2 className="text-lg font-semibold mb-4">{c.name}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-medium text-muted-foreground mb-2 uppercase tracking-wide">
                {dict.converter.imperialLabel} → {dict.converter.metricLabel}
              </h3>
              <div className="space-y-2">
                {imperialToMetric.map((pair) => (
                  <Link key={pair.id} href={`/${lang}/${c.id}/${pair.id}`}>
                    <Button
                      variant="outline"
                      className="w-full justify-start h-auto py-3 px-4 text-start"
                    >
                      <div>
                        <div className="font-medium text-sm">
                          {pair.from.name} → {pair.to.name}
                        </div>
                        <div className="text-xs text-muted-foreground mt-0.5">
                          {pair.formula}
                        </div>
                      </div>
                    </Button>
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-medium text-muted-foreground mb-2 uppercase tracking-wide">
                {dict.converter.metricLabel} → {dict.converter.imperialLabel}
              </h3>
              <div className="space-y-2">
                {metricToImperial.map((pair) => (
                  <Link key={pair.id} href={`/${lang}/${c.id}/${pair.id}`}>
                    <Button
                      variant="outline"
                      className="w-full justify-start h-auto py-3 px-4 text-start"
                    >
                      <div>
                        <div className="font-medium text-sm">
                          {pair.from.name} → {pair.to.name}
                        </div>
                        <div className="text-xs text-muted-foreground mt-0.5">
                          {pair.formula}
                        </div>
                      </div>
                    </Button>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
        );
      })}
    </div>
    </>
  );
}
