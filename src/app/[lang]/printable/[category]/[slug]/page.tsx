import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getAllPairs, getPair } from "@/lib/conversions/registry";
import { siteConfig } from "@/lib/site-config";
import { doConvert } from "@/lib/conversions/types";
import { formatNumber } from "@/lib/utils";
import { locales, getDictionary, type Locale } from "../../../dictionaries";
import { tUnitName } from "@/lib/translations";
import { alternatesLanguages } from "@/lib/i18n-utils";
import PrintButton from "@/components/common/print-button";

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
  if (!pair) return { title: dict.notFound.title };

  const fromName = tUnitName(pair.from.name, lang as Locale);
  const toName = tUnitName(pair.to.name, lang as Locale);

  return {
    title: dict.printable.metaTitle
      .replace("{from}", fromName)
      .replace("{to}", toName),
    description: dict.printable.metaDescription
      .replace("{from}", fromName)
      .replace("{to}", toName),
    alternates: {
      canonical: `${siteConfig.url}/${lang}/${category}/${slug}/printable`,
      languages: alternatesLanguages(`/${category}/${slug}/printable`),
    },
  };
}

export default async function PrintablePage({
  params,
}: {
  params: Promise<{ lang: string; category: string; slug: string }>;
}) {
  const { lang, category, slug } = await params;
  const dict = await getDictionary(lang as Locale);
  const pair = getPair(category, slug);
  if (!pair) notFound();

  const fromName = tUnitName(pair.from.name, lang as Locale);
  const toName = tUnitName(pair.to.name, lang as Locale);
  const rows = Array.from({ length: 100 }, (_, i) => i + 1);

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 print:py-2">
      <div className="print:hidden mb-6 flex items-center justify-between">
        <Link
          href={`/${lang}/${category}/${slug}`}
          className="text-sm text-muted-foreground hover:text-foreground underline"
        >
          {dict.common.backToConverter}
        </Link>
        <PrintButton label={dict.common.print} />
      </div>

      <h1 className="text-2xl font-bold mb-2">
        {dict.printable.heading.replace("{from}", fromName).replace("{to}", toName)}
      </h1>
      <p className="text-sm text-muted-foreground mb-6">
        {dict.printable.subtitle.replace("{formula}", pair.formula)}
      </p>

      <div className="overflow-hidden rounded-lg border">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-muted/50">
              <th className="px-4 py-2.5 text-start font-medium w-1/2">
                {dict.table.colFrom
                  .replace("{from}", fromName)
                  .replace("{fromSymbol}", pair.from.symbol)}
              </th>
              <th className="px-4 py-2.5 text-start font-medium w-1/2">
                {dict.table.colTo
                  .replace("{to}", toName)
                  .replace("{toSymbol}", pair.to.symbol)}
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((val) => (
              <tr key={val} className="border-t">
                <td className="px-4 py-1.5">{val}</td>
                <td className="px-4 py-1.5 font-medium">
                  {formatNumber(doConvert(val, pair), 6)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-xs text-muted-foreground mt-4 text-center print:hidden">
        {dict.printable.footerText}
      </p>
    </div>
  );
}
