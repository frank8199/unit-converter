import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  getAllPairs,
  getPair,
  getCategory,
  getRelatedPairs,
} from "@/lib/conversions/registry";
import { siteConfig, sceneCategories } from "@/lib/site-config";
import { doConvert } from "@/lib/conversions/types";
import { formatNumber } from "@/lib/utils";
import { jsonLdBreadcrumb, jsonLdWebPage } from "@/lib/structured-data";
import { locales, getDictionary, type Locale } from "../../dictionaries";
import {
  tUnitName,
  tCategoryName,
  tSceneName,
} from "@/lib/translations";
import { alternatesLanguages } from "@/lib/i18n-utils";
import DualInput from "@/components/converter/dual-input";
import ConverterSkeleton from "@/components/converter/converter-skeleton";
import FavoriteToggle from "@/components/converter/favorite-toggle";
import ConversionTable from "@/components/common/conversion-table";
import FaqSection from "@/components/common/faq-section";
import RelatedTools from "@/components/common/related-tools";
import RecentConversions from "@/components/converter/recent-conversions";
import ConverterTabs from "@/components/converter/converter-tabs";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";

export async function generateStaticParams() {
  const params: { lang: string; category: string; slug: string }[] = [];
  const pairs = getAllPairs();
  for (const lang of locales) {
    for (const pair of pairs) {
      params.push({ lang, category: pair.categoryId, slug: pair.id });
    }
  }
  return params;
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; category: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, category, slug } = await params;
  const dict = await getDictionary(lang as Locale);
  const pair = getPair(category, slug);
  if (!pair) {
    return { title: dict.notFound.title };
  }

  const fromName = tUnitName(pair.from.name, lang as Locale);
  const toName = tUnitName(pair.to.name, lang as Locale);
  const title = dict.converter.metaTitle
    .replace("{from}", fromName)
    .replace("{to}", toName);
  const description = dict.converter.metaDescription
    .replace("{fromLower}", fromName.toLowerCase())
    .replace("{toLower}", toName.toLowerCase())
    .replace("{formula}", pair.formula);

  return {
    title,
    description,
    alternates: {
      canonical: `${siteConfig.url}/${lang}/${category}/${slug}`,
      languages: alternatesLanguages(`/${category}/${slug}`),
    },
    openGraph: { title, description, type: "website" },
  };
}

export default async function ConversionPage({
  params,
}: {
  params: Promise<{ lang: string; category: string; slug: string }>;
}) {
  const { lang, category, slug } = await params;
  const dict = await getDictionary(lang as Locale);
  const pair = getPair(category, slug);
  if (!pair) notFound();

  const cat = getCategory(category);
  const related = getRelatedPairs(category, slug, 6);
  const scene = sceneCategories.find((s) => cat?.sceneIds?.includes(s.id));

  const exampleValue = pair.quickPresets[0] || 1;
  const exampleResult = formatNumber(doConvert(exampleValue, pair), 4);

  const fromName = tUnitName(pair.from.name, lang as Locale);
  const toName = tUnitName(pair.to.name, lang as Locale);
  const fromLower = fromName.toLowerCase();
  const toLower = toName.toLowerCase();
  const catName = cat ? tCategoryName(cat.name, lang as Locale) : "";
  const sceneName = scene ? tSceneName(scene.name, lang as Locale) : "";

  const fromSystemDesc =
    pair.from.system === "imperial"
      ? dict.converter.imperialSystemLong
      : dict.converter.metricSystemLong;
  const toSystemDesc =
    pair.to.system === "imperial"
      ? dict.converter.imperialSystemShort
      : dict.converter.metricSystemShort;

  const aboutTitle = dict.converter.aboutTitle
    .replace("{from}", fromName)
    .replace("{to}", toName);

  const aboutPara1 = dict.converter.aboutPara1
    .replace("{from}", fromName)
    .replace("{fromSymbol}", pair.from.symbol)
    .replace("{fromSystemDesc}", fromSystemDesc)
    .replace("{to}", toName)
    .replace("{toSymbol}", pair.to.symbol)
    .replace("{toSystemDesc}", toSystemDesc);

  const printableLink = `<a href="/${lang}/printable/${category}/${slug}" class="underline hover:text-foreground">${dict.converter.printableChart.replace("{fromLower}", fromLower).replace("{toLower}", toLower)}</a>`;

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 sm:py-8 space-y-10">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link href={`/${lang}`} />}>
              {dict.common.home}
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          {scene && (
            <>
              <BreadcrumbItem>
                <BreadcrumbLink render={<Link href={`/${lang}/${scene.id}`} />}>
                  {sceneName}
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
            </>
          )}
          {cat && (
            <>
              <BreadcrumbItem>
                <BreadcrumbLink render={<Link href={`/${lang}/${cat.id}`} />}>
                  {catName}
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
            </>
          )}
          <BreadcrumbItem>
            <BreadcrumbPage>{fromName} → {toName}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div>
        <div className="flex items-center gap-3">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            {dict.converter.title.replace("{from}", fromName).replace("{to}", toName)}
          </h1>
          <FavoriteToggle
            entry={{ slug, catId: category, fromLabel: fromName, toLabel: toName, fromSymbol: pair.from.symbol, toSymbol: pair.to.symbol }}
            labels={{
              favoritedToast: dict.common.favoritedToast,
              unfavoritedToast: dict.common.unfavoritedToast,
              favorite: dict.common.favorite,
              unfavorite: dict.common.unfavorite,
            }}
          />
        </div>
        <p className="mt-2 text-muted-foreground">
          {pair.formula}.{" "}
          {exampleValue} {pair.from.symbol} = {exampleResult} {pair.to.symbol}.
        </p>
      </div>

      <Suspense fallback={<ConverterSkeleton />}>
        <DualInput
          pair={{
            ...pair,
            from: { ...pair.from, name: fromName },
            to: { ...pair.to, name: toName },
          }}
          categoryId={category}
          initialValue={exampleValue}
          labels={dict.common}
          lang={lang as Locale}
        />
      </Suspense>

      <ConverterTabs
        pair={pair}
        categoryId={category}
        decimal={4}
        labels={{
          multi: dict.multi,
          batch: dict.batch,
          converter: dict.converter,
          common: dict.common,
        }}
        lang={lang as Locale}
      />

      <Separator />

      <ConversionTable
        pair={{
          ...pair,
          from: { ...pair.from, name: fromName },
          to: { ...pair.to, name: toName },
        }}
        labels={{
          title: dict.table.title,
          colFrom: dict.table.colFrom,
          colTo: dict.table.colTo,
          showMore: dict.table.showMore,
          showLess: dict.table.showLess,
        }}
      />

      <Separator />

      <FaqSection
        pair={{
          ...pair,
          from: { ...pair.from, name: fromName },
          to: { ...pair.to, name: toName },
        }}
        dict={dict}
      />

      <Separator />

      <RelatedTools pairs={related} dict={dict} lang={lang as Locale} />

      <RecentConversions lang={lang as Locale} title={dict.common.recentTitle} />

      <div className="prose prose-sm max-w-none text-muted-foreground">
        <h2 className="text-lg font-semibold text-foreground">{aboutTitle}</h2>
        <p dangerouslySetInnerHTML={{ __html: aboutPara1 }} />
        <p>
          {dict.converter.aboutPara2.replace("{fromLower}", fromLower).replace("{toLower}", toLower)}{" "}
          <code className="bg-muted/60 px-1.5 py-0.5 rounded text-sm font-medium text-foreground">
            {pair.formula}
          </code>
          . {dict.converter.aboutPara2b}
        </p>
        <h3 className="text-base font-semibold text-foreground">
          {dict.converter.whyConvertTitle.replace("{from}", fromName).replace("{to}", toName)}
        </h3>
        <p>
          {dict.converter.whyConvertBody
            .replace("{fromLower}", fromLower)
            .replace("{toLower}", toLower)
            .replace("{fromSystem}", pair.from.system === "imperial" ? "imperial" : "metric")
            .replace("{fromLower}", fromLower)
            .replace("{toLower}", toLower)}
        </p>
        <h3 className="text-base font-semibold text-foreground">
          {dict.converter.quickReferenceTitle}
        </h3>
        <p
          dangerouslySetInnerHTML={{
            __html: dict.converter.quickReferenceBody.replace("{printableLink}", printableLink),
          }}
        />
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            jsonLdBreadcrumb([
              { name: dict.common.home, href: `/${lang}` },
              ...(scene ? [{ name: sceneName, href: `/${lang}/${scene.id}` }] : []),
              ...(cat ? [{ name: catName, href: `/${lang}/${cat.id}` }] : []),
              { name: `${fromName} → ${toName}`, href: `/${lang}/${category}/${slug}` },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            jsonLdWebPage(
              `/${lang}/${category}/${slug}`,
              dict.converter.metaTitle
                .replace("{from}", fromName)
                .replace("{to}", toName),
              dict.converter.metaDescription
                .replace("{fromLower}", fromLower)
                .replace("{toLower}", toLower)
                .replace("{formula}", pair.formula)
            )
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: `${dict.converter.title.replace("{from}", fromName).replace("{to}", toName)}`,
            url: `${siteConfig.url}/${lang}/${category}/${slug}`,
            description: dict.converter.metaDescription
              .replace("{fromLower}", fromLower)
              .replace("{toLower}", toLower)
              .replace("{formula}", pair.formula),
            applicationCategory: "UtilityApplication",
            operatingSystem: "All",
          }),
        }}
      />
    </div>
  );
}
